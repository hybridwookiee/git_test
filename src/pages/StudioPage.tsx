import { FormEvent, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ChatPanel } from "../components/ChatPanel";
import { ClubCrest } from "../components/ClubCrest";
import { LiveBadge } from "../components/LiveBadge";
import { NameGate } from "../components/NameGate";
import { VuMeter } from "../components/VuMeter";
import { unlockStudio } from "../lib/api";
import { plural } from "../lib/format";
import { readSession, rememberPin } from "../lib/session";
import { useStation } from "../lib/useStation";

export function StudioPage() {
  const { slug = "" } = useParams();
  const session = useMemo(() => readSession(), []);
  const savedPin = session.pins[slug] ?? "";
  const [name, setName] = useState(session.name);
  const [pin, setPin] = useState(savedPin);
  const [unlocked, setUnlocked] = useState(Boolean(savedPin));
  const [title, setTitle] = useState("");
  const [notes, setNotes] = useState("");
  const [gate, setGate] = useState(!session.name);
  const [pinError, setPinError] = useState<string | null>(null);

  const station = useStation({
    slug,
    role: "host",
    name,
    pin,
    autoConnect: unlocked && Boolean(name) && !gate,
  });

  const onAir = Boolean(station.live?.live);

  async function unlock(event: FormEvent) {
    event.preventDefault();
    setPinError(null);
    try {
      await unlockStudio(slug, pin);
      rememberPin(slug, pin);
      setUnlocked(true);
    } catch (err) {
      setPinError(err instanceof Error ? err.message : "Could not open the studio.");
    }
  }

  if (gate) {
    return <NameGate open title="Studio name" onClose={(value) => { setName(value); setGate(false); }} />;
  }

  if (!unlocked) {
    return (
      <div className="mx-auto max-w-md px-4 py-16">
        <p className="text-[11px] uppercase tracking-[0.22em] text-amber">Presenter access</p>
        <h1 className="display text-5xl">Studio PIN</h1>
        <p className="mt-2 text-sm text-mist/75">
          Demo clubs: Magpies 2190 · Harbour 1864 · Riverside 7744 · Docklands 3318
        </p>
        <form onSubmit={unlock} className="mt-6 space-y-3">
          <input
            value={pin}
            onChange={(event) => setPin(event.target.value)}
            inputMode="numeric"
            maxLength={4}
            placeholder="••••"
            className="h-14 w-full rounded-2xl border border-line bg-panel px-4 text-center font-mono text-3xl tracking-[0.4em] outline-none ring-amber/40 focus:ring-2"
          />
          {pinError ? <p className="text-sm text-live">{pinError}</p> : null}
          <button type="submit" className="h-12 w-full rounded-2xl bg-amber font-semibold text-ink">
            Unlock studio
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="mx-auto grid max-w-5xl gap-4 px-4 py-6 lg:grid-cols-[1.15fr_0.85fr] lg:items-stretch">
      <section className="rounded-[1.8rem] border border-line bg-panel/80 p-5">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            {station.club ? <ClubCrest club={station.club} /> : null}
            <div>
              <LiveBadge live={onAir} />
              <h1 className="display text-4xl leading-none">
                {station.club?.stationName ?? "Studio"}
              </h1>
            </div>
          </div>
          <Link to={`/clubs/${slug}`} className="text-sm text-mist/70">
            Station
          </Link>
        </div>

        <div className="mt-6 rounded-2xl bg-ink px-4 py-5">
          <VuMeter levels={station.levels} live={station.status === "live"} />
          <p className="mt-3 text-center font-mono text-xs uppercase tracking-[0.2em] text-mist/50">
            {station.status === "connecting"
              ? "Opening the fader"
              : station.muted
                ? "Mic muted"
                : "Mic live to the room"}
          </p>
        </div>

        {station.error ? <p className="mt-3 text-sm text-live">{station.error}</p> : null}

        <label className="mt-5 block text-sm text-mist/70">
          Show title
          <input
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            placeholder="Round 18 live call"
            className="mt-1 h-12 w-full rounded-2xl border border-line bg-navy px-4 outline-none ring-amber/40 focus:ring-2"
          />
        </label>
        <label className="mt-3 block text-sm text-mist/70">
          Scoreline / notes
          <textarea
            value={notes}
            onChange={(event) => {
              setNotes(event.target.value);
              if (onAir) station.updateNotes(event.target.value);
            }}
            rows={3}
            placeholder="Q3, Magpies by 11, wind to the scoreboard end"
            className="mt-1 w-full rounded-2xl border border-line bg-navy px-4 py-3 outline-none ring-amber/40 focus:ring-2"
          />
        </label>

        <div className="mt-5 flex flex-wrap gap-3">
          {onAir ? (
            <button
              type="button"
              onClick={station.endShow}
              className="h-12 flex-1 rounded-2xl bg-live font-semibold text-paper shadow-live"
            >
              End show
            </button>
          ) : (
            <button
              type="button"
              onClick={() => station.goLive(title, notes)}
              disabled={station.status !== "live"}
              className="h-12 flex-1 rounded-2xl bg-live font-semibold text-paper shadow-live disabled:opacity-40"
            >
              Go live
            </button>
          )}
          <button
            type="button"
            onClick={() => station.setMuted(!station.muted)}
            className="h-12 rounded-2xl border border-line px-4"
          >
            {station.muted ? "Unmute" : "Mute"}
          </button>
        </div>
        <p className="mt-4 text-sm text-mist/60">
          {plural(station.live?.listenerCount ?? 0, "listener")} locked on
        </p>
      </section>

      <section className="flex min-h-[28rem] flex-col">
        <h2 className="display text-3xl">Sideline</h2>
        <div className="mt-2 flex min-h-0 flex-1">
          <ChatPanel
            messages={station.chat}
            onSend={station.sendChat}
            disabled={station.status !== "live"}
          />
        </div>
      </section>
    </div>
  );
}
