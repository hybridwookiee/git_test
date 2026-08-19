import { FormEvent, useEffect, useRef, useState } from "react";
import type { ChatMessage } from "../lib/types";
import { formatClock } from "../lib/format";

export function ChatPanel({
  messages,
  onSend,
  disabled = false,
}: {
  messages: ChatMessage[];
  onSend: (text: string) => void;
  disabled?: boolean;
}) {
  const [text, setText] = useState("");
  const scroller = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scroller.current?.scrollTo({ top: scroller.current.scrollHeight, behavior: "smooth" });
  }, [messages.length]);

  function submit(event: FormEvent) {
    event.preventDefault();
    const next = text.trim();
    if (!next) return;
    onSend(next);
    setText("");
  }

  return (
    <div className="flex min-h-0 flex-1 flex-col rounded-2xl border border-line bg-navy/70">
      <div ref={scroller} className="min-h-0 flex-1 space-y-3 overflow-y-auto px-3 py-3">
        {messages.length === 0 ? (
          <p className="pt-6 text-center text-sm text-mist/60">The sideline is quiet. Open the chat.</p>
        ) : (
          messages.map((message) => (
            <div key={message.id} className={message.kind === "system" ? "text-center" : ""}>
              {message.kind === "system" ? (
                <p className="text-[11px] uppercase tracking-[0.14em] text-amber/80">{message.text}</p>
              ) : (
                <div>
                  <div className="flex items-baseline justify-between gap-3">
                    <span className="text-sm font-semibold text-paper">{message.author}</span>
                    <span className="font-mono text-[10px] text-mist/50">{formatClock(message.at)}</span>
                  </div>
                  <p className="text-sm text-mist">{message.text}</p>
                </div>
              )}
            </div>
          ))
        )}
      </div>
      <form onSubmit={submit} className="flex gap-2 border-t border-line p-2">
        <input
          value={text}
          onChange={(event) => setText(event.target.value)}
          disabled={disabled}
          maxLength={200}
          placeholder={disabled ? "Tune in to comment" : "Call it from the cheap seats"}
          className="h-11 flex-1 rounded-xl border border-line bg-ink px-3 text-sm outline-none ring-amber/40 placeholder:text-mist/40 focus:ring-2"
        />
        <button
          type="submit"
          disabled={disabled || !text.trim()}
          className="h-11 rounded-xl bg-amber px-3 text-sm font-semibold text-ink disabled:opacity-40"
        >
          Send
        </button>
      </form>
    </div>
  );
}
