export function FrequencyDial({ frequency, live }: { frequency: string; live: boolean }) {
  const rotation = ((Number(frequency) - 88) / 20) * 240 - 120;
  return (
    <div className="relative mx-auto grid h-40 w-40 place-items-center">
      <div className="dial-ring absolute inset-0 rounded-full p-[3px]">
        <div className="h-full w-full rounded-full bg-ink" />
      </div>
      <div
        className="absolute h-16 w-1 origin-bottom rounded-full bg-amber"
        style={{ transform: `translateY(-12px) rotate(${rotation}deg)` }}
      />
      <div className="relative text-center">
        <p className="font-mono text-xs uppercase tracking-[0.22em] text-mist/70">FM</p>
        <p className="display text-5xl leading-none text-paper">{frequency}</p>
        <p className={`text-[10px] uppercase tracking-[0.2em] ${live ? "text-live" : "text-mist/50"}`}>
          {live ? "Locked on" : "Standby"}
        </p>
      </div>
    </div>
  );
}
