import React, { useRef, useState } from 'react'
import StatusBar from '../components/StatusBar.jsx'
import { useNav } from '../lib/nav.jsx'
import { useStore } from '../lib/store.jsx'
import { useToast } from '../lib/toast.js'
import { a } from '../lib/asset.js'
import {
  TabBar, ManageHeader, Photo, AddPhoto, Divider, AutoTextarea, SAMPLE_PHOTOS, businessView, findBusiness, ownerName,
} from './res-attivita/shared.jsx'

export const id = '609:5661'
export const title = 'Residenti — My business: modifica'
export const group = 'Residenti'

// Collegamenti dal prototipo Figma:
//  "Save changes" (Frame 23) → Back   (salva con updateSubmission se l'utente ha un'attività in state.submissions)
//  "Cancel" → 609:4130 pubblicata
//  Group 41 → 609:3487 · Vector (account) → 609:1299 · chat → 609:1397
// Aggiunti (non collegati in Figma): icone matita = mettono a fuoco il campo; "+" foto = foto di esempio;
// clic su una categoria = la rimuove; "+" categorie = nuova categoria; toggle "visible".
const section = { display: 'flex', flexDirection: 'column', gap: 8, width: '100%', flex: 'none' }

function Pencil({ onClick, nodeId, style }) {
  return (
    <button type="button" className="tap" data-node-id={nodeId} aria-label="Edit" onClick={onClick}
      style={{ position: 'relative', width: 18, height: 17.997, flex: 'none', ...style }}>
      <img alt="" src={a('8c20d.svg')} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }} />
    </button>
  )
}

