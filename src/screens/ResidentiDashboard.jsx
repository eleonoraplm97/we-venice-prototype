import React from 'react'
import StatusBar from '../components/StatusBar.jsx'
import { useNav } from '../lib/nav.jsx'
import { useStore } from '../lib/store.jsx'
import { ResTabBarDashboard, SuggestButton, StatCard, greetingName } from './_resDashboard/shared.jsx'

export const id = '609:1511'
export const title = 'Residenti — dashboard (vuota)'
export const group = 'Residenti'

// Collegamenti dal prototipo Figma:
//  "Suggest new content" (Frame 22) → 609:1788 nuovo contenuto
//  tab bar: my business → 625:6466 (My business), account → 609:1299, chat → 609:1397
//  tab Dashboard → 609:3487 (aggiunto: non collegato in Figma)

const STATS = [
  { icon: '96c3c.svg', w: 16, h: 15, inset: '-3.33% -3.13%', value: '0', label: 'Published contributions' },
  { icon: '72f89.svg', w: 22, h: 14, inset: '0', value: '0', label: <>Views <br />/ month</> },
  { icon: '4b469.svg', w: 17, h: 16, inset: '-3.12% -2.94% -3.13% -2.94%', value: '0/5', label: 'Average rating' },
]

export default function ResidentiDashboard() {
  const { go } = useNav()
  const { state } = useStore()
  return (
    <div className="screen t-r" data-node-id="609:1511">
      <StatusBar />
      <p style={{ position: 'absolute', left: 25, top: 76, fontWeight: 600, fontSize: 24, lineHeight: 1.2, color: '#051d21', whiteSpace: 'nowrap' }}>
        Hi, {greetingName(state)} 👋🏼
      </p>
      <p style={{ position: 'absolute', left: 25, top: 115, width: 287, fontWeight: 200, fontSize: 16, lineHeight: 1.4, color: '#838383' }}>
        View stats and views for your published content here.
      </p>

      <div style={{ position: 'absolute', left: 25, top: 179, display: 'flex', gap: 8, alignItems: 'center', opacity: 0.5 }}>
        {STATS.map((s, i) => (
          <StatCard key={i} s={s} bg="rgba(0,0,0,0.05)" valueColor="rgba(5,29,33,0.3)" labelStyle={{ fontWeight: 300, fontSize: 12, lineHeight: 1.2 }} />
        ))}
      </div>

      <div style={{ position: 'absolute', left: 25, top: 345, width: 351, display: 'flex', flexDirection: 'column', gap: 15, alignItems: 'center' }}>
        <p style={{ width: 287, fontWeight: 200, fontSize: 16, lineHeight: 1.4, color: '#838383', textAlign: 'center' }}>
          You haven’t published any content yet... Ready to get started?
        </p>
        <SuggestButton nodeId="609:1533" onClick={() => go('609:1788')} textStyle={{ fontWeight: 600, fontSize: 16 }} />
      </div>

      <ResTabBarDashboard ids={{ root: '609:1536', biz: '609:1544', account: '609:1545', chat: '609:1546' }} />
    </div>
  )
}
