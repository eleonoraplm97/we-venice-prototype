import React from 'react'
import { useNav } from '../lib/nav.jsx'
import { a } from '../lib/asset.js'
import { ResTabBarDashboard } from './_resDashboard/shared.jsx'
import { EditorialHeader, EditorialScroll } from './_resDashboard/editorial.jsx'

export const id = '609:6112'
export const title = 'Residenti — contenuto editoriale'
export const group = 'Residenti'

// Collegamenti dal prototipo Figma:
//  "Listen now" (Frame 113) → 609:6228 (audio in riproduzione)
//  "X" (Button 609:6197)    → Back
//  tab bar: my business → 625:6466 (My business), account → 609:1299, chat → 609:1397

const metric = {
  flex: '1 0 0', minWidth: 1, display: 'flex', flexDirection: 'column', gap: 4, alignItems: 'flex-start',
  padding: '10px 14px', borderRadius: 12, overflow: 'hidden', background: 'rgba(248,207,170,0.15)',
}
const mLabel = { fontSize: 12, lineHeight: '15px', letterSpacing: 0.5, textTransform: 'uppercase' }
const mValue = { fontSize: 20, lineHeight: '16px' }

export default function ResidentiContenutoEditoriale() {
  const { go, back } = useNav()
  return (
    <div className="screen t-r" data-node-id="609:6112">
      <EditorialScroll nodeId="609:6113">
        <div data-node-id="610:2" style={{ display: 'flex', gap: 12, alignItems: 'flex-start', width: 352, overflow: 'hidden', fontWeight: 500, color: '#f17b13', whiteSpace: 'nowrap' }}>
          <div style={metric}><p style={mLabel}>Views </p><p style={mValue}>54</p></div>
          <div style={metric}><p style={mLabel}>Average rating</p><p style={mValue}>—</p></div>
        </div>
        <button className="ds-btn-primary t-r" data-node-id="609:6203" onClick={() => go('609:6228')} style={{
          width: 352, height: 55, gap: 14, borderRadius: 16, border: '1px solid #f17b13',
          filter: 'drop-shadow(0px 4px 10px rgba(210,114,29,0.3))',
        }}>
          <img alt="" src={a('2486e.svg')} style={{ width: 10, height: 12, flex: 'none' }} />
          <span style={{ display: 'flex', gap: 5, alignItems: 'center', color: '#fff', whiteSpace: 'nowrap' }}>
            <span style={{ fontWeight: 600, fontSize: 16, lineHeight: '22.5px' }}>Listen now</span>
            <span style={{ fontWeight: 300, fontSize: 12, lineHeight: '20.5px', opacity: 0.6 }}>3:17 min</span>
          </span>
        </button>
      </EditorialScroll>

      <EditorialHeader closeId="609:6197" onClose={back} />
      <ResTabBarDashboard ids={{ root: '609:6208', biz: '609:6216', account: '609:6217', chat: '609:6218' }} />
    </div>
  )
}
