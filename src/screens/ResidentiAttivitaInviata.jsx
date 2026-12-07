import React from 'react'
import StatusBar from '../components/StatusBar.jsx'
import { useNav } from '../lib/nav.jsx'
import { TabBar, BackLink, LISTING } from './res-attivita/shared.jsx'

export const id = '609:2937'
export const title = 'Residenti — My business: richiesta inviata'
export const group = 'Residenti'

// Collegamenti dal prototipo Figma:
//  "Back to dashboard" (Frame 193) → 625:6466 elenco attività
//  Group 41 → 609:3487 · Vector (account) → 609:1299 · chat → 609:1397
export default function ResidentiAttivitaInviata() {
  const { go } = useNav()
  const center = { position: 'absolute', left: 'calc(50% + 0.5px)', transform: 'translateX(-50%)', textAlign: 'center' }
  return (
    <div className="screen t-r" data-node-id="609:2937">
      <StatusBar />
      <p data-node-id="609:2972" style={{ ...center, top: 239, fontWeight: 500, fontSize: 37, lineHeight: '16px', color: '#051d21', whiteSpace: 'nowrap' }}>🎉</p>
      <p data-node-id="609:2971" style={{ ...center, top: 305, fontWeight: 600, fontSize: 27, lineHeight: 1.2, color: '#051d21', whiteSpace: 'nowrap' }}>
        Application received!
      </p>
      <p data-node-id="609:2970" style={{ ...center, top: 357, width: 301, fontWeight: 200, fontSize: 16, lineHeight: 1.4, color: '#838383' }}>
        You’ll soon receive a confirmation email with your application details.
      </p>
      <BackLink nodeId="609:2973" onClick={() => go(LISTING)} style={{ left: 'calc(50% + 0.5px)', top: 445 }}>Back to dashboard</BackLink>
      <TabBar ids={['609:2955', '609:2959', '609:2963', '609:2964', '609:2965']} />
    </div>
  )
}
