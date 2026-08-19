import { randomUUID } from "node:crypto";
import type { ChatMessage, ClientRole, LiveState, Show } from "./types.ts";
import type { ClubStore } from "./store.ts";

export interface RoomClient {
  id: string;
  name: string;
  role: ClientRole;
  clubSlug: string;
  send(data: string | Buffer): void;
}

interface Room {
  slug: string;
  clients: Map<string, RoomClient>;
  hostId: string | null;
  show: Show | null;
  sampleRate: number | null;
  chat: ChatMessage[];
  chatTicks: Map<string, number[]>;
}

const MAX_CHAT = 80;
const CHAT_WINDOW_MS = 10_000;
const CHAT_MAX_IN_WINDOW = 4;

export class RoomManager {
  private rooms = new Map<string, Room>();

  constructor(private store: ClubStore) {}

  private room(slug: string): Room {
    let room = this.rooms.get(slug);
    if (!room) {
      room = {
        slug,
        clients: new Map(),
        hostId: null,
        show: null,
        sampleRate: null,
        chat: [],
        chatTicks: new Map(),
      };
      this.rooms.set(slug, room);
    }
    return room;
  }

  liveState(slug: string): LiveState {
    const room = this.rooms.get(slug);
    const listenerCount = room
      ? [...room.clients.values()].filter((client) => client.role === "listener").length
      : 0;
    return {
      live: Boolean(room?.show && room.hostId),
      show: room?.show ?? null,
      listenerCount,
      sampleRate: room?.sampleRate ?? undefined,
    };
  }

  snapshot(slug: string): { live: LiveState; chat: ChatMessage[] } {
    const room = this.rooms.get(slug);
    return {
      live: this.liveState(slug),
      chat: room?.chat.slice(-40) ?? [],
    };
  }

  join(client: RoomClient): { ok: true } | { ok: false; error: string } {
    const club = this.store.getBySlug(client.clubSlug);
    if (!club) return { ok: false, error: "Club not found." };

    const room = this.room(client.clubSlug);
    if (client.role === "host") {
      if (room.hostId && room.hostId !== client.id) {
        const previous = room.clients.get(room.hostId);
        previous?.send(
          JSON.stringify({
            type: "error",
            message: "Another presenter opened the studio.",
          }),
        );
        if (previous) previous.role = "listener";
        if (room.show) {
          this.stopShow(room.slug, "Studio handed over.");
        }
        room.sampleRate = null;
      }
      room.hostId = client.id;
    }

    room.clients.set(client.id, client);
    this.emitLive(client.clubSlug);
    this.system(client.clubSlug, `${client.name} tuned in.`);
    return { ok: true };
  }

  leave(clientId: string): void {
    for (const room of this.rooms.values()) {
      const client = room.clients.get(clientId);
      if (!client) continue;
      room.clients.delete(clientId);
      room.chatTicks.delete(clientId);
      if (room.hostId === clientId) {
        this.stopShow(room.slug, `${client.name} left the studio.`);
        room.hostId = null;
        room.sampleRate = null;
      } else {
        this.system(room.slug, `${client.name} signed off.`);
      }
      this.emitLive(room.slug);
      if (room.clients.size === 0 && !room.show) {
        this.rooms.delete(room.slug);
      }
      return;
    }
  }

  startShow(clientId: string, title: string, notes: string): Show | { error: string } {
    const found = this.findClient(clientId);
    if (!found) return { error: "Not connected." };
    const { room, client } = found;
    if (client.role !== "host" || room.hostId !== client.id) {
      return { error: "Only the studio host can go live." };
    }
    const club = this.store.getBySlug(room.slug);
    if (!club) return { error: "Club not found." };

    if (room.show) {
      this.store.endShow(room.show.id);
    }

    const show: Show = {
      id: randomUUID(),
      clubId: club.id,
      title: title.trim() || `${club.stationName} live`,
      hostName: client.name,
      notes: notes.trim(),
      status: "live",
      startedAt: new Date().toISOString(),
      listenerPeak: this.liveState(room.slug).listenerCount,
      scheduledAt: new Date().toISOString(),
    };
    room.show = show;
    this.store.addShow(show);
    this.system(room.slug, `${club.stationName} is on air — ${show.title}`);
    this.emitLive(room.slug);
    return show;
  }

