import { useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ChatPanel } from "../components/ChatPanel";
import { FrequencyDial } from "../components/FrequencyDial";
import { LiveBadge } from "../components/LiveBadge";
import { NameGate } from "../components/NameGate";
import { VuMeter } from "../components/VuMeter";
import { joinClub } from "../lib/api";
import { plural } from "../lib/format";
import { readSession } from "../lib/session";
import { useStation } from "../lib/useStation";

export function ListenPage() {
  const { slug = "" } = useParams();
  const session = useMemo(() => readSession(), []);
  const [name, setName] = useState(session.name);
  const [gate, setGate] = useState(!session.name);
  const [volume, setVolume] = useState(1);
  const [joined, setJoined] = useState(false);

  const station = useStation({
    slug,
    role: "listener",
    name,
    autoConnect: Boolean(name) && !gate,
  });

  const frequency = station.club?.frequency ?? "00.0";
  const onAir = Boolean(station.live?.live);

  async function markJoined() {
    if (joined) return;
    setJoined(true);
    await joinClub(slug).catch(() => undefined);
  }

  function onVolume(value: number) {
    setVolume(value);
    station.setVolume(value);
  }

  if (gate) {
    return (
      <NameGate
        open
        title="Tune in as"
        onClose={(value) => {
          setName(value);
          setGate(false);
          void markJoined();
        }}
      />
    );
  }

  return (
    <div className="mx-auto grid max-w-5xl gap-4 px-4 py-6 lg:grid-cols-[1.05fr_0.95fr]">
      <section className="rounded-[1.8rem] border border-line bg-panel/80 p-5">
        <div className="flex items-center justify-between">
          <LiveBadge live={onAir} />
          <Link to={`/clubs/${slug}`} className="text-sm text-mist/70">
            Station info
          </Link>
        </div>
        <div className="mt-4">
          <FrequencyDial frequency={frequency} live={onAir} />
        </div>
        <div className="mt-2 text-center">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-amber">
            {station.club?.stationName ?? "Clubcast"}
          </p>
          <h1 className="display text-5xl leading-none">
            {onAir ? station.live?.show?.title ?? "Live" : "Waiting for the call"}
          </h1>
          <p className="mt-2 text-sm text-mist/75">
            {onAir
              ? `${station.live?.show?.hostName ?? "Host"} · ${plural(station.live?.listenerCount ?? 0, "listener")}`
              : "The studio is dark. Stay on this frequency — you'll hear it when they go live."}
          </p>
          {station.live?.show?.notes ? (
            <p className="mt-3 rounded-2xl bg-ink px-4 py-3 text-sm">{station.live.show.notes}</p>
          ) : null}
        </div>

        <div className="mt-6 rounded-2xl bg-ink px-4 py-5">
          <VuMeter levels={station.levels} live={onAir} />
        </div>

        {station.error ? <p className="mt-3 text-sm text-live">{station.error}</p> : null}

        <label className="mt-5 flex items-center gap-3 text-sm text-mist/70">
          Volume
          <input
            type="range"
            min={0}
            max={1}
            step={0.01}
            value={volume}
            onChange={(event) => onVolume(Number(event.target.value))}
            className="w-full accent-amber"
          />
        </label>
        <div className="mt-4 flex gap-3">
          {station.status === "live" ? (
            <button
              type="button"
              onClick={station.disconnect}
              className="h-12 flex-1 rounded-2xl border border-line"
            >
              Sign off
            </button>
          ) : (
            <button
              type="button"
              onClick={() => {
                void markJoined();
                station.connect();
              }}
              className="h-12 flex-1 rounded-2xl bg-amber font-semibold text-ink"
            >
              Tune in
            </button>
          )}
        </div>
      </section>

      <section className="flex min-h-[28rem] flex-col">
        <h2 className="display text-3xl">Sideline chat</h2>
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
