import React, { useMemo, useState } from 'react'
import StatusBar from '../components/StatusBar.jsx'
import { useNav } from '../lib/nav.jsx'
import { useStore } from '../lib/store.jsx'
import { useToast } from '../lib/toast.js'
import { a } from '../lib/asset.js'
import VisTabBar from './_VisTabBar.jsx'
import './VisitatoriEsplora.css'

export const id = '609:2084'
export const title = 'Visitatori — esplora (lista luoghi)'
export const group = 'Visitatori'

// Collegamenti dal prototipo Figma:
//  Abbazia di San Giorgio Maggiore → 612:2 · Venezia Stampa → 609:3119
//  Artigianato del Merletto "Da Rita" → 612:147 · Associazione culturale Spiazzi → 612:292
//  Tab bar: explore → 609:2391, saved → 609:1962, chat → 609:1868, info → 609:2804, account → 609:2700
// Aggiunti (non collegati in Figma): ricerca per nome/quartiere, filtri per categoria (chip), ordinamento A–Z/Z–A,
// cuori preferiti (toggleFavorite), toast "dettagli in arrivo" per i luoghi senza schermata di dettaglio.

const HEART_OFF = '37e67.svg' // cuore vuoto + chevron
const HEART_ON = '4ef9d.svg'  // cuore pieno + chevron

// Luoghi della lista (stesso ordine e contenuto del design). `img` = dimensioni dell'immagine dentro la miniatura 54×54.
export const PLACES = [
  { id: 'place-abbazia-san-giorgio', node: '609:2147', name: 'Abbazia di San Giorgio Maggiore', sub: 'Churches • Catholic basilica', cat: 'churches', district: 'Dorsoduro', km: '1.2 km', status: 'ok', statusText: 'Open', img: { src: '1059d.jpg', w: 56, h: 56 }, to: '612:2' },
  { id: 'place-aquaria', node: '609:2169', name: 'Aquaria', sub: 'Culture • independent exhibition spaces', cat: 'culture', district: 'San Polo', km: '0.3 km', status: 'ok', statusText: 'Open', img: { src: 'fdebc.jpg', w: 88, h: 110 } },
  { id: 'place-venezia-stampa', node: '609:6434', name: 'Venezia Stampa', sub: 'Craftes • Lettepress printing', cat: 'crafts', district: 'San Polo', km: '0.2 km', status: 'ok', statusText: 'Open', img: { src: 'fb945.jpg', w: 88, h: 58 }, to: '609:3119' },
  { id: 'place-baia-del-re', node: '609:2191', name: 'Area verde Baia del Re', sub: 'Public spaces • Parks', cat: 'public', district: 'Cannaregio', km: '1.3 km', status: 'ko', statusText: 'Under maintenance', img: { src: '8193e.jpg', w: 62, h: 56, crop: { left: '-0.54%', width: '120.43%' } } },
  { id: 'place-merletto-da-rita', node: '609:2213', name: 'Artigianato del Merletto “Da Rita”', sub: 'Crafts • Murano lace', cat: 'crafts', district: 'Murano', km: '10.1 km', status: 'ok', statusText: 'Open', img: { src: '9be6f.jpg', w: 69, h: 54, crop: { left: '-39.13%', width: '139.13%' } }, to: '612:147', heartOn: '5f0c9.svg' },
  { id: 'place-canottieri-giudecca', node: '609:2235', name: 'Associazione Canottieri Giudecca', sub: 'Tradition • Rowing clubs and boatyards', cat: 'tradition', district: 'Dorsoduro', km: '0.8 km', status: 'ko', statusText: 'Closed', img: { src: '88467.jpg', w: 54, h: 54 } },
  { id: 'place-spiazzi', node: '609:2257', name: 'Associazione culturale Spiazzi', sub: 'Culture • independent exhibition spaces', cat: 'culture', district: 'Castello', km: '1.5 km', status: 'ok', statusText: 'Open', img: { src: 'fa363.jpg', w: 54, h: 54 }, to: '612:292', heartOff: 'aa277.svg' },
  { id: 'place-remiera-san-giobbe', node: '609:2279', name: 'Associazione Remiera Punta S.Giobbe', sub: 'Tradition • Rowing clubs and boatyards', cat: 'tradition', district: 'Cannaregio', km: '1.3 km', status: 'ok', statusText: 'Open', img: { src: '32002.jpg', w: 96, h: 54 } },
  { id: 'place-settemari', node: '609:2301', name: 'Associazione Settemari', sub: 'Tradition • Rowing clubs and boatyards', cat: 'tradition', district: 'Cannaregio', km: '1.3 km', status: 'ok', statusText: 'Open', img: { src: 'c112b.jpg', w: 72, h: 54 } },
  { id: 'place-atelier-23', node: '609:2323', name: 'Atelier 23 SAS di Fosca Parisi & C.', sub: 'Crafts • Bespoke clothing', cat: 'crafts', district: 'Cannaregio', km: '0.4 km', status: 'ok', statusText: 'Open', img: { src: 'f5a6b.jpg', w: 54, h: 82 }, noBg: true, heartOn: '5f0c9.svg' },
]

