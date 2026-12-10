import React, { useRef, useState } from 'react'
import StatusBar from '../components/StatusBar.jsx'
import { useNav } from '../lib/nav.jsx'
import { useStore } from '../lib/store.jsx'
import { useToast } from '../lib/toast.js'
import { a } from '../lib/asset.js'
import { VisitorTabBar, Glyph, readFilters } from './VisMappaShared.jsx'

export const id = '609:3264'
export const title = 'Visitatori — mappa, filtri'
export const group = 'Visitatori'

// Collegamenti dal prototipo Figma:
//  Button "Apply filters"  → Back (torna alla mappa); qui salva anche i filtri con setMapFilters
//  Button X (chiudi)       → 609:2391 (senza salvare)
//  tab bar                 → schermate standard
// Card categoria, sotto-categorie e slider distanza sono interattivi (stato locale, salvato su "Apply").
// "Frame 211" (609:3265) è il contenitore che scorre in verticale: card espandibili con le sotto-categorie
// (Local crafts e, ora, Cultural attractions), raggio e pulsante. Sotto-categorie salvate come "categoria/etichetta".

const CATS = [
  { key: 'crafts', node: '609:3266', chipsNode: '609:3280', title: 'Local crafts', sub: 'Shops, studios, rowing clubs, workshops', subSize: 10.8,
    icon: 'c79d3.svg', g: { left: 10.651, top: 10.811, width: 22.696, height: 22.376 },
    rows: [['Artisan shops', 'Rowing clubs', 'Atelier'], ['Glass furnaces', 'Bookbinders', 'Print shops']] },
  { key: 'culture', node: '625:6654', chipsNode: '625:6668', title: 'Cultural attractions', sub: 'Churches, historic palaces, foundations ...', subSize: 10.6,
    icon: '42d13.svg', g: { left: 9.554, top: 10.823, width: 24.889, height: 22.351 },
    rows: [['Historic Palaces', 'Scuole Grandi', 'Churches'], ['Art foundations', 'Exhibition spaces', 'Theatres']] },
  { key: 'business', node: '609:3312', title: 'Local businesses', sub: 'Local shops, bookshops, bacari wine bars ...', subSize: 10.1,
    icon: '3503f.svg', g: { left: 10.32, top: 11.433, width: 23.358, height: 21.131 } },
  { key: 'fountains', node: '609:3324', title: 'Drinking fountains', sub: 'Refill your bottle — plastic-free ♻️', subSize: 12,
    // wrapper con inset negativo (-1.58% / -1.87%) come nel design
    icon: '188a9.svg', g: { left: 11.32 - 0.4, top: 9.308 - 0.401, width: 21.358 * 1.0374, height: 25.382 * 1.0316 } },
  { key: 'services', node: '609:3336', title: 'Useful services', sub: 'Public toilets, supermarkets, pharmacies ...', subSize: 10.3,
    icon: 'b1402.svg', g: { left: 10.998, top: 11.998, width: 22, height: 20 } },
]

