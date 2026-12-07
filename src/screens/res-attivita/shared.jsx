import React, { useLayoutEffect, useRef } from 'react'
import { useNav } from '../../lib/nav.jsx'
import { a } from '../../lib/asset.js'
import './ResAttivita.css'

// Elementi condivisi dalle schermate "Residenti — la mia attività (My business)".
// (Questa cartella non è registrata come schermata: import.meta.glob guarda solo src/screens/*.jsx)

export const DASHBOARD = '609:3487'
export const MY_BUSINESS = '625:6466'
export const MESSAGES = '609:1397'
export const ACCOUNT = '609:1299'
export const LISTING = '625:6466'
export const PUBLISHED = '609:4130'
export const IN_PROGRESS = '609:3597'

// Titolare (il residente è sempre Luca Rossi)
export const ownerName = (state) => state.user?.name || 'Luca Rossi'

// Dati dell'attività come nel design (usati per l'attività di esempio "Venezia Stampa")
export const DEFAULT_BUSINESS = {
  title: 'Venezia Stampa – Michele Vianello e Luca Rossi',
  shortName: 'VeneziaStampa',
  address: 'Santa Croce 2173 – 30135 Venezia (VE)',
  description: 'A small print shop in the heart of Venice, one of the most important cities in the history of printing. We carry on the tradition of Aldus Manutius with our Heidelberg presses and unique products.',
  categories: ['Crafts', 'Letterpress printing', 'Workshop', 'Bookbinding', 'Screen printing', 'Movable type'],
  hours: [
    { day: 'MON–FRI', time: '9:00-13:00 •  15:00-19:00 ' },
    { day: 'SATURDAY', time: '10:00-18:00 ' },
    { day: 'SUNDAY', time: 'closed' },
  ],
  photos: ['fb945.jpg', '50428.jpg', 'f9611.jpg'],
  visible: true,
}

// Dimensioni delle immagini dentro la miniatura 100×100 (come nel design)
export const PHOTO_SIZE = {
  'fb945.jpg': [156, 103.959],
  '50428.jpg': [102, 136],
  'f9611.jpg': [165, 110],
}
// Foto "di esempio" aggiunte quando si preme "+" (upload simulato)
export const SAMPLE_PHOTOS = ['fb945.jpg', '50428.jpg', 'f9611.jpg']

// Attività del residente (type 'business') aperta dalla lista (state.activeBusinessId), se esiste.
// null = attività di esempio del design ("Venezia Stampa").
export const findBusiness = (state) => (state.activeBusinessId
  && state.submissions.find((s) => s.type === 'business' && s.id === state.activeBusinessId)) || null

// Attività da mostrare: quella dell'utente se presente, altrimenti i testi del design
export function businessView(sub, owner = 'Luca Rossi') {
  const base = { ...DEFAULT_BUSINESS, title: `Venezia Stampa – Michele Vianello e ${owner}` }
  if (!sub) return base
  return {
    ...base,
    ...sub,
    shortName: sub.shortName || sub.title,
    categories: sub.categories?.length ? sub.categories : (sub.category ? splitCategories(sub.category) : []),
    hours: Array.isArray(sub.hours) ? sub.hours : parseHours(sub.hours || ''),
    photos: sub.photos || [],
    visible: sub.visible !== false,
  }
}

export const splitCategories = (txt) => txt.split(/[,;]/).map((s) => s.trim()).filter(Boolean)

// "Mon–Fri 9:00-19:00; Sun closed" → [{ day: 'MON–FRI', time: '9:00-19:00' }, { day: 'SUN', time: 'closed' }]
export function parseHours(txt) {
  return txt.split(/[\n;]/).map((s) => s.trim()).filter(Boolean).map((piece) => {
    const m = piece.match(/^([^\d:]+?)\s*:?\s+(\d.*|closed|chiuso)$/i)
    return m ? { day: m[1].trim().toUpperCase(), time: m[2].trim() } : { day: '', time: piece }
  })
}

