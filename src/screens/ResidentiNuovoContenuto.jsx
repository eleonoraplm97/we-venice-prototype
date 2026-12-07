import React, { useRef, useState } from 'react'
import StatusBar from '../components/StatusBar.jsx'
import { useNav } from '../lib/nav.jsx'
import { useStore } from '../lib/store.jsx'
import { a } from '../lib/asset.js'
import { ResTabBarDashboard, Chevron, CloseButton, InsetImg } from './_resDashboard/shared.jsx'
import './ResidentiNuovoContenuto.css'

export const id = '609:1788'
export const title = 'Residenti — nuovo contenuto'
export const group = 'Residenti'

// Collegamenti dal prototipo Figma:
//  "Submit content" (Frame 110) → 609:2898 (dopo validazione + addSubmission)
//  "Cancel"                     → 609:1511 dashboard
//  "X" (Button 609:1865)        → Back
//  tab bar: my business → 625:6466 (My business), account → 609:1299, chat → 609:1397
// Aggiunto: il riquadro "+" delle foto apre la scelta di un'immagine dal dispositivo (anteprima locale).

const CATEGORIES = ['Local history', 'Folk Legend', 'Memory', 'Living practice', 'Place name']
const SOURCES = ['Documented history', 'Attested folk tradition', 'Living memory']

const REQUIRED = { title: 'Enter a title', category: 'Choose a category', address: 'Enter an address' }

