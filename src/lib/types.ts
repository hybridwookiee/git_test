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

export interface PublicClub {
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
  memberCount: number;
  createdAt: string;
  frequency: string;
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

export interface ClubDetail {
  club: PublicClub;
  shows: Show[];
  live: LiveState;
  chat: ChatMessage[];
  frequency: string;
}

export type ClientRole = "listener" | "host";
