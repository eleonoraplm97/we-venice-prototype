import React from 'react'
import { a } from '../lib/asset.js'

// Barra di stato iOS (frame "StatusBar", 402×44) — identica in tutte le schermate.
// `light` = versione con testo/icone bianchi, se una schermata ha sfondo scuro.
export default function StatusBar({ light = false, style }) {
  const color = light ? '#fff' : '#051d21'
  return (
    <div style={{
      position: 'absolute', left: 0, top: -0.19, width: 402, height: 44, zIndex: 50,
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      padding: '25px 40px 4px', pointerEvents: 'none', ...style,
    }}>
      <p style={{ fontFamily: 'var(--font-status)', fontWeight: 600, fontSize: 12, lineHeight: '16px', color, whiteSpace: 'nowrap' }}>9:41</p>
      <div style={{ display: 'flex', gap: 6, alignItems: 'center', filter: light ? 'brightness(0) invert(1)' : undefined }}>
        <img alt="" src={a('e6c9f.svg')} style={{ width: 16.995, height: 11.99 }} />
        <img alt="" src={a('cf7c3.svg')} style={{ width: 15.994, height: 11.99 }} />
        <div style={{ display: 'flex', gap: 2, alignItems: 'center' }}>
          <div style={{ position: 'relative', width: 21.999, height: 11, border: '0.654px solid #051d21', borderRadius: 4, overflow: 'hidden' }}>
            <div style={{ position: 'absolute', left: 1.99, top: 1.99, width: 14.482, height: 5.709, background: '#051d21', borderRadius: 4 }} />
          </div>
          <div style={{ width: 1.992, height: 4.994, background: '#051d21', opacity: 0.5, borderRadius: 4 }} />
        </div>
      </div>
    </div>
  )
}
