import { DEFAULT_STATS, type AppStats, type HangRecord } from './types'

const RECORDS_KEY = 'hang-myself:records'
const STATS_KEY = 'hang-myself:stats'

function safeParse<T>(raw: string | null, fallback: T): T {
  if (!raw) return fallback
  try {
    return JSON.parse(raw) as T
  } catch {
    return fallback
  }
}

export function loadRecords(): HangRecord[] {
  return safeParse<HangRecord[]>(localStorage.getItem(RECORDS_KEY), [])
}

export function saveRecords(records: HangRecord[]): void {
  localStorage.setItem(RECORDS_KEY, JSON.stringify(records))
}

export function loadStats(): AppStats {
  return { ...DEFAULT_STATS, ...safeParse<Partial<AppStats>>(localStorage.getItem(STATS_KEY), {}) }
}

export function saveStats(stats: AppStats): void {
  localStorage.setItem(STATS_KEY, JSON.stringify(stats))
}