export default function ResidentiNuovoContenuto() {
  const { go, back } = useNav()
  const { addSubmission } = useStore()
  const fileRef = useRef(null)
  const [f, setF] = useState({ title: '', category: '', address: '', lookout: '', source: '', details: '' })
  const [touched, setTouched] = useState({})
  const [photos, setPhotos] = useState([]) // anteprime aggiunte dall'utente

  const errors = {}
  Object.keys(REQUIRED).forEach((k) => { if (!f[k].trim()) errors[k] = REQUIRED[k] })
  const valid = Object.keys(errors).length === 0
  const err = (k) => (touched[k] ? errors[k] : undefined)

  const bind = (k) => ({
    value: f[k],
    onChange: (e) => setF((s) => ({ ...s, [k]: e.target.value })),
    onBlur: () => setTouched((t) => ({ ...t, [k]: true })),
  })
  const cls = (k, extra = '') => `ds-field rnc-field ${err(k) ? 'is-error' : ''} ${extra}`

  const onPhotos = (e) => {
    const files = Array.from(e.target.files || [])
    setPhotos((p) => [...p, ...files.map((file) => URL.createObjectURL(file))])
    e.target.value = ''
  }

  const submit = (e) => {
    e.preventDefault()
    if (!valid) { setTouched({ title: true, category: true, address: true }); return }
    addSubmission({
      type: 'content',
      title: f.title.trim(),
      category: f.category,
      address: f.address.trim(),
      description: f.lookout.trim(),
      details: f.details.trim(),
      source: f.source,
      photos: 1 + photos.length,
    })
    go('609:2898')
  }

  const Field = ({ k, children }) => (
    <div style={{ width: '100%' }}>
      {children}
      {err(k) && <p className="ds-field-error" role="alert">{err(k)}</p>}
    </div>
  )

  return (
    <div className="screen t-r" data-node-id="609:1788">
      {/* contenuto scorrevole (609:1789) sotto l'intestazione bianca */}
      <div className="scroll-y" style={{ position: 'absolute', left: 0, top: 113, width: 402, height: 743 - 113 }}>
        <form onSubmit={submit} noValidate data-node-id="609:1789" style={{
          margin: '0 25px', width: 352, display: 'flex', flexDirection: 'column', gap: 13, alignItems: 'flex-start', paddingBottom: 40,
        }}>
          <p style={{ width: 287, fontWeight: 200, fontSize: 16, lineHeight: 1.4, color: '#838383', marginBottom: 6.2 }}>
            Tell us what we should add! Our team will then create the content.
          </p>

          <p className="rnc-label">GENERAL INFO</p>
          {Field({ k: 'title', children: (
            <input className={cls('title')} placeholder="Title (required) *" aria-label="Title" maxLength={80} {...bind('title')} />
          ) })}
          {Field({ k: 'category', children: (
            <div className="rnc-select">
              <select className={cls('category', f.category ? '' : 'is-empty')} aria-label="Category" {...bind('category')}>
                <option value="" disabled>Category (required) *</option>
                {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
              <Chevron style={{ position: 'absolute', right: 16, top: 20.5, pointerEvents: 'none' }} />
            </div>
          ) })}
          {Field({ k: 'address', children: (
            <input className={cls('address')} placeholder="Address (required) *" aria-label="Address" autoComplete="street-address" {...bind('address')} />
          ) })}
          <input className={cls('lookout')} placeholder="Describe what to look out for in more detail ..." aria-label="What to look out for" {...bind('lookout')} />

          <div style={{ display: 'flex', flexDirection: 'column', gap: 8, alignItems: 'flex-start', width: '100%' }}>
            <p className="rnc-label">PHOTOS</p>
            <div className="scroll-x" style={{ display: 'flex', gap: 5, alignItems: 'flex-start', maxWidth: '100%' }}>
              <div style={{
                width: 100, height: 100, flex: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden',
                background: 'rgba(248,207,170,0.15)', border: '1px solid rgba(241,123,19,0.3)', borderRadius: 16,
              }}>
                <div style={{ position: 'relative', width: 156, height: 103.959, flex: 'none' }}>
                  <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
                    <img alt="" src={a('6dcda.jpg')} style={{ position: 'absolute', height: '150.06%', left: '-6.41%', top: '-34.65%', width: '100%', maxWidth: 'none' }} />
                  </div>
                </div>
              </div>
              {photos.map((src, i) => (
                <div key={src} style={{ position: 'relative', width: 100, height: 100, flex: 'none', borderRadius: 16, overflow: 'hidden', border: '1px solid rgba(241,123,19,0.3)' }}>
                  <img alt={`Photo ${i + 2}`} src={src} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  <button type="button" className="tap" aria-label="Remove photo" onClick={() => setPhotos((p) => p.filter((x) => x !== src))} style={{
                    position: 'absolute', right: 6, top: 6, width: 22, height: 22, borderRadius: 11, background: 'rgba(255,255,255,0.9)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}>
                    <img alt="" src={a('4f7b0.svg')} style={{ width: 10, height: 10 }} />
                  </button>
                </div>
              ))}
              <button type="button" className="tap rnc-add" aria-label="Add photo" onClick={() => fileRef.current?.click()}
                style={{ position: 'relative', width: 100, height: 100, flex: 'none' }}>
                <InsetImg src="83581.svg" />
              </button>
              <input ref={fileRef} type="file" accept="image/*" multiple hidden onChange={onPhotos} />
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 8, alignItems: 'flex-start', width: '100%' }}>
            <p className="rnc-label">SOURCES</p>
            <div className="rnc-select">
              <select className={cls('source', f.source ? '' : 'is-empty')} aria-label="Sources" {...bind('source')}>
                <option value="">Select and add sources</option>
                {SOURCES.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
              <Chevron style={{ position: 'absolute', right: 16, top: 20.5, pointerEvents: 'none' }} />
            </div>
          </div>

          <div style={{ position: 'relative', width: 352, height: 0, flex: 'none' }}>
            <InsetImg src="d8c08.svg" inset="-0.5px 0" />
          </div>

          <p className="rnc-label">DETAILS</p>
          <textarea className={cls('details')} rows={2} aria-label="Details"
            placeholder="Write the story, legend or anything else you’d like to share here." {...bind('details')} />

          <div data-node-id="609:1826" style={{ display: 'flex', flexDirection: 'column', gap: 9, alignItems: 'center', justifyContent: 'center', width: '100%' }}>
            <button type="submit" className="ds-btn-primary t-r" data-node-id="609:1827" disabled={!valid} style={{
              width: '100%', height: 55, borderRadius: 16, border: '1px solid #f17b13',
              filter: valid ? 'drop-shadow(0px 4px 10px rgba(210,114,29,0.3))' : undefined,
              fontWeight: 600, fontSize: 16, lineHeight: '22.5px',
            }}>Submit content</button>
            <button type="button" className="tap" data-node-id="609:1829" onClick={() => go('609:1511')} style={{
              fontWeight: 400, fontSize: 15, lineHeight: '22.5px', color: '#f17b13', textAlign: 'center', whiteSpace: 'nowrap',
            }}>Cancel</button>
          </div>
        </form>
      </div>

      {/* intestazione bianca fissa (609:1846) */}
      <div style={{ position: 'absolute', left: -53, top: 0, width: 507, height: 113, background: '#fff', zIndex: 20 }} />
      <StatusBar />
      <p style={{ position: 'absolute', left: 25, top: 76, zIndex: 21, fontWeight: 600, fontSize: 24, lineHeight: 1.2, color: '#051d21', whiteSpace: 'nowrap' }}>
        New contribution
      </p>
      <CloseButton nodeId="609:1865" onClick={back} />

      <ResTabBarDashboard ids={{ root: '609:1831', biz: '609:1839', account: '609:1840', chat: '609:1841' }} />
    </div>
  )
}
