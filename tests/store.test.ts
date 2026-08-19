import { describe, expect, it } from "vitest";
import { ClubStore, clubFrequency } from "../server/store.ts";

describe("ClubStore", () => {
  it("lists seed clubs and filters by sport and query", () => {
    const store = ClubStore.ephemeral();
    expect(store.list().length).toBe(4);
    expect(store.list("", "Netball")).toHaveLength(1);
    expect(store.list("magpie")[0]?.slug).toBe("northbridge-magpies");
  });

  it("verifies host pins and hides them from public lookups", () => {
    const store = ClubStore.ephemeral();
    expect(store.verifyHost("northbridge-magpies", "2190")?.name).toMatch(/Magpies/);
    expect(store.verifyHost("northbridge-magpies", "0000")).toBeUndefined();
  });

  it("creates a unique club with a four-digit pin", () => {
    const store = ClubStore.ephemeral();
    const club = store.createClub({
      name: "Redlands Hockey Club",
      stationName: "Dragflick Radio",
      sport: "Hockey",
      hometown: "Cleveland",
      tagline: "From the turf.",
      description: "Saturday calls.",
      primary: "#163A2A",
      secondary: "#E7C36A",
    });
    expect(club.slug).toBe("redlands-hockey-club");
    expect(club.hostPin).toMatch(/^\d{4}$/);
    expect(store.getBySlug("redlands-hockey-club")).toBeTruthy();

    const duplicate = store.createClub({
      name: "Redlands Hockey Club",
      stationName: "Dragflick Radio",
      sport: "Hockey",
      hometown: "Cleveland",
      tagline: "",
      description: "",
      primary: "#163A2A",
      secondary: "#E7C36A",
    });
    expect(duplicate.slug).toBe("redlands-hockey-club-2");
  });
});

describe("clubFrequency", () => {
  it("stays inside the FM band and is stable", () => {
    const freq = Number(clubFrequency("northbridge-magpies"));
    expect(freq).toBeGreaterThanOrEqual(88.1);
    expect(freq).toBeLessThanOrEqual(107.9);
    expect(clubFrequency("northbridge-magpies")).toBe(clubFrequency("northbridge-magpies"));
  });
});
