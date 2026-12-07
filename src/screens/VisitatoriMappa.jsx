import React, { useState } from 'react'
import StatusBar from '../components/StatusBar.jsx'
import { useNav } from '../lib/nav.jsx'
import { useStore } from '../lib/store.jsx'
import { useToast } from '../lib/toast.js'
import { a } from '../lib/asset.js'
import { VisitorTabBar, Glyph, readFilters, PannableMap } from './VisMappaShared.jsx'

export const id = '609:2391'
export const title = 'Visitatori — mappa (home)'
export const group = 'Visitatori'

// Collegamenti dal prototipo Figma:
//  Text Input "Where would you like to go?" → 609:3716 (navigazione / percorso)
//  Button filtri                             → 609:3264 (filtri)
//  tab bar: info, account, saved, list, chat → schermate standard
// Mappa: export intero del frame "mappa" 609:2392 (2876×1597, a -754, -118 nel frame), trascinabile.
//  L'export contiene già etichette, posizione utente e icone "trasporti pubblici" (625:6625).
// Aggiunti (non collegati in Figma):
//  - pan della mappa (mouse / touch / trackpad) entro i bordi della mappa
//  - icone "trasporti pubblici" cliccabili, SEMPRE visibili (indipendenti dai filtri): nome fermata + "Directions" → 609:3716
//  - pin dei luoghi per categoria, visibili solo se la categoria è attiva nei filtri (chip qui sopra o schermata filtri);
//    pop-up con cuore preferiti (toggleFavorite) e "Directions" → 609:3716
//  - chip categoria selezionabili, salvati con setMapFilters

const MAP = { w: 2876, h: 1597, x0: -754, y0: -118 }

// Gruppo "trasporti pubblici" 625:6625 — coordinate dei nodi dentro la mappa (14×14). Nomi fermata: aggiunti.
const TRANSPORT = [
  { node: '609:2621', x: 986, y: 551, name: 'Ferrovia' },
  { node: '609:2624', x: 939, y: 614, name: 'Ferrovia B' },
  { node: '609:2627', x: 879, y: 653, name: 'Piazzale Roma' },
  { node: '609:2630', x: 862, y: 621, name: 'Piazzale Roma B' },
  { node: '609:2633', x: 793, y: 655, name: 'Santa Chiara' },
  { node: '609:2636', x: 780, y: 670, name: 'Santa Chiara B' },
  { node: '609:2639', x: 1093, y: 513, name: 'Riva de Biasio' },
  { node: '609:2642', x: 1067, y: 397, name: 'Guglie' },
  { node: '609:2645', x: 952, y: 355, name: 'Crea' },
]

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

// Pin dei luoghi (aggiunti: non presenti nel design) in coordinate della mappa; legati ai filtri.
const PLACES = [
  { id: 'craft-fornace-ferro', cat: 'crafts', x: 1054, y: 318, name: 'Fornace del Ferro — glass' },
  { id: 'craft-legatoria-polliero', cat: 'crafts', x: 1104, y: 448, name: 'Legatoria Polliero' },
  { id: 'craft-remer-saverio', cat: 'crafts', x: 834, y: 758, name: 'Remèr Saverio Pastor' },
  { id: 'craft-stamperia-tolentini', cat: 'crafts', x: 1024, y: 718, name: 'Stamperia Tolentini' },
  { id: 'craft-bottega-maschere', cat: 'crafts', x: 1350, y: 620, name: 'Bottega delle Maschere' },
  { id: 'culture-scuola-san-rocco', cat: 'culture', x: 1084, y: 638, name: 'Scuola Grande di San Rocco' },
  { id: 'culture-ca-pesaro', cat: 'culture', x: 1420, y: 820, name: 'Ca’ Pesaro' },
  { id: 'culture-tolentini', cat: 'culture', x: 894, y: 808, name: 'Archivio dei Tolentini' },
  { id: 'shop-libreria-cannaregio', cat: 'business', x: 1004, y: 368, name: 'Libreria di Cannaregio' },
  { id: 'shop-bacaro-tagliapietra', cat: 'business', x: 1124, y: 738, name: 'Bacaro da Tagliapietra' },
  { id: 'fountain-lista-spagna', cat: 'fountains', x: 959, y: 418, name: 'Fountain — Lista di Spagna' },
  { id: 'fountain-piazzale-roma', cat: 'fountains', x: 814, y: 678, name: 'Fountain — Piazzale Roma' },
  { id: 'fountain-tolentini', cat: 'fountains', x: 1054, y: 798, name: 'Fountain — Campo dei Tolentini' },
  { id: 'church-scalzi', cat: 'churches', x: 1134, y: 568, name: 'Chiesa degli Scalzi' },
  { id: 'church-san-nicola', cat: 'churches', x: 984, y: 818, name: 'San Nicola da Tolentino' },
  { id: 'church-frari', cat: 'churches', x: 1250, y: 700, name: 'Basilica dei Frari' },
  { id: 'green-papadopoli', cat: 'green', x: 794, y: 818, name: 'Giardino Papadopoli' },
  { id: 'boat-remiera-santa-chiara', cat: 'boatyards', x: 784, y: 738, name: 'Remiera Santa Chiara' },
]

const PIN = 24

