import React, { useState } from 'react'
import StatusBar from '../components/StatusBar.jsx'
import { useNav } from '../lib/nav.jsx'
import { useStore } from '../lib/store.jsx'
import { a } from '../lib/asset.js'
import { ResMessagesTabBar, WeVeniceAvatar } from './_ResidentChat.jsx'
import './ResidentChat.css'

export const id = '609:1397'
export const title = 'Residenti — messaggi'
export const group = 'Residenti'

// Collegamenti dal prototipo Figma:
//  Button Sofia 609:1432 → 611:2 · Marco 609:1444 → 609:1650 · Destiny 609:1456 → 611:140
//  TEAM We Venice 609:1466 → 611:278 · Jeff 609:1491 → 611:433
//  Tab bar: Group 41 609:1419 → 609:3487, Vector 609:1423 → 625:6466 (My business), Vector 609:1424 → 609:1299, chat 609:1425 → 609:1397
//  Aggiunti (non collegati in Figma): campo "Search" filtra la lista, toggle "available" (setSetting('available')).
const THREADS = [
  { node: '609:1432', thread: 'sofia', to: '611:2', initial: 'S', name: 'Sofia • Milan ', preview: 'Are you open today?', unread: 1, gap: 12, textW: 204, chevron: 'aed9e.svg' },
  { node: '609:1444', thread: 'marco', to: '609:1650', initial: 'M', name: 'Marco • Lucca', preview: 'Hi! I saw you run workshops on week...', unread: 2, gap: 13, textW: 240, chevron: 'aed9e.svg' },
  { node: '609:1456', thread: 'destiny', to: '611:140', initial: 'D', name: 'Destiny • Santa Clara', preview: 'Hi! Do you deliver overseas? I popped into the ...', gap: 12, textW: 276, chevron: '807e2.svg' },
  { node: '609:1466', thread: 'wevenice', to: '611:278', team: true, name: 'TEAM • We Venice', previewBold: 'Congratulations 🥳 ', preview: 'your content has been ...', gap: 13, textW: 254, chevron: '09ce2.svg' },
  { node: '609:1491', thread: 'jeff', to: '611:433', initial: 'J', name: 'Jeff • San Francisco', preview: 'Hi, are there any places left on the workshop? ...', gap: 13, textW: 274, chevron: '09ce2.svg' },
]

