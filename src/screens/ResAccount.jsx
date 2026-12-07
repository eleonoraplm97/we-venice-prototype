import React from 'react'
import StatusBar from '../components/StatusBar.jsx'
import { useNav } from '../lib/nav.jsx'
import { useStore } from '../lib/store.jsx'
import { useToast } from '../lib/toast.js'
import { a } from '../lib/asset.js'

export const id = '609:1299'
export const title = 'Residenti — account'
export const group = 'Residenti'

// Collegamenti dal prototipo Figma:
//  Tab bar: Group 41 609:1385 → 609:3487 dashboard, Vector 609:1389 → 625:6466 (My business) my business, chat 609:1391 → 609:1397 messaggi
// Aggiunti (non collegati in Figma):
//  toggle notifiche → setSetting(...) · "Sign out" 609:1372 → logout() + splash 609:947 (poi in automatico la scelta account)
//  "Edit", "Privacy preferences", "Help & support", "Holiday mode" → toast (non disponibili nel prototipo)

const fill = { position: 'absolute', inset: 0, width: '100%', height: '100%', maxWidth: 'none' }
const h2 = { fontWeight: 500, fontSize: 20, lineHeight: '16px', color: '#051d21', whiteSpace: 'nowrap' }
const text2 = { fontWeight: 300, fontSize: 14, lineHeight: 1.3, letterSpacing: 0.2, whiteSpace: 'nowrap' }
const card = { display: 'flex', flexDirection: 'column', alignItems: 'flex-start', width: '100%', border: '1px solid rgba(255,255,255,0)' }
const list = { display: 'flex', flexDirection: 'column', gap: 10, alignItems: 'flex-start', width: '100%' }

const Line = () => <div style={{ height: 1, width: '100%', background: 'rgba(241,123,19,0.3)', flex: 'none' }} />

const TOGGLES = [
  { key: 'pushNotifications', node: '609:1343', label: 'Push notifications', sub: 'Get updates and important alerts', def: true },
  { key: 'weeklyEmails', node: '609:1350', label: 'Weekly emails', sub: 'Activity and message summary', def: true },
  { key: 'urgentAlerts', node: '609:1357', label: 'Urgent text alerts', sub: 'For emergencies and critical updates only', def: false },
]

