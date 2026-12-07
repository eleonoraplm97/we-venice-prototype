import React from 'react'
import StatusBar from '../components/StatusBar.jsx'
import { useNav } from '../lib/nav.jsx'
import { useStore } from '../lib/store.jsx'
import { a } from '../lib/asset.js'
import { TabBar, PUBLISHED, IN_PROGRESS } from './res-attivita/shared.jsx'

export const id = '625:6466'
export const title = 'Residenti — My business: elenco attività'
export const group = 'Residenti'

// Collegamenti dal prototipo Figma:
//  "Venezia Stampa" (Frame 22, 625:6501) → 609:4130 pubblicata
//  "Attività 2" del design rimossa su richiesta: restano Venezia Stampa e le attività dell'utente
//  "Add a new business" (Frame 23, 625:6504) → 609:1567 nuova attività
//  Group 41 625:6488 → 609:3487 · Vector 625:6493 → 609:1299 · chat 625:6494 → 609:1397
// Le attività inviate dall'utente (state.submissions, type 'business') compaiono in fondo alla lista
// con il loro stato; aprirle porta a pubblicata (published) o in progress (altri stati).

// Attività di esempio del design
const DEMO = [
  { key: 'demo-1', nodeId: '625:6501', title: 'Venezia Stampa', address: 'Santa Croce 2173 – 30135 (VE)', status: 'published', subId: null },
]

const BADGE = {
  published: { label: 'published', bg: '#ccf1bb', color: '#33ab2f' },
  review: { label: 'under review', bg: 'rgba(250,179,36,0.2)', color: '#f17b13' },
  rejected: { label: 'rejected', bg: 'var(--error-tint)', color: '#c42323' },
}

function Badge({ status }) {
  const b = BADGE[status] || BADGE.review
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1px 7px 2px', borderRadius: 24, background: b.bg, flex: 'none' }}>
      <p style={{ fontWeight: 300, fontSize: 10, lineHeight: '16px', color: b.color, whiteSpace: 'nowrap' }}>{b.label}</p>
    </div>
  )
}

export default function ResidentiAttivitaListing() {
  const { go } = useNav()
  const { state, set } = useStore()

  const mine = state.submissions
    .filter((s) => s.type === 'business')
    .map((s) => ({ key: s.id, nodeId: undefined, title: s.title, address: s.address, status: s.status, subId: s.id }))
  const items = [...DEMO, ...mine]

  const open = (it) => {
    set({ activeBusinessId: it.subId })
    go(it.status === 'published' ? PUBLISHED : IN_PROGRESS)
  }

  return (
    <div className="screen t-r" data-node-id="625:6466">
      <StatusBar />

      <p data-node-id="625:6500" style={{
        position: 'absolute', left: 25, top: 76, fontWeight: 600, fontSize: 24, lineHeight: 1.2, color: '#051d21', whiteSpace: 'nowrap',
      }}>My business</p>
      <p data-node-id="625:6499" style={{
        position: 'absolute', left: 25, top: 115, width: 287, fontWeight: 200, fontSize: 16, lineHeight: 1.4, color: '#838383',
      }}>Manage your businesses or add a new one.</p>

      <div className="scroll-y" style={{ position: 'absolute', left: 0, top: 179, width: 402, height: 743 - 179 }}>
        <div data-node-id="625:6507" style={{ width: 351, marginLeft: 25, display: 'flex', flexDirection: 'column', gap: 10, paddingBottom: 20 }}>
          {items.map((it) => (
            <button key={it.key} type="button" className="tap" data-node-id={it.nodeId} onClick={() => open(it)} style={{
              flex: 'none', width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10,
              padding: '13px 15px', textAlign: 'left', borderRadius: 16,
              background: 'rgba(248,207,170,0.15)', border: '1px solid rgba(241,123,19,0.3)',
            }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 3, minWidth: 0, whiteSpace: 'nowrap' }}>
                <p style={{ fontWeight: 400, fontSize: 15, lineHeight: 1.4, color: '#000', overflow: 'hidden', textOverflow: 'ellipsis' }}>{it.title}</p>
                <p style={{ fontWeight: 300, fontSize: 12, lineHeight: 1.3, letterSpacing: 0.2, color: '#838383', overflow: 'hidden', textOverflow: 'ellipsis' }}>{it.address}</p>
              </div>
              <div style={{ display: 'flex', gap: 12, alignItems: 'center', flex: 'none' }}>
                <Badge status={it.status} />
                <div style={{ position: 'relative', width: 5, height: 11, flex: 'none' }}>
                  <img alt="" src={a('aed9e.svg')} style={{ position: 'absolute', left: -1, top: -1, width: 7, height: 13, maxWidth: 'none' }} />
                </div>
              </div>
            </button>
          ))}

          <button type="button" className="tap" data-node-id="625:6504" onClick={() => go('609:1567')} style={{
            flex: 'none', width: '100%', height: 54, display: 'flex', gap: 7, alignItems: 'center', justifyContent: 'center',
            background: 'rgba(248,207,170,0.15)', border: '1px dashed rgba(241,123,19,0.3)', borderRadius: 16,
          }}>
            <div data-node-id="625:6505" style={{ position: 'relative', width: 10, height: 10, flex: 'none' }}>
              <img alt="" src={a('700df.svg')} style={{ position: 'absolute', left: -1, top: -1, width: 12, height: 12, maxWidth: 'none' }} />
            </div>
            <p data-node-id="625:6506" style={{ fontWeight: 400, fontSize: 13, lineHeight: '22.5px', color: '#f17b13', textAlign: 'center', whiteSpace: 'nowrap' }}>
              Add a new business
            </p>
          </button>
        </div>
      </div>

      <TabBar ids={['625:6484', '625:6488', '625:6492', '625:6493', '625:6494']} storeLinked={false} />
    </div>
  )
}
