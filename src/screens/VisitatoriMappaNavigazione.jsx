import React, { useState } from 'react'
import StatusBar from '../components/StatusBar.jsx'
import { useNav } from '../lib/nav.jsx'
import { useToast } from '../lib/toast.js'
import { a } from '../lib/asset.js'
import { VisitorTabBar, sheetStyle, PannableMap, BottomSheetScroller, mapFlow } from './VisMappaShared.jsx'

export const id = '609:3716'
export const title = 'Visitatori — mappa, percorso'
export const group = 'Visitatori'

// Collegamenti dal prototipo Figma:
//  "Start the slow route" (Container:margin 609:4037) → 609:4221 (avvio), Smart Animate 1.5 s → transizione lenta in 4221
//  tab bar → schermate standard
// Mappa: export intero del frame "mappa" 609:3717 (1496.5×831 a -455.2, -50) con percorsi, pin ed etichette; trascinabile.
// Aggiunti (non collegati in Figma):
//  - pan della mappa (mouse / touch / trackpad)
//  - barra di ricerca con input reale; la X svuota il campo (se è già vuoto torna alla mappa 609:2391)
//  - "Show stops ↓" → messaggio "coming soon" (l'elenco delle tappe non è nel design)
//  - percorsi animati sulla mappa

// Sfondo = render del frame "mappa" 609:3717 (mappa + pin + etichette, senza percorsi)

// Percorsi animati (in Figma: "Vector 82 (Stroke)" blu = percorso lento, "Vector 83" rosso tratteggiato = percorso principale).
// Il render della mappa è esportato SENZA i percorsi; qui vengono disegnati in SVG: prima si "disegnano" lungo il tragitto,
// poi i tratteggi scorrono verso la destinazione. (Le maschere usano le coordinate locali del gruppo già traslato.)
const BLUE = 'M2.2 123.6 L8.8 119.2 L16.5 113.9 L24.7 105.3 L32.1 97.9 L38.4 92.6 L42.9 87.8 L47.7 83.2 L53.8 78.2 L60.1 73.2 L64.8 67.1 L66.2 60.4 L72 55 L78.7 51.1 L72.4 45.6 L69.3 41.4 L74 34.9 L78.8 27.2 L85.1 18.1 L90 11.7 L94.8 6.6 L102.7 8.8 L109.6 2.4 L117.8 4.5 L126.5 7.9 L134.8 10.8 L143.1 13.8 L151.8 17 L160.4 20.2 L167.1 23 L173.9 26 L183.7 30.3 L193.8 36.7 L201.8 43.2 L209.4 49.5 L215.1 54.5 L220.6 59.4 L225.9 64.4 L227.2 71.3 L222.8 79 L217.8 86.7 L212.8 94.4 L209 101.9 L214.2 106.6 L220.9 110.9 L227.6 115.2 L233.8 119.5 L240.2 123.9 L247.8 128 L255.3 131.3 L258.8 125.4 L262.2 116.9 L271.3 117.3 L276.8 119 L277.6 124.7 L285.6 126.3 L290.3 131.4 L294 140 L297 146.5 L295 150.8 L300.5 155.9 L307.4 160.2 L313.9 162.7 L314.4 170.7 L311.9 180.2 L319.6 184.5 L318.5 189.5 L316.9 196.1 L313.3 204.4 L309.5 209.6 L303.4 217.9 L298.8 223.8 L295.1 230.2 L295.5 236.5 L298.3 240.8 L296.8 245.1 L301.4 252 L303.2 257.8 L304.9 263.1 L301.4 267.6 L300.8 274.8 L294.8 278.7'
const RED = 'M 0 79.41 L 11.47 71.28 L 16.5 67.41 L 24 60.41 L 33.97 51.18 L 44.15 41.54 L 51.91 33.50 L 62.36 27.60 L 65.5 23.41 L 64 15.91 L 72.81 9.64 L 78 7.91 L 92 7.41 L 106.55 6.70 L 116.5 5.41 L 121.5 3.91 L 126.11 0 L 133.60 2.41 L 141 3.91 L 148.07 6.70 L 152.89 9.64 L 161.46 13.40 L 171.37 15.27 L 178.33 18.76 L 190.92 37.25 L 199.49 50.11 L 207.26 58.69 L 229 72.41 L 241.27 80.67 L 254.13 88.17 L 259 88.17 L 259 96.91 L 262.5 96.91 L 265 105.41 L 268.06 116.58 L 268.06 127.83 L 266.99 139.63 L 265 145.41 L 262.97 155.17 L 261.36 159.19 L 269.40 163.21 L 265.38 173.41 L 268.06 174.41 L 266 179.91 L 272 183.41 L 277 188.41 L 285.5 195.91 L 290.5 199.41 L 290.5 204.41 L 293.5 211.41 L 296.5 217.41 L 300 222.91 L 300.5 233.91 L 293.5 238.41'

