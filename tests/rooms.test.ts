import { describe, expect, it } from "vitest";
import { RoomManager, type RoomClient } from "../server/rooms.ts";
import { ClubStore } from "../server/store.ts";

class FakeClient implements RoomClient {
  sent: Array<string | Buffer> = [];

  constructor(
    public id: string,
    public name: string,
    public role: RoomClient["role"],
    public clubSlug: string,
  ) {}

  send(data: string | Buffer): void {
    this.sent.push(data);
  }

  payloads() {
    return this.sent
      .filter((item): item is string => typeof item === "string")
      .map((item) => JSON.parse(item) as { type: string; message?: { text: string }; live?: { live: boolean } });
  }
}

describe("RoomManager", () => {
  it("lets a host go live and fans audio out to listeners", () => {
    const rooms = new RoomManager(ClubStore.ephemeral());
    const host = new FakeClient("host-1", "Danny", "host", "northbridge-magpies");
    const listener = new FakeClient("ear-1", "Jess", "listener", "northbridge-magpies");

    expect(rooms.join(host).ok).toBe(true);
    expect(rooms.join(listener).ok).toBe(true);

    const show = rooms.startShow("host-1", "Round 18", "Magpies by 11");
    expect("error" in show).toBe(false);
    if ("error" in show) throw new Error(show.error);
    expect(show.status).toBe("live");
    expect(rooms.liveState("northbridge-magpies").live).toBe(true);

    rooms.relayAudio("host-1", Buffer.from([1, 2, 3, 4]));
    expect(listener.sent.some((item) => Buffer.isBuffer(item))).toBe(true);
    expect(host.sent.some((item) => Buffer.isBuffer(item))).toBe(false);
  });

  it("lets a second host take the studio with the same PIN", () => {
    const rooms = new RoomManager(ClubStore.ephemeral());
    const host = new FakeClient("host-1", "Danny", "host", "docklands-rugby");
    const interloper = new FakeClient("host-2", "Tom", "host", "docklands-rugby");
    rooms.join(host);
    rooms.startShow("host-1", "First take", "kickoff");
    const second = rooms.join(interloper);
    expect(second.ok).toBe(true);
    expect(rooms.liveState("docklands-rugby").live).toBe(false);
    const stolen = rooms.startShow("host-1", "Nope", "");
    expect("error" in stolen).toBe(true);
    const show = rooms.startShow("host-2", "Second take", "reset");
    expect("error" in show).toBe(false);

    const listener = new FakeClient("ear-1", "Maya", "listener", "docklands-rugby");
    rooms.join(listener);
    for (let i = 0; i < 4; i += 1) {
      const result = rooms.chat("ear-1", `try ${i}`);
      expect("error" in result).toBe(false);
    }
    const limited = rooms.chat("ear-1", "too much");
    expect("error" in limited).toBe(true);
  });

  it("ends the show when the host leaves", () => {
    const rooms = new RoomManager(ClubStore.ephemeral());
    const host = new FakeClient("host-1", "Priya", "host", "harbour-city-cc");
    rooms.join(host);
    rooms.startShow("host-1", "Day two", "3/84");
    rooms.leave("host-1");
    expect(rooms.liveState("harbour-city-cc").live).toBe(false);
  });
});
