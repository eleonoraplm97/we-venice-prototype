import React, { useLayoutEffect, useRef, useState } from 'react'
import { useNav } from '../lib/nav.jsx'
import { a } from '../lib/asset.js'
import './VisMappa.css'

// Elementi condivisi dal gruppo "Visitatori — mappa" (nessun `id` esportato: non è una schermata).

// ---------- Flag di flusso in memoria (niente sessionStorage) ----------
// slowEnter: 609:3716 → 609:4221 con transizione lenta (Smart Animate 1.5 s in Figma)
// skipPopup: chiudendo il pop-up 609:4662 si torna a 609:4221 senza riaprirlo subito
export const mapFlow = { slowEnter: false, skipPopup: false }

// ---------- Mappa trascinabile (pan con mouse, touch e trackpad) ----------
// La mappa è l'export intero del nodo Figma (w×h), posizionata a (x0, y0) rispetto al frame 402×827.
// I figli sono in coordinate della mappa (stesse x/y del nodo Figma) e si muovono insieme a lei.
// Limiti: la mappa non lascia mai scoperta l'area 402×viewH (salvo dove già non la copre nel design).
const VIEW_W = 402
export function PannableMap({ nodeId, src, w, h, x0, y0, viewH = 827, bg, onBackgroundTap, children }) {
  const minX = Math.min(VIEW_W - w, x0), maxX = Math.max(0, x0)
  const minY = Math.min(viewH - h, y0), maxY = Math.max(0, y0)
  const clamp = (v, lo, hi) => Math.min(Math.max(v, lo), hi)
  const [pos, setPos] = useState({ x: x0, y: y0 })
  const [dragging, setDragging] = useState(false)
  const view = useRef(null)
  const drag = useRef(null)
  const suppress = useRef(false)

  // la cornice del telefono è scalata con transform: converto i pixel dello schermo in pixel del design
  const scale = () => (view.current ? view.current.getBoundingClientRect().width / VIEW_W : 1) || 1

  const onPointerDown = (e) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return
    drag.current = { id: e.pointerId, sx: e.clientX, sy: e.clientY, px: pos.x, py: pos.y, k: scale(), moved: false }
  }
  const onPointerMove = (e) => {
    const d = drag.current
    if (!d || d.id !== e.pointerId) return
    const dx = (e.clientX - d.sx) / d.k, dy = (e.clientY - d.sy) / d.k
    if (!d.moved) {
      if (Math.hypot(dx, dy) < 4) return // sotto soglia è un tap (pin cliccabili)
      d.moved = true
      setDragging(true)
      try { view.current.setPointerCapture(e.pointerId) } catch { /* ignora */ }
    }
    setPos({ x: clamp(d.px + dx, minX, maxX), y: clamp(d.py + dy, minY, maxY) })
  }
  const endDrag = (e) => {
    const d = drag.current
    if (!d || d.id !== e.pointerId) return
    drag.current = null
    if (d.moved) { suppress.current = true; setDragging(false); setTimeout(() => { suppress.current = false }, 0) }
  }
  const onWheel = (e) => {
    setPos((p) => ({ x: clamp(p.x - e.deltaX, minX, maxX), y: clamp(p.y - e.deltaY, minY, maxY) }))
  }
  const onClickCapture = (e) => {
    if (suppress.current) { e.stopPropagation(); e.preventDefault(); suppress.current = false }
  }
  const onClick = (e) => {
    if (onBackgroundTap && (e.target === e.currentTarget || e.target.dataset.mapBg != null)) onBackgroundTap()
  }

  return (
    <div ref={view} data-node-id={nodeId}
      onPointerDown={onPointerDown} onPointerMove={onPointerMove} onPointerUp={endDrag} onPointerCancel={endDrag}
      onWheel={onWheel} onClickCapture={onClickCapture} onClick={onClick}
      style={{
        position: 'absolute', left: 0, top: 0, width: VIEW_W, height: 827, overflow: 'hidden', background: bg,
        touchAction: 'none', cursor: dragging ? 'grabbing' : 'grab', userSelect: 'none', WebkitUserSelect: 'none',
      }}>
      <div data-map-bg="" style={{ position: 'absolute', left: 0, top: 0, width: w, height: h, transform: `translate3d(${pos.x}px, ${pos.y}px, 0)`, willChange: 'transform' }}>
        <img alt="" data-map-bg="" src={a(src)} draggable={false} style={{ position: 'absolute', left: 0, top: 0, width: w, height: h, maxWidth: 'none', pointerEvents: 'auto' }} />
        {children}
      </div>
    </div>
  )
}

