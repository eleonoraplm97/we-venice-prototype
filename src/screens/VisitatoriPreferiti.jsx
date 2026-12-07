import React from 'react'
import StatusBar from '../components/StatusBar.jsx'
import { useNav } from '../lib/nav.jsx'
import { useStore } from '../lib/store.jsx'
import { useToast } from '../lib/toast.js'
import { a } from '../lib/asset.js'
import VisFavTabBar from './_VisFavTabBar.jsx'
import { PLACES, CONTENTS, useSeededFavorites } from './_VisFavData.jsx'

export const id = '609:1962'
export const title = 'Visitatori — preferiti'
export const group = 'Visitatori'

// Collegamenti dal prototipo Figma:
//  riga "The Toletta Witch’s Alarm Clock" → 609:3410 (contenuto)
//  tab bar: explore → 609:2391, list → 609:2084, chat → 609:1868, info → 609:2804, account → 609:2700
// Aggiunti (non collegati in Figma): righe dei luoghi → schede luogo (612:147 Merletto, 612:2 Abbazia, 612:292 Spiazzi);
//  cuore = rimuove dai preferiti (toggleFavorite); stato vuoto con bottone verso Esplora (609:2084).

const sectionLabel = {
  fontWeight: 500, fontSize: 12, lineHeight: '15px', color: '#0b698b', textTransform: 'uppercase', width: 169,
}
const Divider = ({ src }) => (
  <div style={{ position: 'relative', width: 352, height: 0, flex: 'none' }}>
    <div style={{ position: 'absolute', inset: '-0.5px 0' }}><img alt="" src={a(src)} style={{ width: '100%', height: '100%' }} /></div>
  </div>
)
const meta = { fontWeight: 300, fontSize: 10, lineHeight: '16px', color: '#051d21', whiteSpace: 'nowrap' }
const dot = { ...meta, fontSize: 9 }

function Heart({ src, onRemove, label }) {
  return (
    <div style={{ position: 'relative', width: 43.889, height: 17, flex: 'none' }}>
      <div style={{ position: 'absolute', inset: '0 -2.28% 0 0' }}><img alt="" src={a(src)} style={{ width: '100%', height: '100%' }} /></div>
      {/* hotspot sul cuore (parte sinistra dell'icona) */}
      <button className="tap" aria-label={`Remove ${label} from saved`} onClick={(e) => { e.stopPropagation(); onRemove() }}
        style={{ position: 'absolute', left: -8, top: -8, width: 36, height: 33 }} />
    </div>
  )
}

function Row({ onClick, children, nodeId }) {
  // div con role=button: dentro c'è il bottone del cuore (niente bottoni annidati)
  const clickable = onClick ? {
    role: 'button', tabIndex: 0, className: 'tap', onClick,
    onKeyDown: (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onClick() } },
  } : {}
  return (
    <div {...clickable} data-node-id={nodeId} style={{
      display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: 352, background: '#fff', textAlign: 'left', flex: 'none',
    }}>{children}</div>
  )
}

function PlaceRow({ p, go, onRemove }) {
  const { img } = p
  return (
    <Row onClick={p.to ? () => go(p.to) : undefined}>
      <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
        <div style={{
          width: 53.997, height: 53.997, flex: 'none', borderRadius: 12, overflow: 'hidden', background: '#0b698b',
          border: '1px solid #0b698b', display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <div style={{ position: 'relative', width: img.w, height: img.h, flex: 'none', overflow: img.crop ? 'hidden' : undefined }}>
            {img.cover
              ? <img alt="" src={a(img.src)} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', maxWidth: 'none' }} />
              : <img alt="" src={a(img.src)} style={{ position: 'absolute', maxWidth: 'none', ...img.crop }} />}
          </div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 2, width: 204, alignItems: 'flex-start' }}>
          <p style={{ fontWeight: 400, fontSize: 13, lineHeight: 1.4, color: '#051d21', whiteSpace: 'nowrap' }}>{p.name}</p>
          <p style={{ fontWeight: 300, fontSize: 11, lineHeight: '16px', color: '#838383', whiteSpace: 'nowrap' }}>{p.category}</p>
          <div style={{ display: 'flex', gap: 3, alignItems: 'center' }}>
            <img alt="" src={a('719e2.svg')} style={{ width: 6.524, height: 8, flex: 'none' }} />
            <p style={meta}>{p.area}</p>
            <p style={dot}>•</p>
            <p style={meta}>{p.distance}</p>
            <p style={dot}>•</p>
            <div style={{ background: p.status === 'ko' ? 'rgba(198,26,26,0.1)' : '#ccf1bb', borderRadius: 24, padding: '0 7px', display: 'flex', alignItems: 'center' }}>
              <p style={{ ...meta, color: p.status === 'ko' ? '#c42323' : '#33ab2f' }}>{p.statusText || 'Open'}</p>
            </div>
          </div>
        </div>
      </div>
      <Heart src={p.heart} label={p.name} onRemove={onRemove} />
    </Row>
  )
}

