// Pagina di controllo (solo sviluppo): mostra più schermate affiancate per confrontarle con Figma.
// Non fa parte dell'app pubblicata.
import React from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/stack-sans-headline'
import '@fontsource/outfit/600.css'
import './styles/global.css'
import './styles/ds.css'
import { NavProvider } from './lib/nav.jsx'
import { StoreProvider } from './lib/store.jsx'
import { SCREENS } from './App.jsx'

const ids = Object.keys(SCREENS).sort()
const per = 6
const sheet = window.__SHEET || 0
const list = window.__IDS || ids.slice(sheet * per, sheet * per + per)

function Sheet() {
  const cols = Math.min(window.__COLS || 3, list.length), rows = Math.ceil(list.length / cols)
  const s = Math.min(window.innerWidth / (cols * 412), window.innerHeight / (rows * 850))
  return (
    <div style={{ display: 'grid', gridTemplateColumns: `repeat(${cols}, ${402 * s}px)`, gap: 10 * s, padding: 4, background: '#ccc' }}>
      {list.map((id) => {
        const S = SCREENS[id].default
        return (
          <div key={id} style={{ width: 402 * s, height: 845 * s, overflow: 'hidden' }}>
            <div style={{ fontSize: 14, height: 18 * s * 1, transformOrigin: 'top left', whiteSpace: 'nowrap' }}>{id} {SCREENS[id].title}</div>
            <div style={{ width: 402, height: 827, transform: `scale(${s})`, transformOrigin: 'top left', position: 'relative', overflow: 'hidden', background: '#fff' }}>
              <div className="screen"><S /></div>
            </div>
          </div>
        )
      })}
    </div>
  )
}

createRoot(document.getElementById('root')).render(
  <StoreProvider><NavProvider><Sheet /></NavProvider></StoreProvider>
)
