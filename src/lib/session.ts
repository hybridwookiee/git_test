const KEY = "clubcast.session.v1";

export interface Session {
  userId: string;
  name: string;
  pins: Record<string, string>;
}

function randomId(): string {
  return crypto.randomUUID();
}

export function readSession(): Session {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Session;
      if (parsed.userId) {
        return { userId: parsed.userId, name: parsed.name ?? "", pins: parsed.pins ?? {} };
      }
    }
  } catch {
    /* ignore */
  }
  const session: Session = { userId: randomId(), name: "", pins: {} };
  writeSession(session);
  return session;
}

export function writeSession(session: Session): void {
  localStorage.setItem(KEY, JSON.stringify(session));
}

export function setDisplayName(name: string): Session {
  const session = readSession();
  session.name = name.trim().slice(0, 32);
  writeSession(session);
  return session;
}

export function rememberPin(slug: string, pin: string): Session {
  const session = readSession();
  session.pins[slug] = pin;
  writeSession(session);
  return session;
}
