import { useCallback, useEffect, useRef, useState } from "react";
import { MicCapture } from "./audio/capture";
import { StreamPlayback } from "./audio/playback";
import { downsampleForMeter, int16ToFloat } from "./audio/pcm";
import type { ChatMessage, ClientRole, LiveState, PublicClub } from "./types";

function socketUrl(): string {
  const protocol = window.location.protocol === "https:" ? "wss:" : "ws:";
  return `${protocol}//${window.location.host}/ws`;
}

export interface StationConnection {
  status: "idle" | "connecting" | "live" | "error";
  error: string | null;
  club: PublicClub | null;
  live: LiveState | null;
  chat: ChatMessage[];
  levels: number[];
  muted: boolean;
  connect: () => void;
  disconnect: () => void;
  goLive: (title: string, notes: string) => void;
  endShow: () => void;
  sendChat: (text: string) => void;
  updateNotes: (notes: string) => void;
  setMuted: (muted: boolean) => void;
  setVolume: (value: number) => void;
}

export function useStation(options: {
  slug: string;
  role: ClientRole;
  name: string;
  pin?: string;
  autoConnect?: boolean;
}): StationConnection {
  const { slug, role, name, pin, autoConnect = false } = options;
  const [status, setStatus] = useState<StationConnection["status"]>("idle");
  const [error, setError] = useState<string | null>(null);
  const [club, setClub] = useState<PublicClub | null>(null);
  const [live, setLive] = useState<LiveState | null>(null);
  const [chat, setChat] = useState<ChatMessage[]>([]);
  const [levels, setLevels] = useState<number[]>(() => Array(12).fill(0));
  const [muted, setMutedState] = useState(false);

  const socketRef = useRef<WebSocket | null>(null);
  const captureRef = useRef<MicCapture | null>(null);
  const playbackRef = useRef<StreamPlayback | null>(null);
  const mutedRef = useRef(false);
  const liveRef = useRef<LiveState | null>(null);

  useEffect(() => {
    liveRef.current = live;
  }, [live]);

  const disconnect = useCallback(() => {
    socketRef.current?.close();
    socketRef.current = null;
    void captureRef.current?.stop();
    captureRef.current = null;
    void playbackRef.current?.stop();
    playbackRef.current = null;
    setStatus("idle");
  }, []);

  const connect = useCallback(() => {
    if (!name.trim()) {
      setError("Add your name before tuning in.");
      setStatus("error");
      return;
    }
    disconnect();
    setError(null);
    setStatus("connecting");
    const socket = new WebSocket(socketUrl());
    socket.binaryType = "arraybuffer";
    socketRef.current = socket;

    socket.onopen = () => {
      socket.send(
        JSON.stringify({
          type: "join",
          clubSlug: slug,
          name: name.trim(),
          role,
          pin,
        }),
      );
    };

    socket.onmessage = async (event) => {
      if (event.data instanceof ArrayBuffer) {
        const pcm = new Int16Array(event.data);
        if (!playbackRef.current) {
          const playback = new StreamPlayback();
          playbackRef.current = playback;
          await playback.start();
          const rate = liveRef.current?.sampleRate;
          if (rate) playback.setSourceRate(rate);
        }
        const asFloat = playbackRef.current.push(pcm);
        setLevels(downsampleForMeter(asFloat));
        return;
      }

      const message = JSON.parse(String(event.data)) as {
        type: string;
        message?: string | ChatMessage;
        club?: PublicClub;
        live?: LiveState;
        chat?: ChatMessage[];
      };

      if (message.type === "error") {
        setError(typeof message.message === "string" ? message.message : "Something went wrong.");
        setStatus("error");
        return;
      }
      if (message.type === "welcome") {
        setClub(message.club ?? null);
        setLive(message.live ?? null);
        setChat(message.chat ?? []);
        setStatus("live");
        if (message.live?.sampleRate && playbackRef.current) {
          playbackRef.current.setSourceRate(message.live.sampleRate);
        }
        if (role === "host") {
          void startMic(socket);
        }
        return;
      }
      if (message.type === "live" && message.live) {
        setLive(message.live);
        if (message.live.sampleRate && playbackRef.current) {
          playbackRef.current.setSourceRate(message.live.sampleRate);
        }
        return;
      }
      if (message.type === "chat" && message.message && typeof message.message !== "string") {
        setChat((current) => [...current.slice(-79), message.message as ChatMessage]);
      }
    };

    socket.onerror = () => {
      setError("Lost the club frequency. Try again.");
      setStatus("error");
    };
    socket.onclose = () => {
      void captureRef.current?.stop();
      captureRef.current = null;
      if (socketRef.current === socket) {
        socketRef.current = null;
        setStatus((current) => (current === "error" ? current : "idle"));
      }
    };
  }, [disconnect, name, pin, role, slug]);

  async function startMic(socket: WebSocket) {
    const capture = new MicCapture();
    captureRef.current = capture;
    const sampleRate = await capture.start((pcm, rate) => {
      if (socket.readyState !== WebSocket.OPEN) return;
      const samples = mutedRef.current ? new Int16Array(pcm.length) : pcm;
      if (liveRef.current?.live) {
        socket.send(samples.buffer);
      }
      setLevels(downsampleForMeter(int16ToFloat(samples)));
      if (!liveRef.current?.sampleRate) {
        socket.send(JSON.stringify({ type: "audio-config", sampleRate: rate }));
      }
    });
    socket.send(JSON.stringify({ type: "audio-config", sampleRate }));
  }

  useEffect(() => {
    if (autoConnect) connect();
    return () => disconnect();
  }, [autoConnect, connect, disconnect]);

  const goLive = useCallback((title: string, notes: string) => {
    socketRef.current?.send(JSON.stringify({ type: "start-show", title, notes }));
  }, []);

  const endShow = useCallback(() => {
    socketRef.current?.send(JSON.stringify({ type: "end-show" }));
  }, []);

  const sendChat = useCallback((text: string) => {
    socketRef.current?.send(JSON.stringify({ type: "chat", text }));
  }, []);

  const updateNotes = useCallback((notes: string) => {
    socketRef.current?.send(JSON.stringify({ type: "meta", notes }));
  }, []);

  const setMuted = useCallback((value: boolean) => {
    mutedRef.current = value;
    setMutedState(value);
  }, []);

  const setVolume = useCallback((value: number) => {
    playbackRef.current?.setVolume(value);
  }, []);

  return {
    status,
    error,
    club,
    live,
    chat,
    levels,
    muted,
    connect,
    disconnect,
    goLive,
    endShow,
    sendChat,
    updateNotes,
    setMuted,
    setVolume,
  };
}
