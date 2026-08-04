import { formatCompact, formatDuration, milestoneIndex, progressPercent } from '../lib/progress'
import { GOAL_HITS_TO_ADVANCE, MILESTONES_SEC, type AppStats } from '../lib/types'

type Props = {
  stats: AppStats
}

export function PathView({ stats }: Props) {
  const currentIdx = milestoneIndex(stats.currentGoalMs)
  const percent = progressPercent(stats)

  return (
    <section className="path-stage" aria-label="Progress path">
      <header className="section-head">
        <p className="eyebrow">The path</p>
        <h2>Climb the hang ladder</h2>
        <p className="section-sub">
          Hit your current goal {GOAL_HITS_TO_ADVANCE} times to unlock the next hold. No shortcuts — just longer
          hangs.
        </p>
      </header>

      <div className="path-summary">
        <div>
          <span className="stat-label">Current goal</span>
          <strong className="stat-value">{formatDuration(stats.currentGoalMs)}</strong>
        </div>
        <div>
          <span className="stat-label">Hits this rung</span>
          <strong className="stat-value">
            {stats.goalHits}/{GOAL_HITS_TO_ADVANCE}
          </strong>
        </div>
        <div>
          <span className="stat-label">Path complete</span>
          <strong className="stat-value">{percent}%</strong>
        </div>
      </div>

      <ol className="ladder">
        {MILESTONES_SEC.map((sec, idx) => {
          const ms = sec * 1000
          const state =
            idx < currentIdx ? 'cleared' : idx === currentIdx ? 'current' : 'locked'
          return (
            <li key={sec} className={`rung ${state}`}>
              <span className="rung-mark" aria-hidden="true" />
              <div className="rung-body">
                <strong>{formatCompact(ms)}</strong>
                <span>
                  {state === 'cleared'
                    ? 'Cleared'
                    : state === 'current'
                      ? `${GOAL_HITS_TO_ADVANCE - stats.goalHits} hit${GOAL_HITS_TO_ADVANCE - stats.goalHits === 1 ? '' : 's'} to advance`
                      : 'Locked'}
                </span>
              </div>
            </li>
          )
        })}
      </ol>

      <div className="path-footer-stats">
        <p>
          <span>Total hang time</span>
          <strong>{formatCompact(stats.totalHangTimeMs)}</strong>
        </p>
        <p>
          <span>Sessions logged</span>
          <strong>{stats.totalHangs}</strong>
        </p>
        <p>
          <span>Day streak</span>
          <strong>{stats.streakDays}</strong>
        </p>
      </div>
    </section>
  )
}
