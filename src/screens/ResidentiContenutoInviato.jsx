import React from 'react'
import StatusBar from '../components/StatusBar.jsx'
import { useNav } from '../lib/nav.jsx'
import { ResTabBarDashboard, InsetImg } from './_resDashboard/shared.jsx'

export const id = '609:2898'
export const title = 'Residenti — contenuto inviato'
export const group = 'Residenti'

// Collegamenti dal prototipo Figma:
//  "Back to dashboard" (Frame 193) → 609:3487
//  tab bar: my business → 625:6466 (My business), account → 609:1299, chat → 609:1397

export default function ResidentiContenutoInviato() {
  const { go } = useNav()
  return (
    <div className="screen t-r" data-node-id="609:2898">
      <StatusBar />
      <p style={{
        position: 'absolute', left: 'calc(50% + 0.5px)', top: 239, transform: 'translateX(-50%)',
        fontWeight: 500, fontSize: 37, lineHeight: '16px', color: '#051d21', textAlign: 'center', whiteSpace: 'nowrap',
      }}>🎉</p>
      <p style={{
        position: 'absolute', left: '50%', top: 305, transform: 'translateX(-50%)',
        fontWeight: 500, fontSize: 27, lineHeight: '16px', color: '#051d21', textAlign: 'center', whiteSpace: 'nowrap',
      }}>Suggestion received!</p>
      <p style={{
        position: 'absolute', left: 'calc(50% + 0.5px)', top: 357, width: 275, transform: 'translateX(-50%)',
        fontWeight: 200, fontSize: 16, lineHeight: 1.4, color: '#838383', textAlign: 'center',
      }}>Return to your dashboard to track the approval status of your content.</p>

      <button className="ds-btn-tertiary t-r" data-node-id="609:2919" onClick={() => go('609:3487')} style={{
        position: 'absolute', left: 'calc(50% + 0.5px)', top: 455, transform: 'translateX(-50%)',
        display: 'flex', gap: 10, alignItems: 'center', color: '#f17b13', whiteSpace: 'nowrap',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 'none' }}>
          <div style={{ transform: 'rotate(180deg)' }}>
            <div style={{ position: 'relative', width: 10, height: 0 }}>
              <InsetImg src="13d76.svg" inset="-3.68px -5%" />
            </div>
          </div>
        </div>
        <span>Back to dashboard</span>
      </button>

      <ResTabBarDashboard ids={{ root: '609:2922', biz: '609:2930', account: '609:2931', chat: '609:2932' }} />
    </div>
  )
}
