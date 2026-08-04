import {
  GOAL_HITS_TO_ADVANCE,
  MILESTONES_SEC,
  type AppStats,
  type GripType,
  type HangRecord,
} from './types'

export function formatDuration(ms: number): string {
  const totalSec = Math.max(0, Math.floor(ms / 1000))
  const minutes = Math.floor(totalSec / 60)
  const seconds = totalSec % 60
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`
}

export function formatDurationPrecise(ms: number): string {
  const totalSec = Math.max(0, Math.floor(ms / 1000))
  const minutes = Math.floor(totalSec / 60)
  const seconds = totalSec % 60
  const tenths = Math.floor((ms % 1000) / 100)
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}.${tenths}`
}

export function formatCompact(ms: number): string {
  const totalSec = Math.max(0, Math.round(ms / 1000))
  if (totalSec < 60) return `${totalSec}s`
  const minutes = Math.floor(totalSec / 60)
  const seconds = totalSec % 60
  return seconds === 0 ? `${minutes}m` : `${minutes}m ${seconds}s`
}

export function dateKey(date = new Date()): string {
  return date.toISOString().slice(0, 10)
}

export function nextMilestoneMs(currentGoalMs: number): number | null {
  const currentSec = Math.round(currentGoalMs / 1000)
  const next = MILESTONES_SEC.find((s) => s > currentSec)
  return next == null ? null : next * 1000
}

export function milestoneIndex(goalMs: number): number {
  const sec = Math.round(goalMs / 1000)
  const idx = MILESTONES_SEC.findIndex((s) => s === sec)
  return idx === -1 ? 0 : idx
}

export function computeStreak(lastHangDate: string | null, previousStreak: number, today = dateKey()): number {
  if (!lastHangDate) return 1
  if (lastHangDate === today) return Math.max(1, previousStreak)

  const last = new Date(`${lastHangDate}T12:00:00`)
  const now = new Date(`${today}T12:00:00`)
  const diffDays = Math.round((now.getTime() - last.getTime()) / 86_400_000)

  if (diffDays === 1) return previousStreak + 1
  return 1
}

export function applyHangResult(
  stats: AppStats,
  durationMs: number,
  grip: GripType,
): { stats: AppStats; record: HangRecord } {
  const reachedTarget = durationMs >= stats.currentGoalMs
  const isPersonalBest = durationMs > stats.personalBestMs
  const today = dateKey()
  const streakDays = computeStreak(stats.lastHangDate, stats.streakDays, today)

  let goalHits = stats.goalHits
  let currentGoalMs = stats.currentGoalMs

  if (reachedTarget) {
    goalHits += 1
    if (goalHits >= GOAL_HITS_TO_ADVANCE) {
      const next = nextMilestoneMs(currentGoalMs)
      if (next != null) {
        currentGoalMs = next
        goalHits = 0
      }
    }
  }

  const nextStats: AppStats = {
    personalBestMs: Math.max(stats.personalBestMs, durationMs),
    currentGoalMs,
    goalHits,
    totalHangTimeMs: stats.totalHangTimeMs + durationMs,
    totalHangs: stats.totalHangs + 1,
    streakDays,
    lastHangDate: today,
  }

  const record: HangRecord = {
    id: crypto.randomUUID(),
    durationMs,
    targetMs: stats.currentGoalMs,
    grip,
    completedAt: new Date().toISOString(),
    reachedTarget,
    isPersonalBest,
  }

  return { stats: nextStats, record }
}

export function progressPercent(stats: AppStats): number {
  const idx = milestoneIndex(stats.currentGoalMs)
  const base = (idx / (MILESTONES_SEC.length - 1)) * 100
  const within = (stats.goalHits / GOAL_HITS_TO_ADVANCE) * (100 / (MILESTONES_SEC.length - 1))
  return Math.min(100, Math.round(base + within))
}
