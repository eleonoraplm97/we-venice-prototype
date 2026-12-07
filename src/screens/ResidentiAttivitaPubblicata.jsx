import React from 'react'
import StatusBar from '../components/StatusBar.jsx'
import { useNav } from '../lib/nav.jsx'
import { useStore } from '../lib/store.jsx'
import { a } from '../lib/asset.js'
import {
  TabBar, ManageHeader, CloseButton, Photo, Divider, businessView, findBusiness, ownerName, LISTING,
} from './res-attivita/shared.jsx'

export const id = '609:4130'
export const title = 'Residenti — My business: pubblicata'
export const group = 'Residenti'

// Collegamenti dal prototipo Figma:
//  "Edit" (Frame 22) → 609:5661 modifica
//  X (Button 625:6545) → Back
//  Group 41 → 609:3487 · Vector (account) → 609:1299 · chat → 609:1397
// I dati mostrati sono quelli dell'attività aperta dall'elenco (state.activeBusinessId), altrimenti quelli del design.
// (Il toggle "visible" non è più in questa schermata: resta nella schermata di modifica.)
const text14 = { fontWeight: 300, fontSize: 14, lineHeight: 1.3, letterSpacing: 0.2, color: '#051d21' }
const section = { display: 'flex', flexDirection: 'column', gap: 8, width: '100%', flex: 'none' }

export default function ResidentiAttivitaPubblicata() {
  const { go, back } = useNav()
  const { state } = useStore()
  const sub = findBusiness(state)
  const b = businessView(sub, ownerName(state))

  return (
    <div className="screen t-r" data-node-id="609:4130">
      <div className="scroll-y" style={{ position: 'absolute', left: 0, top: 113, width: 402, height: 743 - 113 }}>
        <div data-node-id="609:4131" style={{
          width: 352, margin: '0 auto', padding: '12px 0 30px', display: 'flex', flexDirection: 'column', gap: 20, alignItems: 'flex-start',
        }}>
          <div data-node-id="609:4132" style={section}>
            <p className="ma-label12" data-node-id="609:4133">business name</p>
            <p data-node-id="609:4134" style={text14}>{b.title}</p>
          </div>

          <div data-node-id="609:4135" style={section}>
            <p className="ma-label12" data-node-id="609:4136">ADDRESS</p>
            <p data-node-id="609:4137" style={text14}>{b.address}</p>
          </div>

          {b.photos.length > 0 && (
            <div data-node-id="609:4138" style={section}>
              <p className="ma-label12" data-node-id="609:4139">PHOTOS</p>
              <div className="scroll-x" data-node-id="609:4140" style={{ display: 'flex', gap: 5, width: 352 }}>
                {b.photos.map((p, i) => <Photo key={p + i} file={p} />)}
              </div>
            </div>
          )}

          {b.description && (
            <div data-node-id="609:4147" style={section}>
              <p className="ma-label12" data-node-id="609:4148">DESCRIPTION</p>
              <p data-node-id="609:4149" style={{ ...text14, whiteSpace: 'pre-wrap' }}>{b.description}</p>
            </div>
          )}

          <div data-node-id="609:4150" style={section}>
            <p className="ma-label12" data-node-id="609:4151">CATEGORIES</p>
            <div data-node-id="609:4152" style={{ display: 'flex', flexWrap: 'wrap', gap: 5, width: '100%' }}>
              {b.categories.map((c) => <div key={c} className="ma-chip-on">{c}</div>)}
            </div>
          </div>

          <div data-node-id="609:4165" style={section}>
            <p className="ma-label12" data-node-id="609:4166">Opening hours</p>
            {b.hours.map((h, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%', fontSize: 14, lineHeight: 1.3, letterSpacing: 0.2, color: '#051d21' }}>
                <p style={{ fontWeight: 500, width: 85, flex: 'none' }}>{h.day}</p>
                <p style={{ fontWeight: 300, width: 172, flex: 'none', textAlign: 'right', whiteSpace: 'pre-wrap' }}>{h.time}</p>
              </div>
            ))}
          </div>

          <Divider nodeId="609:4176" />

          <button type="button" className="ds-btn-secondary t-r" data-node-id="609:4177" onClick={() => go('609:5661')} style={{
            width: 352, height: 55, flex: 'none', gap: 8, borderRadius: 16, border: '1px solid #f17b13',
            fontWeight: 600, fontSize: 16, lineHeight: '22.5px',
          }}>
            <img alt="" data-node-id="609:4178" src={a('c1c1d.svg')} style={{ width: 14, height: 13.998 }} />
            <span data-node-id="609:4181">Edit</span>
          </button>
        </div>
      </div>

      <TabBar ids={['609:4182', '609:4186', '609:4190', '609:4191', '609:4192']} />

      <ManageHeader name={b.shortName} showToggle={false} ids={{ bg: '609:4197', title: '609:4215', overline: '609:4216' }} />
      <CloseButton nodeId="625:6545" iconId="625:6546" onClick={() => back(LISTING)} />
      <StatusBar />
    </div>
  )
}
