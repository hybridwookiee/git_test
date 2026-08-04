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

  const phaseRef = useRef<TimerPhase>('idle')
  const startedAt = useRef<number | null>(null)
  const completedRef = useRef(false)
  const onCompleteRef = useRef(onHangComplete)

  useEffect(() => {
    onCompleteRef.current = onHangComplete
  }, [onHangComplete])

  useEffect(() => {
    phaseRef.current = phase
  }, [phase])

  useEffect(() => {
    if (phase !== 'ready' && phase !== 'hanging') return

    const id = window.setInterval(() => {
      const current = phaseRef.current

      if (current === 'ready') {
        setReadyMs((prev) => {
          if (phaseRef.current !== 'ready') return prev
          const next = prev - TICK_MS
          if (next <= 0) {
            startedAt.current = performance.now()
            completedRef.current = false
            phaseRef.current = 'hanging'
            setPhase('hanging')
            setElapsedMs(0)
            return 0
          }
          return next
        })
        return
      }

      if (current === 'hanging' && startedAt.current != null) {
        setElapsedMs(performance.now() - startedAt.current)
      }
    }, TICK_MS)

    return () => window.clearInterval(id)
  }, [phase])

  function start() {
    completedRef.current = false
    startedAt.current = null
    phaseRef.current = 'ready'
    setReadyMs(READY_MS)
    setElapsedMs(0)
    setPhase('ready')
  }

  function stop() {
    const current = phaseRef.current
    if (current !== 'hanging' && current !== 'ready') return
    if (completedRef.current) return

    const duration =
      current === 'hanging' && startedAt.current != null
        ? performance.now() - startedAt.current
        : 0

    completedRef.current = true
    phaseRef.current = 'complete'
    setElapsedMs(duration)
    setPhase('complete')

    if (duration >= 500) onCompleteRef.current(duration)
  }

  function reset() {
    completedRef.current = false
    startedAt.current = null
    phaseRef.current = 'idle'
    setPhase('idle')
    setElapsedMs(0)
    setReadyMs(READY_MS)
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
