import React from 'react'
import StatusBar from '../components/StatusBar.jsx'
import { useNav } from '../lib/nav.jsx'
import { useToast } from '../lib/toast.js'
import { a } from '../lib/asset.js'
import VisTabBar from './_VisTabBar.jsx'

export const id = '609:2804'
export const title = 'Visitatori — info utili'
export const group = 'Visitatori'

// Collegamenti dal prototipo Figma: tab bar (account → 609:2700, saved → 609:1962, list → 609:2084, chat → 609:1868, explore → 609:2391).
// Aggiunti (non collegati in Figma): chip News e card → breve messaggio (toast);
// "Fountains and drinking water" → coming soon (toast), come le altre card.

const NEWS = [
  { node: '609:2864', label: 'Public-sector strike', msg: 'Strike: public transport may be reduced today' },
  { node: '609:2868', label: 'High tide', msg: 'High tide expected tonight around 23:00 (110 cm)' },
  { node: '609:2872', label: 'Holidays', msg: 'Some shops and offices may be closed on public holidays' },
  { node: '609:2876', label: 'Votive bridge opening', msg: 'The votive bridge to the Redentore opens on Saturday' },
]

const cardBox = { background: 'rgba(11,105,139,0.1)', height: 120, borderRadius: 12, padding: 20, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'flex-start', textAlign: 'left' }
const cardTitle = (w) => ({ fontWeight: 500, fontSize: 16, lineHeight: 1.2, color: '#051d21', width: w })
const section = { fontWeight: 500, fontSize: 12, lineHeight: '15px', letterSpacing: 0.5, color: '#051d21', textTransform: 'uppercase', width: '100%' }

function Icon({ src, w, h, inset }) {
  return (
    <div style={{ position: 'relative', width: w, height: h, flex: 'none' }}>
      <div style={{ position: 'absolute', inset: inset || 0 }}><img alt="" src={a(src)} style={{ width: '100%', height: '100%' }} /></div>
    </div>
  )
}

export default function VisitatoriInfoUtili() {
  const { go } = useNav()
  const toast = useToast()

  const Card = ({ node, icon, label, w, onClick, style }) => (
    <button className="tap" data-node-id={node} onClick={onClick} style={{ ...cardBox, ...style }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 13, alignItems: 'flex-start', width: '100%' }}>
        {icon}
        <p style={cardTitle(w)}>{label}</p>
      </div>
    </button>
  )

  return (
    <div className="screen t-v" data-node-id="609:2804">
      {/* Things to know */}
      <div data-node-id="609:2805" style={{ position: 'absolute', left: 25, top: 524, width: 352, display: 'flex', flexDirection: 'column', gap: 10 }}>
        <p style={section}>Things to know</p>
        <div style={{ display: 'flex', gap: 12, width: '100%' }}>
          <Card node="609:2808" style={{ width: 170, flex: 'none' }} label="High tide" w={118}
            icon={<Icon src="8db61.svg" w={26.785} h={25} />}
            onClick={() => toast('Check the tide forecast before going out')} />
          <Card node="609:2813" style={{ width: 170, flex: 'none' }} label="Enjoy Respect Venezia" w={111}
            icon={<div style={{ position: 'relative', width: 25, height: 25, flex: 'none' }}><img alt="" src={a('572a7.png')} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} /></div>}
            onClick={() => toast('Enjoy Venice, respect Venice')} />
        </div>
      </div>

      {/* Public services */}
      <div data-node-id="609:2817" style={{ position: 'absolute', left: 25, top: 220, width: 352, display: 'flex', flexDirection: 'column', gap: 10 }}>
        <p style={section}>Public services</p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gridTemplateRows: 'repeat(2, minmax(0, 1fr))', gap: 12, height: 250, width: '100%' }}>
          <Card node="609:2820" label="Transport and tickets" w={86}
            icon={<Icon src="ffee1.svg" w={22} h={25} inset="-1.2% -1.37%" />}
            onClick={() => toast('Transport and tickets coming soon')} />
          <Card node="609:2824" label="Fountains and drinking water" w={117}
            icon={<Icon src="d8753.svg" w={21.552} h={25} inset="-0.8% -0.93%" />}
            onClick={() => toast('Fountains and drinking water coming soon')} />
          <button className="tap" data-node-id="609:2829" onClick={() => toast('Public toilets coming soon')} style={cardBox}>
            <div style={{ position: 'relative', width: '100%' }}>
              <div style={{ position: 'absolute', left: 0, top: 0 }}><Icon src="54fa8.svg" w={26} h={25} inset="-1.2% -1.15%" /></div>
              <p style={{ ...cardTitle(118), marginTop: 35 }}>Public toilets</p>
            </div>
          </button>
        </div>
      </div>

      <VisTabBar active="info" ids={{ info: '609:2838', account: '609:2842', saved: '609:2844', list: '609:2846', chat: '609:2853', explore: '609:2858' }} />

      <div data-node-id="609:2861" style={{ position: 'absolute', left: -22, top: -9, width: 507, height: 212, background: '#fff' }} />
      <p data-node-id="609:2862" style={{ position: 'absolute', left: 25, top: 126, fontWeight: 500, fontSize: 20, lineHeight: '16px', color: '#051d21', whiteSpace: 'nowrap' }}>News</p>

      {/* News: chip orizzontali che scorrono */}
      <div className="scroll-x" data-node-id="609:2863" style={{ position: 'absolute', left: 0, top: 154, width: 402 }}>
        <div style={{ display: 'flex', gap: 6, padding: '0 25px', width: 'max-content' }}>
          {NEWS.map((n) => (
            <button key={n.node} className="tap" data-node-id={n.node} onClick={() => toast(n.msg)} style={{
              background: '#0b698b', display: 'flex', gap: 6, alignItems: 'center', padding: '8px 12px', borderRadius: 999, flex: 'none',
            }}>
              <span style={{ fontWeight: 300, fontSize: 14, lineHeight: 1.3, letterSpacing: 0.2, color: '#fff', whiteSpace: 'nowrap' }}>{n.label}</span>
              <img alt="" src={a('89d70.svg')} style={{ width: 14, height: 14, flex: 'none' }} />
            </button>
          ))}
        </div>
      </div>

      <p data-node-id="609:2880" style={{ position: 'absolute', left: 25, top: 76, fontWeight: 600, fontSize: 24, lineHeight: 1.2, color: '#051d21', whiteSpace: 'nowrap' }}>Useful information</p>
      <StatusBar />
    </div>
  )
}