const CHIPS = [
  { key: 'all', label: 'All', count: 300 },
  { key: 'crafts', label: 'Crafts', count: 50, icon: { src: '358e4.svg', w: 16.696, h: 16.46 } },
  { key: 'culture', label: 'Culture', count: 70, icon: { src: 'ddca4.svg', w: 16.651, h: 15.345 } },
  { key: 'shops', label: 'Shops', count: 49, icon: { src: '10868.svg', w: 14.692, h: 13.292, inset: '-0.75% -0.68%' } },
  { key: 'fountains', label: 'Fountains', count: 103, icon: { src: '793b3.svg', w: 13.693, h: 16.273, inset: '-1.58% -1.87%' } },
]

const COLLECTIONS = [
  { title: 'The churches of Venice', img: <img alt="" src={a('68ca5.jpg')} style={{ position: 'absolute', left: -78, top: 0, width: 354, height: 236, objectFit: 'cover', maxWidth: 'none' }} /> },
  { title: 'Contemporary Venice', img: (
    <div style={{ position: 'absolute', left: -39, top: -91, width: 220, height: 339, overflow: 'hidden' }}>
      <img alt="" src={a('7fcc5.jpg')} style={{ position: 'absolute', left: '-1.3%', top: 0, width: '102.6%', height: '100%', maxWidth: 'none' }} />
    </div>
  ) },
  { title: 'Print shops and bookbinders', img: <img alt="" src={a('f9611.jpg')} style={{ position: 'absolute', left: -127, top: -8, width: 375, height: 250, objectFit: 'cover', maxWidth: 'none' }} /> },
]

const light = (size, extra) => ({ fontWeight: 300, fontSize: size, lineHeight: '16px', color: '#051d21', whiteSpace: 'nowrap', textAlign: 'left', ...extra })

function Divider() {
  return (
    <div style={{ position: 'relative', width: 352, height: 0, flex: 'none' }}>
      <div style={{ position: 'absolute', inset: '-0.5px 0' }}><img alt="" src={a('af402.svg')} style={{ width: '100%', height: '100%' }} /></div>
    </div>
  )
}

