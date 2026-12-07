import React, { useState } from 'react'
import StatusBar from '../components/StatusBar.jsx'
import { useNav } from '../lib/nav.jsx'
import { useStore } from '../lib/store.jsx'
import { a } from '../lib/asset.js'
import VisFavTabBar from './_VisFavTabBar.jsx'
import { THREADS, Avatar } from './_VisitorChat.jsx'
import './VisitatoriMessaggi.css'

export const id = '609:1868'
export const title = 'Visitatori — messaggi'
export const group = 'Visitatori'

// Collegamenti dal prototipo Figma:
//  riga "Venezia Stampa" → 609:2976 (chat)
//  tab bar: explore → 609:2391, list → 609:2084, saved → 609:1962, info → 609:2804, account → 609:2700
// Aggiunti (non collegati in Figma): le altre conversazioni aprono la stessa chat (609:2976) con il loro contenuto;
//  ricerca funzionante; badge "non letti" che sparisce dopo aver aperto la chat; anteprima = ultimo messaggio.
const Divider = () => (
  <div style={{ position: 'relative', width: 352, height: 0, flex: 'none' }}>
    <div style={{ position: 'absolute', inset: '-0.5px 0' }}><img alt="" src={a('af402-vis-preferiti.svg')} style={{ width: '100%', height: '100%' }} /></div>
  </div>
)

export default function VisitatoriMessaggi() {
  const { go } = useNav()
  const { state, set } = useStore()
  const [q, setQ] = useState('')
  const read = state.visReadThreads || []
  const query = q.trim().toLowerCase()
  const list = THREADS.filter((t) => !query || t.name.toLowerCase().includes(query))

  const open = (t) => { set({ visChatThread: t.id }); go('609:2976') }

  return (
    <div className="screen" data-node-id="609:1868">
      <div className="scroll-y" style={{ position: 'absolute', left: 0, top: 197, width: 402, height: 827 - 197 - 94, padding: '0 25px 24px' }}>
        <div data-node-id="609:1869" style={{ display: 'flex', flexDirection: 'column', gap: 12, alignItems: 'center', width: 352 }}>
          {list.map((t, i) => {
            const sent = state.chats[t.id] || []
            const last = sent.length ? sent[sent.length - 1].text : t.preview
            const unread = read.includes(t.id) ? 0 : t.unread
            return (
              <React.Fragment key={t.id}>
                {i > 0 && <Divider />}
                <button className="tap" data-node-id={i === 0 && t.id === 'vis-venezia-stampa' ? '609:1870' : undefined} onClick={() => open(t)} style={{
                  display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%', background: '#fff', textAlign: 'left', flex: 'none',
                }}>
                  <span style={{ display: 'flex', gap: t.gap, alignItems: 'center' }}>
                    <Avatar avatar={t.avatar} size={43.997} />
                    <span style={{ display: 'flex', flexDirection: 'column', gap: 2, width: 204, alignItems: 'flex-start', whiteSpace: 'nowrap' }}>
                      <span style={{ fontWeight: 400, fontSize: 15, lineHeight: 1.4, color: '#051d21' }}>{t.name}</span>
                      <span style={{
                        display: 'block', width: 204, height: 14, overflow: 'hidden', textOverflow: 'ellipsis',
                        fontWeight: 300, fontSize: 12, lineHeight: 1.2, color: '#868686',
                      }}>{last}</span>
                    </span>
                  </span>
                  <span style={{ display: 'flex', gap: t.gap, alignItems: 'center' }}>
                    {unread > 0 && (
                      <span style={{
                        width: 23, height: 23, borderRadius: 24, background: '#ccf1bb', display: 'flex', alignItems: 'center', justifyContent: 'center',
                        fontWeight: 400, fontSize: 13, lineHeight: '16px', color: '#33ab2f',
                      }}>{unread}</span>
                    )}
                    <span style={{ position: 'relative', width: 5, height: 11, flex: 'none' }}>
                      <span style={{ position: 'absolute', inset: '-9.09% -20%' }}><img alt="" src={a(t.chevron)} style={{ width: '100%', height: '100%' }} /></span>
                    </span>
                  </span>
                </button>
              </React.Fragment>
            )
          })}
          {list.length === 0 && (
            <p style={{ marginTop: 40, fontWeight: 200, fontSize: 16, lineHeight: 1.4, color: '#838383', textAlign: 'center' }}>
              No conversations found
            </p>
          )}
        </div>
      </div>

      <div style={{ position: 'absolute', left: -22, top: -9, width: 507, height: 195, background: '#fff' }} />
      <p style={{ position: 'absolute', left: 25, top: 76, fontWeight: 600, fontSize: 24, lineHeight: 1.2, color: '#051d21', whiteSpace: 'nowrap' }}>
        Messages
      </p>
      <StatusBar />
      <label className="vis-msg-searchbox" data-node-id="609:1956" style={{
        position: 'absolute', left: 25, top: 125, width: 352, display: 'flex', gap: 12, alignItems: 'center',
        padding: '11px 15px', borderRadius: 29, background: 'rgba(11,105,139,0.07)',
      }}>
        <img alt="" src={a('97cd5.svg')} style={{ width: 16.995, height: 16.995, flex: 'none' }} />
        <input className="vis-msg-search" type="text" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search" aria-label="Search conversations" />
      </label>

      <VisFavTabBar active="messages" ids={{ root: '609:1912', info: '609:1916', account: '609:1920', saved: '609:1922', list: '609:1924', chat: '609:1931', explore: '609:1936' }} />
    </div>
  )
}
