import { applyHangResult, computeStreak, nextMilestoneMs } from './progress'
import { DEFAULT_STATS, GOAL_HITS_TO_ADVANCE } from './types'

function assert(condition: boolean, message: string) {
  if (!condition) throw new Error(message)
}

const base = { ...DEFAULT_STATS, currentGoalMs: 10_000 }

{
  const { stats, record } = applyHangResult(base, 12_500, 'overhand')
  assert(record.reachedTarget, 'should mark goal hit')
  assert(stats.goalHits === 1, 'goalHits should increment')
  assert(stats.personalBestMs === 12_500, 'should set PB')
  assert(record.isPersonalBest, 'first hang is PB')
}

{
  let stats = { ...base, goalHits: GOAL_HITS_TO_ADVANCE - 1, personalBestMs: 12_000 }
  const result = applyHangResult(stats, 11_000, 'mixed')
  assert(result.stats.currentGoalMs === 15_000, 'should advance to next milestone')
  assert(result.stats.goalHits === 0, 'hits reset after advance')
}

{
  assert(nextMilestoneMs(180_000) === null, 'final milestone has no next')
  assert(computeStreak(null, 0) === 1, 'first hang starts streak')
  assert(computeStreak('2099-01-01', 5, '2099-01-01') === 5, 'same day keeps streak')
  assert(computeStreak('2099-01-01', 5, '2099-01-02') === 6, 'next day increments')
  assert(computeStreak('2099-01-01', 5, '2099-01-04') === 1, 'gap resets streak')
}

console.log('progress.test.ts: all assertions passed')