// ---------- Pannello dal basso (struttura "Frame 212"/"Frame 181" di Figma) ----------
// Il pannello parte `offset` px più in basso e si trascina verso l'alto con dito, mouse o rotellina;
// quando è tutto aperto il suo contenuto scorre all'interno (l'intestazione resta fissa).
// Il trascinamento è gestito in JavaScript (non con lo scroll nativo del browser), così funziona
// allo stesso modo su tutti i telefoni. L'area sopra il pannello lascia passare i tocchi alla mappa.
export function BottomSheetScroller({ nodeId, top, height, offset = 0, zIndex = 5, className = '', style, children }) {
  const [y, setY] = useState(offset)           // spostamento verso il basso del pannello (minY = tutto aperto)
  const [anim, setAnim] = useState(false)
  const box = useRef(null)
  const inner = useRef(null)
  const drag = useRef(null)
  // il pannello sale solo finché il suo fondo arriva in fondo al contenitore: niente vuoti sotto
  const [minY, setMinY] = useState(0)
  useLayoutEffect(() => {
    const el = inner.current?.firstElementChild
    if (!el) return
    const measure = () => setMinY(Math.min(Math.max(height - el.offsetHeight, 0), offset))
    measure()
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(measure) : null
    ro?.observe(el)
    return () => ro?.disconnect()
  }, [height, offset])
  const clamp = (v) => Math.min(Math.max(v, minY), offset)
  const scale = () => (box.current ? box.current.getBoundingClientRect().height / height : 1) || 1

  const onPointerDown = (e) => {
    if (offset === 0 || (e.pointerType === 'mouse' && e.button !== 0)) return
    drag.current = { id: e.pointerId, sy: e.clientY, y0: y, k: scale(), moved: false, last: e.clientY, t: e.timeStamp, v: 0 }
  }
  const onPointerMove = (e) => {
    const d = drag.current
    if (!d || d.id !== e.pointerId) return
    const dy = (e.clientY - d.sy) / d.k
    const sc = inner.current ? inner.current.scrollTop : 0
    // a pannello aperto il gesto scorre il contenuto, salvo tirare giù quando il contenuto è già in cima
    if (d.y0 <= minY && !d.moved && (dy < 0 || sc > 0)) { drag.current = null; return }
    if (!d.moved) {
      if (Math.abs(dy) < 4) return
      d.moved = true
      setAnim(false)
      try { e.currentTarget.setPointerCapture(e.pointerId) } catch { /* ignora */ }
    }
    d.v = (e.clientY - d.last) / Math.max(1, e.timeStamp - d.t)
    d.last = e.clientY; d.t = e.timeStamp
    setY(clamp(d.y0 + dy))
  }
  const onPointerUp = (e) => {
    const d = drag.current
    drag.current = null
    if (!d || !d.moved) return
    // aggancio: in base alla direzione dell'ultimo movimento (o a metà corsa)
    setAnim(true)
    setY((cur) => (Math.abs(d.v) > 0.2 ? (d.v < 0 ? minY : offset) : (cur < (minY + offset) / 2 ? minY : offset)))
    const el = inner.current
    const stop = (ev) => { ev.stopPropagation(); ev.preventDefault() }
    el?.addEventListener('click', stop, { capture: true, once: true }) // niente click a fine trascinamento
    setTimeout(() => el?.removeEventListener('click', stop, { capture: true }), 50)
  }
  const onWheel = (e) => {
    if (offset === 0) return
    const sc = inner.current ? inner.current.scrollTop : 0
    if ((e.deltaY > 0 && y > minY) || (e.deltaY < 0 && y < offset && sc <= 0)) {
      setAnim(false)
      setY((cur) => clamp(cur - e.deltaY))
    }
  }

  const open = y <= minY
  return (
    <div ref={box} data-node-id={nodeId} className={`vm-sheet-scroller ${className}`} style={{
      position: 'absolute', left: 6, top, width: 390, height, zIndex, pointerEvents: 'none', overflow: 'hidden', ...style,
    }}>
      <div
        ref={inner}
        className="vm-sheet-inner scroll-y"
        onPointerDown={onPointerDown} onPointerMove={onPointerMove} onPointerUp={onPointerUp} onPointerCancel={onPointerUp}
        onWheel={onWheel}
        style={{
          pointerEvents: 'auto', height: height - y, marginTop: y,
          overflowY: open || offset === 0 ? 'auto' : 'hidden',
          touchAction: open || offset === 0 ? 'pan-y' : 'none',
          transition: anim ? 'margin-top .3s cubic-bezier(.22,.61,.36,1), height .3s cubic-bezier(.22,.61,.36,1)' : 'none',
          overscrollBehavior: 'contain',
        }}>
        {children}
      </div>
    </div>
  )
}

