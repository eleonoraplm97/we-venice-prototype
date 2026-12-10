import React from 'react'
import StatusBar from '../components/StatusBar.jsx'
import { useNav } from '../lib/nav.jsx'
import { useStore } from '../lib/store.jsx'
import { useToast } from '../lib/toast.js'
import { a } from '../lib/asset.js'
import { startAudio } from '../lib/audio.js'
import { VisitorTabBar, DirectionBanner, sheetStyle, BottomSheetScroller, mapFlow } from './VisMappaShared.jsx'

export const id = '609:4662'
export const title = 'Visitatori — navigazione, contenuto vicino'
export const group = 'Visitatori'

// Collegamenti dal prototipo Figma:
//  "Read"              → 609:3410
//  "Listen now"        → 609:5058 (audio in riproduzione)
//  "Report a problem"  → 609:4586
//  X (609:4996)        → 609:4221 (avvio); il pop-up non si riapre subito (flag in memoria mapFlow.skipPopup)
//  tab bar             → schermate standard
// Pannello: "Frame 212" (6, 213, 390×593) scorre in verticale; il pannello parte 181 px più in basso e sale scorrendo.
// Aggiunti (non collegati in Figma):
//  - "Save for later" → toggleFavorite (il pulsante si riempie quando il contenuto è salvato)
//  - entrata del pannello dal basso (Smart Animate 0.3 s)
export const CONTENT_ID = 'toletta-witch-alarm-clock'

const photo = { position: 'relative', height: 122, borderRadius: 20, overflow: 'hidden', flex: 'none' }

