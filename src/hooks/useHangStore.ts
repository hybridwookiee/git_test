import { useEffect, useRef, useState } from 'react'
import { applyHangResult } from '../lib/progress'
import { loadRecords, loadStats, saveRecords, saveStats } from '../lib/storage'
import { DEFAULT_STATS, type AppStats, type GripType, type HangRecord } from '../lib/types'

export function useHangStore() {
  const [stats, setStats] = useState<AppStats>(DEFAULT_STATS)
  const [records, setRecords] = useState<HangRecord[]>([])
  const [ready, setReady] = useState(false)
  const statsRef = useRef(stats)

  useEffect(() => {
    statsRef.current = stats
  }, [stats])

  useEffect(() => {
    const loadedStats = loadStats()
    const loadedRecords = loadRecords()
    statsRef.current = loadedStats
    setStats(loadedStats)
    setRecords(loadedRecords)
    setReady(true)
  }, [])

  useEffect(() => {
    if (!ready) return
    saveStats(stats)
  }, [stats, ready])

  useEffect(() => {
    if (!ready) return
    saveRecords(records)
  }, [records, ready])

  function logHang(durationMs: number, grip: GripType): HangRecord | null {
    if (durationMs < 500) return null
    const result = applyHangResult(statsRef.current, durationMs, grip)
    statsRef.current = result.stats
    setStats(result.stats)
    setRecords((prev) => [result.record, ...prev].slice(0, 200))
    return result.record
  }

  function clearHistory() {
    statsRef.current = DEFAULT_STATS
    setRecords([])
    setStats(DEFAULT_STATS)
  }

  return { stats, records, ready, logHang, clearHistory }
}
