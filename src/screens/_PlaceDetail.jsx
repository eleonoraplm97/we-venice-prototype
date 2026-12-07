import React from 'react'
import StatusBar from '../components/StatusBar.jsx'
import { useNav } from '../lib/nav.jsx'
import { useStore } from '../lib/store.jsx'
import { useToast } from '../lib/toast.js'
import { a } from '../lib/asset.js'
import VisTabBar from './_VisTabBar.jsx'
import './VisitatoriEsplora.css'

// Schermata di dettaglio di un luogo/attività (visitatori), condivisa da:
//  609:3119 Venezia Stampa · 612:2 Abbazia di San Giorgio Maggiore · 612:147 Merletto "Da Rita" · 612:292 Spiazzi
// Collegamenti Figma comuni: X (Button) → Back · "Report a problem" → 609:4586 · tab bar standard visitatori.
// Aggiunti (non collegati in Figma): "Directions" → mappa 609:2391, "Contact" → chat 609:1868,
// "Save for later" → toggleFavorite(placeId), tab "Explore" (lista) → 609:2084.

const label = { fontWeight: 500, fontSize: 12, lineHeight: '15px', letterSpacing: 0.5, color: '#0b698b', textTransform: 'uppercase' }
const t13 = { fontSize: 13, lineHeight: '16px', color: '#051d21', whiteSpace: 'nowrap' }
const t12 = { fontWeight: 300, fontSize: 12, lineHeight: 1.2, color: '#051d21', whiteSpace: 'nowrap' }
const BADGE = {
  ok: { background: '#ccf1bb', color: '#33ab2f' },
  ko: { background: 'rgba(198,26,26,0.1)', color: '#b83102' },
}

function Line() {
  return (
    <div style={{ position: 'relative', width: 352, height: 0, flex: 'none' }}>
      <div style={{ position: 'absolute', inset: '-0.5px 0' }}><img alt="" src={a('af402.svg')} style={{ width: '100%', height: '100%' }} /></div>
    </div>
  )
}

function Photo({ p, gap }) {
  return (
    <div style={{
      width: p.box || 140, height: 158, flex: 'none', borderRadius: 22.4, overflow: 'hidden', background: 'rgba(11,105,139,0.15)',
      display: 'flex', alignItems: 'center', justifyContent: 'center', marginRight: gap,
    }}>
      <div style={{ position: 'relative', width: p.w, height: p.h, flex: 'none', overflow: p.crop ? 'hidden' : undefined }}>
        {p.crop
          ? <img alt="" src={a(p.src)} style={{ position: 'absolute', maxWidth: 'none', ...p.crop }} />
          : <img alt="" src={a(p.src)} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />}
      </div>
    </div>
  )
}

const chip = (primary) => ({
  display: 'flex', gap: 6, height: '100%', alignItems: 'center', padding: '8px 14px', borderRadius: 999, flex: 'none',
  backdropFilter: 'blur(12px)', WebkitBackdropFilter: 'blur(12px)',
  ...(primary
    ? { background: '#0b698b', filter: 'drop-shadow(0px 2px 5px rgba(11,105,139,0.35))' }
    : { background: 'rgba(255,255,255,0.94)', border: '0.654px solid rgba(11,105,139,0.2)', boxShadow: '0px 1px 10px 0px rgba(0,0,0,0.12)' }),
})
const chipText = (white) => ({ fontWeight: 300, fontSize: 12, lineHeight: 1.2, color: white ? '#fff' : '#051d21', textAlign: 'center', whiteSpace: 'nowrap' })

