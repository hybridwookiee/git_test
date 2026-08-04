import { formatDuration, formatDurationPrecise } from '../lib/progress'
import { GRIP_LABELS, type AppStats, type HangRecord } from '../lib/types'

type Props = {
  stats: AppStats
  records: HangRecord[]
  onClear: () => void
}

export function LogView({ stats, records, onClear }: Props) {
  return (
    <section className="log-stage" aria-label="Hang log">
      <header className="section-head">
        <p className="eyebrow">The log</p>
        <h2>Every second on the bar</h2>
        <p className="section-sub">
          Personal bests, goal hits, and the trail of hangs that built your grip.
        </p>
      </header>

      <div className="pr-banner">
        <span>Personal best</span>
        <strong>{stats.personalBestMs > 0 ? formatDurationPrecise(stats.personalBestMs) : '—:——.—'}</strong>
      </div>

      {records.length === 0 ? (
        <p className="empty-log">No hangs yet. Start a session and drop when you&apos;re done — it logs itself.</p>
      ) : (
        <ul className="log-list">
          {records.map((record) => {
            const when = new Date(record.completedAt)
            return (
              <li key={record.id} className="log-row">
                <div className="log-main">
                  <strong>{formatDurationPrecise(record.durationMs)}</strong>
                  <span>
                    {GRIP_LABELS[record.grip]} · goal {formatDuration(record.targetMs)}
                  </span>
                </div>
                <div className="log-meta">
                  <time dateTime={record.completedAt}>
                    {when.toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}{' '}
                    {when.toLocaleTimeString(undefined, { hour: 'numeric', minute: '2-digit' })}
                  </time>
                  <span className="log-flags">
                    {record.isPersonalBest ? 'PB' : ''}
                    {record.reachedTarget ? (record.isPersonalBest ? ' · Goal' : 'Goal') : ''}
                  </span>
                </div>
              </li>
            )
          })}
        </ul>
      )}

      {records.length > 0 && (
        <button
          type="button"
          className="ghost-cta danger"
          onClick={() => {
            if (window.confirm('Clear all hang history and reset progress?')) onClear()
          }}
        >
          Reset all data
        </button>
      )}
    </section>
  )
}