function AnimatedRoutes() {
  return (
    <svg width={1496.53} height={831} viewBox="0 0 1496.53 831" style={{ position: 'absolute', left: 0, top: 0, pointerEvents: 'none', overflow: 'visible' }}>
      <defs>
        <mask id="vm-reveal-blue" maskUnits="userSpaceOnUse" x="-100" y="-100" width="600" height="500">
          <path className="vm-route-draw" pathLength="1" d={BLUE} fill="none" stroke="#fff" strokeWidth="14" strokeLinecap="round" strokeLinejoin="round" />
        </mask>
        <mask id="vm-reveal-red" maskUnits="userSpaceOnUse" x="-100" y="-100" width="600" height="500">
          <path className="vm-route-draw" pathLength="1" d={RED} fill="none" stroke="#fff" strokeWidth="12" strokeLinecap="round" strokeLinejoin="round" />
        </mask>
      </defs>
      <g mask="url(#vm-reveal-red)" transform="translate(501.17 219.59)">
        <path className="vm-route-march-red" d={RED} fill="none" stroke="#c42323" strokeWidth="1.5" strokeDasharray="4.16 4.16" strokeLinecap="round" />
      </g>
      <g mask="url(#vm-reveal-blue)" transform="translate(499.92 175.15)">
        <path className="vm-route-march" d={BLUE} fill="none" stroke="#fff" strokeWidth="4.5" strokeDasharray="5 3" strokeLinecap="round" strokeLinejoin="round" />
        <path className="vm-route-march" d={BLUE} fill="none" stroke="#0b698b" strokeWidth="2.5" strokeDasharray="5 3" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </svg>
  )
}

const stat = {
  background: 'rgba(11,105,139,0.07)', borderRadius: 16, padding: 12, display: 'flex', flexDirection: 'column', gap: 4, alignSelf: 'start',
}
const statValue = { fontWeight: 400, fontSize: 16, lineHeight: 1.4, color: '#051d21' }
const statLabel = { fontWeight: 300, fontSize: 12, lineHeight: 1.2, color: '#0b698b' }

