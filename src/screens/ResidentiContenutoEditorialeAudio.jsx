import React from 'react'
import { useAudio, fmtTime as fmt, stopAudio } from '../lib/audio.js'
import { useNav } from '../lib/nav.jsx'
import { a } from '../lib/asset.js'
import { ResTabBarDashboard } from './_resDashboard/shared.jsx'
import { EditorialHeader, EditorialScroll, ContentMetrics } from './_resDashboard/editorial.jsx'

export const id = '609:6228'
export const title = 'Residenti — contenuto editoriale (audio)'
export const group = 'Residenti'

// Collegamenti dal prototipo Figma:
//  "X" (Button 609:6278) → Back (drag → 609:3487)
//  tab bar: my business → 625:6466 (My business), account → 609:1299, chat → 609:1397
// Aggiunti (non collegati in Figma): riproduce davvero l'audio del contenuto (1:16);
// il tasto pausa torna allo stato "Listen now" (609:6112); toccando la barra si sposta la riproduzione.

const TRACK = 190

export default function ResidentiContenutoEditorialeAudio() {
  const { back, replace } = useNav()
  const audio = useAudio({ onEnd: () => replace('609:6112') })
  const t = audio.t
  const played = TRACK * audio.progress
  const seek = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    audio.seek((e.clientX - r.left) / r.width)
  }

  const tx = { fontWeight: 300, color: '#210e05', textAlign: 'center', whiteSpace: 'nowrap', position: 'absolute' }
  return (
    <div className="screen t-r" data-node-id="609:6228">
      <EditorialScroll nodeId="609:6229">
        <ContentMetrics nodeId="625:6606" />
        <div data-node-id="609:6281" style={{ display: 'flex', alignItems: 'center', width: 347 }}>
          <div style={{
            position: 'relative', width: 347, height: 55, flex: 'none', borderRadius: 16,
            background: 'rgba(248,207,170,0.15)', border: '1px solid rgba(241,123,19,0.3)',
          }}>
            <button className="tap" aria-label="Pause" onClick={() => { stopAudio(); replace('609:6112') }}
              style={{ position: 'absolute', left: 9, top: 10, width: 31, height: 33 }}>
              <span style={{ position: 'absolute', left: 10, top: 10, width: 4, height: 13, borderRadius: 1, background: '#f17b13' }} />
              <span style={{ position: 'absolute', left: 17, top: 10, width: 4, height: 13, borderRadius: 1, background: '#f17b13' }} />
            </button>
            <p style={{ ...tx, left: 59.5, top: 18.5, transform: 'translateX(-50%)', fontSize: 14, lineHeight: 1.3, letterSpacing: 0.2 }}>{fmt(t)}</p>
            <div role="slider" aria-label="Playback position" aria-valuemin={0} aria-valuemax={audio.total} aria-valuenow={t} onClick={seek}
              style={{ position: 'absolute', left: 90, top: 16, width: TRACK, height: 21, cursor: 'pointer' }}>
              <div style={{ position: 'absolute', left: 0, top: 8, width: TRACK, height: 5, borderRadius: 2.5, background: 'rgba(241,123,19,0.3)' }} />
              <div style={{ position: 'absolute', left: 0, top: 8, width: played, height: 5, borderRadius: 2.5, background: '#f17b13' }} />
              <img alt="" src={a('f9f7a.svg')} style={{ position: 'absolute', left: played - 4.5, top: 6, width: 9, height: 9 }} />
            </div>
            <p style={{ ...tx, left: 307, top: 26.5, transform: 'translate(-50%, -50%)', fontSize: 12, lineHeight: 1.2, opacity: 0.7 }}>{fmt(audio.total)}</p>
          </div>
        </div>
      </EditorialScroll>

      <EditorialHeader closeId="609:6278" onClose={back} />
      <ResTabBarDashboard ids={{ root: '609:6263', biz: '609:6271', account: '609:6272', chat: '609:6273' }} />
    </div>
  )
}