function ContentRow({ c, go, onRemove }) {
  return (
    <Row onClick={c.to ? () => go(c.to) : undefined} nodeId={c.to ? '609:2053' : undefined}>
      <div style={{ display: 'flex', gap: c.gap, alignItems: 'center' }}>
        {c.icon.boxed ? (
          <div style={{
            width: 43.997, height: 43.997, flex: 'none', borderRadius: 12, background: '#0b698b', border: '1px solid #0b698b',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <img alt="" src={a(c.icon.src)} style={{ width: 24.004, height: 24.004 }} />
          </div>
        ) : (
          <img alt="" src={a(c.icon.src)} style={{ width: 43.997, height: 43.997, flex: 'none' }} />
        )}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 2, width: 204, alignItems: 'flex-start', whiteSpace: 'nowrap' }}>
          <p style={{ fontWeight: c.titleWeight, fontSize: c.titleSize || 13, lineHeight: '17.5px', color: '#051d21' }}>{c.name}</p>
          <p style={{ fontWeight: 300, fontSize: 11, lineHeight: '16px', color: '#838383' }}>{c.sub}</p>
        </div>
      </div>
      <Heart src={c.heart} label={c.name} onRemove={onRemove} />
    </Row>
  )
}

function Section({ label, items, render }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column' }}>
      <p style={sectionLabel}>{label}</p>
      <div style={{ marginTop: 7 }}><Divider src="b2cda.svg" /></div>
      <div style={{ marginTop: 14, display: 'flex', flexDirection: 'column', gap: 12, alignItems: 'center' }}>
        {items.map((it, i) => (
          <React.Fragment key={it.id}>
            {i > 0 && <Divider src="af402-vis-preferiti.svg" />}
            {render(it)}
          </React.Fragment>
        ))}
      </div>
    </div>
  )
}

export default function VisitatoriPreferiti() {
  const { go } = useNav()
  const { toggleFavorite } = useStore()
  const toast = useToast()
  const favs = useSeededFavorites()
  const places = PLACES.filter((p) => favs.includes(p.id))
  const contents = CONTENTS.filter((c) => favs.includes(c.id))
  const remove = (id) => { toggleFavorite(id); toast('Removed from saved items') }

  return (
    <div className="screen" data-node-id="609:1962">
      <StatusBar />
      <p style={{ position: 'absolute', left: 25, top: 76, fontWeight: 600, fontSize: 24, lineHeight: 1.2, color: '#051d21', whiteSpace: 'nowrap' }}>
        Your saved items
      </p>

      <div className="scroll-y" style={{ position: 'absolute', left: 0, top: 134, width: 402, height: 827 - 134 - 94, padding: '0 25px 24px' }}>
        {places.length > 0 && (
          <Section label="Places" items={places} render={(p) => <PlaceRow p={p} go={go} onRemove={() => remove(p.id)} />} />
        )}
        {contents.length > 0 && (
          <div style={{ marginTop: places.length ? 55 : 0 }}>
            <Section label="Editorial content" items={contents} render={(c) => <ContentRow c={c} go={go} onRemove={() => remove(c.id)} />} />
          </div>
        )}
        {places.length === 0 && contents.length === 0 && (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', paddingTop: 140 }}>
            <img alt="" src={a('d004b-vis-preferiti.svg')} style={{ width: 37.778, height: 34 }} />
            <p style={{ marginTop: 18, fontWeight: 500, fontSize: 18, lineHeight: 1.2, color: '#051d21' }}>No saved items yet</p>
            <p style={{ marginTop: 8, width: 260, fontWeight: 200, fontSize: 16, lineHeight: 1.4, color: '#838383' }}>
              Tap the heart on places and stories you like to find them here.
            </p>
            {/* aggiunto: non collegato in Figma */}
            <button className="ds-btn-primary t-v" onClick={() => go('609:2084')} style={{ marginTop: 24, width: 240 }}>
              Explore the city
            </button>
          </div>
        )}
      </div>

      <VisFavTabBar active="saved" ids={{ root: '609:1964', info: '609:1968', account: '609:1972', saved: '609:1974', list: '609:1976', chat: '609:1983', explore: '609:1988' }} />
    </div>
  )
}
