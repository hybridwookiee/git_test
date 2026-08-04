import { useState } from 'react'
import { TimerView } from './components/TimerView'
import { PathView } from './components/PathView'
import { LogView } from './components/LogView'
import { useHangStore } from './hooks/useHangStore'
import type { ViewId } from './lib/types'
import './App.css'

const NAV: { id: ViewId; label: string }[] = [
  { id: 'hang', label: 'Hang' },
  { id: 'path', label: 'Path' },
  { id: 'log', label: 'Log' },
]

function App() {
  const [view, setView] = useState<ViewId>('hang')
  const { stats, records, ready, logHang, clearHistory } = useHangStore()

  if (!ready) {
    return (
      <div className="app-shell loading">
        <p className="brand-mark">Hang Myself</p>
      </div>
    )
  }

  return (
    <div className={`app-shell view-${view}`}>
      <main className="app-main">
        {view === 'hang' && <TimerView stats={stats} onLogHang={logHang} />}
        {view === 'path' && <PathView stats={stats} />}
        {view === 'log' && <LogView stats={stats} records={records} onClear={clearHistory} />}
      </main>

      <nav className="bottom-nav" aria-label="Primary">
        {NAV.map((item) => (
          <button
            key={item.id}
            type="button"
            className={view === item.id ? 'active' : ''}
            onClick={() => setView(item.id)}
          >
            {item.label}
          </button>
        ))}
      </nav>
    </div>
  )
}

export default App
