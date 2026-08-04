import { useEffect, useState } from 'react'
import { formatDuration, formatDurationPrecise } from '../lib/progress'
import { GRIP_LABELS, type AppStats, type GripType, type HangRecord } from '../lib/types'
import { useHangTimer } from '../hooks/useHangTimer'

type Props = {
  stats: AppStats
  onLogHang: (durationMs: number, grip: GripType) => HangRecord | null
}

export function TimerView({ stats, onLogHang }: Props) {
  const [grip, setGrip] = useState<GripType>('overhand')
  const [lastRecord, setLastRecord] = useState<HangRecord | null>(null)
  const [pulse, setPulse] = useState(false)

  const timer = useHangTimer({
    targetMs: stats.currentGoalMs,
    onHangComplete: (durationMs) => {
      const record = onLogHang(durationMs, grip)
      setLastRecord(record)
    },
  })

  useEffect(() => {
    if (!timer.reachedTarget) return
    setPulse(true)
    const id = window.setTimeout(() => setPulse(false), 600)
    return () => window.clearTimeout(id)
  }, [timer.reachedTarget])

  const displayMs =
    timer.phase === 'ready'
      ? timer.readyMs
      : timer.phase === 'complete' && lastRecord
        ? lastRecord.durationMs
        : timer.elapsedMs

  const displayLabel =
    timer.phase === 'ready'
      ? 'GET SET'
      : timer.phase === 'hanging'
        ? timer.reachedTarget
          ? 'TARGET HIT — KEEP GOING'
          : 'HANGING'
        : timer.phase === 'complete'
          ? lastRecord?.isPersonalBest
            ? 'NEW PERSONAL BEST'
            : lastRecord?.reachedTarget
              ? 'GOAL REACHED'
              : 'HANG LOGGED'
          : 'READY WHEN YOU ARE'

  function handlePrimary() {
    if (timer.phase === 'idle' || timer.phase === 'complete') {
      setLastRecord(null)
      timer.start()
      return
    }
    if (timer.phase === 'ready' || timer.phase === 'hanging') {
      timer.stop()
    }
  }

  return (
    <section className="hang-stage" aria-label="Hang timer">
      <div className="atmosphere" aria-hidden="true">
        <div className="bar-silhouette" />
        <div className="chalk-haze" />
      </div>

      <header className="brand-block">
        <p className="brand-mark">Hang Myself</p>
        <h1 className="brand-line">Build the hang. Beat the clock.</h1>
        <p className="brand-sub">
          Progressive deadhang timer for pull-up bar strength — one grip, one goal, one longer hold.
        </p>
      </header>

      <div className={`timer-core ${timer.phase} ${pulse ? 'pulse' : ''}`}>
        <p className="timer-status">{displayLabel}</p>
        <p className="timer-digits" aria-live="polite">
          {timer.phase === 'hanging' || timer.phase === 'complete'
            ? formatDurationPrecise(displayMs)
            : formatDuration(displayMs)}
        </p>
        <div className="target-meter" aria-hidden="true">
          <div className="target-meter-fill" style={{ width: `${timer.progress * 100}%` }} />
        </div>
        <p className="target-copy">
          Goal {formatDuration(stats.currentGoalMs)}
          {stats.personalBestMs > 0 ? ` · PB ${formatDuration(stats.personalBestMs)}` : ''}
        </p>
      </div>

      <div className="grip-row" role="group" aria-label="Grip type">
        {(Object.keys(GRIP_LABELS) as GripType[]).map((key) => (
          <button
            key={key}
            type="button"
            className={`grip-chip ${grip === key ? 'active' : ''}`}
            onClick={() => setGrip(key)}
            disabled={timer.phase === 'ready' || timer.phase === 'hanging'}
          >
            {GRIP_LABELS[key]}
          </button>
        ))}
      </div>

      <div className="cta-row">
        <button
          type="button"
          className={`primary-cta ${timer.phase === 'hanging' || timer.phase === 'ready' ? 'stop' : ''}`}
          onClick={handlePrimary}
        >
          {timer.phase === 'idle' || timer.phase === 'complete'
            ? 'Start hang'
            : timer.phase === 'ready'
              ? 'Cancel'
              : 'Drop & log'}
        </button>
        {timer.phase === 'complete' && (
          <button type="button" className="ghost-cta" onClick={timer.reset}>
            Reset
          </button>
        )}
      </div>

      {lastRecord && timer.phase === 'complete' && (
        <p className="result-note">
          {formatDurationPrecise(lastRecord.durationMs)} on {GRIP_LABELS[lastRecord.grip]}
          {lastRecord.reachedTarget ? ' · counted toward the next rung' : ''}
        </p>
      )}
    </section>
  )
}
