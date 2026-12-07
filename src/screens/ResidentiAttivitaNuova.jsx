import React, { useState } from 'react'
import StatusBar from '../components/StatusBar.jsx'
import { useNav } from '../lib/nav.jsx'
import { useStore } from '../lib/store.jsx'
import { useToast } from '../lib/toast.js'
import { a } from '../lib/asset.js'
import {
  TabBar, Photo, AddPhoto, Divider, AutoTextarea, SAMPLE_PHOTOS, MY_BUSINESS, parseHours, splitCategories, ownerName,
} from './res-attivita/shared.jsx'

export const id = '609:1567'
export const title = 'Residenti — My business: registra attività'
export const group = 'Residenti'

// Collegamenti dal prototipo Figma:
//  "Apply" (Frame 113) → 609:2937 inviata   (solo se il form è valido; salva con addSubmission)
//  "Cancel" → 625:6466 (My business) · X (Button) → Back
//  Group 41 → 609:3487 · Vector (account) → 609:1299 · chat → 609:1397
// Aggiunto: il riquadro "+" delle foto simula il caricamento di una foto di esempio.
const REQUIRED = ['name', 'address', 'category', 'hours']
const EMPTY = { name: '', address: '', category: '', hours: '', description: '', details: '' }

export default function ResidentiAttivitaNuova() {
  const { go, back } = useNav()
  const { state, addSubmission, set: setStore } = useStore()
  const toast = useToast()
  const [f, setF] = useState(EMPTY)
  const [touched, setTouched] = useState({})
  const [photos, setPhotos] = useState([]) // nessuna foto all'inizio: solo il riquadro "+" per aggiungerle

  const set = (k) => (e) => setF((s) => ({ ...s, [k]: e.target.value }))
  const blur = (k) => () => setTouched((t) => ({ ...t, [k]: true }))
  const err = (k) => REQUIRED.includes(k) && touched[k] && !f[k].trim()
  const valid = REQUIRED.every((k) => f[k].trim())

  const addPhoto = () => {
    const next = SAMPLE_PHOTOS.find((p) => !photos.includes(p))
    if (!next) { toast('Maximum photos reached'); return }
    setPhotos((p) => [...p, next])
    toast('Photo added')
  }

  const submit = (e) => {
    e.preventDefault()
    if (!valid) { setTouched({ name: true, address: true, category: true, hours: true }); return }
    const item = addSubmission({
      type: 'business',
      title: f.name.trim(),
      address: f.address.trim(),
      category: f.category.trim(),
      categories: splitCategories(f.category),
      hours: parseHours(f.hours),
      description: f.description.trim(),
      details: f.details.trim(),
      photos,
      visible: true,
      owner: ownerName(state),
    })
    setStore({ activeBusinessId: item.id })
    go('609:2937')
  }

  const field = (k, placeholder, extra = {}) => (
    <input className={`ds-field ma-field ${extra.icon ? 'has-icon' : ''} ${err(k) ? 'is-error' : ''}`}
      value={f[k]} onChange={set(k)} onBlur={blur(k)} placeholder={placeholder} aria-invalid={err(k) || undefined} />
  )
  const errorMsg = (k) => err(k) ? <p className="ds-field-error">This field is required</p> : null

  return (
    <div className="screen t-r" data-node-id="609:1567">
      <form onSubmit={submit} className="scroll-y" style={{ position: 'absolute', left: 0, top: 113, width: 402, height: 743 - 113 }}>
        <div data-node-id="609:1568" style={{
          width: 352, margin: '0 auto', padding: '12px 0 24px', display: 'flex', flexDirection: 'column', gap: 12.8,
        }}>
          <p data-node-id="609:1612" style={{ width: 340, fontWeight: 200, fontSize: 16, lineHeight: 1.4, color: '#838383', marginBottom: 6.4 }}>
            Add your business details and apply to join the We Venice network.
          </p>

          <div data-node-id="609:1569">{field('name', 'Business name (required) *')}{errorMsg('name')}</div>

          <div data-node-id="609:1572">
            <div style={{ position: 'relative' }}>
              {field('address', 'Address (required) *', { icon: true })}
              <img data-node-id="609:1576" alt="" src={a('14fc1.svg')} style={{
                position: 'absolute', right: 16, top: '50%', transform: 'translateY(-50%)', width: 20, height: 20, pointerEvents: 'none',
              }} />
            </div>
            {errorMsg('address')}
          </div>

          <div data-node-id="609:1579">{field('category', 'Category (required) *')}{errorMsg('category')}</div>

          <div data-node-id="609:1583">
            <div style={{ position: 'relative' }}>
              {field('hours', 'Hours (required) *', { icon: true })}
              <div data-node-id="609:1587" style={{
                position: 'absolute', right: 16, top: '50%', transform: 'translateY(-50%)', width: 5, height: 11, pointerEvents: 'none',
              }}>
                <img alt="" src={a('aed9e.svg')} style={{ position: 'absolute', left: -1, top: -1, width: 7, height: 13, maxWidth: 'none' }} />
              </div>
            </div>
            {errorMsg('hours')}
          </div>

          <div data-node-id="609:1588" style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <p className="ma-label13" data-node-id="609:1589">PHOTOS</p>
            <div className="scroll-x" data-node-id="609:1590" style={{ display: 'flex', gap: 5, width: 352 }}>
              {photos.map((p, i) => <Photo key={p + i} file={p} />)}
              <AddPhoto nodeId="609:1593" onClick={addPhoto} />
            </div>
          </div>

          <div data-node-id="609:1597" style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <p className="ma-label13" data-node-id="609:1598">DESCRIPTION</p>
            <AutoTextarea className="ds-field ma-field" data-node-id="609:1599" value={f.description} onChange={set('description')}
              placeholder="Describe your business to attract customers" />
          </div>

          <div data-node-id="609:1602" style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <p className="ma-label13" data-node-id="609:1603">Add more details</p>
            <AutoTextarea className="ds-field ma-field" data-node-id="609:1604" value={f.details} onChange={set('details')}
              placeholder="Add a phone number, website or other details so the Vivive team can verify this business." />
          </div>

          <Divider file="d8c08.svg" nodeId="609:1607" style={{ margin: '17.8px 0 0' }} />

          <button type="submit" className="ds-btn-primary t-r" data-node-id="609:1608" disabled={!valid} style={{
            width: 352, height: 55, borderRadius: 16, border: '1px solid #f17b13', flex: 'none',
            fontWeight: 600, fontSize: 16, lineHeight: '22.5px',
            filter: 'drop-shadow(0px 4px 10px rgba(210,114,29,0.3))',
          }}>
            <span data-node-id="609:1610">Apply</span>
          </button>

          <button type="button" className="tap" data-node-id="609:1611" onClick={() => go(MY_BUSINESS)} style={{
            alignSelf: 'center', fontWeight: 400, fontSize: 15, lineHeight: '22.5px', color: '#f17b13', textAlign: 'center', whiteSpace: 'nowrap',
          }}>Cancel</button>
        </div>
      </form>

      <TabBar ids={['609:1613', '609:1617', '609:1621', '609:1622', '609:1623']} />

      <div data-node-id="609:1628" style={{ position: 'absolute', left: -53, top: 0, width: 507, height: 113, background: '#fff' }} />
      <StatusBar />
      <button type="button" className="tap" data-node-id="609:1646" aria-label="Close" onClick={() => back(MY_BUSINESS)} style={{
        position: 'absolute', left: 337, top: 64, width: 39.998, height: 39.998, borderRadius: 9,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        background: 'rgba(248,207,170,0.15)', border: '1px solid rgba(241,123,19,0.3)',
      }}>
        <img alt="" data-node-id="609:1647" src={a('4f7b0.svg')} style={{ width: 15.995, height: 15.995 }} />
      </button>
      <p data-node-id="609:1649" style={{
        position: 'absolute', left: 25, top: 76, fontWeight: 600, fontSize: 24, lineHeight: 1.2, color: '#051d21', whiteSpace: 'nowrap',
      }}>Submit your business</p>
    </div>
  )
}
