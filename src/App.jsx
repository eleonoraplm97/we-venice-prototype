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

const STATUS_H = 44 // altezza della barra di stato disegnata nei frame Figma
const isMobile = () => window.matchMedia('(max-width: 520px), (pointer: coarse) and (max-width: 1024px)').matches
const isStandalone = () => window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true

const ShareIcon = () => (
  <svg width="16" height="20" viewBox="0 0 16 20" fill="none" aria-hidden style={{ verticalAlign: '-3px' }}>
    <path d="M8 1v12M4 5l4-4 4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M5 8H2.5A1.5 1.5 0 0 0 1 9.5v8A1.5 1.5 0 0 0 2.5 19h11a1.5 1.5 0 0 0 1.5-1.5v-8A1.5 1.5 0 0 0 13.5 8H11" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
  </svg>
)
const PlusIcon = () => (
  <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden style={{ verticalAlign: '-4px' }}>
    <rect x="1" y="1" width="16" height="16" rx="4" stroke="currentColor" strokeWidth="1.6" />
    <path d="M9 5.5v7M5.5 9h7" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
  </svg>
)

// Schermata di benvenuto (solo telefono, nel browser): invita ad aggiungere l'app alla schermata Home
// per usarla a tutto schermo come un'app vera.
function InstallHint() {
  const [show, setShow] = useState(() => isMobile() && !isStandalone())
  if (!show) return null
  const ios = /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)
  const steps = ios
    ? [
        <>Tap the <b>Share</b> icon <ShareIcon /> in the browser bar.</>,
        <>Scroll the menu and choose <b>Add to Home Screen</b> <PlusIcon />.</>,
        <>Tap <b>Add</b>, then open <b>We Venice</b> from your Home Screen.</>,
      ]
    : [
        <>Open the browser menu <b>⋮</b> (top right).</>,
        <>Choose <b>Add to Home screen</b> or <b>Install app</b>.</>,
        <>Open <b>We Venice</b> from your Home screen.</>,
      ]
  return (
    <div className="install-hint" role="dialog" aria-modal="true" aria-labelledby="install-title">
      <div className="install-card">
        <img src={`${import.meta.env.BASE_URL}icons/icon-192-v2.png`} alt="" className="install-icon" />
        <h2 id="install-title">Use We Venice<br />as a real app</h2>
        <p className="install-lead">Add it to your Home screen: it opens full screen, without the browser bars — just like an installed app.</p>
        <ol className="install-steps">
          {steps.map((st, i) => <li key={i}><span className="install-num">{i + 1}</span><span>{st}</span></li>)}
        </ol>
        <div className="install-actions">
          <button className="ds-btn-secondary t-v" onClick={() => setShow(false)}>Continue in the browser</button>
        </div>
      </div>
    </div>
  )
}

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

  // Desktop: cornice del telefono centrata. Telefono: l'app occupa tutto lo schermo,
  // la barra di stato finta (44 px) viene nascosta perché c'è già quella vera del telefono.
  const [mobile, setMobile] = useState(isMobile)
  const [offset, setOffset] = useState(0)
  useLayoutEffect(() => {
    let lastW = 0
    const fit = () => {
      const w = window.innerWidth, h = window.innerHeight
      const m = isMobile()
      setMobile(m)
      if (m) {
        // sul telefono ricalcolo solo se cambia la larghezza (rotazione), non quando si apre la tastiera
        if (w === lastW) return
        lastW = w
        const k = Math.min(w / 402, h / (827 - STATUS_H))
        setScale(k)
        setOffset((w - 402 * k) / 2)
      } else {
        setScale(Math.min(1, (h - 48) / 827))
        setOffset(0)
      }
    }
    fit()
    window.addEventListener('resize', fit)
    return () => window.removeEventListener('resize', fit)
  }, [])

  useEffect(() => { if (!SCREENS[current]) replace(START_SCREEN) }, [current, replace])

  // Statistiche (GoatCounter): conta ogni schermata aperta come "pagina" a sé, con il nome del pannello laterale.
  // La prima visita al sito viene già contata dallo script in index.html.
  useEffect(() => {
    const label = PANEL_LABELS[current] || SCREENS[current]?.title || current
    const send = () => window.goatcounter?.count?.({ path: `screen/${current.replace(':', '-')}`, title: label, event: true })
    if (window.goatcounter?.count) send()
    else { const t = setTimeout(send, 1500); return () => clearTimeout(t) } // lo script potrebbe non essere ancora caricato
  }, [current])

  const Screen = SCREENS[current]?.default
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const enterClass = React.useMemo(() => (transition.take() === 'none' ? '' : 'screen-enter'), [current])
  return (
    <ToastContext.Provider value={showToast}>
      <div className={`stage ${mobile ? 'is-mobile' : ''}`}>
        <div className="phone" ref={ref} style={mobile
          ? { transform: `translate(${offset}px, ${-STATUS_H * scale}px) scale(${scale})` }
          : { transform: `scale(${scale})` }}>
          {Screen ? <div key={current} className={`screen ${enterClass}`}><Screen /></div> : null}
          {toast && <div className="toast">{toast}</div>}
        </div>
      </div>
    </ToastContext.Provider>
  )
}

