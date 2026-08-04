export type GripType = 'overhand' | 'underhand' | 'mixed' | 'neutral'

export type HangRecord = {
  id: string
  durationMs: number
  targetMs: number
  grip: GripType
  completedAt: string
  reachedTarget: boolean
  isPersonalBest: boolean
}

export type AppStats = {
  personalBestMs: number
  currentGoalMs: number
  goalHits: number
  totalHangTimeMs: number
  totalHangs: number
  streakDays: number
  lastHangDate: string | null
}

export type TimerPhase = 'idle' | 'ready' | 'hanging' | 'rest' | 'complete'

export type ViewId = 'hang' | 'path' | 'log'

export const GRIP_LABELS: Record<GripType, string> = {
  overhand: 'Overhand',
  underhand: 'Underhand',
  mixed: 'Mixed',
  neutral: 'Neutral',
}

/** Progressive deadhang milestones in seconds */
export const MILESTONES_SEC = [10, 15, 20, 30, 45, 60, 75, 90, 120, 150, 180] as const

export const GOAL_HITS_TO_ADVANCE = 3

export const DEFAULT_STATS: AppStats = {
  personalBestMs: 0,
  currentGoalMs: MILESTONES_SEC[0] * 1000,
  goalHits: 0,
  totalHangTimeMs: 0,
  totalHangs: 0,
  streakDays: 0,
  lastHangDate: null,
}
