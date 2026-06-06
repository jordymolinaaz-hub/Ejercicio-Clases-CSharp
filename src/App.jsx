import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  const [step, setStep] = useState(1)
  const [history, setHistory] = useState([])
  const [stats, setStats] = useState({ max: 0, min: 0, ops: 0 })

  const adjust = (dir) => {
    const newCount = count + dir * step
    const op = dir > 0 ? `${count} + ${step}` : `${count} − ${step}`
    setHistory(prev => [{ op, result: newCount }, ...prev].slice(0, 5))
    setStats(s => ({
      max: Math.max(s.max, newCount),
      min: Math.min(s.min, newCount),
      ops: s.ops + 1
    }))
    setCount(newCount)
  }

  const reset = () => {
    setCount(0)
    setHistory([])
    setStats({ max: 0, min: 0, ops: 0 })
  }

  const color = count > 0 ? '#1D9E75' : count < 0 ? '#E24B4A' : 'inherit'

  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center',
      justifyContent: 'center', background: '#f5f5f5', padding: '2rem' }}>

      <div style={{ background: 'white', borderRadius: '16px', border: '1px solid #e5e5e5',
        padding: '2.5rem 2rem', width: '100%', maxWidth: '380px',
        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1.5rem' }}>

        <div style={{ textAlign: 'center' }}>
          <span style={{ background: '#E6F1FB', color: '#185FA5', fontSize: '11px',
            fontWeight: '500', padding: '3px 10px', borderRadius: '20px',
            display: 'inline-block', marginBottom: '10px' }}>
            ⚛ React + Vite
          </span>
          <h1 style={{ fontSize: '20px', fontWeight: '500', margin: '0 0 4px' }}>Contador</h1>
          <p style={{ fontSize: '13px', color: '#888', margin: 0 }}>Aplicaciones Web II</p>
        </div>

        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '80px', fontWeight: '500', lineHeight: 1,
            fontFamily: 'monospace', color, transition: 'color 0.2s' }}>
            {count}
          </div>
          <div style={{ fontSize: '12px', color: '#aaa', marginTop: '6px',
            textTransform: 'uppercase', letterSpacing: '0.08em' }}>
            valor actual
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)',
          gap: '8px', width: '100%' }}>
          {[['máximo', stats.max], ['mínimo', stats.min], ['operaciones', stats.ops]].map(([lbl, val]) => (
            <div key={lbl} style={{ background: '#f9f9f9', borderRadius: '8px',
              padding: '10px 8px', textAlign: 'center' }}>
              <div style={{ fontSize: '18px', fontWeight: '500', fontFamily: 'monospace' }}>{val}</div>
              <div style={{ fontSize: '11px', color: '#aaa', marginTop: '2px' }}>{lbl}</div>
            </div>
          ))}
        </div>

        <div style={{ display: 'flex', gap: '10px', width: '100%' }}>
          <button onClick={() => adjust(-1)} style={{ flex: 1, padding: '10px',
            border: '1px solid #fca5a5', background: 'transparent', borderRadius: '8px',
            color: '#E24B4A', cursor: 'pointer', fontWeight: '500' }}>
            − Restar
          </button>
          <button onClick={reset} style={{ flex: 0.6, padding: '10px',
            border: '1px solid #e5e5e5', background: 'transparent', borderRadius: '8px',
            color: '#888', cursor: 'pointer', fontSize: '12px' }}>
            ↺ Reset
          </button>
          <button onClick={() => adjust(1)} style={{ flex: 1, padding: '10px',
            border: '1px solid #86efac', background: 'transparent', borderRadius: '8px',
            color: '#1D9E75', cursor: 'pointer', fontWeight: '500' }}>
            + Sumar
          </button>
        </div>

        <div style={{ width: '100%', borderTop: '1px solid #f0f0f0', paddingTop: '1rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
            <span style={{ fontSize: '12px', color: '#888' }}>Paso</span>
            <span style={{ fontSize: '13px', fontWeight: '500', fontFamily: 'monospace',
              background: '#f5f5f5', padding: '2px 10px', borderRadius: '6px' }}>{step}</span>
          </div>
          <input type="range" min="1" max="10" value={step} step="1"
            onChange={e => setStep(Number(e.target.value))}
            style={{ width: '100%' }} />
        </div>

        <div style={{ width: '100%', borderTop: '1px solid #f0f0f0', paddingTop: '1rem' }}>
          <div style={{ fontSize: '11px', color: '#bbb', textTransform: 'uppercase',
            letterSpacing: '0.08em', marginBottom: '8px' }}>Historial</div>
          {history.length === 0
            ? <div style={{ fontSize: '12px', color: '#ccc', textAlign: 'center', padding: '12px 0' }}>
                Sin operaciones aún
              </div>
            : history.map((h, i) => (
              <div key={i} style={{ display: 'flex', justifyContent: 'space-between',
                fontSize: '12px', padding: '4px 8px', borderRadius: '6px',
                background: '#f9f9f9', marginBottom: '4px', fontFamily: 'monospace' }}>
                <span style={{ color: '#888' }}>{h.op}</span>
                <span style={{ fontWeight: '500' }}>= {h.result}</span>
              </div>
            ))
          }
        </div>

      </div>
    </div>
  )
}

export default App