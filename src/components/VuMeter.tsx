export function VuMeter({ levels, live = true }: { levels: number[]; live?: boolean }) {
  const bars = levels.length ? levels : Array(12).fill(0.08);
  return (
    <div className="flex h-16 items-end justify-center gap-1">
      {bars.map((level, index) => {
        const height = Math.max(0.08, live ? level : 0.08);
        const hot = height > 0.78;
        return (
          <span
            key={index}
            className="vu-bar w-1.5 rounded-full"
            style={{
              height: "100%",
              transform: `scaleY(${height})`,
              background: hot ? "#FF3B30" : height > 0.45 ? "#F0B429" : "#7DCEA0",
            }}
          />
        );
      })}
    </div>
  );
}
