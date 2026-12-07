import React from 'react'
import StatusBar from '../components/StatusBar.jsx'
import { useNav } from '../lib/nav.jsx'
import { TabBar, BackLink, LISTING } from './res-attivita/shared.jsx'

export const id = '609:3597'
export const title = 'Residenti — My business: in revisione'
export const group = 'Residenti'

// Collegamenti dal prototipo Figma:
//  "Back to dashboard" (Frame 193) → 625:6466 elenco attività
//  Group 41 → 609:3487 · Vector (account) → 609:1299 · chat → 609:1397
export default function ResidentiAttivitaInProgress() {
  const { go } = useNav()
  const center = { position: 'absolute', transform: 'translateX(-50%)', textAlign: 'center' }

  return (
    <div className="screen t-r" data-node-id="609:3597">
      <StatusBar />
      <p data-node-id="609:3632" style={{ ...center, left: 'calc(50% + 0.5px)', top: 239, fontWeight: 500, fontSize: 37, lineHeight: '16px', color: '#051d21', whiteSpace: 'nowrap' }}>⏰</p>
      <p data-node-id="609:3631" style={{ ...center, left: 'calc(20% + 128.1px)', top: 305, width: 219, fontWeight: 600, fontSize: 27, lineHeight: 1.2, color: '#051d21' }}>
        In progress
      </p>
      <p data-node-id="609:3630" style={{ ...center, left: 207.5, top: 357, width: 301, fontWeight: 200, fontSize: 16, lineHeight: 1.4, color: '#838383' }}>
        The Vivive team is reviewing your application. We’ll be in touch soon.
      </p>
      <BackLink nodeId="609:3633" onClick={() => go(LISTING)} style={{ left: 'calc(50% + 0.5px)', top: 445 }}>Back to dashboard</BackLink>
      <TabBar ids={['609:3615', '609:3619', '609:3623', '609:3624', '609:3625']} />
    </div>
  )
}
