import type { ClubDetail, PublicClub, Sport } from "./types";

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(path, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      ...(init?.headers ?? {}),
    },
  });
  const data = (await response.json().catch(() => ({}))) as T & { error?: string };
  if (!response.ok) {
    throw new Error(data.error || `Request failed (${response.status})`);
  }
  return data;
}

export function listClubs(query = "", sport?: Sport | "All") {
  const params = new URLSearchParams();
  if (query) params.set("q", query);
  if (sport && sport !== "All") params.set("sport", sport);
  const suffix = params.toString() ? `?${params}` : "";
  return request<{ clubs: PublicClub[] }>(`/api/clubs${suffix}`);
}

export function getClub(slug: string) {
  return request<ClubDetail>(`/api/clubs/${slug}`);
}

export function createClub(input: {
  name: string;
  stationName: string;
  sport: Sport;
  hometown: string;
  tagline: string;
  description: string;
  primary: string;
  secondary: string;
}) {
  return request<{ club: PublicClub; hostPin: string; frequency: string }>("/api/clubs", {
    method: "POST",
    body: JSON.stringify(input),
  });
}

export function unlockStudio(slug: string, pin: string) {
  return request<{ club: PublicClub; hostPin: string }>(`/api/clubs/${slug}/host`, {
    method: "POST",
    body: JSON.stringify({ pin }),
  });
}

export function joinClub(slug: string) {
  return request<{ club: PublicClub }>(`/api/clubs/${slug}/join`, { method: "POST" });
}

export function health() {
  return request<{ ok: boolean; service: string }>("/api/health");
}
