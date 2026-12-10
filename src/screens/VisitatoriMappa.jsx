import React, { useState } from 'react'
import StatusBar from '../components/StatusBar.jsx'
import { useNav } from '../lib/nav.jsx'
import { useStore } from '../lib/store.jsx'
import { a } from '../lib/asset.js'
import { VisitorTabBar, Glyph, readFilters } from './VisMappaShared.jsx'
import ZoomMap from './_ZoomMap.jsx'
import { MAP } from './_mapData.js'

export const id = '609:2391'
export const title = 'Visitatori — mappa (home)'
export const group = 'Visitatori'

// Collegamenti dal prototipo Figma:
//  Text Input "Where would you like to go?" → 609:3716 (navigazione / percorso)
//  Button filtri                             → 609:3264 (filtri)
//  tab bar: info, account, saved, list, chat → schermate standard
// Mappa: file "mappa.svg" fornito dall'autrice (3489×1934). Base (acqua, terreno, strade) come immagine vettoriale;
//  sopra, disegnati in SVG: canali e luoghi principali (sempre visibili), posizione utente, fermate dei mezzi pubblici
//  (sempre visibili) e luoghi/attività (pin colorati, visibili secondo i filtri).
// Aggiunti (non collegati in Figma):
//  - pan e zoom della mappa (dito: trascina e pizzica; computer: trascina, rotellina, pinch del trackpad, pulsanti + / −)
//  - pop-up su pin e fermate con "Directions" → 609:3716
//  - fontanelle di esempio (non mappate nel file), visibili con il filtro "Drinking fountains"
//  - chip categoria selezionabili, salvati con setMapFilters

const CHIPS = [
  { key: 'crafts', label: 'Crafts', node: '609:2560', icon: '90606.svg', w: 16.696, h: 16.46, glyph: true },
  { key: 'culture', label: 'Culture', node: '609:2567', icon: '51f3e.svg', w: 16.651, h: 15.346 },
  { key: 'business', label: 'Shops', node: '609:2579', icon: '066de.svg', w: 14.692, h: 13.292 },
  { key: 'fountains', label: 'Drinking fountains', node: '609:2584', icon: '793b3.svg', w: 13.693, h: 16.273, inset: [-0.257, -0.256, 14.205, 16.787] },
  { key: 'churches', label: 'Churches', node: '609:2588', icon: '63400.svg', w: 16.17, h: 16.674 },
  { key: 'green', label: 'Green spaces', node: '609:2598', icon: 'f1ba3.svg', w: 16, h: 18 },
  { key: 'boatyards', label: 'Boatyards and rowing clubs', node: '609:2602', icon: '2c217.svg', w: 25.811, h: 19.306 },
]
const CHIP = Object.fromEntries(CHIPS.map((c) => [c.key, c]))

// Tipi di luogo della mappa (colore del pin nel file dell'autrice) → filtri dell'interfaccia.
// `on(filters)`: il pin è visibile se è attivo il chip corrispondente o la categoria/sotto-categoria nei filtri.
const hasSub = (f, cat) => f.subcategories.some((s) => s.startsWith(cat + '/'))
const sub = (f, cat, ...labels) => labels.some((l) => f.subcategories.includes(`${cat}/${l}`))
const culture = (f, ...labels) => f.categories.includes('culture') && (!hasSub(f, 'culture') || sub(f, 'culture', ...labels))
const crafts = (f, ...labels) => f.categories.includes('crafts') && (!hasSub(f, 'crafts') || sub(f, 'crafts', ...labels))
const TYPES = {
  palaces: { label: 'Historic Palaces, Scuole Grandi', color: '#FFD34E', on: (f) => culture(f, 'Historic Palaces', 'Scuole Grandi') },
  churches: { label: 'Churches', color: '#E8AE08', on: (f) => f.categories.includes('churches') || culture(f, 'Churches') },
  artisans: { label: 'Local crafts', color: '#F17B13', on: (f) => crafts(f, 'Artisan shops', 'Atelier', 'Glass furnaces', 'Bookbinders', 'Print shops') },
  bookshops: { label: 'Local businesses', color: '#EF6FB5', on: (f) => f.categories.includes('business') },
  foundations: { label: 'Art foundations, Exhibition spaces', color: '#B533A8', on: (f) => culture(f, 'Art foundations', 'Exhibition spaces') },
  theaters: { label: 'Theatres', color: '#7833B5', on: (f) => culture(f, 'Theatres') },
  boatyards: { label: 'Boatyards and rowing clubs', color: '#0B698B', on: (f) => f.categories.includes('boatyards') || crafts(f, 'Rowing clubs') },
  neighborhood: { label: 'Local businesses', color: '#24AFC1', on: (f) => f.categories.includes('business') },
  parks: { label: 'Green spaces', color: '#55A552', on: (f) => f.categories.includes('green') },
  services: { label: 'Useful services', color: '#3CD3E1', on: (f) => f.categories.includes('services') },
}