// Elenco delle schermate nel pannello laterale (ordine e nomi in inglese scelti dall'autrice).
// Le varianti duplicate (609:5435, 609:5512) restano raggiungibili dal prototipo ma non sono elencate.
const PANEL = [
  ['Access', [
    ['609:947', 'Splash page'],
    ['609:988', 'Log-in (select profile)'],
    ['609:5592', 'Log-in (select language)'],
    ['609:1121', 'Log-in – Residents'],
    ['609:1053', 'Log-in – Visitors'],
    ['609:1189', 'Log-in – Visitors (new account)'],
  ]],
  ['Residents', [
    ['609:1511', 'Dashboard – empty'],
    ['609:3487', 'Dashboard – with content'],
    ['609:1788', 'Dashboard – add new content'],
    ['609:2898', 'Dashboard – content submitted'],
    ['609:6112', 'Dashboard – editorial content'],
    ['609:6228', 'Dashboard – editorial content (audio)'],
    ['625:6466', 'My business – listing'],
    ['609:1567', 'My business – add new business'],
    ['609:2937', 'My business – request sent'],
    ['609:3597', 'My business – under review'],
    ['609:4130', 'My business – published'],
    ['609:5661', 'My business – edit'],
    ['609:1397', 'Messages – listing'],
    ['611:140', 'Messages – chat with Destiny'],
    ['611:433', 'Messages – chat with Jeff'],
    ['609:1650', 'Messages – chat with Marco'],
    ['611:2', 'Messages – chat with Sofia'],
    ['611:278', 'Messages – chat with We Venice Team'],
    ['609:1299', 'Account settings'],
  ]],
  ['Visitors', [
    ['609:2391', 'Map – home'],
    ['609:3264', 'Map – filters'],
    ['609:3716', 'Map – route'],
    ['609:4221', 'Map – route (start)'],
    ['609:4662', 'Navigation – nearby content'],
    ['609:5058', 'Navigation – audio playing'],
    ['609:3636', 'Content – audio playing'],
    ['609:2084', 'Explore – listing'],
    ['609:3119', 'Place – Venezia Stampa'],
    ['612:2', 'Place – Abbazia di San Giorgio Maggiore'],
    ['612:147', 'Place – Artigianato del Merletto “Da Rita”'],
    ['612:292', 'Place – Associazione culturale Spiazzi'],
    ['609:1962', 'Favourites – listing'],
    ['609:3410', 'Favourites – content'],
    ['609:1868', 'Messages – listing'],
    ['609:2976', 'Messages – chat'],
    ['609:2804', 'Useful information'],
    ['609:4586', 'Report a problem'],
    ['609:2700', 'Account settings'],
  ]],
]

const PANEL_LABELS = Object.fromEntries(PANEL.flatMap(([g, items]) => items.map(([id, label]) => [id, `${g} · ${label}`])))

function DemoPanel() {
  const { current, go } = useNav()
  const { state, reset } = useStore()
  const [open, setOpen] = useState(false) // su desktop il pannello parte chiuso
  if (!open) return <button className="demo-toggle pill" onClick={() => setOpen(true)}>☰ Screens</button>
  const user = state.user
    ? `${state.user.name} (${state.role === 'resident' ? 'resident' : 'visitor'})`
    : 'Destiny (visitor)'
  return (
    <aside className="demo-panel">
      <h1>We Venice</h1>
      <p style={{ color: 'var(--grey)', fontWeight: 300 }}>
        Prototype app – Master’s thesis<br />Politecnico di Milano<br />Communication Design
      </p>
      <div className="row">
        <button className="pill" onClick={() => { reset(); go(START_SCREEN) }}>↺ restart</button>
        <button className="pill" onClick={() => setOpen(false)}>Hide</button>
      </div>
      <p style={{ marginTop: 10, color: 'var(--grey)', fontWeight: 300 }}>
        Standard user: {user} · Language: {state.lang}
      </p>
      {PANEL.map(([g, items]) => (
        <div key={g}>
          <h2>{g}</h2>
          {items.filter(([id]) => SCREENS[id]).map(([id, label]) => (
            <button key={id} className={`link ${id === current ? 'active' : ''}`} onClick={() => go(id)}>{label}</button>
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
        <InstallHint />
      </NavProvider>
    </StoreProvider>
  )
}
