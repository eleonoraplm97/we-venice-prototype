import React from 'react'
import StatusBar from '../components/StatusBar.jsx'
import Logo from '../components/Logo.jsx'
import { useNav } from '../lib/nav.jsx'
import { a } from '../lib/asset.js'

export const id = '609:988'
export const title = 'Log-in (scelta profilo)'
export const group = 'Accesso'

// Collegamenti dal prototipo Figma:
//  "I'm a resident"   → 609:1121 residenti - log-in
//  "Change language"  → 609:5592 log-in (scelta lingua)
//  "I'm a visitor"    → nessun collegamento in Figma: aggiunto verso 609:1053 visitatori - log-in
const card = (bg, border, top) => ({
  position: 'absolute', left: 43, top, width: 316, borderRadius: 16, overflow: 'hidden',
  background: bg, border: `1px solid ${border}`, textAlign: 'left',
})
const row = { display: 'flex', gap: 15, alignItems: 'center', padding: 16, width: 315 }
const h = { fontWeight: 600, fontSize: 18, lineHeight: '17.5px', color: '#051d21', whiteSpace: 'nowrap' }
const sub = { fontWeight: 300, fontSize: 13, lineHeight: 1.2, color: '#051d21' }

function Chevron() {
  return (
    <div style={{ position: 'relative', width: 5, height: 11, flex: 'none' }}>
      <img alt="" src={a('ecd24.svg')} style={{ position: 'absolute', inset: '-9.09% -20%', width: '140%', height: '118.18%' }} />
    </div>
  )
}

export default function Login() {
  const { go } = useNav()
  return (
    <div className="screen" data-node-id="609:988">
      <StatusBar />
      <Logo width={112} style={{ left: 145, top: 90.97 }} />

      <p style={{
        position: 'absolute', left: 200, top: 200, width: 256, transform: 'translateX(-50%)',
        fontWeight: 500, fontSize: 27, lineHeight: 1.2, color: '#051d21', textAlign: 'center',
      }}>How would you like to sign in?</p>
      <p style={{
        position: 'absolute', left: 'calc(20% + 120.1px)', top: 280, width: 205, transform: 'translateX(-50%)',
        fontWeight: 200, fontSize: 16, lineHeight: 1.4, color: '#838383', textAlign: 'center',
      }}>Discover the city or share the one you know</p>

      <button className="tap" style={card('rgba(176,230,235,0.15)', 'rgba(23,149,168,0.3)', 350)} onClick={() => go('609:1053')}>
        <div style={row}>
          <img alt="" src={a('6d8c0.svg')} style={{ width: 57, height: 57, flex: 'none' }} />
          <div style={{ flex: '1 0 0', display: 'flex', flexDirection: 'column', gap: 6, whiteSpace: 'nowrap' }}>
            <p style={h}>I’m a visitor</p>
            <p style={sub}>Start exploring the city</p>
          </div>
          <Chevron />
        </div>
      </button>

      <button className="tap" style={card('rgba(248,207,170,0.15)', 'rgba(241,123,19,0.3)', 455)} onClick={() => go('609:1121')}>
        <div style={row}>
          <img alt="" src={a('5b3b6.svg')} style={{ width: 57, height: 57, flex: 'none' }} />
          <div style={{ flex: '1 0 0', display: 'flex', flexDirection: 'column', gap: 6 }}>
            <p style={h}>I’m a resident</p>
            <p style={sub}>Share stories, list your business</p>
          </div>
          <Chevron />
        </div>
      </button>

      <button className="tap" onClick={() => go('609:5592')} style={{
        position: 'absolute', left: '50%', top: 636, width: 202, height: 41, transform: 'translateX(-50%)',
        display: 'flex', gap: 8, alignItems: 'center', justifyContent: 'center',
        background: '#fff', border: '1px solid #838383', borderRadius: 21,
      }}>
        <img alt="" src={a('9e953.svg')} style={{ width: 21.681, height: 16.802 }} />
        <span style={{ fontWeight: 300, fontSize: 14, lineHeight: 1.3, letterSpacing: 0.2, color: '#838383' }}>Change language</span>
      </button>
    </div>
  )
}