export default function ResAccount() {
  const { go } = useNav()
  const { state, setSetting, logout } = useStore()
  const toast = useToast()

  const details = [
    { label: 'Name', value: state.user?.name || 'Luca Rossi' },
    { label: 'Email', value: state.user?.email || 'luca.rossi@gmail.com' },
    { label: 'Phone', value: '+39 340 123 4567' },
  ]
  const soon = () => toast('Not available in the prototype')
  const more = [
    { node: '609:1362', label: 'Privacy preferences', icon: 'af552.svg', onClick: soon },
    { node: '609:1367', label: 'Help & support', icon: 'af552.svg', onClick: soon },
    { node: '609:1377', label: 'Holiday mode', icon: '33274.svg', onClick: soon },
    { node: '609:1372', label: 'Sign out', icon: 'af552.svg', onClick: () => { logout(); go('609:947') } },
  ]

  return (
    <div className="screen t-r" data-node-id="609:1299">
      <StatusBar />
      <p style={{ position: 'absolute', left: 25, top: 76, fontWeight: 600, fontSize: 24, lineHeight: 1.2, color: '#051d21', whiteSpace: 'nowrap' }}>
        Profile
      </p>

      <div data-node-id="609:1318" style={{ position: 'absolute', left: 25, top: 135, width: 352, display: 'flex', flexDirection: 'column', gap: 41 }}>
        {/* personal-details-card */}
        <div style={{ ...card, gap: 18 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}>
            <p style={h2}>Personal details</p>
            <button className="tap" data-node-id="609:1322" onClick={soon} style={{ background: '#ffe3b3', padding: '6px 10px', borderRadius: 999 }}>
              <p style={{ fontWeight: 300, fontSize: 12, lineHeight: 1.2, color: '#f17b13', whiteSpace: 'nowrap' }}>Edit</p>
            </button>
          </div>
          <div style={list}>
            {details.map((d, i) => (
              <React.Fragment key={d.label}>
                {i > 0 && <Line />}
                <div style={{ ...text2, display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%', gap: 12 }}>
                  <p style={{ color: '#5f7a7d', flex: 'none' }}>{d.label}</p>
                  <p style={{ color: '#051d21', overflow: 'hidden', textOverflow: 'ellipsis' }}>{d.value}</p>
                </div>
              </React.Fragment>
            ))}
          </div>
        </div>

        {/* notifications-card */}
        <div style={{ ...card, gap: 17 }}>
          <p style={h2}>Notifications</p>
          <div style={list}>
            {TOGGLES.map((t, i) => {
              const on = state.settings[t.key] ?? t.def
              return (
                <React.Fragment key={t.key}>
                  {i > 0 && <Line />}
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 2, width: 260, fontWeight: 300 }}>
                      <p style={{ ...text2, color: '#051d21' }}>{t.label}</p>
                      <p style={{ fontSize: 12, lineHeight: 1.2, color: '#838383' }}>{t.sub}</p>
                    </div>
                    {/* toggle-on / toggle-off: stessi asset del design, scambiati in base allo stato */}
                    <button role="switch" aria-checked={on} aria-label={t.label} className="tap" data-node-id={t.node}
                      onClick={() => setSetting(t.key, !on)}
                      style={{ position: 'relative', width: 48, height: 28, flex: 'none' }}>
                      <img alt="" src={a(on ? '4d9e7.svg' : '40dbc.svg')} style={fill} />
                    </button>
                  </div>
                </React.Fragment>
              )
            })}
          </div>
        </div>

        {/* more-card */}
        <div style={{ ...card, gap: 17 }}>
          <p style={h2}>More</p>
          <div style={list}>
            {more.map((m, i) => (
              <React.Fragment key={m.label}>
                {i > 0 && <Line />}
                <button className="tap" data-node-id={m.node} onClick={m.onClick} style={{
                  display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%', textAlign: 'left',
                }}>
                  <p style={{ ...text2, color: '#051d21' }}>{m.label}</p>
                  <div style={{ position: 'relative', width: 18, height: 18, flex: 'none' }}>
                    <img alt="" src={a(m.icon)} style={fill} />
                  </div>
                </button>
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>

      {/* tab bar — Account attivo */}
      <div data-node-id="609:1381" style={{
        position: 'absolute', left: 0, top: 743, width: 402, height: 90, zIndex: 20,
        filter: 'drop-shadow(0px 0px 2px rgba(0,0,0,0.2))',
      }}>
        <div style={{ position: 'absolute', inset: '1.11% -5.47% -5.56% -2.24%' }}>
          <img alt="" src={a('600f6.svg')} style={fill} />
        </div>
        <div style={{ position: 'absolute', inset: '14.44% 16.17% 53.33% 76.62%' }}>
          <img alt="" src={a('63581.svg')} style={fill} />
        </div>
        <p style={{
          position: 'absolute', left: 323, top: 52, transform: 'translateX(-50%)',
          fontWeight: 600, fontSize: 13, lineHeight: '10px', color: '#f17b13', textAlign: 'center', whiteSpace: 'nowrap',
        }}>Account</p>
        <button className="tap" aria-label="Dashboard" data-node-id="609:1385" onClick={() => go('609:3487')}
          style={{ position: 'absolute', left: 71, top: 13, width: 31, height: 30 }}>
          <div style={{ position: 'absolute', left: 8, top: 8, width: 7, height: 14, border: '1.5px solid #f17b13', borderRadius: 2 }} />
          <div style={{ position: 'absolute', left: 16, top: 8, width: 7, height: 5, border: '1.5px solid #f17b13', borderRadius: 2 }} />
          <div style={{ position: 'absolute', left: 16, top: 13.83, width: 7, height: 8.167, border: '1.5px solid #f17b13', borderRadius: 2 }} />
        </button>
        <button className="tap" aria-label="My business" data-node-id="609:1389" onClick={() => go('625:6466')}
          style={{ position: 'absolute', inset: '20% 56.72% 61.11% 38.56%' }}>
          <img alt="" src={a('7ec79.svg')} style={fill} />
        </button>
        <div data-node-id="609:1390" style={{ position: 'absolute', inset: '18.89% 17.91% 61.11% 78.36%' }}>
          <img alt="" src={a('4c09f.svg')} style={fill} />
        </div>
        <button className="tap" aria-label="Messages" data-node-id="609:1391" onClick={() => go('609:1397')}
          style={{ position: 'absolute', inset: '18.89% 37.02% 61.21% 58.71%' }}>
          <img alt="" src={a('e965e.svg')} style={fill} />
        </button>
      </div>
    </div>
  )
}