function PlaceRow({ p, fav, onOpen, onFav }) {
  return (
    <div className="vx-row tap" role="button" tabIndex={0} data-node-id={p.node} onClick={onOpen}
      onKeyDown={(e) => { if (e.key === 'Enter') onOpen() }}
      style={{ background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%', cursor: 'pointer' }}>
      <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
        <div style={{
          width: 53.997, height: 53.997, flex: 'none', borderRadius: 12, overflow: 'hidden', border: '1px solid #0b698b',
          background: p.noBg ? undefined : '#0b698b', display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <div style={{ position: 'relative', width: p.img.w, height: p.img.h, flex: 'none', overflow: p.img.crop ? 'hidden' : undefined }}>
            {p.img.crop
              ? <img alt="" src={a(p.img.src)} style={{ position: 'absolute', top: 0, height: '100%', left: p.img.crop.left, width: p.img.crop.width, maxWidth: 'none' }} />
              : <img alt="" src={a(p.img.src)} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />}
          </div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 2, alignItems: 'flex-start', width: 204 }}>
          <p style={{ fontWeight: 400, fontSize: 13, lineHeight: 1.4, color: '#051d21', whiteSpace: 'nowrap' }}>{p.name}</p>
          <p style={light(11, { color: '#838383' })}>{p.sub}</p>
          <div style={{ display: 'flex', gap: 3, alignItems: 'center' }}>
            <img alt="" src={a('719e2.svg')} style={{ width: 6.524, height: 8, flex: 'none' }} />
            <p style={light(10)}>{p.district}</p>
            <p style={light(9)}>•</p>
            <p style={light(10)}>{p.km}</p>
            <p style={light(9)}>•</p>
            <div style={{
              display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '0 7px', borderRadius: 24,
              background: p.status === 'ok' ? '#ccf1bb' : 'rgba(198,26,26,0.1)',
            }}>
              <p style={light(10, { color: p.status === 'ok' ? '#33ab2f' : '#c42323' })}>{p.statusText}</p>
            </div>
          </div>
        </div>
      </div>
      {/* cuore + chevron: un unico SVG nel design; il cuore è un bottone a parte */}
      <div style={{ position: 'relative', width: 43.889, height: 17, flex: 'none' }}>
        <div style={{ position: 'absolute', inset: '0 -2.28% 0 0' }}>
          <img alt="" src={a(fav ? (p.heartOn || HEART_ON) : (p.heartOff || HEART_OFF))} style={{ width: '100%', height: '100%' }} />
        </div>
        <button className="tap" aria-label={fav ? 'Remove from favourites' : 'Save to favourites'} aria-pressed={fav}
          onClick={(e) => { e.stopPropagation(); onFav() }}
          style={{ position: 'absolute', left: -8, top: -8, width: 35, height: 33 }} />
      </div>
    </div>
  )
}

export default function VisitatoriEsplora() {
  const { go } = useNav()
  const { state, toggleFavorite } = useStore()
  const toast = useToast()
  const [cat, setCat] = useState('all')
  const [query, setQuery] = useState('')
  const [desc, setDesc] = useState(false)

  const list = useMemo(() => {
    const q = query.trim().toLowerCase()
    const out = PLACES.filter((p) => (cat === 'all' || p.cat === cat)
      && (!q || p.name.toLowerCase().includes(q) || p.district.toLowerCase().includes(q) || p.sub.toLowerCase().includes(q)))
    // A–Z = ordine del design; Z–A = ordine inverso
    return desc ? out.reverse() : out
  }, [cat, query, desc])

  const countLabel = cat === 'all' && !query.trim() ? '300 places' : `${list.length} ${list.length === 1 ? 'place' : 'places'}`

  const onFav = (p) => {
    const was = state.favorites.includes(p.id)
    toggleFavorite(p.id)
    toast(was ? 'Removed from saved places' : 'Saved to your places')
  }

  return (
    <div className="screen t-v" data-node-id="609:2084">
      {/* contenuto che scorre sotto l'intestazione */}
      <div className="scroll-y" style={{ position: 'absolute', left: 0, top: 115, width: 402, height: 712 }}>
        <div data-node-id="609:2085" style={{ position: 'relative', marginLeft: 25, width: 379, paddingTop: 455, paddingBottom: 112 }}>
          <p data-node-id="609:2344" style={{ position: 'absolute', left: 0, top: 0, width: 314, fontWeight: 200, fontSize: 16, lineHeight: 1.4, color: '#838383' }}>
            Shops, foundations, galleries and studios, shared by the people who live here.
          </p>

          {/* carousel collezioni */}
          <div className="scroll-x" data-node-id="609:2098" style={{ position: 'absolute', left: -25, top: 59, width: 402, height: 236 }}>
            <div style={{ display: 'flex', gap: 7, padding: '0 16px 0 27px', width: 'max-content' }}>
              {COLLECTIONS.map((c) => (
                <div key={c.title} style={{ position: 'relative', width: 148, height: 236, borderRadius: 10, overflow: 'hidden', flex: 'none' }}>
                  {c.img}
                  <div style={{ position: 'absolute', inset: 0, borderRadius: 10, backgroundImage: 'linear-gradient(204.91793399617757deg, rgba(0, 0, 0, 0) 50.353%, rgb(0, 0, 0) 112.07%)' }} />
                  <div style={{ position: 'absolute', left: 15, top: 222, width: 112, height: 91, transform: 'translateY(-100%)', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end' }}>
                    <p style={{ fontWeight: 400, fontSize: 14, lineHeight: 1.3, color: '#fff' }}>{c.title}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* barra di ricerca */}
          <label className="vx-search" data-node-id="609:2087" style={{
            position: 'absolute', left: 2, top: 318, width: 352, display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            padding: '12px 16px', borderRadius: 29, background: 'rgba(255,255,255,0.96)', backdropFilter: 'blur(20px)',
            border: '0.654px solid rgba(11,105,139,0.15)', boxShadow: '0px 2px 17px 0px rgba(0,0,0,0.2)', cursor: 'text',
          }}>
            <input type="text" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search by name or district" aria-label="Search by name or district" />
            <div style={{ position: 'relative', width: 12.496, height: 12.496, flex: 'none' }}>
              <div style={{ position: 'absolute', inset: '-6.4%' }}><img alt="" src={a('4a266.svg')} style={{ width: '100%', height: '100%' }} /></div>
            </div>
          </label>

          {/* chip categorie */}
          <div className="scroll-x" data-node-id="609:2111" style={{ position: 'absolute', left: -25, top: 369, width: 402, height: 46 }}>
            <div style={{ display: 'flex', gap: 7, padding: '6px 16px 6px 27px', width: 'max-content' }}>
              {CHIPS.map((c) => (
                <button key={c.key} className={`vx-chip tap ${cat === c.key ? 'is-selected' : ''}`} onClick={() => setCat(c.key)} aria-pressed={cat === c.key}>
                  {c.icon && (
                    <div style={{ position: 'relative', width: c.icon.w, height: c.icon.h, flex: 'none' }}>
                      <div style={{ position: 'absolute', inset: c.icon.inset || 0 }}><img alt="" src={a(c.icon.src)} style={{ width: '100%', height: '100%' }} /></div>
                    </div>
                  )}
                  <span style={{ fontSize: 12, lineHeight: 1.2 }}>{c.label}</span>
                  <span style={{ fontSize: 10, lineHeight: '16px' }}>{c.count}</span>
                </button>
              ))}
            </div>
          </div>

          <p data-node-id="609:2097" style={{ position: 'absolute', left: 5, top: 421, width: 113, fontWeight: 300, fontSize: 10, lineHeight: '20px', color: '#838383' }}>{countLabel}</p>
          {/* ordinamento A–Z (aggiunto: non collegato in Figma) */}
          <button className="tap" data-node-id="609:2093" onClick={() => setDesc((d) => !d)} aria-label="Sort"
            style={{ position: 'absolute', left: 285, top: 421, width: 72, height: 20 }}>
            <span style={{ position: 'absolute', right: 17, top: 0, fontWeight: 300, fontSize: 10, lineHeight: '20px', color: '#838383', whiteSpace: 'nowrap' }}>{desc ? 'Z–A' : 'A–Z'}</span>
            <span style={{ position: 'absolute', left: 65, top: 5, width: 0, height: 9 }}>
              <span style={{ position: 'absolute', inset: '-5.56% -3.68px', transform: desc ? 'rotate(180deg)' : undefined, transition: 'transform .15s' }}>
                <img alt="" src={a('d4a3e.svg')} style={{ width: '100%', height: '100%' }} />
              </span>
            </span>
          </button>
          <div data-node-id="609:2086" style={{ position: 'absolute', left: 2, top: 443, width: 352, height: 0 }}>
            <div style={{ position: 'absolute', inset: '-0.5px 0' }}><img alt="" src={a('b2cda.svg')} style={{ width: '100%', height: '100%' }} /></div>
          </div>

          {/* lista luoghi */}
          <div data-node-id="609:2146" style={{ marginLeft: 2, width: 352, display: 'flex', flexDirection: 'column', gap: 12, alignItems: 'center' }}>
            {list.map((p, i) => (
              <React.Fragment key={p.id}>
                {i > 0 && <Divider />}
                <PlaceRow p={p} fav={state.favorites.includes(p.id)} onFav={() => onFav(p)}
                  onOpen={() => (p.to ? go(p.to) : toast('Details coming soon'))} />
              </React.Fragment>
            ))}
            {list.length === 0 && (
              <p style={{ marginTop: 24, fontWeight: 200, fontSize: 16, lineHeight: 1.4, color: '#838383', textAlign: 'center' }}>No places found</p>
            )}
          </div>
        </div>
      </div>

      <VisTabBar active="list" ids={{ info: '609:2349', account: '609:2353', saved: '609:2355', list: '609:2357', chat: '609:2364', explore: '609:2369' }} />

      {/* intestazione fissa */}
      <div data-node-id="609:2372" style={{ position: 'absolute', left: -22, top: -32, width: 507, height: 147, background: '#fff' }} />
      <StatusBar />
      <p data-node-id="609:2390" style={{ position: 'absolute', left: 25, top: 76, fontWeight: 600, fontSize: 24, lineHeight: 1.2, color: '#051d21', whiteSpace: 'nowrap' }}>Explore places</p>
    </div>
  )
}