// Fontanelle: non mappate nel file → alcune posizioni di esempio (aggiunte), accanto ad altri luoghi della mappa.
const FOUNTAINS = MAP.pins.filter((p) => p[2] === 'neighborhood' || p[2] === 'parks')
  .filter((_, i) => i % 4 === 0).slice(0, 14).map((p, i) => ({ id: `fountain-${i}`, x: p[0] + 18, y: p[1] - 4 }))

export default function VisitatoriMappa() {
  const { go } = useNav()
  const { state, setMapFilters } = useStore()
  const filters = readFilters(state)
  const [open, setOpen] = useState(null) // pop-up aperto: { key, kind, x, y, type }

  const toggleChip = (key) => {
    const on = filters.categories.includes(key)
    const categories = on ? filters.categories.filter((c) => c !== key) : [...filters.categories, key]
    setMapFilters({ categories, touched: true })
  }
  const fountainsOn = filters.categories.includes('fountains')
  const toggleOpen = (item) => setOpen((o) => (o && o.key === item.key ? null : item))

  // dimensioni a schermo: i pin restano della stessa grandezza a ogni zoom,
  // le etichette (luoghi e canali) seguono lo zoom entro limiti che le mantengono leggibili
  const pinS = (z) => 0.9 / z
  const labelS = (z) => Math.min(Math.max(z, 0.85), 1.35) / z
  const around = (cx, cy, s) => `translate(${cx} ${cy}) scale(${s}) translate(${-cx} ${-cy})`

  const renderMap = (z) => (
    <>
      <img alt="" data-map-bg="" src={a('map-base-v2.svg')} draggable={false}
        style={{ position: 'absolute', left: 0, top: 0, width: MAP.W * z, height: MAP.H * z, maxWidth: 'none' }} />
      <svg width={MAP.W * z} height={MAP.H * z} viewBox={`0 0 ${MAP.W} ${MAP.H}`}
        style={{ position: 'absolute', left: 0, top: 0, overflow: 'visible', pointerEvents: 'none' }}>
        <defs dangerouslySetInnerHTML={{ __html: MAP.grad }} />
        {/* canali e luoghi principali: sempre visibili */}
        {MAP.labels.map((l, i) => (
          <path key={i} d={l.d} fill={l.fill} transform={around(l.cx, l.cy, labelS(z))}
            stroke={l.kind === 'place' ? '#fff' : 'none'} strokeWidth={l.kind === 'place' ? 2.4 : 0} paintOrder="stroke" strokeLinejoin="round" />
        ))}
        {/* posizione dell'utente */}
        <path d={MAP.you.cone} fill="url(#Sfumatura_senza_nome)" />
        <circle cx={MAP.you.cx} cy={MAP.you.cy} r={MAP.you.r} fill="#F17B13" stroke="#fff" strokeWidth="1.2"
          transform={around(MAP.you.cx, MAP.you.cy, labelS(z))} />
        {/* fermate dei mezzi pubblici: sempre visibili */}
        {MAP.stops.map(([x, y], i) => {
          const c = MAP.stopSize / 2
          return (
            <g key={`s${i}`} transform={`${around(x + c, y + c, pinS(z) * 1.1)} translate(${x} ${y})`}
              style={{ pointerEvents: 'auto', cursor: 'pointer' }} onClick={() => toggleOpen({ key: `s${i}`, kind: 'stop', x: x + c, y })}>
              <rect width={MAP.stopSize} height={MAP.stopSize} rx="3.3" fill="#0B698B" stroke="#fff" strokeWidth="1" />
              <path d={MAP.stopIcon} fill="#fff" />
            </g>
          )
        })}
        {/* luoghi e attività: visibili secondo i filtri */}
        {MAP.pins.map(([x, y, t], i) => (TYPES[t].on(filters) ? (
          <g key={`p${i}`} transform={`translate(${x} ${y}) scale(${pinS(z)})`}
            style={{ pointerEvents: 'auto', cursor: 'pointer' }} onClick={() => toggleOpen({ key: `p${i}`, kind: 'place', type: t, x, y: y - 40 * pinS(z) })}>
            <path d={MAP.pinOuter} fill={TYPES[t].color} stroke={open?.key === `p${i}` ? '#051d21' : 'none'} strokeWidth="1.5" />
            <path d={MAP.pinInner} fill="#fff" />
          </g>
        ) : null))}
        {/* fontanelle (aggiunte) */}
        {fountainsOn && FOUNTAINS.map((f) => (
          <g key={f.id} transform={`translate(${f.x} ${f.y}) scale(${pinS(z)})`}
            style={{ pointerEvents: 'auto', cursor: 'pointer' }} onClick={() => toggleOpen({ key: f.id, kind: 'fountain', x: f.x, y: f.y - 14 * pinS(z) })}>
            <circle r="13" fill="#fff" stroke="rgba(11,105,139,0.3)" strokeWidth="0.8" />
            <image href={a('793b3.svg')} x="-6.85" y="-8.1" width="13.7" height="16.3" />
          </g>
        ))}
      </svg>
    </>
  )

  // pop-up (coordinate dello schermo, non si ingrandisce con lo zoom)
  const renderPopup = ({ toScreen }) => {
    if (!open) return null
    const p = toScreen(open.x, open.y)
    const title = open.kind === 'stop' ? 'Vaporetto stop' : open.kind === 'fountain' ? 'Drinking fountains' : TYPES[open.type].label
    const color = open.kind === 'place' ? TYPES[open.type].color : '#0B698B'
    return (
      <div onPointerDown={(e) => e.stopPropagation()} onClick={(e) => e.stopPropagation()} style={{
        position: 'absolute', zIndex: 5, left: Math.min(Math.max(p.x - 110, 12), 402 - 232), top: p.y - 74, width: 220,
        display: 'flex', alignItems: 'center', gap: 10, padding: '10px 12px', background: '#fff', borderRadius: 14,
        border: '0.654px solid rgba(11,105,139,0.15)', boxShadow: '0 2px 17px rgba(0,0,0,0.2)', cursor: 'default',
      }}>
        <span style={{ width: 10, height: 10, borderRadius: 5, background: color, flex: 'none' }} />
        <div style={{ flex: 1, minWidth: 0 }}>
          <p style={{ fontWeight: 500, fontSize: 13, lineHeight: 1.2, color: '#051d21' }}>{title}</p>
          <button className="ds-btn-tertiary" style={{ fontSize: 12, marginTop: 2 }} onClick={() => go('609:3716')}>Directions →</button>
        </div>
      </div>
    )
  }

  return (
    <div className="screen t-v" data-node-id="609:2391" style={{ background: '#aee6f8' }}>
      <ZoomMap w={MAP.W} h={MAP.H} focus={{ x: MAP.you.cx, y: MAP.you.cy }} zoom0={0.8} minZoom={0.45} maxZoom={2.5}
        bg="#aee6f8" onBackgroundTap={() => setOpen(null)} render={renderMap} overlay={renderPopup} />

      {/* barra di ricerca */}
      <div data-node-id="609:2612" style={{
        position: 'absolute', left: 25, top: 61, width: 352, height: 53.302, zIndex: 10,
        display: 'flex', gap: 12, alignItems: 'center', padding: '12px 16px',
        background: 'rgba(255,255,255,0.96)', border: '0.654px solid rgba(11,105,139,0.15)', borderRadius: 29,
        boxShadow: '0px 2px 17px 0px rgba(0,0,0,0.2)', backdropFilter: 'blur(20px)', WebkitBackdropFilter: 'blur(20px)',
      }}>
        <img alt="" src={a('97cd5.svg')} style={{ width: 16.995, height: 16.995, flex: 'none' }} />
        <button data-node-id="609:2616" onClick={() => go('609:3716')} style={{ flex: '255.748 0 0', minWidth: 1, height: 19.997, display: 'flex', alignItems: 'center', overflow: 'hidden', textAlign: 'left' }}>
          <span style={{ fontWeight: 200, fontSize: 16, lineHeight: 1.4, color: 'rgba(5,29,33,0.5)', whiteSpace: 'nowrap' }}>Where would you like to go?</span>
        </button>
        <button className="tap" aria-label="Filters" data-node-id="609:2618" onClick={() => go('609:3264')} style={{
          width: 27.994, height: 27.994, borderRadius: 18, background: '#0b698b', flex: 'none',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <img alt="" src={a('61308.svg')} style={{ width: 12.991, height: 12.991 }} />
        </button>
      </div>

      {/* chip categorie (scorrono in orizzontale) */}
      <div className="scroll-x" data-node-id="609:2559" style={{ position: 'absolute', left: 0, top: 120.3, width: 402, height: 48, zIndex: 10, padding: '6px 0 0 25px' }}>
        <div style={{ display: 'flex', gap: 7, alignItems: 'flex-start', width: 'max-content', paddingRight: 25 }}>
          {CHIPS.map((c) => {
            const sel = filters.categories.includes(c.key)
            return (
              <button key={c.key} data-node-id={c.node} className={`ds-chip vm-chip ${sel ? 'is-selected' : ''}`} onClick={() => toggleChip(c.key)}>
                <span style={{ position: 'relative', width: c.w, height: c.h, flex: 'none' }}>
                  {c.glyph
                    ? <Glyph src={a(c.icon)} color={sel ? '#fff' : '#0b698b'} style={{ inset: 0 }} />
                    : c.inset
                      ? <img alt="" src={a(c.icon)} style={{ position: 'absolute', top: c.inset[0], left: c.inset[1], width: c.inset[2], height: c.inset[3], maxWidth: 'none' }} />
                      : <img alt="" src={a(c.icon)} style={{ position: 'absolute', inset: 0, width: c.w, height: c.h }} />}
                </span>
                {c.label}
              </button>
            )
          })}
        </div>
      </div>

      <StatusBar />
      <VisitorTabBar ids={{ root: '609:2673', explore: '609:2697', list: '609:2685', saved: '609:2683', chat: '609:2692', info: '609:2677', account: '609:2681' }} />
    </div>
  )
}
