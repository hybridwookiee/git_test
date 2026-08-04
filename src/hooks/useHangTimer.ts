import { useEffect, useRef, useState } from 'react'
import type { TimerPhase } from '../lib/types'

const READY_MS = 3000
const UI_UPDATE_MS = 100

type Options = {
  targetMs: number
  onHangComplete: (durationMs: number) => void
}

export function useHangTimer({ targetMs, onHangComplete }: Options) {
  const [phase, setPhase] = useState<TimerPhase>('idle')
  const [elapsedMs, setElapsedMs] = useState(0)
  const [readyMs, setReadyMs] = useState(READY_MS)

  const phaseRef = useRef<TimerPhase>('idle')
  const readyStartedAt = useRef<number | null>(null)
  const hangStartedAt = useRef<number | null>(null)
  const completedRef = useRef(false)
  const onCompleteRef = useRef(onHangComplete)
  const lastUiUpdate = useRef(0)
  const loopId = useRef(0)

  useEffect(() => {
    onCompleteRef.current = onHangComplete
  }, [onHangComplete])

  useEffect(() => {
    const id = ++loopId.current
    let frame = 0

    const tick = (now: number) => {
      if (loopId.current !== id) return

      const current = phaseRef.current

      if (current === 'ready' && readyStartedAt.current != null) {
        const remaining = Math.max(0, READY_MS - (now - readyStartedAt.current))
        if (now - lastUiUpdate.current >= UI_UPDATE_MS || remaining <= 0) {
          lastUiUpdate.current = now
          setReadyMs(remaining)
        }
        if (remaining <= 0) {
          readyStartedAt.current = null
          hangStartedAt.current = performance.now()
          completedRef.current = false
          phaseRef.current = 'hanging'
          lastUiUpdate.current = 0
          setReadyMs(0)
          setElapsedMs(0)
          setPhase('hanging')
        }
      } else if (current === 'hanging' && hangStartedAt.current != null) {
        if (now - lastUiUpdate.current >= UI_UPDATE_MS) {
          lastUiUpdate.current = now
          setElapsedMs(now - hangStartedAt.current)
        }
      }

      frame = window.requestAnimationFrame(tick)
    }

    frame = window.requestAnimationFrame(tick)
    return () => {
      loopId.current += 1
      window.cancelAnimationFrame(frame)
    }
  }, [])

  function start() {
    completedRef.current = false
    hangStartedAt.current = null
    readyStartedAt.current = performance.now()
    lastUiUpdate.current = 0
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
      current === 'hanging' && hangStartedAt.current != null
        ? performance.now() - hangStartedAt.current
        : 0

    completedRef.current = true
    phaseRef.current = 'complete'
    readyStartedAt.current = null
    hangStartedAt.current = null
    setElapsedMs(duration)
    setPhase('complete')

    if (duration >= 500) onCompleteRef.current(duration)
  }

  function reset() {
    completedRef.current = false
    readyStartedAt.current = null
    hangStartedAt.current = null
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
