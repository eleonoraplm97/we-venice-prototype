import React from 'react'
import { useNav } from '../../lib/nav.jsx'
import { a } from '../../lib/asset.js'

// Elementi condivisi dalle schermate "Residenti — dashboard e contenuti editoriali".
// (cartella con underscore: non viene registrata come schermata da import.meta.glob)

// Tab bar residenti con tab "Dashboard" attivo (Container 402×90, top 743).
// ids = data-node-id dei nodi collegati in Figma nella schermata corrente.
export function ResTabBarDashboard({ ids = {} }) {
  const { go, current } = useNav()
  const abs = (inset) => ({ position: 'absolute', inset })
  const link = (inset) => ({ ...abs(inset), display: 'block', cursor: 'pointer' })
  return (
    <div data-node-id={ids.root} style={{
      position: 'absolute', left: 0, top: 743, width: 402, height: 90, zIndex: 40,
      filter: 'drop-shadow(0px 0px 2px rgba(0,0,0,0.2))',
    }}>
      <div style={abs('1.11% -5.47% -5.56% -2.24%')}>
        <img alt="" src={a('77b32.svg')} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }} />
      </div>
      <div style={abs('14.44% 74.88% 53.33% 17.91%')}>
        <img alt="" src={a('63581.svg')} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }} />
      </div>
      <p style={{
        position: 'absolute', left: 87, top: 52, transform: 'translateX(-50%)',
        fontWeight: 600, fontSize: 13, lineHeight: '10px', color: '#f17b13', textAlign: 'center', whiteSpace: 'nowrap',
      }}>Dashboard</p>
      <div style={{ position: 'absolute', border: '1.5px solid #f17b13', borderRadius: 2, left: 79, top: 21, width: 7, height: 14 }} />
      <div style={{ position: 'absolute', border: '1.5px solid #f17b13', borderRadius: 2, left: 87, top: 21, width: 7, height: 5 }} />
      <div style={{ position: 'absolute', border: '1.5px solid #f17b13', borderRadius: 2, left: 87, top: 26.83, width: 7, height: 8.167 }} />
      {/* aggiunto: non collegato in Figma — tab Dashboard (Group 41) → 609:3487 */}
      <button className="tap" aria-label="Dashboard" onClick={() => { if (current !== '609:3487') go('609:3487') }}
        style={{ position: 'absolute', left: 62, top: 10, width: 50, height: 52 }} />

      <button className="tap" aria-label="My business" data-node-id={ids.biz} onClick={() => go('625:6466')} style={link('20% 56.72% 61.11% 38.56%')}>
        <img alt="" src={a('7ec79.svg')} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }} />
      </button>
      <button className="tap" aria-label="Account" data-node-id={ids.account} onClick={() => go('609:1299')} style={link('18.89% 17.91% 61.11% 78.36%')}>
        <img alt="" src={a('ddb0e.svg')} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }} />
      </button>
      <button className="tap" aria-label="Messages" data-node-id={ids.chat} onClick={() => go('609:1397')} style={link('18.89% 37.02% 61.21% 58.71%')}>
        <img alt="" src={a('e965e.svg')} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }} />
      </button>
    </div>
  )
}

// Freccia ">" 5×11 (wrapper con inset negativi come nel design)
export function Chevron({ style }) {
  return (
    <div style={{ position: 'relative', width: 5, height: 11, flex: 'none', ...style }}>
      <img alt="" src={a('aed9e.svg')} style={{ position: 'absolute', inset: '-9.09% -20%', width: '140%', height: '118.18%' }} />
    </div>
  )
}

// Indicatore di stato (DS "Status indicator") nella misura compatta della dashboard.
// status: 'published' | 'rejected' | 'review'
const BADGE = {
  published: { cls: 'ok', text: 'published', bg: '#ccf1bb', color: '#33ab2f' },
  rejected: { cls: 'ko', text: 'rejected', bg: 'rgba(198,26,26,0.1)', color: '#b83102' },
  review: { cls: 'wait', text: 'under review', bg: 'rgba(250,179,36,0.2)', color: '#fab324' },
}
export function StatusBadge({ status }) {
  const b = BADGE[status] || BADGE.review
  return (
    <span className={`ds-badge ${b.cls}`} style={{
      alignItems: 'center', justifyContent: 'center', padding: '1px 7px 2px', borderRadius: 24,
      background: b.bg, color: b.color, fontWeight: 300, fontSize: 10, lineHeight: '16px', flex: 'none',
    }}>{b.text}</span>
  )
}

// Bottone "X" in alto a destra (Button 40×40)
export function CloseButton({ nodeId, onClick }) {
  return (
    <button className="tap" aria-label="Close" data-node-id={nodeId} onClick={onClick} style={{
      position: 'absolute', left: 'calc(80% + 15.4px)', top: 64, width: 39.998, height: 39.998, zIndex: 30,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      background: 'rgba(248,207,170,0.15)', border: '1px solid rgba(241,123,19,0.3)', borderRadius: 9,
    }}>
      <img alt="" src={a('4f7b0.svg')} style={{ width: 15.995, height: 15.995 }} />
    </button>
  )
}

// Riga "Suggest new content" (bordo tratteggiato)
export function SuggestButton({ nodeId, onClick, style, textStyle, height = 55 }) {
  return (
    <button className="tap" data-node-id={nodeId} onClick={onClick} style={{
      display: 'flex', gap: 7, alignItems: 'center', justifyContent: 'center', width: '100%', height, flex: 'none',
      background: 'rgba(248,207,170,0.15)', border: '1px dashed rgba(241,123,19,0.3)', borderRadius: 16, ...style,
    }}>
      <div style={{ position: 'relative', width: 10, height: 10, flex: 'none' }}>
        <img alt="" src={a('700df.svg')} style={{ position: 'absolute', inset: '-10%', width: '120%', height: '120%' }} />
      </div>
      <span style={{ color: '#f17b13', textAlign: 'center', whiteSpace: 'nowrap', lineHeight: '22.5px', ...textStyle }}>Suggest new content</span>
    </button>
  )
}

// Immagine dentro un wrapper con inset (anche negativi), come gli export Figma
export function InsetImg({ src, inset = '0', style }) {
  return (
    <div style={{ position: 'absolute', inset, ...style }}>
      <img alt="" src={a(src)} style={{ display: 'block', width: '100%', height: '100%' }} />
    </div>
  )
}

// Card statistica della dashboard (112×125)
export function StatCard({ s, bg, valueColor, labelStyle }) {
  return (
    <div style={{
      background: bg, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', alignItems: 'flex-start',
      width: 112, height: 125, padding: '14px 12px', borderRadius: 16, flex: 'none',
    }}>
      <div style={{ position: 'relative', width: s.w, height: s.h, flex: 'none' }}>
        <InsetImg src={s.icon} inset={s.inset} />
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 5, width: '100%' }}>
        <p style={{ fontWeight: 600, fontSize: 26, lineHeight: '22.5px', color: valueColor, whiteSpace: 'nowrap' }}>{s.value}</p>
        <p style={{ color: '#838383', ...labelStyle }}>{s.label}</p>
      </div>
    </div>
  )
}

export const greetingName = (state) =>
  (state.role === 'resident' && state.user?.name ? state.user.name.split(' ')[0] : 'Luca')
