import { randomBytes, randomUUID } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import type { Club, Show, Sport } from "./types.ts";

const DATA_DIR = path.resolve(process.cwd(), "data");
const CLUBS_FILE = path.join(DATA_DIR, "clubs.json");

function slugify(value: string): string {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")
    .slice(0, 48);
}

function pin(): string {
  return String((randomBytes(2).readUInt16BE(0) % 9000) + 1000);
}

export function clubFrequency(slug: string): string {
  let hash = 0;
  for (const char of slug) {
    hash = (hash * 33 + char.charCodeAt(0)) >>> 0;
  }
  const freq = 88.1 + (hash % 99) * 0.2;
  return freq.toFixed(1);
}

const SEED_CLUBS: Club[] = [
  {
    id: "club_magpies",
    slug: "northbridge-magpies",
    name: "Northbridge Magpies AFC",
    stationName: "Magpie Radio",
    sport: "AFL",
    hometown: "Northbridge",
    tagline: "Black, white, and live from the outer.",
    description:
      "Match-day call from the hill, Thursday preview nights, and the post-siren wash-up from the rooms. The Magpies' voice travels further than the boundary line.",
    primary: "#1A1A1A",
    secondary: "#F4F1EA",
    hostPin: "2190",
    memberCount: 412,
    createdAt: "2024-03-12T00:00:00.000Z",
  },
  {
    id: "club_harbour",
    slug: "harbour-city-cc",
    name: "Harbour City Cricket Club",
    stationName: "The Long Room",
    sport: "Cricket",
    hometown: "Woolloomooloo",
    tagline: "Tea, swing, and five-hour companionship.",
    description:
      "Grade cricket called ball by ball, plus Thursday nets chatter and Sunday social over collars. Built for members who can't make every session.",
    primary: "#0B3D91",
    secondary: "#D4A017",
    hostPin: "1864",
    memberCount: 268,
    createdAt: "2024-11-02T00:00:00.000Z",
  },
  {
    id: "club_riverside",
    slug: "riverside-netball",
    name: "Riverside Netball Club",
    stationName: "Goal Circle Live",
    sport: "Netball",
    hometown: "Parramatta",
    tagline: "Centre pass to the last whistle.",
    description:
      "Saturday court-side radio for every grade, from 12s to opens. Parents in the car park, players on the bench, and the club that never stops talking.",
    primary: "#C81E4A",
    secondary: "#F6D0DC",
    hostPin: "7744",
    memberCount: 531,
    createdAt: "2025-02-18T00:00:00.000Z",
  },
  {
    id: "club_docklands",
    slug: "docklands-rugby",
    name: "Docklands Rugby Club",
    stationName: "Scrumcast",
    sport: "Rugby",
    hometown: "Port Melbourne",
    tagline: "Front row audio. No filter.",
    description:
      "Premiership calls, club-room interviews, and the odd midweek coach's show. If you can hear the tackle, you're close enough.",
    primary: "#163A2A",
    secondary: "#E7C36A",
    hostPin: "3318",
    memberCount: 194,
    createdAt: "2025-06-09T00:00:00.000Z",
  },
];

const SEED_SHOWS: Show[] = [
  {
    id: "show_magpies_1",
    clubId: "club_magpies",
    title: "Round 18 vs Harbour Roos — live call",
    hostName: "Danny Crowe",
    notes: "Q3 underway. Magpies by 11. Wind to the scoreboard end.",
    status: "scheduled",
    scheduledAt: "2026-08-22T04:10:00.000Z",
    listenerPeak: 0,
  },
  {
    id: "show_magpies_2",
    clubId: "club_magpies",
    title: "Thursday Night Preview",
    hostName: "Jess Hart",
    notes: "Selection, injuries, and the run-home.",
    status: "scheduled",
    scheduledAt: "2026-08-20T09:00:00.000Z",
    listenerPeak: 0,
  },
  {
    id: "show_harbour_1",
    clubId: "club_harbour",
    title: "First Grade vs Easts — day two",
    hostName: "Priya Nair",
    notes: "Harbour 3/84 chasing 261. New ball due after drinks.",
    status: "scheduled",
    scheduledAt: "2026-08-23T00:00:00.000Z",
    listenerPeak: 0,
  },
  {
    id: "show_riverside_1",
    clubId: "club_riverside",
    title: "Opens Grand Final call",
    hostName: "Maya Bell",
    notes: "Centre pass at 1:15pm. Court 1.",
    status: "scheduled",
    scheduledAt: "2026-08-22T03:15:00.000Z",
    listenerPeak: 0,
  },
  {
    id: "show_docklands_1",
    clubId: "club_docklands",
    title: "Colts & Seniors double-header",
    hostName: "Tom Reilly",
    notes: "Colts 11am, seniors 1:15pm. Scrumcast from the far hill.",
    status: "scheduled",
    scheduledAt: "2026-08-22T01:00:00.000Z",
    listenerPeak: 0,
  },
];

