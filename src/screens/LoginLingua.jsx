import React, { useState } from 'react'
import StatusBar from '../components/StatusBar.jsx'
import Logo from '../components/Logo.jsx'
import { useNav } from '../lib/nav.jsx'
import { useStore } from '../lib/store.jsx'
import { useToast } from '../lib/toast.js'
import { a } from '../lib/asset.js'
import './Accesso.css'

export const id = '609:5592'
export const title = 'Log-in — scelta lingua'
export const group = 'Accesso'

// Collegamenti dal prototipo Figma:
//  "Confirm selection" (609:5611) → 609:988 log-in   (in più: salva la lingua con setLang)
//  "Cancel" bttn_3     (609:5613) → 609:988 log-in   (senza cambiare lingua)
// aggiunto: non collegato in Figma — le 4 pillole lingua sono selezionabili; "Confirm" resta grigio
// (come nel design) e disabilitato finché non si sceglie una lingua.

// Bandiere: immagine ritagliata dalla maschera circolare 7bbe3.svg (28.749 px), come nel file Figma.
const LANGS = [
  { code: 'IT', label: 'Italian', node: '609:5617', img: '5e553.png', w: 29.899, h: 28.749, dx: 0.575, dy: 0 },
  { code: 'EN', label: 'English', node: '609:5622', img: '24d36.png', w: 47.177, h: 30.223, dx: 8.846, dy: 0.737 },
  { code: 'DE', label: 'German', node: '609:5627', img: '32dc9.svg', w: 28.749, h: 28.749, dx: 0, dy: 0 },
  { code: 'FR', label: 'French', node: '609:5635', img: '7eca2.png', w: 44.229, h: 29.486, dx: 8.108, dy: 0.737 },
]

function Flag({ l }) {
  const mask = `url("${a('7bbe3.svg')}")`
  const pos = `${l.dx}px ${l.dy}px`
  return (
    <div className="acc-flag">
      <div style={{
        left: -l.dx, top: -l.dy, width: l.w, height: l.h,
        maskImage: mask, WebkitMaskImage: mask, maskPosition: pos, WebkitMaskPosition: pos,
      }}>
        <img alt="" src={a(l.img)} />
      </div>
    </div>
  )
}

export default function LoginLingua() {
  const { go } = useNav()
  const { setLang } = useStore()
  const toast = useToast()
  const [selected, setSelected] = useState(null)

  const confirm = () => {
    if (!selected) return
    setLang(selected)
    toast(`Language: ${LANGS.find((l) => l.code === selected).label}`)
    go('609:988')
  }

  return (
    <div className="screen" data-node-id="609:5592">
      <StatusBar />
      <Logo width={112} style={{ left: 145, top: 90.97 }} />

      <p data-node-id="609:5593" style={{
        position: 'absolute', left: 'calc(20% + 119.6px)', top: 234, transform: 'translateX(-50%)',
        fontWeight: 500, fontSize: 27, lineHeight: '16px', color: '#000', textAlign: 'center', whiteSpace: 'nowrap',
      }}>Select language</p>

      <div data-node-id="609:5616" role="radiogroup" aria-label="Language" style={{
        position: 'absolute', left: 76, top: 305.01, width: 250, display: 'flex', flexDirection: 'column', gap: 14,
      }}>
        {LANGS.map((l) => (
          <button
            key={l.code} type="button" role="radio" aria-checked={selected === l.code} data-node-id={l.node}
            className={`acc-lang tap ${selected === l.code ? 'is-selected' : ''}`}
            onClick={() => setSelected(l.code)}
          >
            <Flag l={l} />
            <span style={{ fontWeight: 300, fontSize: 14, lineHeight: 'normal', color: '#1d1d1d', whiteSpace: 'nowrap' }}>{l.label}</span>
          </button>
        ))}
      </div>

      <button type="button" className="acc-confirm" data-node-id="609:5611" disabled={!selected} onClick={confirm}>
        Confirm selection
      </button>

      <button type="button" className="ds-btn-tertiary" data-node-id="609:5613" onClick={() => go('609:988')} style={{
        position: 'absolute', left: '50%', top: 650, transform: 'translateX(-50%)', color: '#868686', whiteSpace: 'nowrap',
      }}>
        <span className="acc-arrow"><img alt="" src={a('d363d.svg')} /></span>
        Cancel
      </button>
    </div>
  )
}