  endShow(clientId: string): { error: string } | { ok: true } {
    const found = this.findClient(clientId);
    if (!found) return { error: "Not connected." };
    if (found.client.role !== "host") return { error: "Only the host can end the show." };
    this.stopShow(found.room.slug, "That's the siren — show over.");
    this.emitLive(found.room.slug);
    return { ok: true };
  }

  setSampleRate(clientId: string, sampleRate: number): void {
    const found = this.findClient(clientId);
    if (!found || found.client.role !== "host") return;
    found.room.sampleRate = sampleRate;
    this.emitLive(found.room.slug);
  }

  updateNotes(clientId: string, notes: string): void {
    const found = this.findClient(clientId);
    if (!found || found.client.role !== "host" || !found.room.show) return;
    found.room.show.notes = notes.slice(0, 280);
    this.emitLive(found.room.slug);
  }

  chat(clientId: string, text: string): ChatMessage | { error: string } {
    const found = this.findClient(clientId);
    if (!found) return { error: "Not connected." };
    const trimmed = text.trim().slice(0, 200);
    if (!trimmed) return { error: "Empty message." };
    if (!this.allowChat(found.room, clientId)) {
      return { error: "Easy — wait a beat before the next comment." };
    }
    const message: ChatMessage = {
      id: randomUUID(),
      clubSlug: found.room.slug,
      author: found.client.name,
      text: trimmed,
      at: Date.now(),
      kind: "chat",
    };
    this.pushChat(found.room, message);
    return message;
  }

  relayAudio(clientId: string, payload: Buffer): void {
    const found = this.findClient(clientId);
    if (!found || found.client.role !== "host") return;
    if (found.room.hostId !== clientId) return;
    if (!found.room.show) return;
    for (const client of found.room.clients.values()) {
      if (client.id === clientId) continue;
      client.send(payload);
    }
    const listeners = this.liveState(found.room.slug).listenerCount;
    if (found.room.show && listeners > found.room.show.listenerPeak) {
      found.room.show.listenerPeak = listeners;
    }
  }

  private stopShow(slug: string, reason: string): void {
    const room = this.rooms.get(slug);
    if (!room?.show) return;
    this.store.endShow(room.show.id);
    room.show = null;
    this.system(slug, reason);
  }

  private system(slug: string, text: string): void {
    const room = this.rooms.get(slug);
    if (!room) return;
    const message: ChatMessage = {
      id: randomUUID(),
      clubSlug: slug,
      author: "Clubcast",
      text,
      at: Date.now(),
      kind: "system",
    };
    this.pushChat(room, message);
  }

  private pushChat(room: Room, message: ChatMessage): void {
    room.chat.push(message);
    if (room.chat.length > MAX_CHAT) {
      room.chat.splice(0, room.chat.length - MAX_CHAT);
    }
    const encoded = JSON.stringify({ type: "chat", message });
    for (const client of room.clients.values()) {
      client.send(encoded);
    }
  }

  private emitLive(slug: string): void {
    const room = this.rooms.get(slug);
    if (!room) return;
    const encoded = JSON.stringify({ type: "live", live: this.liveState(slug) });
    for (const client of room.clients.values()) {
      client.send(encoded);
    }
  }

  private allowChat(room: Room, clientId: string): boolean {
    const now = Date.now();
    const ticks = (room.chatTicks.get(clientId) ?? []).filter((tick) => now - tick < CHAT_WINDOW_MS);
    if (ticks.length >= CHAT_MAX_IN_WINDOW) {
      room.chatTicks.set(clientId, ticks);
      return false;
    }
    ticks.push(now);
    room.chatTicks.set(clientId, ticks);
    return true;
  }

  private findClient(clientId: string): { room: Room; client: RoomClient } | undefined {
    for (const room of this.rooms.values()) {
      const client = room.clients.get(clientId);
      if (client) return { room, client };
    }
    return undefined;
  }
}
