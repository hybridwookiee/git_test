import { FormEvent, useMemo, useState, type ReactNode } from "react";
import { Link, useNavigate } from "react-router-dom";
import { createClub } from "../lib/api";
import { rememberPin } from "../lib/session";
import type { Sport } from "../lib/types";

const SPORTS: Sport[] = [
  "AFL",
  "Cricket",
  "Rugby",
  "Netball",
  "Football",
  "Basketball",
  "Hockey",
  "Other",
];

const PALETTES = [
  { name: "Magpie", primary: "#1A1A1A", secondary: "#F4F1EA" },
  { name: "Harbour", primary: "#0B3D91", secondary: "#D4A017" },
  { name: "Riverside", primary: "#C81E4A", secondary: "#F6D0DC" },
  { name: "Docklands", primary: "#163A2A", secondary: "#E7C36A" },
  { name: "Maroon", primary: "#5C1320", secondary: "#E8D5A3" },
  { name: "Sky", primary: "#123A52", secondary: "#8EC8E3" },
];

export function CreateClubPage() {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [stationName, setStationName] = useState("");
  const [sport, setSport] = useState<Sport>("AFL");
  const [hometown, setHometown] = useState("");
  const [tagline, setTagline] = useState("");
  const [description, setDescription] = useState("");
  const [palette, setPalette] = useState(PALETTES[3]);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [createdPin, setCreatedPin] = useState<string | null>(null);
  const [createdSlug, setCreatedSlug] = useState<string | null>(null);

  const previewName = useMemo(
    () => stationName.trim() || (name.trim() ? `${name.trim()} Radio` : "Your station"),
    [name, stationName],
  );

  async function submit(event: FormEvent) {
    event.preventDefault();
    setBusy(true);
    setError(null);
    try {
      const result = await createClub({
        name,
        stationName,
        sport,
        hometown,
        tagline,
        description,
        primary: palette.primary,
        secondary: palette.secondary,
      });
      rememberPin(result.club.slug, result.hostPin);
      setCreatedPin(result.hostPin);
      setCreatedSlug(result.club.slug);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not create the station.");
    } finally {
      setBusy(false);
    }
  }

  if (createdPin && createdSlug) {
    return (
      <div className="mx-auto max-w-lg px-4 py-16 text-center">
        <p className="text-[11px] uppercase tracking-[0.22em] text-amber">You're on the dial</p>
        <h1 className="display mt-2 text-6xl">{previewName}</h1>
        <p className="mt-4 text-mist/80">
          Guard this studio PIN. It's what lets a presenter go live from their phone.
        </p>
        <p className="mt-6 font-mono text-5xl tracking-[0.3em] text-amber">{createdPin}</p>
        <div className="mt-8 flex justify-center gap-3">
          <Link
            to={`/clubs/${createdSlug}`}
            className="rounded-full bg-amber px-5 py-3 font-semibold text-ink"
          >
            Open station
          </Link>
          <button
            type="button"
            onClick={() => navigate(`/clubs/${createdSlug}/studio`)}
            className="rounded-full border border-line px-5 py-3"
          >
            Go to studio
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-10">
      <p className="text-[11px] uppercase tracking-[0.22em] text-amber">New club frequency</p>
      <h1 className="display text-6xl">Start a station</h1>
      <p className="mt-2 text-mist/80">
        Name the club, pick the colours, and Clubcast will mint a station and a four-digit studio PIN.
      </p>
      <form onSubmit={submit} className="mt-8 space-y-4">
        <Field label="Club name">
          <input required value={name} onChange={(event) => setName(event.target.value)} className={inputClass} />
        </Field>
        <Field label="Station name">
          <input
            value={stationName}
            onChange={(event) => setStationName(event.target.value)}
            placeholder={previewName}
            className={inputClass}
          />
        </Field>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Sport">
            <select
              value={sport}
              onChange={(event) => setSport(event.target.value as Sport)}
              className={inputClass}
            >
              {SPORTS.map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
          </Field>
          <Field label="Hometown">
            <input
              required
              value={hometown}
              onChange={(event) => setHometown(event.target.value)}
              className={inputClass}
            />
          </Field>
        </div>
        <Field label="Tagline">
          <input value={tagline} onChange={(event) => setTagline(event.target.value)} className={inputClass} />
        </Field>
        <Field label="About the station">
          <textarea
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            rows={4}
            className={`${inputClass} h-auto py-3`}
          />
        </Field>
        <fieldset>
          <legend className="mb-2 text-sm text-mist/70">Club colours</legend>
          <div className="flex flex-wrap gap-2">
            {PALETTES.map((item) => (
              <button
                key={item.name}
                type="button"
                onClick={() => setPalette(item)}
                className={`flex items-center gap-2 rounded-full border px-3 py-1.5 text-sm ${
                  palette.name === item.name ? "border-amber" : "border-line"
                }`}
              >
                <span
                  className="h-4 w-4 rounded-full"
                  style={{ background: `linear-gradient(135deg, ${item.primary}, ${item.secondary})` }}
                />
                {item.name}
              </button>
            ))}
          </div>
        </fieldset>
        {error ? <p className="text-sm text-live">{error}</p> : null}
        <button
          type="submit"
          disabled={busy}
          className="h-12 w-full rounded-2xl bg-amber font-semibold text-ink disabled:opacity-50"
        >
          {busy ? "Minting frequency…" : "Create station"}
        </button>
      </form>
    </div>
  );
}

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1 block text-sm text-mist/70">{label}</span>
      {children}
    </label>
  );
}

const inputClass =
  "h-12 w-full rounded-2xl border border-line bg-panel px-4 outline-none ring-amber/40 focus:ring-2";