export default function VisitatoriMappaPopupContenuto() {
  const { go } = useNav()
  const { state, toggleFavorite } = useStore()
  const toast = useToast()
  const saved = state.favorites.includes(CONTENT_ID)
  // arrivo automatico da 609:4221 (avvio): transizione morbida (mappa in dissolvenza incrociata, pannello che sale lentamente)
  const [smooth] = React.useState(() => { const s = !!mapFlow.fromAvvio; mapFlow.fromAvvio = false; return s })

  const close = () => {
    mapFlow.skipPopup = true
    go('609:4221')
  }
  const save = () => {
    toggleFavorite(CONTENT_ID)
    toast(saved ? 'Removed from saved' : 'Saved for later')
  }

  return (
    <div className="screen t-v" data-node-id="609:4662">
      {smooth && <img alt="" src={a('map-609-4221.png')} draggable={false}
        style={{ position: 'absolute', left: 0, top: 0, width: 402, height: 827 }} />}
      {/* mappa 60 px più in basso rispetto al design (richiesta dell'autrice): render esportato da Figma
          già spostato, senza angoli arrotondati, così in alto si vede la mappa vera */}
      <img alt="" data-node-id="609:4663" src={a('map-609-4662-down60.png')} draggable={false} className={smooth ? 'vm-map-down' : undefined}
        style={{ position: 'absolute', left: 0, top: 0, width: 402, height: 827 }} />

      <DirectionBanner nodeId="609:4965" buttonId="609:4966" />

      <BottomSheetScroller nodeId="625:6622" top={213} height={593} offset={181} className={smooth ? 'vm-sheet-up-smooth' : 'vm-sheet-up'}>
      <div data-node-id="609:4988" style={{ ...sheetStyle, minHeight: 561, gap: 13, paddingBottom: 16 + 73 /* tab bar */ }}>
        {/* intestazione */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10, alignItems: 'flex-end', flex: 'none' }}>
          <div style={{ display: 'flex', justifyContent: 'center', width: 350.005 }}>
            <div style={{ width: 39.995, height: 3.993, borderRadius: 999, background: '#9cd3d8' }} />
          </div>
          <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', width: 350 }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 7, width: 222 }}>
              <p style={{ fontWeight: 500, fontSize: 12, lineHeight: '15px', letterSpacing: 0.5, textTransform: 'uppercase', color: '#0b698b', whiteSpace: 'nowrap' }}>Nearby content</p>
              <p style={{ fontWeight: 600, fontSize: 24, lineHeight: 1.2, color: '#051d21' }}>The Toletta Witch’s Alarm Clock</p>
            </div>
            <button className="tap" aria-label="Close" data-node-id="609:4996" onClick={close} style={{
              width: 39.998, height: 39.998, borderRadius: 9, background: 'rgba(11,105,139,0.07)', flex: 'none',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <img alt="" src={a('580df.svg')} style={{ width: 15.995, height: 15.995 }} />
            </button>
          </div>
        </div>

        {/* anteprima testo + pulsanti */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 13, flex: 'none' }}>
          <p data-node-id="609:5000" style={{
            width: 347, fontWeight: 200, fontSize: 16, lineHeight: 1.4, color: 'transparent',
            backgroundImage: 'linear-gradient(to bottom, #8f8f8f 0.588%, rgba(143,143,143,0.1) 100.59%)',
            WebkitBackgroundClip: 'text', backgroundClip: 'text',
          }}>
            Pause for a moment. Look up at the wall of the building in front of you. See that little metal alarm clock, just below the eaves? It isn’t there ...
          </p>
          <div style={{ display: 'flex', gap: 9, alignItems: 'flex-start', width: 347 }}>
            <button className="ds-btn-secondary t-v" data-node-id="609:5002" onClick={() => go('609:3410')} style={{
              width: 120, height: 55, borderRadius: 16, gap: 10, padding: '7px 0', border: '1px solid #0b698b', flex: 'none',
              filter: 'drop-shadow(0px 4px 10px rgba(11,105,139,0.1))',
            }}>
              <img alt="" src={a('9f172.svg')} style={{ width: 17, height: 16.235 }} />
              <span style={{ fontWeight: 400, fontSize: 16, lineHeight: '22.5px', color: '#0b698b' }}>Read</span>
            </button>
            <button className="ds-btn-primary t-v" data-node-id="609:5008" onClick={() => { startAudio(); go('609:5058') }} style={{
              width: 218, height: 55, borderRadius: 16, gap: 10, padding: '7px 0', flex: 'none',
              filter: 'drop-shadow(0px 4px 10px rgba(11,105,139,0.3))',
            }}>
              <img alt="" src={a('2486e.svg')} style={{ width: 10, height: 12 }} />
              <span style={{ display: 'flex', gap: 5, alignItems: 'center', color: '#fff', whiteSpace: 'nowrap' }}>
                <span style={{ fontWeight: 600, fontSize: 16, lineHeight: '22.5px' }}>Listen now</span>
                <span style={{ fontWeight: 300, fontSize: 12, lineHeight: '20.5px', opacity: 0.6 }}>1:16 min</span>
              </span>
            </button>
          </div>
        </div>

        {/* foto */}
        <div data-node-id="609:5014" style={{ display: 'flex', justifyContent: 'space-between', width: 350, flex: 'none' }}>
          <div style={{ ...photo, width: 105 }}>
            <img alt="" src={a('e0cd9.png')} style={{ position: 'absolute', left: 0, top: '-7.5%', width: '116.19%', height: '150.22%', maxWidth: 'none' }} />
          </div>
          <div style={{ ...photo, width: 117 }}>
            <img alt="" src={a('bac35.jpg')} style={{ position: 'absolute', left: '-9%', top: '-0.29%', width: '125.29%', height: '100%', maxWidth: 'none' }} />
          </div>
          <div style={{ ...photo, width: 117 }}>
            <img alt="" src={a('f44f6.png')} style={{ position: 'absolute', left: '-37.17%', top: '-0.29%', width: '181.47%', height: '144.84%', maxWidth: 'none' }} />
          </div>
        </div>

        {/* salva */}
        <div style={{ display: 'flex', justifyContent: 'center', width: 352, flex: 'none' }}>
          <button data-node-id="609:5019" className={`vm-save tap ${saved ? 'is-on' : ''}`} onClick={save} aria-pressed={saved} style={{
            display: 'flex', gap: 8, alignItems: 'center', justifyContent: 'center', padding: '9px 25px', borderRadius: 40,
            background: 'rgba(11,105,139,0.07)', border: '1px solid rgba(11,105,139,0.3)', color: '#0b698b',
          }}>
            <img alt="" src={a('a66fd.svg')} style={{ width: 12.549, height: 11.294 }} />
            <span style={{ fontWeight: 300, fontSize: 14, lineHeight: '16px', whiteSpace: 'nowrap' }}>{saved ? 'Saved' : 'Save for later'}</span>
          </button>
        </div>

        <div style={{ display: 'flex', justifyContent: 'center', width: 347, flex: 'none' }}>
          <button className="tap" data-node-id="609:5023" onClick={() => go('609:4586')} style={{ display: 'flex', gap: 5, alignItems: 'center', padding: '3px 13px', borderRadius: 40 }}>
            <img alt="" src={a('93a0b.svg')} style={{ width: 14, height: 14 }} />
            <span style={{ fontWeight: 300, fontSize: 12, lineHeight: 1.2, color: '#9cb4ba', whiteSpace: 'nowrap' }}>Report a problem</span>
          </button>
        </div>
      </div>
      </BottomSheetScroller>

      <StatusBar />
      <VisitorTabBar ids={{ root: '609:5031', list: '609:5046', saved: '609:5044', chat: '609:5053', info: '609:5038', account: '609:5042' }} />
    </div>
  )
}
