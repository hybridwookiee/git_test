import { useEffect, useRef, useState } from 'react'
import type { TimerPhase } from '../lib/types'

const READY_MS = 3000
const TICK_MS = 50

type Options = {
  targetMs: number
  onHangComplete: (durationMs: number) => void
}

export function useHangTimer({ targetMs, onHangComplete }: Options) {
  const [phase, setPhase] = useState<TimerPhase>('idle')
  const [elapsedMs, setElapsedMs] = useState(0)
  const [readyMs, setReadyMs] = useState(READY_MS)
  const startedAt = useRef<number | null>(null)
  const hangDuration = useRef(0)
  const onCompleteRef = useRef(onHangComplete)

  useEffect(() => {
    onCompleteRef.current = onHangComplete
  }, [onHangComplete])

  useEffect(() => {
    if (phase !== 'ready' && phase !== 'hanging') return

    const id = window.setInterval(() => {
      if (phase === 'ready') {
        setReadyMs((prev) => {
          const next = prev - TICK_MS
          if (next <= 0) {
            startedAt.current = performance.now()
            hangDuration.current = 0
            setPhase('hanging')
            setElapsedMs(0)
            return READY_MS
          }
          return next
        })
        return
      }

      if (startedAt.current == null) return
      const elapsed = performance.now() - startedAt.current
      hangDuration.current = elapsed
      setElapsedMs(elapsed)
    }, TICK_MS)

    return () => window.clearInterval(id)
  }, [phase])

  function start() {
    setReadyMs(READY_MS)
    setElapsedMs(0)
    hangDuration.current = 0
    startedAt.current = null
    setPhase('ready')
  }

  function stop() {
    if (phase !== 'hanging' && phase !== 'ready') return
    const duration = phase === 'hanging' ? hangDuration.current : 0
    setPhase('complete')
    if (duration >= 500) onCompleteRef.current(duration)
  }

  function reset() {
    setPhase('idle')
    setElapsedMs(0)
    setReadyMs(READY_MS)
    startedAt.current = null
    hangDuration.current = 0
  }

  const remainingToTarget = Math.max(0, targetMs - elapsedMs)
  const progress = targetMs > 0 ? Math.min(1, elapsedMs / targetMs) : 0
  const reachedTarget = elapsedMs >= targetMs && phase === 'hanging'

  return {
    phase,
    elapsedMs,
    readyMs,
    remainingToTarget,
    progress,
    reachedTarget,
    start,
    stop,
    reset,
  }
}