// ---------- Filtri mappa (store: state.mapFilters) ----------
// Finché l'utente non ha mai salvato i filtri, valgono quelli mostrati nel design
// (Local crafts + Drinking fountains attivi, raggio 400 m).
export const DEFAULT_CATEGORIES = ['crafts', 'fountains']
export function readFilters(state) {
  const f = state.mapFilters || {}
  return {
    categories: f.touched ? (f.categories || []) : DEFAULT_CATEGORIES,
    subcategories: f.subcategories || [],
    distance: f.distance || 400,
  }
}

// Icona monocromatica colorabile (usa l'SVG originale come maschera).
export function Glyph({ src, color, style }) {
  const url = `url("${src}")`
  return (
    <span aria-hidden style={{
      position: 'absolute', display: 'block', background: color,
      WebkitMaskImage: url, maskImage: url,
      WebkitMaskSize: '100% 100%', maskSize: '100% 100%',
      WebkitMaskRepeat: 'no-repeat', maskRepeat: 'no-repeat',
      transition: 'background .15s', ...style,
    }} />
  )
}

// ---------- Tab bar visitatori (footer_attività, tab "Map" attivo) ----------
// Collegamenti Figma: info → 609:2804, account → 609:2700, saved → 609:1962, list → 609:2084, chat → 609:1868.
// explore → 609:2391 (collegamento standard della tab bar).
// Le icone sono posizionate direttamente nella tab bar con le coordinate dei nodi Figma (stesse in 2391, 3264, 3716,
// 4221, 4662, 5058: explore 51,19 17×17 al centro del cerchio 45,13 29×29 e della scritta "Map" centrata a 59.5);
// i pulsanti sono hotspot trasparenti 44×44 centrati sull'icona, così l'icona non dipende dal box del <button>
// (prima era annidata dentro il pulsante e poteva risultare spostata rispetto al cerchio).
const TABS = [
  // key, link, aria, icona, box icona (l, t, w, h) come nel design, wrapper con inset negativo già applicato
  { key: 'explore', to: '609:2391', label: 'Map', icon: 'ef14e.svg', box: [51.01 - 0.75, 19 - 0.75, 18.5, 18.5], c: [59.5, 27.5] },
  { key: 'list', to: '609:2084', label: 'Explore', icon: '692b1.svg', box: [108 - 1, 23 - 1, 15, 12], c: [114.5, 28] },
  { key: 'saved', to: '609:1962', label: 'Saved', icon: 'd004b-vis-mappa.svg', box: [162, 20, 18.889, 17], c: [171.44, 28.5] },
  { key: 'chat', to: '609:1868', label: 'Chat', icon: '248ee-vis-mappa.svg', box: [221.02, 19, 17.167, 17.91], c: [229.6, 27.96] },
  { key: 'info', to: '609:2804', label: 'Info', icon: '4a979.svg', box: [278.17 - 0.75, 19 - 0.75, 18.5, 18.5], c: [286.67, 27.5] },
  { key: 'account', to: '609:2700', label: 'Account', icon: '9a34c-vis-mappa.svg', box: [335.17, 19, 15.03, 18], c: [342.68, 28] },
]
export function VisitorTabBar({ ids = {} }) {
  const { go } = useNav()
  const abs = (l, t, w, h) => ({ position: 'absolute', left: l, top: t, width: w, height: h, maxWidth: 'none' })
  return (
    <div data-node-id={ids.root} style={{ position: 'absolute', left: 0, top: 733, width: 402, height: 94, zIndex: 40, filter: 'drop-shadow(0px 0px 2px rgba(0,0,0,0.2))' }}>
      <img alt="" src={a('8d01a.svg')} style={abs(-8, 1, 433, 94)} />
      <img alt="" src={a('63581.svg')} style={abs(45, 13, 29, 29)} />
      <p style={{ position: 'absolute', left: 59.5, top: 52, transform: 'translateX(-50%)', fontWeight: 600, fontSize: 13, lineHeight: '10px', color: '#0b698b', textAlign: 'center', whiteSpace: 'nowrap', pointerEvents: 'none' }}>Map</p>
      {TABS.map((t) => <img key={t.key} alt="" src={a(t.icon)} style={{ ...abs(...t.box), pointerEvents: 'none' }} />)}
      {TABS.map((t) => (
        <button key={t.key} className="tap vm-tab-hot" aria-label={t.label} data-node-id={ids[t.key]} onClick={() => go(t.to)}
          style={abs(t.c[0] - 22, t.c[1] - 22, 44, 44)} />
      ))}
    </div>
  )
}

