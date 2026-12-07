import React from 'react'
import { useNav } from '../lib/nav.jsx'
import { a } from '../lib/asset.js'

// Tab bar visitatori ("footer_attività", 402×94) — condivisa dalle schermate di questo gruppo.
// `active`: 'list' (Explore) | 'info' (Useful info) | 'account' (Account).
// La forma dello sfondo, il cerchio e alcune icone cambiano a seconda del tab attivo, come nel file Figma.
// `linkActive`: rende cliccabile anche il tab attivo (usato nelle schermate di dettaglio per tornare alla lista).
const VARIANTS = {
  list: { rect: '48250.svg', ellipse: '13.83% 67.91% 55.32% 24.88%', label: 'Explore', labelLeft: 114.5, list: '1cc22.svg', info: '4a979.svg', account: '9a34c.svg' },
  info: { rect: '75d9d.svg', ellipse: '13.83% 25.12% 55.32% 67.66%', label: 'Useful info', labelLeft: 286.5, list: '692b1.svg', info: '323d9.svg', account: '9a34c.svg' },
  account: { rect: '60912.svg', ellipse: '13.83% 11.19% 55.32% 81.59%', label: 'Account', labelLeft: 343, list: '692b1.svg', info: '4a979.svg', account: '9afd1.svg' },
}

const TARGET = { explore: '609:2391', list: '609:2084', saved: '609:1962', chat: '609:1868', info: '609:2804', account: '609:2700' }

export default function VisTabBar({ active = 'list', linkActive = false, ids = {} }) {
  const { go } = useNav()
  const v = VARIANTS[active]
  const fill = { position: 'absolute', inset: 0, width: '100%', height: '100%', maxWidth: 'none' }

  // Hotspot: link solo se non è il tab attivo (o se linkActive)
  const Hot = ({ tab, style, children }) => {
    const clickable = tab !== active || linkActive
    return clickable ? (
      <button className="tap" aria-label={tab} data-node-id={ids[tab]} onClick={() => go(TARGET[tab])}
        style={{ position: 'absolute', display: 'block', ...style }}>{children}</button>
    ) : (
      <div data-node-id={ids[tab]} style={{ position: 'absolute', ...style }}>{children}</div>
    )
  }

  return (
    <div style={{
      position: 'absolute', left: 0, bottom: 0, width: 402, height: 94, zIndex: 40,
      filter: 'drop-shadow(0px 0px 2px rgba(0,0,0,0.2))',
    }}>
      <div style={{ position: 'absolute', inset: '1.06% -5.72% -1.06% -1.99%' }}>
        <img alt="" src={a(v.rect)} style={fill} />
      </div>
      <div style={{ position: 'absolute', inset: v.ellipse }}>
        <img alt="" src={a('63581.svg')} style={fill} />
      </div>
      <p style={{
        position: 'absolute', left: v.labelLeft, top: 52, transform: 'translateX(-50%)',
        fontWeight: 600, fontSize: 13, lineHeight: '10px', color: '#0b698b', textAlign: 'center', whiteSpace: 'nowrap',
      }}>{v.label}</p>

      <Hot tab="info" style={{ left: 278.17, top: 19, width: 17, height: 17 }}>
        <div style={{ position: 'absolute', inset: '-4.41%' }}><img alt="" src={a(v.info)} style={{ width: '100%', height: '100%' }} /></div>
      </Hot>
      <Hot tab="account" style={{ inset: '20.21% 12.89% 60.64% 83.37%' }}>
        <img alt="" src={a(v.account)} style={fill} />
      </Hot>
      <Hot tab="saved" style={{ left: 'calc(50% - 29.56px)', top: 'calc(50% - 18.5px)', width: 18.889, height: 17, transform: 'translate(-50%, -50%)' }}>
        <img alt="" src={a('d004b.svg')} style={fill} />
      </Hot>
      <Hot tab="list" style={{ left: 108, top: 23, width: 13, height: 10 }}>
        <div style={{ position: 'absolute', inset: '-10% -7.69%' }}><img alt="" src={a(v.list)} style={{ width: '100%', height: '100%' }} /></div>
      </Hot>
      <Hot tab="chat" style={{ inset: '20.21% 40.75% 60.73% 54.98%' }}>
        <img alt="" src={a('248ee.svg')} style={fill} />
      </Hot>
      <Hot tab="explore" style={{ inset: '20.21% 83.08% 61.7% 12.69%' }}>
        <div style={{ position: 'absolute', inset: '-4.41%' }}><img alt="" src={a('29d5e.svg')} style={{ width: '100%', height: '100%' }} /></div>
      </Hot>
    </div>
  )
}