export default function PlaceDetail({ frameId, placeId, title, titleTop = 64, subtitle, photos, rating, hours, overview, categories, address }) {
  const { go, back } = useNav()
  const { state, toggleFavorite } = useStore()
  const toast = useToast()
  const saved = state.favorites.includes(placeId)

  const onSave = () => {
    toggleFavorite(placeId)
    toast(saved ? 'Removed from saved places' : 'Saved to your places')
  }

  return (
    <div className="screen t-v" data-node-id={frameId}>
      {/* parte fissa: sottotitolo, galleria, azioni */}
      <p style={{ position: 'absolute', left: 25, top: 125, width: 334, fontWeight: 200, fontSize: 16, lineHeight: 1.4, color: '#838383' }}>{subtitle}</p>

      <div className="scroll-x" data-name="Photo gallery" style={{ position: 'absolute', left: 0, top: 163, width: 402, height: 158 }}>
        <div style={{ display: 'flex', padding: '0 25px', width: 'max-content' }}>
          {photos.map((p, i) => <Photo key={p.src + i} p={p} gap={i < photos.length - 1 ? 7 : 0} />)}
        </div>
      </div>

      <div style={{ position: 'absolute', left: 25, top: 338, width: 352, height: 34, display: 'flex', gap: 7 }}>
        {/* aggiunto: non collegato in Figma */}
        <button className="tap" style={chip(true)} onClick={() => go('609:2391')}>
          <div style={{ position: 'relative', width: 17, height: 17, flex: 'none' }}>
            <div style={{ position: 'absolute', inset: '-4.41%' }}><img alt="" src={a('2cda2.svg')} style={{ width: '100%', height: '100%' }} /></div>
          </div>
          <span style={chipText(true)}>Directions</span>
        </button>
        {/* aggiunto: non collegato in Figma */}
        <button className="tap" style={chip(false)} onClick={() => go('609:1868')}>
          <img alt="" src={a('06061.svg')} style={{ width: 15.526, height: 16.199, flex: 'none' }} />
          <span style={chipText(false)}>Contact</span>
        </button>
        {/* aggiunto: non collegato in Figma — salva nei preferiti */}
        <button className="tap" style={chip(saved)} onClick={onSave} aria-pressed={saved}>
          <img alt="" src={a('054b4.svg')} style={{ width: 16, height: 14, flex: 'none', filter: saved ? 'brightness(0) invert(1)' : undefined }} />
          <span style={chipText(saved)}>{saved ? 'Saved' : 'Save for later'}</span>
        </button>
      </div>

      <div style={{ position: 'absolute', left: 25, top: 386, width: 352, height: 0 }}>
        <div style={{ position: 'absolute', inset: '-0.5px 0' }}><img alt="" src={a('36760.svg')} style={{ width: '100%', height: '100%' }} /></div>
      </div>

      {/* dettagli che scorrono */}
      <div className="scroll-y" style={{ position: 'absolute', left: 0, top: 405, width: 402, height: 422 }}>
        <div style={{ position: 'relative', marginLeft: 25, width: 352, display: 'flex', flexDirection: 'column', gap: 19, alignItems: 'flex-start' }}>
          <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
            <p style={{ ...t13, fontWeight: 700 }}>{rating.value}</p>
            <img alt="" src={a(rating.stars)} style={{ width: 69.252, height: 12.493, flex: 'none' }} />
            <p style={{ ...t13, fontWeight: 300, fontSize: 10 }}>({rating.reviews} reviews)</p>
            <p style={{ ...t13, fontWeight: 300, fontSize: 11 }}>•</p>
            <p style={{ ...t13, fontWeight: 300 }}>{rating.type}</p>
          </div>
          {rating.extra && <img alt="" src={a(rating.extra.src)} style={{ position: 'absolute', ...rating.extra.style }} />}
          <Line />

          <div style={{ display: 'flex', flexDirection: 'column', gap: 8, width: 352 }}>
            <p style={label}>OVERVIEW</p>
            <p style={{ fontWeight: 200, fontSize: 16, lineHeight: 1.4, color: '#051d21' }}>{overview}</p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 8, width: 352 }}>
            <div style={{ display: 'flex', gap: 8, alignItems: 'flex-start' }}>
              <p style={{ ...label, whiteSpace: 'nowrap' }}>{hours.label}</p>
              {hours.badge && (
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1px 9px', borderRadius: 24, background: BADGE[hours.badge.kind].background }}>
                  <p style={{ ...t12, color: BADGE[hours.badge.kind].color }}>{hours.badge.text}</p>
                </div>
              )}
            </div>
            {hours.rows.map(([k, v]) => (
              <div key={k} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%', fontSize: 13, lineHeight: '16px', color: '#051d21' }}>
                <p style={{ fontWeight: 700, width: 85 }}>{k}</p>
                <p style={{ fontWeight: 300, width: 172, textAlign: 'right', whiteSpace: 'pre-wrap' }}>{v}</p>
              </div>
            ))}
          </div>
          <Line />

          <div style={{ display: 'flex', flexDirection: 'column', gap: 8, width: 352 }}>
            <p style={label}>CATEGORIES</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5, width: '100%' }}>
              {categories.map((c) => (
                <div key={c} style={{ background: 'rgba(11,105,139,0.07)', padding: '3px 7px', borderRadius: 24, display: 'flex', alignItems: 'center' }}>
                  <p style={{ ...t12, color: '#0b698b' }}>{c}</p>
                </div>
              ))}
            </div>
          </div>
          <Line />

          <div style={{ display: 'flex', flexDirection: 'column', gap: address.web ? 6 : 0 }}>
            <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
              <img alt="" src={a('5e139.svg')} style={{ width: 12, height: 14.715, flex: 'none' }} />
              <p style={t12}>{address.text}</p>
              {address.km && <><p style={{ ...t12, fontSize: 9, lineHeight: '16px' }}>•</p><p style={t12}>{address.km}</p></>}
            </div>
            {address.web && (
              <a href={address.web} target="_blank" rel="noreferrer" className="tap" style={{ display: 'flex', gap: 6, alignItems: 'center', textDecoration: 'none' }}>
                <img alt="" src={a('e2c9c.svg')} style={{ width: 13, height: 13, flex: 'none' }} />
                <p style={t12}>{address.web}</p>
              </a>
            )}
          </div>
          <Line />

          {/* Figma: Frame 130 → 609:4586 */}
          <button className="tap" onClick={() => go('609:4586')} style={{ width: 352, display: 'flex', justifyContent: 'center' }}>
            <div style={{ width: 347, display: 'flex', justifyContent: 'center' }}>
              <div style={{ display: 'flex', gap: 5, alignItems: 'center', padding: '3px 13px', borderRadius: 40 }}>
                <img alt="" src={a('93a0b.svg')} style={{ width: 14, height: 14, flex: 'none' }} />
                <span style={{ ...t12, color: '#9cb4ba', textAlign: 'center' }}>Report a problem</span>
              </div>
            </div>
          </button>
          <div style={{ background: '#fff', height: 58 + 40, width: 352, flex: 'none' }} />
        </div>
      </div>

      {/* intestazione */}
      <div style={{ position: 'absolute', left: -22, top: -55, width: 507, height: 168, background: '#fff' }} />
      <p style={{ position: 'absolute', left: 25, top: titleTop, width: 302, fontWeight: 600, fontSize: 24, lineHeight: 1.2, color: '#051d21' }}>{title}</p>
      <StatusBar />

      <VisTabBar active="list" linkActive />

      {/* Figma: Button → Back */}
      <button className="tap" aria-label="Close" onClick={() => back('609:2084')} style={{
        position: 'absolute', left: 'calc(80% + 15.4px)', top: 64, width: 39.998, height: 39.998, borderRadius: 9,
        background: 'rgba(11,105,139,0.07)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 45,
      }}>
        <img alt="" src={a('580df.svg')} style={{ width: 15.995, height: 15.995 }} />
      </button>
    </div>
  )
}