export interface CreateClubInput {
  name: string;
  stationName: string;
  sport: Sport;
  hometown: string;
  tagline: string;
  description: string;
  primary: string;
  secondary: string;
}

export class ClubStore {
  clubs: Club[];
  shows: Show[];

  constructor(
    clubs: Club[] = SEED_CLUBS,
    shows: Show[] = SEED_SHOWS,
    private persistToDisk = true,
  ) {
    this.clubs = clubs.map((club) => ({ ...club }));
    this.shows = shows.map((show) => ({ ...show }));
  }

  static ephemeral(): ClubStore {
    return new ClubStore(SEED_CLUBS, SEED_SHOWS, false);
  }

  static load(): ClubStore {
    if (!existsSync(CLUBS_FILE)) {
      return new ClubStore();
    }
    try {
      const parsed = JSON.parse(readFileSync(CLUBS_FILE, "utf8")) as {
        clubs?: Club[];
        shows?: Show[];
      };
      const extraClubs = (parsed.clubs ?? []).filter(
        (club) => !SEED_CLUBS.some((seed) => seed.slug === club.slug),
      );
      const extraShows = (parsed.shows ?? []).filter(
        (show) => !SEED_SHOWS.some((seed) => seed.id === show.id),
      );
      return new ClubStore([...SEED_CLUBS, ...extraClubs], [...SEED_SHOWS, ...extraShows]);
    } catch {
      return new ClubStore();
    }
  }

  persist(): void {
    if (!this.persistToDisk) return;
    mkdirSync(DATA_DIR, { recursive: true });
    const extras = {
      clubs: this.clubs.filter((club) => !club.id.startsWith("club_")),
      shows: this.shows.filter((show) => !show.id.startsWith("show_")),
    };
    writeFileSync(CLUBS_FILE, JSON.stringify(extras, null, 2));
  }

  list(query = "", sport?: Sport): Club[] {
    const needle = query.trim().toLowerCase();
    return this.clubs.filter((club) => {
      const matchesSport = !sport || club.sport === sport;
      const matchesQuery =
        !needle ||
        `${club.name} ${club.stationName} ${club.hometown} ${club.sport}`
          .toLowerCase()
          .includes(needle);
      return matchesSport && matchesQuery;
    });
  }

  getBySlug(slug: string): Club | undefined {
    return this.clubs.find((club) => club.slug === slug);
  }

  showsFor(clubId: string): Show[] {
    return this.shows
      .filter((show) => show.clubId === clubId)
      .sort((a, b) => (a.scheduledAt ?? a.startedAt ?? "").localeCompare(b.scheduledAt ?? b.startedAt ?? ""));
  }

  verifyHost(slug: string, pinCode: string): Club | undefined {
    const club = this.getBySlug(slug);
    if (!club) return undefined;
    if (club.hostPin !== pinCode.trim()) return undefined;
    return club;
  }

  createClub(input: CreateClubInput): Club {
    const base = slugify(input.name) || `club-${randomUUID().slice(0, 6)}`;
    let slug = base;
    let n = 2;
    while (this.getBySlug(slug)) {
      slug = `${base}-${n}`;
      n += 1;
    }
    const club: Club = {
      id: randomUUID(),
      slug,
      name: input.name.trim(),
      stationName: input.stationName.trim() || `${input.name.trim()} Radio`,
      sport: input.sport,
      hometown: input.hometown.trim(),
      tagline: input.tagline.trim() || "Live from the sideline.",
      description: input.description.trim(),
      primary: input.primary,
      secondary: input.secondary,
      hostPin: pin(),
      memberCount: 1,
      createdAt: new Date().toISOString(),
    };
    this.clubs.unshift(club);
    this.persist();
    return club;
  }

  bumpMembers(slug: string): void {
    const club = this.getBySlug(slug);
    if (!club) return;
    club.memberCount += 1;
  }

  addShow(show: Show): Show {
    this.shows.push(show);
    return show;
  }

  endShow(id: string): void {
    const show = this.shows.find((item) => item.id === id);
    if (!show) return;
    show.status = "ended";
    show.endedAt = new Date().toISOString();
  }
}

export const SPORTS: Sport[] = [
  "AFL",
  "Cricket",
  "Rugby",
  "Netball",
  "Football",
  "Basketball",
  "Hockey",
  "Other",
];