export default function ResidentiAttivitaEdit() {
  const { go, back } = useNav()
  const { state, updateSubmission } = useStore()
  const toast = useToast()
  const sub = findBusiness(state)
  const init = businessView(sub, ownerName(state))

  const [f, setF] = useState({ title: init.title, address: init.address, description: init.description })
  const [photos, setPhotos] = useState(init.photos)
  const [categories, setCategories] = useState(init.categories)
  const [hours, setHours] = useState(init.hours.length ? init.hours : [{ day: 'MON–SUN', time: '' }])
  const [newCat, setNewCat] = useState(null) // null = input chiuso
  const [touched, setTouched] = useState({})
  const [localVisible, setLocalVisible] = useState(true)
  const visible = sub ? init.visible : localVisible

  const refs = { title: useRef(null), address: useRef(null), description: useRef(null), hours: useRef(null) }
  const focus = (k) => () => { const el = refs[k].current; if (el) { el.focus(); el.select?.() } }

  const set = (k) => (e) => setF((s) => ({ ...s, [k]: e.target.value }))
  const err = (k) => touched[k] && !f[k].trim()
  const valid = f.title.trim() && f.address.trim()

  const toggle = () => {
    if (sub) updateSubmission(sub.id, { visible: !visible })
    else setLocalVisible(!visible)
    toast(visible ? 'Your business is now hidden' : 'Your business is now visible')
  }
  const addPhoto = () => {
    const next = SAMPLE_PHOTOS.find((p) => !photos.includes(p))
    if (!next) { toast('Maximum photos reached'); return }
    setPhotos((p) => [...p, next]); toast('Photo added')
  }
  const addCategory = () => {
    const c = (newCat || '').trim()
    if (c && !categories.includes(c)) setCategories((cs) => [...cs, c])
    setNewCat(null)
  }
  const removeCategory = (c) => { setCategories((cs) => cs.filter((x) => x !== c)); toast(`“${c}” removed`) }
  const setHour = (i) => (e) => setHours((hs) => hs.map((h, j) => (j === i ? { ...h, time: e.target.value } : h)))

  const save = () => {
    if (!valid) { setTouched({ title: true, address: true }); return }
    if (sub) {
      updateSubmission(sub.id, {
        title: f.title.trim(), address: f.address.trim(), description: f.description.trim(),
        photos, categories, category: categories.join(', '), hours,
      })
    }
    toast('Changes saved')
    back('609:4130')
  }

  const rowStyle = (pad) => ({ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%', padding: pad })

  return (
    <div className="screen t-r" data-node-id="609:5661">
      <div className="scroll-y" style={{ position: 'absolute', left: 0, top: 113, width: 402, height: 743 - 113 }}>
        <div data-node-id="609:5662" style={{
          width: 352, margin: '0 0 0 26px', padding: '12px 0 30px', display: 'flex', flexDirection: 'column', gap: 20, alignItems: 'center',
        }}>
          <div data-node-id="609:5663" style={section}>
            <p className="ma-label12" data-node-id="609:5664">business name</p>
            <div style={{ position: 'relative' }}>
              <input ref={refs.title} className={`ds-field ma-field has-pencil ${err('title') ? 'is-error' : ''}`} data-node-id="609:5665"
                value={f.title} onChange={set('title')} onBlur={() => setTouched((t) => ({ ...t, title: true }))}
                placeholder="Business name (required) *" style={{ textOverflow: 'ellipsis' }} />
              <Pencil nodeId="609:5668" onClick={focus('title')} style={{ position: 'absolute', right: 18, top: '50%', transform: 'translateY(-50%)' }} />
            </div>
            {err('title') && <p className="ds-field-error" style={{ marginTop: -2 }}>This field is required</p>}
          </div>

          <div data-node-id="609:5672" style={section}>
            <p className="ma-label12" data-node-id="609:5673">ADDRESS</p>
            <div style={{ position: 'relative' }}>
              <input ref={refs.address} className={`ds-field ma-field has-pencil ${err('address') ? 'is-error' : ''}`} data-node-id="609:5674"
                value={f.address} onChange={set('address')} onBlur={() => setTouched((t) => ({ ...t, address: true }))}
                placeholder="Address (required) *" style={{ textOverflow: 'ellipsis' }} />
              <Pencil nodeId="609:5677" onClick={focus('address')} style={{ position: 'absolute', right: 18, top: '50%', transform: 'translateY(-50%)' }} />
            </div>
            {err('address') && <p className="ds-field-error" style={{ marginTop: -2 }}>This field is required</p>}
          </div>

          <div data-node-id="609:5681" style={section}>
            <p className="ma-label12" data-node-id="609:5682">PHOTOS</p>
            <div className="scroll-x" data-node-id="609:5683" style={{ display: 'flex', gap: 5, width: 402 - 26 }}>
              {photos.map((p, i) => <Photo key={p + i} file={p} />)}
              <AddPhoto nodeId="609:5690" onClick={addPhoto} />
            </div>
          </div>

          <div data-node-id="609:5694" style={section}>
            <div data-node-id="609:5695" style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', width: '100%' }}>
              <p className="ma-label12" data-node-id="609:5696" style={{ width: 174 }}>DESCRIPTION</p>
              <Pencil nodeId="609:5697" onClick={focus('description')} />
            </div>
            <AutoTextarea inputRef={refs.description} className="ds-field ma-field" data-node-id="609:5701"
              value={f.description} onChange={set('description')} placeholder="Describe your business to attract customers" />
          </div>

          <div data-node-id="609:5704" style={section}>
            <p className="ma-label12" data-node-id="609:5705">CATEGORIES</p>
            <div data-node-id="609:5706" style={{ display: 'flex', flexWrap: 'wrap', columnGap: 5, rowGap: 8, width: '100%' }}>
              {categories.map((c) => (
                <button key={c} type="button" className="ma-chip tap" title="Remove" onClick={() => removeCategory(c)}>{c}</button>
              ))}
              {newCat !== null ? (
                <div className="ma-chip" style={{ borderColor: '#f17b13' }}>
                  <input autoFocus className="ma-chip-input" value={newCat} placeholder="New category"
                    onChange={(e) => setNewCat(e.target.value)} onBlur={addCategory}
                    onKeyDown={(e) => { if (e.key === 'Enter') addCategory(); if (e.key === 'Escape') setNewCat(null) }} />
                </div>
              ) : (
                <button type="button" className="tap" data-node-id="609:5718" aria-label="Add category" onClick={() => setNewCat('')} style={{
                  display: 'flex', alignItems: 'center', justifyContent: 'center', width: 34, height: 32, padding: '10px 16px', flex: 'none',
                  borderRadius: 60, background: 'rgba(248,207,170,0.15)', border: '1px dashed rgba(241,123,19,0.3)',
                  fontWeight: 400, fontSize: 13, lineHeight: '16px', color: '#f17b13', whiteSpace: 'nowrap',
                }}>+</button>
              )}
            </div>
          </div>

          <div data-node-id="609:5720" style={section}>
            <div data-node-id="609:5721" style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', width: '100%' }}>
              <p className="ma-label12" data-node-id="609:5722" style={{ whiteSpace: 'nowrap' }}>Opening hours</p>
              <Pencil nodeId="609:5723" onClick={focus('hours')} />
            </div>
            <div data-node-id="609:5727" style={{
              display: 'flex', flexDirection: 'column', width: '100%', overflow: 'hidden', borderRadius: 16,
              background: 'rgba(248,207,170,0.15)', border: '1px solid rgba(241,123,19,0.3)',
              fontSize: 13, lineHeight: '16px', color: '#051d21',
            }}>
              {hours.map((h, i) => {
                const first = i === 0, last = i === hours.length - 1
                const pad = first || last ? 16 : '0 16px'
                return (
                  <div key={i} style={rowStyle(hours.length === 1 ? 16 : pad)}>
                    <p style={{ fontWeight: 700, width: 85, flex: 'none' }}>{h.day}</p>
                    <input ref={i === 0 ? refs.hours : undefined} className="ma-plain" value={h.time} onChange={setHour(i)}
                      placeholder="e.g. 9:00-18:00" style={{ fontWeight: 300, width: 172, flex: 'none', textAlign: 'right' }} />
                  </div>
                )
              })}
            </div>
          </div>

          <Divider nodeId="609:5737" />

          <button type="button" className="ds-btn-primary t-r" data-node-id="609:5738" onClick={save} disabled={!valid} style={{
            width: 351, height: 55, flex: 'none', borderRadius: 16, border: '1px solid #f17b13',
            fontWeight: 600, fontSize: 16, lineHeight: '22.5px',
            filter: 'drop-shadow(0px 4px 10px rgba(210,114,29,0.3))',
          }}>
            <span data-node-id="609:5739">Save changes</span>
          </button>

          <button type="button" className="tap" data-node-id="609:5740" onClick={() => go('609:4130')} style={{
            fontWeight: 400, fontSize: 15, lineHeight: '22.5px', color: '#f17b13', textAlign: 'center', whiteSpace: 'nowrap', flex: 'none',
          }}>Cancel</button>
        </div>
      </div>

      <TabBar ids={['609:5741', '609:5745', '609:5749', '609:5750', '609:5751']} />

      <ManageHeader name={sub ? (f.title || init.shortName) : init.shortName} visible={visible} onToggle={toggle}
        ids={{ bg: '609:5756', title: '609:5774', overline: '609:5775', visibleLabel: '609:5777', toggle: '609:5778' }} />
      <StatusBar />
    </div>
  )
}