export function Photo({ file }) {
  const [w, h] = PHOTO_SIZE[file] || [100, 100]
  return (
    <div className="ma-photo">
      <img alt="" src={a(file)} style={{ width: w, height: h }} />
    </div>
  )
}

// Riquadro "+" per aggiungere una foto (asset 83581.svg, 100×100)
export function AddPhoto({ onClick, nodeId }) {
  return (
    <button type="button" className="tap" data-node-id={nodeId} onClick={onClick}
      style={{ position: 'relative', flex: 'none', width: 100, height: 100 }} aria-label="Add photo">
      <img alt="" src={a('83581.svg')} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }} />
    </button>
  )
}

// Linea divisoria 352 px
export function Divider({ file = '179aa-res-attivita.svg', nodeId, style }) {
  return (
    <div data-node-id={nodeId} style={{ position: 'relative', height: 0, width: 352, flex: 'none', ...style }}>
      <img alt="" src={a(file)} style={{ position: 'absolute', left: 0, top: -0.5, width: '100%', height: 1 }} />
    </div>
  )
}

// Textarea che cresce con il contenuto
export function AutoTextarea({ value, style, inputRef, ...props }) {
  const ref = useRef(null)
  const setRef = (el) => { ref.current = el; if (inputRef) inputRef.current = el }
  useLayoutEffect(() => {
    const el = ref.current
    if (!el) return
    el.style.height = 'auto'
    el.style.height = `${el.scrollHeight + 2}px`
  }, [value])
  return <textarea ref={setRef} rows={1} value={value} style={style} {...props} />
}

// Freccia "←" + testo (bttn_3)
export function BackLink({ nodeId, onClick, children, style }) {
  return (
    <button type="button" className="tap" data-node-id={nodeId} onClick={onClick} style={{
      position: 'absolute', transform: 'translateX(-50%)', display: 'flex', gap: 10, alignItems: 'center', ...style,
    }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 'none' }}>
        <div style={{ transform: 'rotate(180deg)' }}>
          <div style={{ position: 'relative', height: 0, width: 10 }}>
            <img alt="" src={a('13d76.svg')} style={{ position: 'absolute', left: -0.5, top: -3.68, width: 11, height: 7.36, maxWidth: 'none' }} />
          </div>
        </div>
      </div>
      <p style={{ fontWeight: 300, fontSize: 14, lineHeight: 1.3, letterSpacing: 0.2, color: '#f17b13', textAlign: 'left', whiteSpace: 'nowrap' }}>{children}</p>
    </button>
  )
}

// Intestazione "MANAGE CONTENT" + nome + toggle "visible" (pubblicata / edit)
// Bottone "X" 40×40 in alto a destra (Button + Icon 4f7b0.svg)
export function CloseButton({ nodeId, iconId, onClick }) {
  return (
    <button type="button" className="tap" data-node-id={nodeId} aria-label="Close" onClick={onClick} style={{
      position: 'absolute', left: 337, top: 64, width: 39.998, height: 39.998, borderRadius: 9, zIndex: 3,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      background: 'rgba(248,207,170,0.15)', border: '1px solid rgba(241,123,19,0.3)',
    }}>
      <img alt="" data-node-id={iconId} src={a('4f7b0.svg')} style={{ width: 15.995, height: 15.995 }} />
    </button>
  )
}

