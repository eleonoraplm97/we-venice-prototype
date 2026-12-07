import React from 'react'
import StatusBar from '../components/StatusBar.jsx'
import { useNav } from '../lib/nav.jsx'
import { useStore } from '../lib/store.jsx'
import { useToast } from '../lib/toast.js'
import { a } from '../lib/asset.js'
import { ResTabBarDashboard, SuggestButton, StatCard, StatusBadge, Chevron, InsetImg, greetingName } from './_resDashboard/shared.jsx'

export const id = '609:3487'
export const title = 'Residenti — dashboard (con contenuti)'
export const group = 'Residenti'

// Collegamenti dal prototipo Figma:
//  "The Toletta Witch’s Alarm Clock" (Button 609:3541) → 609:6112 editorial content
//  "The Riva dei Sette Martiri" (Button 609:3566)      → 609:2898 contenuto inviato
//  "Suggest new content" (Frame 22 609:3594)           → 609:1788 nuovo contenuto
//  tab bar: my business → 625:6466 (My business), account → 609:1299, chat → 609:1397
// Aggiunti (non collegati in Figma): righe "Campiello" e "Workshop" → messaggio breve;
// contenuti inviati dall'utente (state.submissions) → 609:2898.

const STATS = [
  { icon: '32f38.svg', w: 16, h: 15, inset: '-3.33% -3.13%', value: '3', label: 'Published contributions' },
  { icon: 'f4ed5.svg', w: 22, h: 14, inset: '0', value: '128', label: <>Views <br />/ month</> },
  { icon: '3580e.svg', w: 17, h: 16, inset: '-3.12% -2.94% -3.13% -2.94%', value: '4.8/5', label: 'Average rating' },
]

// Icone delle righe (stesse del design)
const IconImage = ({ file }) => (
  <div style={{ position: 'relative', width: 43.997, height: 43.997, flex: 'none' }}>
    <InsetImg src={file} />
  </div>
)
const IconTile = ({ children }) => (
  <div style={{
    width: 43.997, height: 43.997, flex: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center',
    background: '#f17b13', border: '1px solid #f17b13', borderRadius: 12,
  }}>{children}</div>
)

const CONTRIBUTIONS = [
  { key: 'toletta', nodeId: '609:3541', gap: 12, title: 'The Toletta Witch’s Alarm Clock', sub: 'Folk legends • Dorsoduro', status: 'published', icon: <IconImage file="65740.svg" />, to: '609:6112' },
  { key: 'campiello', nodeId: '609:3553', gap: 12, title: 'The Campiello Glass Furnace', sub: 'Local history • Giudecca', status: 'rejected',
    icon: <IconTile><img alt="" src={a('68dd8.svg')} style={{ width: 28, height: 20 }} /></IconTile>,
    toast: 'This content was not approved by the editorial team' },
  { key: 'riva', nodeId: '609:3566', gap: 13, title: 'The Riva dei Sette Martiri', sub: 'Local history • World War II', status: 'review',
    icon: <IconTile><img alt="" src={a('6a19c.svg')} style={{ width: 24.004, height: 24.004 }} /></IconTile>, to: '609:2898' },
  { key: 'workshop', nodeId: '609:3582', gap: 13, title: 'Workshop on Saturday, October 3 ', sub: 'News & events • Your business', status: 'published', icon: <IconImage file="a4cb6.svg" />,
    toast: 'Workshop on Saturday, October 3 — published' },
]

// Icona per i contenuti inviati: tile arancio con la penna "contributions" in bianco
const submissionIcon = (
  <IconTile><img alt="" src={a('32f38.svg')} style={{ width: 17, height: 16, filter: 'brightness(0) invert(1)' }} /></IconTile>
)

const Divider = () => (
  <div style={{ position: 'relative', width: 352, height: 0, flex: 'none' }}>
    <InsetImg src="179aa.svg" inset="-0.5px 0" />
  </div>
)