// ---------- Banner di navigazione "In 50 metres turn right" ----------
export function DirectionBanner({ nodeId, buttonId }) {
  return (
    <div data-node-id={nodeId} style={{ position: 'absolute', left: 26, top: 61, width: 350, height: 73, zIndex: 20 }}>
      <div data-node-id={buttonId} style={{
        display: 'flex', gap: 30, alignItems: 'center', height: 73, width: 350, padding: '7px 30px',
        background: '#0b698b', borderRadius: 16, filter: 'drop-shadow(0px 4px 10px rgba(11,105,139,0.3))',
      }}>
        <div style={{ position: 'relative', width: 21, height: 21, flex: 'none' }}>
          <img alt="" src={a('dca60.svg')} style={{ position: 'absolute', left: -1.5, top: -11.046, width: 24, height: 32.046 }} />
        </div>
        <div style={{ fontWeight: 400, fontSize: 22, lineHeight: '25px', color: '#fff', whiteSpace: 'nowrap', flex: 'none' }}>
          <p>In 50 metres</p>
          <p>turn right</p>
        </div>
        <div style={{ width: 60, height: 33, flex: 'none', display: 'flex', flexDirection: 'column', justifyContent: 'center', textAlign: 'right', fontWeight: 400 }}>
          <p style={{ fontSize: 13, lineHeight: '25px', color: 'rgba(255,255,255,0.7)' }}>18 min</p>
          <p style={{ fontSize: 9, lineHeight: '13px', color: 'rgba(255,255,255,0.4)' }}>1.3 km</p>
        </div>
      </div>
    </div>
  )
}

// ---------- Riga "6 min · 400 m • 9:47 · bivio · Exit" dei pannelli di navigazione ----------
export function NavSummaryRow({ ids = {}, onExit, onReroute }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10, alignItems: 'center', width: '100%' }}>
      <div style={{ display: 'flex', justifyContent: 'center', width: 212 }}>
        <div style={{ width: 39.995, height: 3.993, borderRadius: 999, background: '#9cd3d8' }} />
      </div>
      <div style={{ display: 'flex', gap: 7, alignItems: 'center', width: '100%' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 4, width: 196, flex: 'none' }}>
          <p style={{ height: 26, width: 273, fontSize: 27, lineHeight: 1.2, fontWeight: 600, color: '#051d21', whiteSpace: 'nowrap' }}>
            6 <span style={{ fontWeight: 300 }}>min</span>
          </p>
          <p style={{ width: 347, fontSize: 19, lineHeight: 1.4, fontWeight: 200, color: '#777', whiteSpace: 'nowrap' }}>400 m • 9:47</p>
        </div>
        <button className="tap" aria-label="Alternative route" data-node-id={ids.reroute} onClick={onReroute} style={{ width: 50, height: 47, flex: 'none' }}>
          <img alt="" src={a('30395.svg')} style={{ width: 50, height: 47 }} />
        </button>
        <button className="tap" data-node-id={ids.exit} onClick={onExit} style={{
          height: 47, padding: '9px 25px', borderRadius: 40, background: 'rgba(196,35,35,0.8)', flex: 'none',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontWeight: 400, fontSize: 18, lineHeight: '16px', letterSpacing: 1, color: '#fff', whiteSpace: 'nowrap',
        }}>Exit</button>
      </div>
    </div>
  )
}

// Stile del pannello inferiore (bottom sheet) usato nelle schermate di navigazione
// (dentro BottomSheetScroller: posizione relativa, riceve i tocchi)
export const sheetStyle = {
  position: 'relative', pointerEvents: 'auto', width: 390, background: '#fff',
  borderTop: '0.654px solid rgba(11,105,139,0.15)', borderRadius: '32px 32px 0 0',
  filter: 'drop-shadow(0px -6px 13px rgba(11,105,139,0.1))',
  padding: '12px 20px 16px', display: 'flex', flexDirection: 'column',
}
