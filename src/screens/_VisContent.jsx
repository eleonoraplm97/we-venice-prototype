import React, { useEffect, useState } from 'react'
import StatusBar from '../components/StatusBar.jsx'
import { useNav } from '../lib/nav.jsx'
import { useStore } from '../lib/store.jsx'
import { useToast } from '../lib/toast.js'
import { a } from '../lib/asset.js'
import VisFavTabBar from './_VisFavTabBar.jsx'
import { useSeededFavorites } from './_VisFavData.jsx'

// Schermata contenuto editoriale "The Toletta Witch’s Alarm Clock" (frame 609:3410, 609:5435, 609:3636, 609:5512).
// `playing`: false = bottone "Listen now", true = lettore audio in riproduzione (avanza davvero).
// `onListen`, `onClose`, `onPause`: azioni di navigazione definite dalla schermata.
const CONTENT_ID = 'content-toletta-witch'
const TOTAL = 197 // 3:17
const fmt = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`

const BODY = [
  'Pause for a moment. Look up at the wall of the building in front of you. See that little metal alarm clock, just below the eaves? It isn’t there by chance. You’re looking at the famous “Witch’s Alarm Clock”.',
  '​',
  'Legend has it that hundreds of years ago, a powerful witch lived in this house, practising dark arts and esoteric rituals. Before she died, she is said to have cursed this corner of Venice: anyone passing by at the hour of her death would suffer terrible bad luck or suddenly fall ill.',
  '​',
  'To protect the people, the Venetians installed an alarm clock on the façade. Its ringing warned passers-by to move away, breaking the witch’s spell.',
  'Years later, the clock was removed during restoration work. Strange accidents immediately began to occur in the little square. Convinced the curse had returned, the residents asked for it to be put back. And peace returned.',
  'Today, the clock still silently watches over this passage.',
  'As long as it’s there, you’re safe... but if it ever stops working, well, perhaps it’s best to quicken your pace.',
]

const PHOTOS = [
  { src: 'e0cd9.png', w: 105, crop: { height: '150.22%', left: 0, top: '-7.5%', width: '116.19%' } },
  { src: 'bac35.jpg', w: 117, crop: { height: '100%', left: '-9%', top: '-0.29%', width: '125.29%' } },
  { src: 'f44f6.png', w: 117, crop: { height: '144.84%', left: '-37.17%', top: '-0.29%', width: '181.47%' } },
]

function AudioPlayer({ onPause }) {
  const [sec, setSec] = useState(48)
  useEffect(() => {
    const t = setInterval(() => setSec((s) => (s < TOTAL ? s + 1 : s)), 1000)
    return () => clearInterval(t)
  }, [])
  const played = (190 * sec) / TOTAL
  const seek = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    const k = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width))
    setSec(Math.round(k * TOTAL))
  }
  return (
    <div style={{ display: 'flex', alignItems: 'center', width: 347, flex: 'none' }}>
      <div style={{ position: 'relative', width: 347, height: 55, borderRadius: 16, background: 'rgba(11,105,139,0.1)' }}>
        <p style={{
          position: 'absolute', left: 60.5, top: 19.5, transform: 'translateX(-50%)', fontWeight: 300, fontSize: 14, lineHeight: 1.3,
          letterSpacing: 0.2, color: '#051d21', textAlign: 'center', whiteSpace: 'nowrap',
        }}>{fmt(sec)}</p>
        <p style={{
          position: 'absolute', left: 308, top: 27.5, transform: 'translate(-50%, -50%)', fontWeight: 300, fontSize: 12, lineHeight: 1.2,
          opacity: 0.7, color: '#051d21', whiteSpace: 'nowrap',
        }}>{fmt(TOTAL)}</p>
        {/* pausa — aggiunto: non collegato in Figma (torna alla versione con "Listen now") */}
        <button className="tap" aria-label="Pause" onClick={onPause} style={{ position: 'absolute', left: 12, top: 13, width: 27, height: 29 }}>
          <span style={{ position: 'absolute', left: 8, top: 8, width: 4, height: 13, borderRadius: 1, background: '#0b698b' }} />
          <span style={{ position: 'absolute', left: 15, top: 8, width: 4, height: 13, borderRadius: 1, background: '#0b698b' }} />
        </button>
        <div onClick={seek} style={{ position: 'absolute', left: 91, top: 18, width: 190, height: 19, cursor: 'pointer' }}>
          <div style={{ position: 'absolute', left: 0, top: 7, width: 190, height: 5, borderRadius: 2.5, background: '#fff' }} />
          <div style={{ position: 'absolute', left: 0, top: 7, width: played, height: 5, borderRadius: 2.5, background: '#0b698b' }} />
          <img alt="" src={a('bc97a.svg')} style={{ position: 'absolute', left: played - 4.5, top: 5, width: 9, height: 9 }} />
        </div>
      </div>
    </div>
  )
}

export default function VisContent({ nodeId, playing = false, onListen, onClose, savedIcon = 'df168.svg', explore = '29d5e.svg', tabIds = {} }) {
  const { go } = useNav()
  const { toggleFavorite } = useStore()
  const toast = useToast()
  const favs = useSeededFavorites()
  const saved = favs.includes(CONTENT_ID)

  return (
    <div className="screen" data-node-id={nodeId}>
      <div className="scroll-y" style={{ position: 'absolute', left: 0, top: 140, width: 402, height: 827 - 140 - 94, padding: '0 25px 32px' }}>
        <p style={{ width: 334, fontWeight: 200, fontSize: 16, lineHeight: 1.4, color: '#838383' }}>Legend • Content by Luca Rossi</p>
        <div style={{ marginTop: 14.6, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', width: 350 }}>
          {PHOTOS.map((p) => (
            <div key={p.src} style={{ position: 'relative', width: p.w, height: 122, borderRadius: 20, overflow: 'hidden', flex: 'none' }}>
              <img alt="" src={a(p.src)} style={{ position: 'absolute', maxWidth: 'none', ...p.crop }} />
            </div>
          ))}
        </div>

        <div style={{ marginTop: 24, display: 'flex', flexDirection: 'column', gap: 20, alignItems: 'flex-start' }}>
          {playing ? <AudioPlayer onPause={onListen.pause} /> : (
            <button className="tap" onClick={onListen.play} style={{
              width: 352, height: 55, flex: 'none', borderRadius: 16, background: '#0b698b', padding: '7px 78px',
              filter: 'drop-shadow(0px 4px 10px rgba(11,105,139,0.3))',
              display: 'flex', gap: 10, alignItems: 'center', justifyContent: 'center',
            }}>
              <img alt="" src={a('2486e.svg')} style={{ width: 10, height: 12 }} />
              <span style={{ display: 'flex', gap: 5, alignItems: 'center', color: '#fff', whiteSpace: 'nowrap' }}>
                <span style={{ fontWeight: 600, fontSize: 16, lineHeight: '22.5px' }}>Listen now</span>
                <span style={{ fontWeight: 300, fontSize: 12, lineHeight: '20.5px', opacity: 0.6 }}>3:17 min</span>
              </span>
            </button>
          )}

          <div style={{ width: 347, fontWeight: 200, fontSize: 16, lineHeight: 1.4, color: '#051d21', whiteSpace: 'pre-wrap' }}>
            {BODY.map((t, i) => <p key={i}>{t}</p>)}
          </div>

          <div style={{ width: 352, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            {/* aggiunto: non collegato in Figma — salva/rimuovi dai preferiti */}
            <button className="tap" onClick={() => { toggleFavorite(CONTENT_ID); toast(saved ? 'Removed from saved items' : 'Saved to your items') }} style={{
              display: 'flex', gap: 8, alignItems: 'center', justifyContent: 'center', padding: '9px 25px', borderRadius: 40,
              background: saved ? 'rgba(11,105,139,0.07)' : '#fff', border: '1px solid rgba(11,105,139,0.3)',
            }}>
              <img alt="" src={a(saved ? savedIcon : 'd004b-vis-preferiti.svg')} style={{ width: 12.549, height: 11.294 }} />
              <span style={{ fontWeight: 600, fontSize: 16, lineHeight: '22.5px', color: '#0b698b', whiteSpace: 'nowrap' }}>{saved ? 'Saved' : 'Save'}</span>
            </button>
          </div>

          <div style={{ width: 347, display: 'flex', justifyContent: 'center' }}>
            <button className="tap" onClick={() => go('609:4586')} style={{ display: 'flex', gap: 5, alignItems: 'center', padding: '3px 13px', borderRadius: 40 }}>
              <img alt="" src={a('93a0b.svg')} style={{ width: 14, height: 14 }} />
              <span style={{ fontWeight: 300, fontSize: 12, lineHeight: 1.2, color: '#9cb4ba', whiteSpace: 'nowrap' }}>Report a problem</span>
            </button>
          </div>
        </div>
      </div>

      <div style={{ position: 'absolute', left: -22, top: -19, width: 507, height: 159, background: '#fff' }} />
      <p style={{ position: 'absolute', left: 25, top: 76, width: 237, fontWeight: 600, fontSize: 24, lineHeight: 1.2, color: '#051d21' }}>
        The Toletta Witch’s Alarm Clock
      </p>
      <StatusBar />
      <button className="tap" aria-label="Close" onClick={onClose} style={{
        position: 'absolute', left: 'calc(80% + 15.4px)', top: 64, width: 39.998, height: 39.998, borderRadius: 9,
        background: 'rgba(11,105,139,0.07)', display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}>
        <img alt="" src={a('580df.svg')} style={{ width: 15.995, height: 15.995 }} />
      </button>

      <VisFavTabBar active="saved" explore={explore} ids={tabIds} />
    </div>
  )
}