// showToggle=false: senza "visible" + toggle (schermata pubblicata, dove ora c'è la X)
export function ManageHeader({ name, visible, onToggle, ids, showToggle = true }) {
  return (
    <>
      <div data-node-id={ids.bg} style={{ position: 'absolute', left: -53, top: 0, width: 507, height: 113, background: '#fff', zIndex: 2 }} />
      <p data-node-id={ids.title} style={{
        position: 'absolute', left: 25, top: 76, width: 224, zIndex: 3,
        fontWeight: 600, fontSize: 24, lineHeight: 1.2, color: '#051d21',
        whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
      }}>{name}</p>
      <p data-node-id={ids.overline} style={{
        position: 'absolute', left: 26, top: 53, width: 287, zIndex: 3,
        fontWeight: 400, fontSize: 12, lineHeight: '15px', letterSpacing: 0.5, textTransform: 'uppercase', color: '#838383',
      }}>MANAGE CONTENT</p>
      {showToggle && <>
      <p data-node-id={ids.visibleLabel} style={{
        position: 'absolute', left: 249, top: 83, width: 77, zIndex: 3,
        fontWeight: 300, fontSize: 12, lineHeight: 1.2, color: '#838383', textAlign: 'right',
      }}>{visible ? 'visible' : 'hidden'}</p>
      {/* aggiunto: non collegato in Figma — il toggle cambia la visibilità dell'attività */}
      <button type="button" data-node-id={ids.toggle} aria-label="Visible" aria-pressed={visible}
        className={`ma-toggle ${visible ? 'is-on' : ''}`} onClick={onToggle}
        style={{ left: 332, top: 79, zIndex: 3 }} />
      </>}
    </>
  )
}

// Tab bar dei residenti con "My business" attivo
// ids: [container, group41 (dashboard), store icon, account, chat]
export function TabBar({ ids, storeLinked = true }) {
  const { go } = useNav()
  const fill = { position: 'absolute', inset: 0, width: '100%', height: '100%', maxWidth: 'none' }
  const rect = (l, t, w, h) => ({ position: 'absolute', left: l, top: t, width: w, height: h, border: '1.5px solid #f17b13', borderRadius: 2 })
  return (
    <div data-node-id={ids[0]} style={{
      position: 'absolute', left: 0, top: 743, width: 402, height: 90, zIndex: 20,
      filter: 'drop-shadow(0px 0px 2px rgba(0,0,0,0.2))',
    }}>
      <div style={{ position: 'absolute', inset: '1.11% -5.47% -5.56% -2.24%' }}><img alt="" src={a('de245.svg')} style={fill} /></div>
      <div style={{ position: 'absolute', inset: '10% 54.98% 53.33% 36.82%' }}><img alt="" src={a('7161e.svg')} style={fill} /></div>
      <p style={{
        position: 'absolute', left: 165.5, top: 52, transform: 'translateX(-50%)',
        fontWeight: 600, fontSize: 13, lineHeight: '10px', color: '#f17b13', textAlign: 'center', whiteSpace: 'nowrap',
      }}>My business</p>
      <button type="button" className="tap" data-node-id={ids[1]} aria-label="Dashboard" onClick={() => go(DASHBOARD)}
        style={{ position: 'absolute', left: 79, top: 19, width: 15, height: 14 }}>
        <div style={rect(0, 0, 7, 14)} />
        <div style={rect(8, 0, 7, 5)} />
        <div style={rect(8, 5.83, 7, 8.167)} />
      </button>
      {storeLinked ? (
        // aggiunto: non collegato in Figma — l'icona "My business" riporta alla tab
        <button type="button" className="tap" data-node-id={ids[2]} aria-label="My business" onClick={() => go(MY_BUSINESS)}
          style={{ position: 'absolute', inset: '18.89% 56.72% 62.22% 38.56%' }}>
          <img alt="" src={a('e7519.svg')} style={fill} />
        </button>
      ) : (
        <div data-node-id={ids[2]} style={{ position: 'absolute', inset: '18.89% 56.72% 62.22% 38.56%' }}>
          <img alt="" src={a('e7519.svg')} style={fill} />
        </div>
      )}
      <button type="button" className="tap" data-node-id={ids[3]} aria-label="Account" onClick={() => go(ACCOUNT)}
        style={{ position: 'absolute', inset: '16.67% 17.91% 63.33% 78.36%' }}>
        <img alt="" src={a('ddb0e.svg')} style={fill} />
      </button>
      <button type="button" className="tap" data-node-id={ids[4]} aria-label="Messages" onClick={() => go(MESSAGES)}
        style={{ position: 'absolute', inset: '18.89% 37.02% 61.21% 58.71%' }}>
        <img alt="" src={a('e965e.svg')} style={fill} />
      </button>
    </div>
  )
}