// Cursore del raggio (stile del Design System): gestito con il dito/mouse in JavaScript,
// così scorre fluido anche sul telefono (il cursore nativo dentro un pannello che scorre andava a scatti).
const R_MIN = 100, R_MAX = 1000
function RadiusSlider({ value, onChange }) {
  const track = useRef(null)
  const [drag, setDrag] = useState(false)
  const [live, setLive] = useState(value) // posizione continua durante il trascinamento
  const pos = drag ? live : value
  const p = (pos - R_MIN) / (R_MAX - R_MIN)
  const fromEvent = (e) => {
    const r = track.current.getBoundingClientRect()
    const k = Math.min(Math.max((e.clientX - r.left) / r.width, 0), 1)
    return R_MIN + k * (R_MAX - R_MIN)
  }
  const set = (v) => { setLive(v); onChange(Math.round(v / 10) * 10) }
  return (
    <div ref={track} role="slider" tabIndex={0} aria-label="Exploration radius" data-node-id="609:3352"
      aria-valuemin={R_MIN} aria-valuemax={R_MAX} aria-valuenow={value}
      onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); setDrag(true); set(fromEvent(e)) }}
      onPointerMove={(e) => { if (drag) set(fromEvent(e)) }}
      onPointerUp={() => setDrag(false)} onPointerCancel={() => setDrag(false)}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight' || e.key === 'ArrowUp') onChange(Math.min(R_MAX, value + 50))
        if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') onChange(Math.max(R_MIN, value - 50))
      }}
      style={{ position: 'relative', flex: '239.38 0 0', minWidth: 1, height: 32, margin: '-8px 0', cursor: 'pointer', touchAction: 'none', outline: 'none' }}>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 15, height: 2, borderRadius: 2, background: '#e6e6e6' }} />
      <div style={{ position: 'absolute', left: 0, width: `${p * 100}%`, top: 15, height: 2, borderRadius: 2, background: 'var(--visitor)' }} />
      <div style={{
        position: 'absolute', left: `${p * 100}%`, top: 16, width: drag ? 14 : 10, height: drag ? 14 : 10, borderRadius: '50%',
        background: 'var(--visitor)', transform: 'translate(-50%, -50%)', transition: 'width .1s, height .1s',
        boxShadow: drag ? '0 0 0 6px rgba(11,105,139,0.15)' : 'none',
      }} />
    </div>
  )
}

