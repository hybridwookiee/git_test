import { FormEvent, useState } from "react";
import { setDisplayName } from "../lib/session";

export function NameGate({
  open,
  onClose,
  title = "Who's calling?",
}: {
  open: boolean;
  onClose: (name: string) => void;
  title?: string;
}) {
  const [name, setName] = useState("");
  if (!open) return null;

  function submit(event: FormEvent) {
    event.preventDefault();
    const next = name.trim();
    if (!next) return;
    setDisplayName(next);
    onClose(next);
  }

  return (
    <div className="fixed inset-0 z-50 grid place-items-end bg-ink/70 p-4 sm:place-items-center">
      <form
        onSubmit={submit}
        className="w-full max-w-md rounded-3xl border border-line bg-navy p-5 shadow-glow"
      >
        <p className="text-[11px] uppercase tracking-[0.22em] text-amber">Clubcast</p>
        <h2 className="display mt-1 text-4xl">{title}</h2>
        <p className="mt-2 text-sm text-mist/80">
          Members hear your name in the sideline chat. Use the name the club already knows.
        </p>
        <input
          autoFocus
          value={name}
          onChange={(event) => setName(event.target.value)}
          maxLength={32}
          placeholder="e.g. Danny Crowe"
          className="mt-4 h-12 w-full rounded-2xl border border-line bg-ink px-4 outline-none ring-amber/40 focus:ring-2"
        />
        <button
          type="submit"
          className="mt-4 h-12 w-full rounded-2xl bg-amber font-semibold text-ink"
        >
          Continue
        </button>
      </form>
    </div>
  );
}
