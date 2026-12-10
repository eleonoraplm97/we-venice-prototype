import React, { useCallback, useEffect, useRef, useState } from 'react'

// Mappa trascinabile e zoomabile (dito, mouse, trackpad, pulsanti + / −).
// `render(zoom)` disegna il contenuto in coordinate della mappa (w×h): viene ridimensionato
// cambiando larghezza/altezza (non con transform), così i vettori restano nitidi a ogni zoom.
const VIEW_W = 402
const VIEW_H = 827

export default function ZoomMap({ w, h, focus, zoom0 = 1, minZoom = 0.5, maxZoom = 2.5, bg, onBackgroundTap, render, overlay, controlsBottom = 112 }) {
  const view = useRef(null)
  const [z, setZ] = useState(zoom0)
  const [pos, setPos] = useState(() => ({ x: VIEW_W / 2 - focus.x * zoom0, y: VIEW_H * 0.55 - focus.y * zoom0 }))
  const pointers = useRef(new Map())
  const gesture = useRef(null)
  const suppress = useRef(false)
  const [dragging, setDragging] = useState(false)

  const clampPos = useCallback((p, zz) => {
    const mw = w * zz, mh = h * zz
    const x = mw <= VIEW_W ? (VIEW_W - mw) / 2 : Math.min(0, Math.max(VIEW_W - mw, p.x))
    const y = mh <= VIEW_H ? (VIEW_H - mh) / 2 : Math.min(0, Math.max(VIEW_H - mh, p.y))
    return { x, y }
  }, [w, h])

  // zoom attorno a un punto dello schermo (coordinate del frame 402×827)
  const zoomAt = useCallback((nz, sx, sy) => {
    setZ((oz) => {
      const zz = Math.min(maxZoom, Math.max(minZoom, nz(oz)))
      setPos((p) => clampPos({ x: sx - ((sx - p.x) / oz) * zz, y: sy - ((sy - p.y) / oz) * zz }, zz))
      return zz
    })
  }, [clampPos, minZoom, maxZoom])

  useEffect(() => { setPos((p) => clampPos(p, z)) }, []) // eslint-disable-line react-hooks/exhaustive-deps

  const scale = () => (view.current ? view.current.getBoundingClientRect().width / VIEW_W : 1) || 1
  const local = (e) => {
    const r = view.current.getBoundingClientRect(), k = scale()
    return { x: (e.clientX - r.left) / k, y: (e.clientY - r.top) / k }
  }

  const onPointerDown = (e) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return
    pointers.current.set(e.pointerId, local(e))
    const pts = [...pointers.current.values()]
    if (pts.length === 1) gesture.current = { type: 'pan', start: pts[0], pos0: pos, moved: false }
    else if (pts.length === 2) {
      const [p1, p2] = pts
      gesture.current = { type: 'pinch', d0: Math.hypot(p2.x - p1.x, p2.y - p1.y), z0: z, mid0: { x: (p1.x + p2.x) / 2, y: (p1.y + p2.y) / 2 }, pos0: pos, moved: true }
      setDragging(true)
    }
  }
  const onPointerMove = (e) => {
    if (!pointers.current.has(e.pointerId)) return
    pointers.current.set(e.pointerId, local(e))
    const gs = gesture.current
    if (!gs) return
    const pts = [...pointers.current.values()]
    if (gs.type === 'pan' && pts.length === 1) {
      const dx = pts[0].x - gs.start.x, dy = pts[0].y - gs.start.y
      if (!gs.moved) {
        if (Math.hypot(dx, dy) < 4) return // sotto soglia è un tap (pin cliccabili)
        gs.moved = true
        setDragging(true)
        try { view.current.setPointerCapture(e.pointerId) } catch { /* ignora */ }
      }
      setPos(clampPos({ x: gs.pos0.x + dx, y: gs.pos0.y + dy }, z))
    } else if (gs.type === 'pinch' && pts.length >= 2) {
      const [p1, p2] = pts
      const d = Math.hypot(p2.x - p1.x, p2.y - p1.y)
      const mid = { x: (p1.x + p2.x) / 2, y: (p1.y + p2.y) / 2 }
      const zz = Math.min(maxZoom, Math.max(minZoom, gs.z0 * (d / gs.d0)))
      const mx = (gs.mid0.x - gs.pos0.x) / gs.z0, my = (gs.mid0.y - gs.pos0.y) / gs.z0 // punto della mappa sotto le dita
      setZ(zz)
      setPos(clampPos({ x: mid.x - mx * zz, y: mid.y - my * zz }, zz))
    }
  }
  const onPointerUp = (e) => {
    pointers.current.delete(e.pointerId)
    const gs = gesture.current
    if (pointers.current.size === 0) {
      if (gs?.moved) { suppress.current = true; setTimeout(() => { suppress.current = false }, 0) }
      gesture.current = null
      setDragging(false)
    } else if (pointers.current.size === 1) {
      // da due dita a una: continua come trascinamento
      const p = [...pointers.current.values()][0]
      gesture.current = { type: 'pan', start: p, pos0: pos, moved: true }
    }
  }
  const onWheel = (e) => {
    if (e.ctrlKey) { // pinch sul trackpad
      const p = local(e)
      zoomAt((oz) => oz * Math.exp(-e.deltaY * 0.01), p.x, p.y)
    } else {
      setPos((p) => clampPos({ x: p.x - e.deltaX, y: p.y - e.deltaY }, z))
    }
  }
  const onClickCapture = (e) => { if (suppress.current) { e.stopPropagation(); e.preventDefault(); suppress.current = false } }
  const onClick = (e) => { if (onBackgroundTap && e.target.closest?.('[data-map-bg]')) onBackgroundTap() }

  const btn = {
    width: 36, height: 36, borderRadius: 12, background: 'rgba(255,255,255,0.96)', color: '#0b698b',
    border: '0.654px solid rgba(11,105,139,0.2)', boxShadow: '0 2px 10px rgba(0,0,0,0.15)',
    fontSize: 20, fontWeight: 400, lineHeight: '34px', textAlign: 'center',
  }

  return (
    <>
      <div ref={view}
        onPointerDown={onPointerDown} onPointerMove={onPointerMove} onPointerUp={onPointerUp} onPointerCancel={onPointerUp}
        onWheel={onWheel} onClickCapture={onClickCapture} onClick={onClick}
        style={{
          position: 'absolute', left: 0, top: 0, width: VIEW_W, height: VIEW_H, overflow: 'hidden', background: bg,
          touchAction: 'none', cursor: dragging ? 'grabbing' : 'grab', userSelect: 'none', WebkitUserSelect: 'none',
        }}>
        <div style={{ position: 'absolute', left: 0, top: 0, width: w * z, height: h * z, transform: `translate3d(${pos.x}px, ${pos.y}px, 0)`, willChange: 'transform' }}>
          {render(z)}
        </div>
        {overlay?.({ z, toScreen: (x, y) => ({ x: pos.x + x * z, y: pos.y + y * z }) })}
      </div>
      {/* zoom + / − */}
      <div style={{ position: 'absolute', right: 16, bottom: controlsBottom, zIndex: 12, display: 'flex', flexDirection: 'column', gap: 8 }}>
        <button className="tap" aria-label="Zoom in" style={btn} onClick={() => zoomAt((oz) => oz * 1.35, VIEW_W / 2, VIEW_H / 2)}>+</button>
        <button className="tap" aria-label="Zoom out" style={btn} onClick={() => zoomAt((oz) => oz / 1.35, VIEW_W / 2, VIEW_H / 2)}>−</button>
      </div>
    </>
  )
}