const nameStyle = { fontWeight: 400, fontSize: 15, lineHeight: '17.5px', color: '#051d21', whiteSpace: 'nowrap' }
const previewStyle = { fontWeight: 300, fontSize: 12, lineHeight: '16px', height: 16, color: '#838383', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', width: '100%' }

function Chevron({ file }) {
  return (
    <div style={{ position: 'relative', width: 5, height: 11, flex: 'none' }}>
      <img alt="" src={a(file)} style={{ position: 'absolute', inset: '-9.09% -20%', width: '140%', height: '118.18%', maxWidth: 'none' }} />
    </div>
  )
}

function Divider() {
  return (
    <div style={{ position: 'relative', width: 352, height: 0, flex: 'none' }}>
      <img alt="" src={a('179aa.svg')} style={{ position: 'absolute', left: 0, top: -0.5, width: '100%', height: 1, maxWidth: 'none' }} />
    </div>
  )
}

function Row({ t, onOpen, last }) {
  const lastSent = last // ultimo messaggio inviato/ricevuto nel prototipo
  const unread = lastSent ? 0 : t.unread
  return (
    <button className="rc-row" data-node-id={t.node} onClick={onOpen} style={{
      display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: 352, background: '#fff', textAlign: 'left', flex: 'none',
    }}>
      <div style={{ display: 'flex', gap: t.gap, alignItems: 'center' }}>
        {t.team ? (
          <WeVeniceAvatar size={43.997} border logo={{ w: 30, h: 20.15, left: 6, top: 10.9 }} />
        ) : (
          <div style={{
            width: 43.997, height: 43.997, borderRadius: 52, background: '#dbdbdb', flex: 'none',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <p style={{ fontWeight: 600, fontSize: 15, lineHeight: 'normal', color: '#051d21' }}>{t.initial}</p>
          </div>
        )}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 2, alignItems: 'flex-start', width: t.textW }}>
          <p style={nameStyle}>{t.name}</p>
          {lastSent ? (
            <p style={previewStyle}>{lastSent.from === 'me' ? 'You: ' : ''}{lastSent.text}</p>
          ) : (
            <p style={previewStyle}>
              {t.previewBold && <span style={{ fontWeight: 500 }}>{t.previewBold}</span>}
              {t.preview}
            </p>
          )}
        </div>
      </div>
      <div style={{ display: 'flex', gap: t.gap, alignItems: 'center' }}>
        {unread > 0 && (
          <div style={{
            width: 23, height: 23, borderRadius: 24, background: '#ccf1bb', padding: '0 7px',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <p style={{ fontWeight: 400, fontSize: 13, lineHeight: '16px', color: '#33ab2f', textAlign: 'center' }}>{unread}</p>
          </div>
        )}
        <Chevron file={t.chevron} />
      </div>
    </button>
  )
}

export default function ResMessaggi() {
  const { go } = useNav()
  const { state, setSetting } = useStore()
  const [q, setQ] = useState('')
  const available = state.settings.available ?? true

  const query = q.trim().toLowerCase()
  const list = THREADS.filter((t) => !query || `${t.name} ${t.previewBold || ''}${t.preview}`.toLowerCase().includes(query))

  return (
    <div className="screen t-r" data-node-id="609:1397">
      <StatusBar />
      <p style={{ position: 'absolute', left: 25, top: 76, fontWeight: 600, fontSize: 24, lineHeight: 1.2, color: '#051d21', whiteSpace: 'nowrap' }}>
        Messages
      </p>

      {/* available + toggle (aggiunto: funzionante) */}
      <p style={{
        position: 'absolute', left: 248, top: 73, width: 77, textAlign: 'right',
        fontWeight: 300, fontSize: 12, lineHeight: '20px', letterSpacing: 0.2, color: '#838383',
      }}>{available ? 'available' : 'unavailable'}</p>
      <button role="switch" aria-checked={available} aria-label="Available" data-node-id="609:1509"
        onClick={() => setSetting('available', !available)} style={{
          position: 'absolute', left: 'calc(80% + 9.4px)', top: 73, width: 44, height: 22, borderRadius: 999,
          background: available ? '#f17b13' : '#d9d9d9', transition: 'background .15s',
        }}>
        <div style={{
          position: 'absolute', left: available ? 26 : 4, top: 4, width: 14, height: 14, borderRadius: 999,
          background: '#fff', boxShadow: '0px 1px 4px 0px rgba(0,0,0,0.18)', transition: 'left .15s',
        }} />
      </button>

      {/* Search */}
      <label className="rc-search" data-node-id="609:1501" style={{
        position: 'absolute', left: 25, top: 125, width: 352, padding: '12px 16px', borderRadius: 29,
        background: 'rgba(248,207,170,0.15)', display: 'flex', gap: 12, alignItems: 'center',
      }}>
        <div style={{ position: 'relative', width: 16.995, height: 16.995, flex: 'none' }}>
          <img alt="" src={a('acb03.svg')} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }} />
        </div>
        <div style={{ flex: '1 0 0', height: 19.997, display: 'flex', alignItems: 'center', minWidth: 1 }}>
          <input className="rc-search-input" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search" aria-label="Search" />
        </div>
      </label>

      {/* lista conversazioni */}
      <div className="scroll-y" data-node-id="609:1431" style={{
        position: 'absolute', left: 25, top: 197, width: 352, height: 546, paddingBottom: 16,
        display: 'flex', flexDirection: 'column', gap: 12, alignItems: 'center',
      }}>
        {list.map((t, i) => (
          <React.Fragment key={t.thread}>
            {i > 0 && <Divider />}
            <Row t={t} onOpen={() => go(t.to)} last={(state.chats[t.thread] || []).slice(-1)[0]} />
          </React.Fragment>
        ))}
        {list.length === 0 && (
          <p style={{ fontWeight: 300, fontSize: 14, lineHeight: 1.3, color: '#838383', marginTop: 24 }}>No conversations found</p>
        )}
      </div>

      <ResMessagesTabBar ids={{ root: '609:1415', g41: '609:1419', biz: '609:1423', acc: '609:1424', chat: '609:1425' }} chatIcon="e965e.svg" />
    </div>
  )
}