export default function VisitatoriMappaNavigazione() {
  const { go } = useNav()
  const toast = useToast()
  const [query, setQuery] = useState('Piazza San Marco')

  return (
    <div className="screen t-v" data-node-id="609:3716">
      <PannableMap nodeId="609:3717" src="map-route-609-3716.jpg" w={1496.529} h={831} x0={-455.2} y0={-50} bg="#aee6f8">
        <AnimatedRoutes />
      </PannableMap>

      {/* barra di ricerca */}
      <form data-node-id="609:4125" className="vm-search" onSubmit={(e) => { e.preventDefault(); if (query.trim()) toast(`Route to ${query.trim()}`) }} style={{
        position: 'absolute', left: 25, top: 61, width: 352, height: 53.3, zIndex: 10,
        display: 'flex', gap: 12, alignItems: 'center', padding: '12px 24px',
        background: 'rgba(255,255,255,0.96)', border: '0.654px solid rgba(11,105,139,0.15)', borderRadius: 29,
        boxShadow: '0px 2px 17px 0px rgba(0,0,0,0.2)', backdropFilter: 'blur(20px)', WebkitBackdropFilter: 'blur(20px)',
      }}>
        <input data-node-id="609:4126" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Where would you like to go?" aria-label="Destination" style={{ height: 19.997 }} />
        <button type="button" className="tap" aria-label="Clear" data-node-id="609:4128" onClick={() => (query ? setQuery('') : go('609:2391'))}
          style={{ width: 15.995, height: 15.995, flex: 'none' }}>
          <img alt="" src={a('580df.svg')} style={{ width: 15.995, height: 15.995 }} />
        </button>
      </form>

      {/* pannello itinerario: "Frame 212" (6, 334, 390×461) scorre in verticale; il pannello parte 90 px più in basso
          e scorrendo sale fino a sotto la barra di ricerca; l'intestazione resta fissa e non viene tagliata */}
      <BottomSheetScroller nodeId="625:6621" top={124} height={671} offset={300}>
      <div data-node-id="609:4018" style={{ ...sheetStyle, minHeight: 506, gap: 20, paddingBottom: 16 + 62 /* tab bar */ }}>
        <div data-node-id="609:4019" style={{ display: 'flex', flexDirection: 'column', gap: 10, flex: 'none' }}>
          <div style={{ display: 'flex', justifyContent: 'center', width: 350.005 }}>
            <div style={{ width: 39.995, height: 3.993, borderRadius: 999, background: '#9cd3d8' }} />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 7, width: 319 }}>
            <p style={{ fontWeight: 500, fontSize: 12, lineHeight: '15px', letterSpacing: 0.5, textTransform: 'uppercase', color: '#0b698b', whiteSpace: 'nowrap' }}>Alternative route</p>
            <p style={{ width: 235, fontWeight: 600, fontSize: 24, lineHeight: 1.2, color: '#051d21' }}>From the station to St Mark’s Square</p>
          </div>
        </div>

        <div data-node-id="609:4026" style={{ display: 'flex', flexDirection: 'column', gap: 16, width: 350, flex: 'none' }}>
          {/* confronto percorsi */}
          <div style={{ display: 'flex', gap: 20, alignItems: 'center', width: '100%' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6, flex: 'none' }}>
              <div style={{ position: 'relative', width: 25, height: 0 }}>
                <img alt="" src={a('da463.svg')} style={{ position: 'absolute', left: -1.5, top: -1.5, width: 28, height: 3 }} />
              </div>
              <p style={{ fontWeight: 600, fontSize: 24, lineHeight: 1.2, color: '#1795a8', whiteSpace: 'nowrap' }}>47 min</p>
              <p style={{ width: 118, fontWeight: 300, fontSize: 12, lineHeight: 1.2, color: '#a1a1a1' }}>3.4 km • through Cannaregio</p>
            </div>
            <div style={{ position: 'relative', alignSelf: 'stretch', width: 0, flex: 'none' }}>
              <img alt="" src={a('a5dd7.svg')} style={{ position: 'absolute', left: -0.5, top: '-0.72%', width: 1, height: '101.44%' }} />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6, width: 135, flex: 'none' }}>
              <div style={{ position: 'relative', width: 25, height: 0 }}>
                <img alt="" src={a('7d057.svg')} style={{ position: 'absolute', left: -1.5, top: -1.5, width: 28, height: 3 }} />
              </div>
              <p style={{ fontFamily: 'var(--font-status)', fontWeight: 600, fontSize: 18, lineHeight: '20px', color: '#a1a1a1', whiteSpace: 'nowrap' }}>36 min</p>
              <p style={{ width: 135, fontWeight: 300, fontSize: 12, lineHeight: 1.2, color: '#a1a1a1' }}>2.6 km • main route, crowded</p>
            </div>
          </div>

          <button className="ds-btn-primary t-v" data-node-id="609:4037" onClick={() => { mapFlow.slowEnter = true; mapFlow.skipPopup = false; go('609:4221') }} style={{
            width: 350, height: 55, borderRadius: 16, gap: 10, padding: '7px 0',
            filter: 'drop-shadow(0px 4px 10px rgba(11,105,139,0.3))',
          }}>
            <img alt="" src={a('83d57.svg')} style={{ width: 19.577, height: 27.208, transform: 'scaleX(-1)' }} />
            <span style={{ fontWeight: 600, fontSize: 16, lineHeight: '22.5px', color: '#fff', whiteSpace: 'nowrap' }}>Start the slow route</span>
          </button>

          {/* statistiche */}
          <div data-node-id="609:4045" style={{ display: 'grid', gridTemplateColumns: '110px 110.01px 110.01px', gap: 10, height: 105, width: 350 }}>
            <div style={stat}>
              <img alt="" src={a('64347.svg')} style={{ width: 28, height: 24 }} />
              <p style={{ ...statValue, width: 86 }}>Low</p>
              <p style={{ ...statLabel, width: 86 }}>Crowd level on route</p>
            </div>
            <div style={{ ...stat, height: 105 }}>
              <div style={{ height: 24, display: 'flex', alignItems: 'center' }}>
                <img alt="" src={a('a08e9.svg')} style={{ width: 29.096, height: 17.926 }} />
              </div>
              <p style={{ ...statValue, whiteSpace: 'nowrap' }}>7</p>
              <p style={{ ...statLabel, width: 73 }}>Bridges on route</p>
            </div>
            <div style={{ ...stat, height: 105 }}>
              <div style={{ position: 'relative', width: 23, height: 24, overflow: 'hidden' }}>
                <img alt="" src={a('4c4d9.svg')} style={{ position: 'absolute', left: '4.36%', top: '0.94%', width: '91.28%', height: '98.12%' }} />
              </div>
              <p style={{ ...statValue, whiteSpace: 'nowrap' }}>12</p>
              <p style={{ ...statLabel, width: 59 }}>Points of interest</p>
            </div>
          </div>

          <button data-node-id="609:4079" onClick={() => toast('Stops coming soon')} style={{
            width: 350, height: 27.984, fontFamily: 'var(--font-status)', fontWeight: 400, fontSize: 12, lineHeight: '16px', color: '#9cb4ba', textAlign: 'center',
          }}>Show stops ↓</button>

        </div>
      </div>
      </BottomSheetScroller>

      <StatusBar />
      <VisitorTabBar ids={{ root: '609:4098', explore: '609:4102', list: '609:4113', saved: '609:4111', chat: '609:4120', info: '609:4105', account: '609:4109' }} />
    </div>
  )
}
