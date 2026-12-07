import React from 'react'
import { useNav } from '../lib/nav.jsx'
import { a } from '../lib/asset.js'

// Tab bar visitatori ("footer_attività", 402×94) per le schermate Preferiti e Messaggi.
// `active`: 'saved' | 'messages' — sfondo, cerchio, etichetta e icone cambiano come nel file Figma.
// `explore`: icona "explore" (alcuni frame usano una variante), `chat`: forza l'icona chat (frame 609:4586).
// `exploreLinked`: false se in Figma l'icona non è collegata (qui la colleghiamo comunque, vedi chiamante).
const VARIANTS = {
  saved: { rect: '561e4.svg', ellipse: '13.83% 53.73% 55.32% 39.05%', label: 'Saved', labelLeft: 171.5, saved: 'ff66d.svg', chat: '248ee-vis-preferiti.svg' },
  messages: { rect: '9aebb.svg', ellipse: '13.83% 39.3% 55.32% 53.48%', label: 'Messages', labelLeft: 229.5, saved: 'd004b-vis-preferiti.svg', chat: 'd0236.svg' },
}

const TARGET = { explore: '609:2391', list: '609:2084', saved: '609:1962', chat: '609:1868', info: '609:2804', account: '609:2700' }

export default function VisFavTabBar({ active = 'saved', explore = '29d5e.svg', chat, ids = {}, chatClickable }) {
  const { go } = useNav()
  const v = VARIANTS[active]
  const fill = { position: 'absolute', inset: 0, width: '100%', height: '100%', maxWidth: 'none' }
  const activeTab = active === 'saved' ? 'saved' : 'chat'

  const Hot = ({ tab, style, children }) => {
    const clickable = tab !== activeTab || (tab === 'chat' && chatClickable)
    return clickable ? (
      <button className="tap" aria-label={tab} data-node-id={ids[tab]} onClick={() => go(TARGET[tab])}
        style={{ position: 'absolute', display: 'block', ...style }}>{children}</button>
    ) : (
      <div data-node-id={ids[tab]} style={{ position: 'absolute', ...style }}>{children}</div>
    )
  }

  return (
    <div data-node-id={ids.root} style={{
      position: 'absolute', left: 0, bottom: 0, width: 402, height: 94, zIndex: 40,
      filter: 'drop-shadow(0px 0px 2px rgba(0,0,0,0.2))',
    }}>
      <div style={{ position: 'absolute', inset: '1.06% -5.72% -1.06% -1.99%' }}>
        <img alt="" src={a(v.rect)} style={fill} />
      </div>
      <div style={{ position: 'absolute', inset: v.ellipse }}>
        <img alt="" src={a('63581.svg')} style={fill} />
      </div>
      <p style={{
        position: 'absolute', left: v.labelLeft, top: 52, transform: 'translateX(-50%)',
        fontWeight: 600, fontSize: 13, lineHeight: '10px', color: '#0b698b', textAlign: 'center', whiteSpace: 'nowrap',
      }}>{v.label}</p>

      <Hot tab="info" style={{ left: 278.17, top: 19, width: 17, height: 17 }}>
        <div style={{ position: 'absolute', inset: '-4.41%' }}><img alt="" src={a('4a979.svg')} style={{ width: '100%', height: '100%' }} /></div>
      </Hot>
      <Hot tab="account" style={{ inset: '20.21% 12.89% 60.64% 83.37%' }}>
        <img alt="" src={a('9a34c-vis-preferiti.svg')} style={fill} />
      </Hot>
      <Hot tab="saved" style={{ left: 'calc(50% - 29.56px)', top: 'calc(50% - 18.5px)', width: 18.889, height: 17, transform: 'translate(-50%, -50%)' }}>
        <img alt="" src={a(v.saved)} style={fill} />
      </Hot>
      <Hot tab="list" style={{ left: 108, top: 23, width: 13, height: 10 }}>
        <div style={{ position: 'absolute', inset: '-10% -7.69%' }}><img alt="" src={a('692b1.svg')} style={{ width: '100%', height: '100%' }} /></div>
      </Hot>
      <Hot tab="chat" style={{ inset: '20.21% 40.75% 60.73% 54.98%' }}>
        <img alt="" src={a(chat || v.chat)} style={fill} />
      </Hot>
      <Hot tab="explore" style={{ inset: '20.21% 83.08% 61.7% 12.69%' }}>
        <div style={{ position: 'absolute', inset: '-4.41%' }}><img alt="" src={a(explore)} style={{ width: '100%', height: '100%' }} /></div>
      </Hot>
    </div>
  )
}
