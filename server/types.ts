export type Sport =
  | "AFL"
  | "Cricket"
  | "Rugby"
  | "Netball"
  | "Football"
  | "Basketball"
  | "Hockey"
  | "Other";

export type ShowStatus = "scheduled" | "live" | "ended";

export interface Club {
  id: string;
  slug: string;
  name: string;
  stationName: string;
  sport: Sport;
  hometown: string;
  tagline: string;
  description: string;
  primary: string;
  secondary: string;
  hostPin: string;
  memberCount: number;
  createdAt: string;
}

export interface Show {
  id: string;
  clubId: string;
  title: string;
  hostName: string;
  notes: string;
  status: ShowStatus;
  startedAt?: string;
  endedAt?: string;
  scheduledAt?: string;
  listenerPeak: number;
}

export interface ChatMessage {
  id: string;
  clubSlug: string;
  author: string;
  text: string;
  at: number;
  kind: "chat" | "system";
}

export interface LiveState {
  live: boolean;
  show: Show | null;
  listenerCount: number;
  sampleRate?: number;
}

export type ClientRole = "listener" | "host";

export type ClientMessage =
  | { type: "join"; clubSlug: string; name: string; role: ClientRole; pin?: string }
  | { type: "start-show"; title: string; notes: string }
  | { type: "end-show" }
  | { type: "chat"; text: string }
  | { type: "audio-config"; sampleRate: number }
  | { type: "meta"; notes: string };

export type ServerMessage =
  | { type: "welcome"; club: Club; live: LiveState; chat: ChatMessage[] }
  | { type: "live"; live: LiveState }
  | { type: "chat"; message: ChatMessage }
  | { type: "error"; message: string }
  | { type: "host-ok"; club: Club };
