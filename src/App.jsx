import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { NavProvider, useNav, START_SCREEN } from './lib/nav.jsx'
import { StoreProvider, useStore } from './lib/store.jsx'
import { ToastContext } from './lib/toast.js'
import { transition } from './lib/transition.js'

// Ogni file in src/screens esporta:  export const id = '609:947'; export const title = '...'; export const group = '...'
// e un componente di default. La registrazione è automatica.
const modules = import.meta.glob('./screens/*.jsx', { eager: true })
export const SCREENS = Object.values(modules)
  .filter((m) => m.id && m.default)
  .reduce((acc, m) => { acc[m.id] = m; return acc }, {})

const GROUP_ORDER = ['Accesso', 'Residenti', 'Visitatori']

function Phone() {
  const { current, replace } = useNav()
  const ref = useRef(null)
  const [scale, setScale] = useState(1)
  const [toast, setToast] = useState(null)

  const showToast = useCallback((msg) => {
    setToast(msg)
    clearTimeout(showToast.t)
    showToast.t = setTimeout(() => setToast(null), 2200)
  }, [])

  useLayoutEffect(() => {
    const fit = () => {
      const w = window.innerWidth, h = window.innerHeight
      if (w <= 520) setScale(w / 402) // telefono: occupa tutta la larghezza
      else setScale(Math.min(1, (h - 48) / 827))
    }
    fit()
    window.addEventListener('resize', fit)
    return () => window.removeEventListener('resize', fit)
  }, [])

  useEffect(() => { if (!SCREENS[current]) replace(START_SCREEN) }, [current, replace])

  const Screen = SCREENS[current]?.default
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const enterClass = React.useMemo(() => (transition.take() === 'none' ? '' : 'screen-enter'), [current])
  return (
    <ToastContext.Provider value={showToast}>
      <div className="stage" style={window.innerWidth <= 520 ? { overflowY: 'auto' } : undefined}>
        <div className="phone" ref={ref} style={{ transform: `scale(${scale})` }}>
          {Screen ? <div key={current} className={`screen ${enterClass}`}><Screen /></div> : null}
          {toast && <div className="toast">{toast}</div>}
        </div>
      </div>
    </ToastContext.Provider>
  )
}

function DemoPanel() {
  const { current, go } = useNav()
  const { state, reset } = useStore()
  const [open, setOpen] = useState(true)
  if (!open) return <button className="demo-toggle pill" onClick={() => setOpen(true)}>☰ Schermate</button>
  const groups = {}
  Object.values(SCREENS).forEach((m) => { (groups[m.group || 'Altro'] ||= []).push(m) })
  return (
    <aside className="demo-panel">
      <h1>We Venice</h1>
      <p style={{ color: 'var(--grey)', fontWeight: 300 }}>Prototipo navigabile — tesi di laurea</p>
      <div className="row">
        <button className="pill" onClick={() => { reset(); go(START_SCREEN) }}>↺ Ricomincia</button>
        <button className="pill" onClick={() => setOpen(false)}>Nascondi</button>
      </div>
      <p style={{ marginTop: 10, color: 'var(--grey)', fontWeight: 300 }}>
        Utente: {state.user ? `${state.user.name} (${state.role === 'resident' ? 'residente' : 'visitatore'})` : 'non connesso'} · Lingua: {state.lang}
      </p>
      {[...GROUP_ORDER, ...Object.keys(groups).filter((g) => !GROUP_ORDER.includes(g))].filter((g) => groups[g]).map((g) => (
        <div key={g}>
          <h2>{g}</h2>
          {groups[g].map((m) => (
            <button key={m.id} className={`link ${m.id === current ? 'active' : ''}`} onClick={() => go(m.id)}>{m.title}</button>
          ))}
        </div>
      ))}
    </aside>
  )
}

export default function App() {
  return (
    <StoreProvider>
      <NavProvider>
        <DemoPanel />
        <Phone />
      </NavProvider>
    </StoreProvider>
  )
}