export default function VisitatoriMappa() {
  const { go } = useNav()
  const { state, setMapFilters, toggleFavorite } = useStore()
  const toast = useToast()
  const filters = readFilters(state)
  const [open, setOpen] = useState(null) // { kind: 'stop' | 'place', id }

  const toggleChip = (key) => {
    const on = filters.categories.includes(key)
    const categories = on ? filters.categories.filter((c) => c !== key) : [...filters.categories, key]
    setMapFilters({ categories, touched: true })
  }
  const places = PLACES.filter((p) => filters.categories.includes(p.cat))
  const stop = open?.kind === 'stop' && TRANSPORT.find((t) => t.node === open.id)
  const place = open?.kind === 'place' && places.find((p) => p.id === open.id)
  const fav = place && state.favorites.includes(place.id)
  const toggleOpen = (kind, id) => setOpen((o) => (o && o.kind === kind && o.id === id ? null : { kind, id }))

  // pop-up ancorato al pin (dentro la mappa: si muove con lei)
  const popupStyle = (x, y) => ({
    position: 'absolute', zIndex: 5, left: x - 110, top: y - 70, width: 220,
    display: 'flex', alignItems: 'center', gap: 10, padding: '10px 12px', background: '#fff', borderRadius: 14,
    border: '0.654px solid rgba(11,105,139,0.15)', boxShadow: '0 2px 17px rgba(0,0,0,0.2)', cursor: 'default',
  })

  return (
    <div className="screen t-v" data-node-id="609:2391" style={{ background: '#aee6f8' }}>
      <PannableMap nodeId="609:2392" src="map-base-609-2391.jpg" {...MAP} bg="#aee6f8" onBackgroundTap={() => setOpen(null)}>
        {/* pin dei luoghi (legati ai filtri) */}
        {places.map((p) => {
          const c = CHIP[p.cat]
          const k = Math.min(13 / c.w, 13 / c.h)
          return (
            <button key={p.id} className={`vm-pin vm-place tap ${open?.id === p.id ? 'is-open' : ''}`} aria-label={p.name}
              onClick={() => toggleOpen('place', p.id)}
              style={{ position: 'absolute', left: p.x - PIN / 2, top: p.y - PIN / 2, width: PIN, height: PIN }}>
              <Glyph src={a(c.icon)} color="#0b698b" style={{ left: (PIN - c.w * k) / 2, top: (PIN - c.h * k) / 2, width: c.w * k, height: c.h * k }} />
            </button>
          )
        })}

        {/* trasporti pubblici (sempre visibili, sopra il render identico della mappa) */}
        <div data-node-id="625:6625">
          {TRANSPORT.map((t) => (
            <button key={t.node} data-node-id={t.node} className={`vm-pin tap ${open?.id === t.node ? 'is-open' : ''}`} aria-label={`Vaporetto stop ${t.name}`}
              onClick={() => toggleOpen('stop', t.node)}
              style={{ position: 'absolute', left: t.x, top: t.y, width: 14, height: 14 }}>
              <img alt="" src={a('f066a.svg')} style={{ width: 14, height: 14 }} />
            </button>
          ))}
        </div>

        {/* pop-up fermata (aggiunto: non collegato in Figma) */}
        {stop && (
          <div style={popupStyle(stop.x + 7, stop.y)} onPointerDown={(e) => e.stopPropagation()}>
            <img alt="" src={a('f066a.svg')} style={{ width: 22, height: 22, flex: 'none' }} />
            <div style={{ flex: 1, minWidth: 0 }}>
              <p style={{ fontWeight: 300, fontSize: 11, lineHeight: 1.2, color: '#0b698b' }}>Vaporetto stop</p>
              <p style={{ fontWeight: 500, fontSize: 13, lineHeight: 1.2, color: '#051d21', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{stop.name}</p>
              <button className="ds-btn-tertiary" style={{ fontSize: 12, marginTop: 2 }} onClick={() => go('609:3716')}>Directions →</button>
            </div>
          </div>
        )}

        {/* pop-up luogo (aggiunto: non collegato in Figma) */}
        {place && (
          <div style={popupStyle(place.x, place.y - 5)} onPointerDown={(e) => e.stopPropagation()}>
            <div style={{ flex: 1, minWidth: 0 }}>
              <p style={{ fontWeight: 300, fontSize: 11, lineHeight: 1.2, color: '#0b698b' }}>{CHIP[place.cat].label}</p>
              <p style={{ fontWeight: 500, fontSize: 13, lineHeight: 1.2, color: '#051d21', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{place.name}</p>
              <button className="ds-btn-tertiary" style={{ fontSize: 12, marginTop: 2 }} onClick={() => go('609:3716')}>Directions →</button>
            </div>
            <button className="tap" aria-label={fav ? 'Remove from saved' : 'Save'} onClick={() => { toggleFavorite(place.id); toast(fav ? 'Removed from saved' : 'Saved to favourites') }}
              style={{ width: 32, height: 32, borderRadius: 16, flex: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center',
                background: fav ? '#0b698b' : 'rgba(11,105,139,0.07)', border: '1px solid rgba(11,105,139,0.3)' }}>
              <img alt="" src={a('a66fd.svg')} style={{ width: 12.549, height: 11.294, filter: fav ? 'brightness(0) invert(1)' : undefined }} />
            </button>
          </div>
        )}
      </PannableMap>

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
