import cors from "cors";
import express from "express";
import { createServer } from "node:http";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { WebSocketServer, type WebSocket } from "ws";
import { RoomManager, type RoomClient } from "./rooms.ts";
import { ClubStore, clubFrequency, SPORTS } from "./store.ts";
import type { ClientMessage, ClientRole, Club, Sport } from "./types.ts";

const PORT = Number(process.env.PORT ?? 8787);
const store = ClubStore.load();
const rooms = new RoomManager(store);

const app = express();
app.use(cors());
app.use(express.json());

app.get("/api/health", (_req, res) => {
  res.json({ ok: true, service: "clubcast", clubs: store.clubs.length });
});

app.get("/api/sports", (_req, res) => {
  res.json({ sports: SPORTS });
});

app.get("/api/clubs", (req, res) => {
  const query = typeof req.query.q === "string" ? req.query.q : "";
  const sport = typeof req.query.sport === "string" ? (req.query.sport as Sport) : undefined;
  const clubs = store.list(query, sport).map(publicClub);
  res.json({ clubs });
});

app.get("/api/clubs/:slug", (req, res) => {
  const club = store.getBySlug(req.params.slug);
  if (!club) {
    res.status(404).json({ error: "Club not found." });
    return;
  }
  const { live, chat } = rooms.snapshot(club.slug);
  res.json({
    club: publicClub(club),
    shows: store.showsFor(club.id),
    live,
    chat,
    frequency: clubFrequency(club.slug),
  });
});

app.post("/api/clubs", (req, res) => {
  const body = req.body as Partial<{
    name: string;
    stationName: string;
    sport: Sport;
    hometown: string;
    tagline: string;
    description: string;
    primary: string;
    secondary: string;
  }>;
  if (!body.name?.trim() || !body.sport || !body.hometown?.trim()) {
    res.status(400).json({ error: "Name, sport, and hometown are required." });
    return;
  }
  if (!SPORTS.includes(body.sport)) {
    res.status(400).json({ error: "Unknown sport." });
    return;
  }
  const club = store.createClub({
    name: body.name,
    stationName: body.stationName ?? "",
    sport: body.sport,
    hometown: body.hometown,
    tagline: body.tagline ?? "",
    description: body.description ?? "",
    primary: body.primary || "#163A2A",
    secondary: body.secondary || "#E7C36A",
  });
  res.status(201).json({
    club: publicClub(club),
    hostPin: club.hostPin,
    frequency: clubFrequency(club.slug),
  });
});

app.post("/api/clubs/:slug/host", (req, res) => {
  const pin = typeof req.body?.pin === "string" ? req.body.pin : "";
  const club = store.verifyHost(req.params.slug, pin);
  if (!club) {
    res.status(401).json({ error: "Studio PIN doesn't match this club." });
    return;
  }
  res.json({ club: publicClub(club), hostPin: club.hostPin });
});

app.post("/api/clubs/:slug/join", (req, res) => {
  const club = store.getBySlug(req.params.slug);
  if (!club) {
    res.status(404).json({ error: "Club not found." });
    return;
  }
  store.bumpMembers(club.slug);
  res.json({ club: publicClub(club) });
});

const isProd = process.env.NODE_ENV === "production";
if (isProd) {
  const here = path.dirname(fileURLToPath(import.meta.url));
  const staticDir = path.resolve(here, "../dist");
  app.use(express.static(staticDir));
  app.get("*", (_req, res) => {
    res.sendFile(path.join(staticDir, "index.html"));
  });
}

const server = createServer(app);
const wss = new WebSocketServer({ server, path: "/ws" });

wss.on("connection", (socket) => {
  const clientId = crypto.randomUUID();

  socket.on("message", (raw, isBinary) => {
    if (isBinary) {
      rooms.relayAudio(clientId, Buffer.from(raw as Buffer));
      return;
    }

    const text = typeof raw === "string" ? raw : raw.toString();
    let message: ClientMessage;
    try {
      message = JSON.parse(text) as ClientMessage;
    } catch {
      if (socket.readyState === socket.OPEN) {
        socket.send(JSON.stringify({ type: "error", message: "Bad message." }));
      }
      return;
    }

    handleMessage(socket, clientId, message);
  });

  socket.on("close", () => {
    rooms.leave(clientId);
  });

  socket.on("error", () => {
    rooms.leave(clientId);
  });
});

function handleMessage(socket: WebSocket, clientId: string, message: ClientMessage): void {
  const send = (payload: unknown) => {
    if (socket.readyState === socket.OPEN) {
      socket.send(JSON.stringify(payload));
    }
  };

  if (message.type === "join") {
    const club = store.getBySlug(message.clubSlug);
    if (!club) {
      send({ type: "error", message: "Club not found." });
      return;
    }
    const role: ClientRole = message.role === "host" ? "host" : "listener";
    if (role === "host" && !store.verifyHost(club.slug, message.pin ?? "")) {
      send({ type: "error", message: "Studio PIN doesn't match this club." });
      return;
    }
    const name = message.name.trim().slice(0, 32) || "Guest";
    const client: RoomClient = {
      id: clientId,
      name,
      role,
      clubSlug: club.slug,
      send: (data) => {
        if (socket.readyState === socket.OPEN) socket.send(data);
      },
    };
    const result = rooms.join(client);
    if (!result.ok) {
      send({ type: "error", message: result.error });
      return;
    }
    const { live, chat } = rooms.snapshot(club.slug);
    send({ type: "welcome", club: publicClub(club), live, chat });
    return;
  }

  if (message.type === "start-show") {
    const result = rooms.startShow(clientId, message.title, message.notes);
    if ("error" in result) send({ type: "error", message: result.error });
    return;
  }

  if (message.type === "end-show") {
    const result = rooms.endShow(clientId);
    if ("error" in result) send({ type: "error", message: result.error });
    return;
  }

  if (message.type === "chat") {
    const result = rooms.chat(clientId, message.text);
    if ("error" in result) send({ type: "error", message: result.error });
    return;
  }

  if (message.type === "audio-config") {
    rooms.setSampleRate(clientId, message.sampleRate);
    return;
  }

  if (message.type === "meta") {
    rooms.updateNotes(clientId, message.notes);
  }
}

function publicClub(club: Club) {
  const { hostPin, ...rest } = club;
  void hostPin;
  return { ...rest, frequency: clubFrequency(club.slug) };
}

server.listen(PORT, "0.0.0.0", () => {
  console.log(`Clubcast relay on http://127.0.0.1:${PORT}`);
});
