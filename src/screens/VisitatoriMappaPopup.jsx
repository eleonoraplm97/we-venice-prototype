import React, { useEffect, useState } from 'react'
import StatusBar from '../components/StatusBar.jsx'
import { useNav } from '../lib/nav.jsx'
import { a } from '../lib/asset.js'
import { transition } from '../lib/transition.js'
import { VisitorTabBar, DirectionBanner, NavSummaryRow, sheetStyle, BottomSheetScroller, mapFlow } from './VisMappaShared.jsx'

export const id = '609:4221'
export const title = 'Visitatori — mappa (avvio)'
export const group = 'Visitatori'

// Collegamenti dal prototipo Figma:
//  arrivo da 609:3716 (609:4037, Smart Animate 1.5 s) → entrata lenta: mappa in dissolvenza/zoom, banner e pannello che scorrono (1.5 s)
//  AFTER_TIMEOUT → 609:4662 (pop-up): la schermata resta visibile 2,5 s (dopo l'eventuale transizione) e poi passa da sola
//  "Exit" (Frame 187, 609:4535) → 609:2391 (mappa)
//  tab bar → schermate standard
// Aggiunto (non collegato in Figma): pulsante bivio (609:4532) → 609:3716 (percorsi alternativi)
// Se si arriva chiudendo il pop-up 609:4662 (X → 609:4221) il pop-up non si riapre subito (flag in memoria mapFlow.skipPopup).
const SLOW_MS = 1500
const HOLD_MS = 2500

export default function VisitatoriMappaPopup() {
  const { go, replace } = useNav()
  const [slow] = useState(() => mapFlow.slowEnter)

  useEffect(() => {
    const skip = mapFlow.skipPopup
    // i flag si azzerano dopo il montaggio (compatibile con il doppio montaggio di StrictMode)
    const clear = setTimeout(() => { mapFlow.slowEnter = false; mapFlow.skipPopup = false }, 0)
    // passaggio morbido al pop-up: niente dissolvenza generale, il pop-up fa sfumare la mappa e salire il pannello
    const t = skip ? null : setTimeout(() => { transition.next = 'none'; mapFlow.fromAvvio = true; replace('609:4662') }, HOLD_MS + (slow ? SLOW_MS : 0))
    return () => { clearTimeout(clear); if (t) clearTimeout(t) }
  }, [replace, slow])

  return (
    <div className="screen t-v" data-node-id="609:4221" style={{ background: '#f5fbfd' }}>
      {/* render della mappa (frame 609:4222, ruotato e zoomato nel design) */}
      <img alt="" data-node-id="609:4222" className={slow ? 'vm-slow-map' : undefined} src={a('map-609-4221.png')} draggable={false}
        style={{ position: 'absolute', left: 0, top: 0, width: 402, height: 827 }} />

      <div className={slow ? 'vm-slow-banner' : undefined} style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 20 }}>
        <div style={{ pointerEvents: 'auto' }}><DirectionBanner nodeId="609:4537" buttonId="609:4538" /></div>
      </div>

      {/* pannello "Container" 609:4524 (6, 636, 390×143): contenuto interno scrollabile in verticale */}
      <BottomSheetScroller nodeId="609:4524" top={636} height={143} className={slow ? 'vm-slow-sheet' : undefined}>
        <div style={{ ...sheetStyle, minHeight: 143, alignItems: 'center' }}>
          <NavSummaryRow ids={{ exit: '609:4535', reroute: '609:4532' }}
            onExit={() => go('609:2391')}
            onReroute={() => go('609:3716')} />
        </div>
      </BottomSheetScroller>

      <StatusBar />
      <VisitorTabBar ids={{ root: '609:4559', explore: '609:4563', list: '609:4574', saved: '609:4572', chat: '609:4581', info: '609:4566', account: '609:4570' }} />
    </div>
  )
}