function Row({ item, onClick }) {
  const ellipsis = { overflow: 'hidden', textOverflow: 'ellipsis', maxWidth: '100%' }
  return (
    <button className="tap" data-node-id={item.nodeId} onClick={onClick} style={{
      background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%', flex: 'none',
    }}>
      <div style={{ display: 'flex', gap: item.gap, alignItems: 'center' }}>
        {item.icon}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 2, alignItems: 'flex-start', width: 204, whiteSpace: 'nowrap', textAlign: 'left' }}>
          <p style={{ fontWeight: 400, fontSize: 13, lineHeight: '17.5px', color: '#051d21', ...ellipsis }}>{item.title}</p>
          <p style={{ fontWeight: 300, fontSize: 11, lineHeight: '16px', color: '#838383', ...ellipsis }}>{item.sub}</p>
        </div>
      </div>
      <div style={{ display: 'flex', gap: item.gap, alignItems: 'center' }}>
        <StatusBadge status={item.status} />
        <Chevron />
      </div>
    </button>
  )
}

export default function ResidentiDashboardContenuti() {
  const { go } = useNav()
  const { state } = useStore()
  const toast = useToast()

  // contenuti inviati dal residente (in cima, più recenti prima)
  const mine = state.submissions
    .filter((s) => s.type === 'content')
    .map((s) => ({
      key: s.id, gap: 12, title: s.title, status: s.status || 'review', icon: submissionIcon, to: '609:2898',
      sub: [s.category, s.address].filter(Boolean).join(' • '),
    }))
  const items = [...mine, ...CONTRIBUTIONS]
  const open = (it) => (it.to ? go(it.to) : toast(it.toast))

  return (
    <div className="screen t-r" data-node-id="609:3487">
      <StatusBar />
      <p style={{ position: 'absolute', left: 25, top: 76, fontWeight: 600, fontSize: 24, lineHeight: 1.2, color: '#051d21', whiteSpace: 'nowrap' }}>
        Hi, {greetingName(state)} 👋🏼
      </p>
      <p style={{ position: 'absolute', left: 25, top: 115, width: 287, fontWeight: 200, fontSize: 16, lineHeight: 1.4, color: '#838383' }}>
        A complete overview of your content and business.
      </p>

      <div style={{ position: 'absolute', left: 25, top: 179, display: 'flex', gap: 8, alignItems: 'center' }}>
        {STATS.map((s, i) => (
          <StatCard key={i} s={s} bg="rgba(248,207,170,0.15)" valueColor="#051d21" labelStyle={{ fontWeight: 400, fontSize: 11, lineHeight: '14px' }} />
        ))}
      </div>

      {/* sezione scorrevole: cresce quando l'utente invia nuovi contenuti */}
      <div className="scroll-y" style={{ position: 'absolute', left: 0, top: 336, width: 402, height: 743 - 336 }}>
        <div style={{ margin: '0 25px', width: 352, display: 'flex', flexDirection: 'column', gap: 20, alignItems: 'flex-start', paddingBottom: 40 }}>
          <p style={{ fontWeight: 500, fontSize: 20, lineHeight: '16px', color: '#051d21', width: '100%' }}>Your recent contributions</p>
          <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', gap: 12, alignItems: 'center', width: '100%' }}>
            {items.map((it, i) => (
              <React.Fragment key={it.key}>
                {i > 0 && <Divider />}
                <Row item={it} onClick={() => open(it)} />
              </React.Fragment>
            ))}
            {/* Arrow 1 (609:3593), elemento del design */}
            <div style={{ position: 'absolute', left: 130, top: 161 + mine.length * 68, width: 11, height: 0 }}>
              <InsetImg src="281ec.svg" inset="-5.52px -6.82%" />
            </div>
          </div>
          <SuggestButton nodeId="609:3594" height={54} onClick={() => go('609:1788')} textStyle={{ fontWeight: 400, fontSize: 13 }} />
        </div>
      </div>

      <ResTabBarDashboard ids={{ root: '609:3507', biz: '609:3515', account: '609:3516', chat: '609:3517' }} />
    </div>
  )
}
