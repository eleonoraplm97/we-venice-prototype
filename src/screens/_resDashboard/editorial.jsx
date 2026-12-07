import React from 'react'
import StatusBar from '../../components/StatusBar.jsx'
import { a } from '../../lib/asset.js'
import { CloseButton } from './shared.jsx'

// Parti comuni di "residenti - editorial content — EN" (609:6112 e 609:6228)

const PHOTOS = [
  { file: 'e0cd9.png', w: 105, img: { height: '150.22%', left: 0, top: '-7.5%', width: '116.19%' } },
  { file: 'bac35.jpg', w: 117, img: { height: '100%', left: '-9%', top: '-0.29%', width: '125.29%' } },
  { file: 'f44f6.png', w: 117, img: { height: '144.84%', left: '-37.17%', top: '-0.29%', width: '181.47%' } },
]

const STORY = [
  'Pause for a moment. Look up at the wall of the building in front of you. See that little metal alarm clock, just below the eaves? It isn’t there by chance. You’re looking at the famous “Witch’s Alarm Clock”.',
  '​',
  'Legend has it that hundreds of years ago, a powerful witch lived in this house, practising dark arts and esoteric rituals. Before she died, she is said to have cursed this corner of Venice: anyone passing by at the hour of her death would suffer terrible bad luck or suddenly fall ill.',
  '​',
  'To protect the people, the Venetians installed an alarm clock on the façade. Its ringing warned passers-by to move away, breaking the witch’s spell.',
  'Years later, the clock was removed during restoration work. Strange accidents immediately began to occur in the little square. Convinced the curse had returned, the residents asked for it to be put back. And peace returned.',
  'Today, the clock still silently watches over this passage.',
  'As long as it’s there, you’re safe... but if it ever stops working, well, perhaps it’s best to quicken your pace.',
]

// Corpo scorrevole: "Legend", galleria, poi `children` (metriche/audio) e testo.
export function EditorialScroll({ nodeId, children }) {
  return (
    <div className="scroll-y" style={{ position: 'absolute', left: 0, top: 140, width: 402, height: 743 - 140 }}>
      <div data-node-id={nodeId} style={{ margin: '0 25px', width: 352, paddingBottom: 40 }}>
        <p style={{ width: 334, fontWeight: 200, fontSize: 16, lineHeight: 1.4, color: '#838383' }}>Legend</p>
        <div className="scroll-x" style={{ marginTop: 14.6, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', width: 350 }}>
          {PHOTOS.map((p) => (
            <div key={p.file} style={{ position: 'relative', width: p.w, height: 122, borderRadius: 20, overflow: 'hidden', flex: 'none' }}>
              <img alt="" src={a(p.file)} style={{ position: 'absolute', maxWidth: 'none', ...p.img }} />
            </div>
          ))}
        </div>
        <div style={{ marginTop: 24, display: 'flex', flexDirection: 'column', gap: 20, alignItems: 'flex-start' }}>
          {children}
          <div style={{ width: 347, fontWeight: 200, fontSize: 16, lineHeight: 1.4, color: '#051d21' }}>
            {STORY.map((t, i) => <p key={i}>{t}</p>)}
          </div>
        </div>
      </div>
    </div>
  )
}

// Intestazione fissa: fondo bianco (609:6140), titolo, status bar, bottone X
export function EditorialHeader({ closeId, onClose }) {
  return (
    <>
      <div style={{ position: 'absolute', left: -22, top: -19, width: 507, height: 159, background: '#fff', zIndex: 20 }} />
      <p style={{ position: 'absolute', left: 25, top: 76, width: 237, zIndex: 21, fontWeight: 600, fontSize: 24, lineHeight: 1.2, color: '#051d21' }}>
        The Toletta Witch’s Alarm Clock
      </p>
      <StatusBar />
      <CloseButton nodeId={closeId} onClick={onClose} />
    </>
  )
}
