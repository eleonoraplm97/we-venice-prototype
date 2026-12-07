import React, { useEffect, useState } from 'react'
import StatusBar from '../components/StatusBar.jsx'
import { useNav } from '../lib/nav.jsx'
import { a } from '../lib/asset.js'
import { VisitorTabBar, DirectionBanner, NavSummaryRow, Glyph, sheetStyle, BottomSheetScroller } from './VisMappaShared.jsx'

export const id = '609:5058'
export const title = 'Visitatori — navigazione, audio in riproduzione'
export const group = 'Visitatori'

// Collegamenti dal prototipo Figma:
//  "Exit" (Frame 187, 609:5395) → 609:3716 (percorso)
//  tab bar → schermate standard
// Pannello: "Frame 181" (6, 545, 390×177) scorre in verticale con il pannello 609:5384 (275 px) dentro;
//  qui il contenitore arriva fino in fondo allo schermo (non ritaglia sopra la tab bar) mantenendo lo stesso scorrimento (~98 px).
// Aggiunti (non collegati in Figma):
//  - bivio (609:5392) → 609:3716 (percorsi alternativi)
//  - player audio simulato: pausa/play, avanzamento che scorre, tocco sulla barra per spostarsi
const TOTAL = 197 // 3:17
const fmt = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`
const TRACK_L = 91, TRACK_W = 190

export default function VisitatoriMappaPopupAudio() {
  const { go } = useNav()
  const [t, setT] = useState(48)
  const [playing, setPlaying] = useState(true)

  useEffect(() => {
    if (!playing) return undefined
    const iv = setInterval(() => setT((x) => {
      if (x + 1 >= TOTAL) { setPlaying(false); return TOTAL }
      return x + 1
    }), 1000)
    return () => clearInterval(iv)
  }, [playing])

  const played = (TRACK_W * t) / TOTAL
  const seek = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    const k = Math.min(Math.max((e.clientX - r.left) / r.width, 0), 1)
    setT(Math.round(k * TOTAL))
  }

  return (
    <div className="screen t-v" data-node-id="609:5058">
      <img alt="" data-node-id="609:5059" src={a('map-609-5058.png')} draggable={false}
        style={{ position: 'absolute', left: 0, top: 0, width: 402, height: 827 }} />

      <DirectionBanner nodeId="609:5361" buttonId="609:5362" />

      {/* pannello fisso (senza scorrimento) */}
      <div data-node-id="609:5383" style={{ position: 'absolute', left: 6, top: 545, width: 390, height: 282, overflow: 'hidden', zIndex: 5 }}>
      <div data-node-id="609:5384" style={{ ...sheetStyle, minHeight: 282, gap: 14, alignItems: 'center' }}>
        <NavSummaryRow ids={{ exit: '609:5395', reroute: '609:5392' }}
          onExit={() => go('609:3716')}
          onReroute={() => go('609:3716')} />

        {/* Audio — In riproduzione */}
        <div data-node-id="609:5399" style={{ position: 'relative', width: 350, height: 76, borderRadius: 16, background: 'rgba(11,105,139,0.1)', flex: 'none' }}>
          <p data-node-id="609:5407" style={{ position: 'absolute', left: 20, top: 17.35, width: 209, fontWeight: 300, fontSize: 12, lineHeight: 1.2, color: '#051d21' }}>
            The Toletta Witch’s Alarm Clock
          </p>
          <button className="tap" aria-label={playing ? 'Pause' : 'Play'} onClick={() => { if (t >= TOTAL) setT(0); setPlaying((p) => !p) }}
            style={{ position: 'absolute', left: 14, top: 35.29, width: 23, height: 25 }}>
            {playing ? (
              <>
                <span style={{ position: 'absolute', left: 6, top: 6, width: 4, height: 13, borderRadius: 1, background: '#0b698b' }} />
                <span style={{ position: 'absolute', left: 13, top: 6, width: 4, height: 13, borderRadius: 1, background: '#0b698b' }} />
              </>
            ) : (
              <Glyph src={a('2486e.svg')} color="#0b698b" style={{ left: 6.5, top: 6.5, width: 10, height: 12 }} />
            )}
          </button>
          <p data-node-id="609:5400" style={{ position: 'absolute', left: 60.5, top: 39.79, transform: 'translateX(-50%)', fontWeight: 300, fontSize: 14, lineHeight: 1.3, letterSpacing: 0.2, color: '#051d21', whiteSpace: 'nowrap' }}>
            {fmt(t)}
          </p>
          <div role="slider" aria-label="Playback position" aria-valuemin={0} aria-valuemax={TOTAL} aria-valuenow={t} onClick={seek}
            style={{ position: 'absolute', left: TRACK_L, top: 39.29, width: TRACK_W, height: 17, cursor: 'pointer' }}>
            <div style={{ position: 'absolute', left: 0, top: 6, width: TRACK_W, height: 5, borderRadius: 2.5, background: '#fff' }} />
            <div style={{ position: 'absolute', left: 0, top: 6, width: played, height: 5, borderRadius: 2.5, background: '#0b698b', transition: 'width .3s linear' }} />
            <img alt="" src={a('bc97a.svg')} style={{ position: 'absolute', left: played - 4.5, top: 4, width: 9, height: 9, transition: 'left .3s linear' }} />
          </div>
          <p data-node-id="609:5401" style={{ position: 'absolute', left: 308, top: 47.79, transform: 'translate(-50%, -50%)', fontWeight: 300, fontSize: 12, lineHeight: 1.2, opacity: 0.7, color: '#051d21', whiteSpace: 'nowrap' }}>
            3:17
          </p>
        </div>
      </div>
      </div>

      <StatusBar />
      <VisitorTabBar ids={{ root: '609:5408', list: '609:5423', saved: '609:5421', chat: '609:5430', info: '609:5415', account: '609:5419' }} />
    </div>
  )
}
