export function formatTime(iso?: string): string {
  if (!iso) return "TBC";
  const date = new Date(iso);
  return new Intl.DateTimeFormat("en-AU", {
    weekday: "short",
    hour: "numeric",
    minute: "2-digit",
  }).format(date);
}

export function formatClock(timestamp: number): string {
  return new Intl.DateTimeFormat("en-AU", {
    hour: "numeric",
    minute: "2-digit",
  }).format(new Date(timestamp));
}

export function initials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (!parts.length) return "CC";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
}

export function clubFrequency(slug: string): string {
  let hash = 0;
  for (const char of slug) {
    hash = (hash * 33 + char.charCodeAt(0)) >>> 0;
  }
  const freq = 88.1 + (hash % 99) * 0.2;
  return freq.toFixed(1);
}

export function plural(count: number, word: string): string {
  return `${count} ${word}${count === 1 ? "" : "s"}`;
}
