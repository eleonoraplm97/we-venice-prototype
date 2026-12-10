import React from 'react'
import { useNav } from '../lib/nav.jsx'
import { a } from '../lib/asset.js'
import { startAudio } from '../lib/audio.js'
import { ResTabBarDashboard } from './_resDashboard/shared.jsx'
import { EditorialHeader, EditorialScroll, ContentMetrics } from './_resDashboard/editorial.jsx'

export const id = '609:6112'
export const title = 'Residenti — contenuto editoriale'
export const group = 'Residenti'

// Collegamenti dal prototipo Figma:
//  "Listen now" (Frame 113) → 609:6228 (audio in riproduzione)
//  "X" (Button 609:6197)    → Back
//  tab bar: my business → 625:6466 (My business), account → 609:1299, chat → 609:1397

export default function ResidentiContenutoEditoriale() {
  const { go, back } = useNav()
  return (
    <div className="screen t-r" data-node-id="609:6112">
      <EditorialScroll nodeId="609:6113">
        <ContentMetrics nodeId="610:2" />
        <button className="ds-btn-primary t-r" data-node-id="609:6203" onClick={() => { startAudio(); go('609:6228') }} style={{
          width: 352, height: 55, gap: 14, borderRadius: 16, border: '1px solid #f17b13',
          filter: 'drop-shadow(0px 4px 10px rgba(210,114,29,0.3))',
        }}>
          <img alt="" src={a('2486e.svg')} style={{ width: 10, height: 12, flex: 'none' }} />
          <span style={{ display: 'flex', gap: 5, alignItems: 'center', color: '#fff', whiteSpace: 'nowrap' }}>
            <span style={{ fontWeight: 600, fontSize: 16, lineHeight: '22.5px' }}>Listen now</span>
            <span style={{ fontWeight: 300, fontSize: 12, lineHeight: '20.5px', opacity: 0.6 }}>1:16 min</span>
          </span>
        </button>
      </EditorialScroll>

      <EditorialHeader closeId="609:6197" onClose={back} />
      <ResTabBarDashboard ids={{ root: '609:6208', biz: '609:6216', account: '609:6217', chat: '609:6218' }} />
    </div>
  )
}
