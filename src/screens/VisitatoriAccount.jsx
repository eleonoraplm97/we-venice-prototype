import React, { useState } from 'react'
import StatusBar from '../components/StatusBar.jsx'
import { useNav } from '../lib/nav.jsx'
import { useStore } from '../lib/store.jsx'
import { useToast } from '../lib/toast.js'
import { a } from '../lib/asset.js'
import VisTabBar from './_VisTabBar.jsx'
import './VisitatoriEsplora.css'

export const id = '609:2700'
export const title = 'Visitatori — account'
export const group = 'Visitatori'

// Collegamenti dal prototipo Figma: tab bar (info → 609:2804, saved → 609:1962, list → 609:2084, chat → 609:1868, explore → 609:2391).
// Aggiunti (non collegati in Figma): "Edit" modifica i dati del visitatore (salvati in state.user),
// toggle notifiche (setSetting), "Sign out" → logout() + splash 609:947 → scelta account, "Privacy preferences" / "Help & support" → toast.

const DEFAULT_USER = { name: 'Destiny Johnson', email: 'destiny97053@gmail.com', phone: '+1 206 123 4567' }
const t14 = { fontWeight: 300, fontSize: 14, lineHeight: 1.3, letterSpacing: 0.2, whiteSpace: 'nowrap' }
const h2 = { fontWeight: 500, fontSize: 20, lineHeight: '16px', color: '#051d21', whiteSpace: 'nowrap' }
const card = (gap) => ({ display: 'flex', flexDirection: 'column', gap, padding: '16px 0', width: '100%', border: '1px solid rgba(255,255,255,0)' })
const Sep = () => <div style={{ height: 1, width: '100%', background: 'rgba(11,105,139,0.3)', flex: 'none' }} />

const TOGGLES = [
  { key: 'notifications', node: '609:2740', title: 'Push notifications', sub: 'Get updates and important alerts', def: true },
  { key: 'weeklyEmails', node: '609:2747', title: 'Weekly emails', sub: 'Local initiatives and foundation projects', def: true },
  { key: 'urgentTexts', node: '609:2754', title: 'Urgent text alerts', sub: 'For emergencies and critical updates only', def: false },
]

export default function VisitatoriAccount() {
  const { go } = useNav()
  const { state, login, logout, setSetting } = useStore()
  const toast = useToast()
  const user = { ...DEFAULT_USER, ...(state.user || {}) }
  const [editing, setEditing] = useState(false)
  const [draft, setDraft] = useState(user)

  const fields = [['name', 'Name'], ['email', 'Email'], ['phone', 'Phone']]
  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(draft.email || '')
  const canSave = (draft.name || '').trim() && emailOk

  const onEdit = () => {
    if (!editing) { setDraft(user); setEditing(true); return }
    if (!canSave) { toast('Please check your details'); return }
    login(state.role || 'visitor', { ...(state.user || { method: 'email' }), ...draft, name: draft.name.trim() })
    setEditing(false)
    toast('Details saved')
  }

  const more = [
    { node: '609:2763', label: 'Privacy preferences', onClick: () => toast('Privacy preferences coming soon') },
    { node: '609:2768', label: 'Help & support', onClick: () => toast('Help & support coming soon') },
    { node: '609:2773', label: 'Sign out', onClick: () => { logout(); go('609:947') } },
  ]

  return (
    <div className="screen t-v" data-node-id="609:2700">
      <StatusBar />
      <p data-node-id="609:2701" style={{ position: 'absolute', left: 25, top: 76, fontWeight: 600, fontSize: 24, lineHeight: 1.2, color: '#051d21', whiteSpace: 'nowrap' }}>Visitor profile</p>

      <div className="scroll-y" style={{ position: 'absolute', left: 0, top: 120, width: 402, height: 613 }}>
        <div data-node-id="609:2719" style={{ marginLeft: 25, width: 352, display: 'flex', flexDirection: 'column', gap: 16, paddingBottom: 16 }}>
          {/* Visitor details */}
          <div data-node-id="609:2720" style={card(18)}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}>
              <p style={h2}>Visitor details</p>
              <button className="tap" data-node-id="609:2723" onClick={onEdit} style={{
                background: editing ? '#0b698b' : 'rgba(11,105,139,0.07)', padding: '6px 10px', borderRadius: 999,
                fontWeight: 300, fontSize: 12, lineHeight: 1.2, color: editing ? '#fff' : '#0b698b', whiteSpace: 'nowrap',
              }}>{editing ? 'Save' : 'Edit'}</button>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10, width: '100%' }}>
              {fields.map(([k, lbl], i) => (
                <React.Fragment key={k}>
                  {i > 0 && <Sep />}
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%', height: 18 }}>
                    <p style={{ ...t14, color: '#5f7a7d' }}>{lbl}</p>
                    {editing ? (
                      <input className="vx-edit-input" value={draft[k] || ''} aria-label={lbl}
                        type={k === 'email' ? 'email' : k === 'phone' ? 'tel' : 'text'}
                        style={k === 'email' && !emailOk ? { borderBottomColor: 'var(--error)', color: 'var(--error)' } : undefined}
                        onChange={(e) => setDraft((d) => ({ ...d, [k]: e.target.value }))}
                        onKeyDown={(e) => { if (e.key === 'Enter') onEdit() }} />
                    ) : (
                      <p style={{ ...t14, color: '#051d21' }}>{user[k]}</p>
                    )}
                  </div>
                </React.Fragment>
              ))}
            </div>
          </div>

          {/* Notifications */}
          <div data-node-id="609:2737" style={card(17)}>
            <p style={h2}>Notifications</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10, width: '100%' }}>
              {TOGGLES.map((t, i) => {
                const on = state.settings[t.key] ?? t.def
                return (
                  <React.Fragment key={t.key}>
                    {i > 0 && <Sep />}
                    <div data-node-id={t.node} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: 2, width: 260, fontWeight: 300 }}>
                        <p style={{ ...t14, color: '#051d21' }}>{t.title}</p>
                        <p style={{ fontSize: 12, lineHeight: 1.2, color: '#838383' }}>{t.sub}</p>
                      </div>
                      <button className={`ds-toggle ${on ? 'is-on' : ''}`} role="switch" aria-checked={on} aria-label={t.title}
                        onClick={() => setSetting(t.key, !on)} />
                    </div>
                  </React.Fragment>
                )
              })}
            </div>
          </div>

          {/* More */}
          <div data-node-id="609:2760" style={card(17)}>
            <p style={h2}>More</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10, width: '100%' }}>
              {more.map((m, i) => (
                <React.Fragment key={m.label}>
                  {i > 0 && <Sep />}
                  <button className="tap" data-node-id={m.node} onClick={m.onClick}
                    style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}>
                    <span style={{ ...t14, color: '#051d21' }}>{m.label}</span>
                    <img alt="" src={a('a941a.svg')} style={{ width: 18, height: 18, flex: 'none' }} />
                  </button>
                </React.Fragment>
              ))}
            </div>
          </div>
        </div>
      </div>

      <VisTabBar active="account" ids={{ info: '609:2781', account: '609:2785', saved: '609:2787', list: '609:2789', chat: '609:2796', explore: '609:2801' }} />
    </div>
  )
}