export default function VisitatoriMappaFiltri() {
  const { go, back } = useNav()
  const { state, setMapFilters } = useStore()
  const toast = useToast()
  const init = readFilters(state)
  const [cats, setCats] = useState(init.categories)
  const [subs, setSubs] = useState(init.subcategories)
  const [distance, setDistance] = useState(init.distance)

  const toggle = (list, setList, k) => setList(list.includes(k) ? list.filter((x) => x !== k) : [...list, k])
  const active = CATS.filter((c) => cats.includes(c.key)).length

  const apply = () => {
    setMapFilters({ categories: cats, subcategories: subs, distance, touched: true })
    toast(`Filters applied · ${distance} m`)
    back('609:2391')
  }

  return (
    <div className="screen t-v" data-node-id="609:3264">
      {/* contenuto che scorre sotto l'intestazione bianca (Rectangle 79 copre fino a y=113) */}
      <div className="scroll-y" style={{ position: 'absolute', left: 0, top: 113, width: 402, height: 620 }}>
        <div data-node-id="609:3265" style={{ position: 'relative', margin: '12px 0 0 25px', width: 350, paddingBottom: 24 }}>
          <p data-node-id="609:3360" style={{ width: 301, fontWeight: 200, fontSize: 16, lineHeight: 1.4, color: '#838383' }}>
            Choose the categories to include in your routes and set your exploration radius.
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 21 }}>
            {CATS.map((c) => {
              const on = cats.includes(c.key)
              const expanded = on && c.rows
              return (
                <div key={c.key} data-node-id={c.node} className="vm-card" style={{
                  width: 350, borderRadius: 16, overflow: 'hidden', display: 'flex', flexDirection: 'column',
                  border: `1px solid ${on ? '#0b698b' : 'rgba(23,149,168,0.3)'}`,
                  background: on ? 'rgba(11,105,139,0.07)' : '#fff',
                  boxShadow: expanded ? '0px 4px 20px 0px rgba(22,117,117,0.1)' : 'none',
                }}>
                  <button onClick={() => toggle(cats, setCats, c.key)} aria-pressed={on} style={{
                    display: 'flex', gap: 12, alignItems: 'center', padding: 16, width: '100%', textAlign: 'left',
                    marginBottom: expanded ? -11 : 0,
                  }}>
                    <span style={{
                      position: 'relative', width: 43.998, height: 43.998, borderRadius: 12, flex: 'none',
                      background: on ? '#0b698b' : 'rgba(156,211,216,0.2)',
                      border: on ? '0.654px solid #0b698b' : 'none', transition: 'background .15s',
                    }}>
                      <Glyph src={a(c.icon)} color={on ? '#fff' : '#0b698b'} style={c.g} />
                    </span>
                    <span style={{ flex: '1 0 0', minWidth: 1, display: 'flex', flexDirection: 'column' }}>
                      <span style={{ fontWeight: 500, fontSize: 16, lineHeight: 1.4, letterSpacing: 0.2, whiteSpace: 'nowrap', color: expanded ? '#0b698b' : '#051d21' }}>{c.title}</span>
                      <span style={{ height: 18, paddingTop: 2, fontWeight: 300, fontSize: c.subSize, lineHeight: 1.2, color: '#051d21', whiteSpace: 'nowrap' }}>{c.sub}</span>
                    </span>
                    <span className={`ds-toggle vm-toggle ${on ? 'is-on' : ''}`} />
                  </button>
                  {expanded && (
                    <div data-node-id={c.chipsNode} style={{ height: 86.587, padding: '8.18px 0 0 15.99px', display: 'flex', flexDirection: 'column', gap: 9.8 }}>
                      {c.rows.map((row, i) => (
                        <div key={i} style={{ display: 'flex', gap: 4.3, flexWrap: 'nowrap' }}>
                          {row.map((label) => {
                            const k = `${c.key}/${label}`
                            const sel = subs.includes(k)
                            return <button key={k} aria-pressed={sel} className={`vm-sub ${sel ? 'is-selected' : ''}`} onClick={() => toggle(subs, setSubs, k)}>{label}</button>
                          })}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )
            })}

            {/* raggio di esplorazione */}
            <div data-node-id="609:3347" style={{ width: 350, padding: 16, background: '#fff', border: '1px solid rgba(23,149,168,0.3)', borderRadius: 16 }}>
              <p style={{ fontWeight: 500, fontSize: 16, lineHeight: 1.4, letterSpacing: 0.2, color: '#051d21', whiteSpace: 'nowrap' }}>
                Exploration radius (100–1000 <span style={{ fontWeight: 300, fontSize: 12 }}>m)</span>
              </p>
              <div style={{ paddingTop: 8, display: 'flex', gap: 12, alignItems: 'center', width: 315.367 }}>
                <RadiusSlider value={distance} onChange={setDistance} />
                <p data-node-id="609:3357" style={{ width: 63.991, flex: 'none', textAlign: 'right', fontWeight: 500, fontSize: 16, lineHeight: 1.4, letterSpacing: 0.2, color: '#0b698b', whiteSpace: 'nowrap' }}>
                  {distance} m
                </p>
              </div>
            </div>

            <button className="ds-btn-primary t-v" data-node-id="609:3358" onClick={apply} style={{
              width: 350.005, height: 54.487, borderRadius: 16, filter: 'drop-shadow(0px 4px 10px rgba(11,105,139,0.3))', flex: 'none',
            }}>
              <span style={{ fontWeight: 600, fontSize: 16, lineHeight: '22.5px', color: '#fff', whiteSpace: 'nowrap' }}>
                Apply filters ({active} active<span style={{ fontWeight: 300, fontSize: 12 }}>)</span>
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* intestazione */}
      <div data-node-id="609:3361" style={{ position: 'absolute', left: -76, top: -268, width: 507, height: 381, background: '#fff' }} />
      <p data-node-id="609:3362" style={{ position: 'absolute', left: 25, top: 76, width: 301, fontWeight: 600, fontSize: 24, lineHeight: 1.2, color: '#051d21' }}>
        What will you discover?
      </p>
      <button className="tap" aria-label="Close" data-node-id="609:3363" onClick={() => go('609:2391')} style={{
        position: 'absolute', left: 337, top: 64, width: 39.998, height: 39.998, borderRadius: 9,
        background: 'rgba(11,105,139,0.07)', display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}>
        <img alt="" src={a('580df.svg')} style={{ width: 15.995, height: 15.995 }} />
      </button>

      <StatusBar />
      <VisitorTabBar ids={{ root: '609:3383', explore: '609:3407', list: '609:3395', saved: '609:3393', chat: '609:3402', info: '609:3387', account: '609:3391' }} />
    </div>
  )
}
