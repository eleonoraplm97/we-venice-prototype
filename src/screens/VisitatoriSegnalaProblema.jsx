import React, { useState } from 'react'
import StatusBar from '../components/StatusBar.jsx'
import { useNav } from '../lib/nav.jsx'
import { useToast } from '../lib/toast.js'
import { a } from '../lib/asset.js'
import VisFavTabBar from './_VisFavTabBar.jsx'
import './VisitatoriMessaggi.css'

export const id = '609:4586'
export const title = 'Visitatori — segnala un problema'
export const group = 'Visitatori'

// Nel file Figma il frame si chiama "visitatori - messaggi - chat — EN", ma è il modulo "Report a problem".
// Collegamenti dal prototipo Figma: chiudi (X) → Back · "Submit report" → Back · "Cancel" → Back
//  tab bar: explore → 609:2391, list → 609:2084, saved → 609:1962, chat → 609:1868, info → 609:2804, account → 609:2700
// Interazione aggiunta: scelta categoria, descrizione obbligatoria (bottone disabilitato finché è vuota), toast di conferma.
const CATEGORIES = [
  { key: 'technical', title: 'Technical issue', text: 'Incorrect content or wrong location.', icon: 'be636.svg', titleWidth: 105 },
  { key: 'inappropriate', title: 'Inappropriate content', text: 'Offensive or inappropriate content.', icon: 'da092.svg' },
]
const label = { width: '100%', fontWeight: 500, fontSize: 12, lineHeight: '15px', letterSpacing: 0.5, color: '#0b698b', textTransform: 'uppercase' }

export default function VisitatoriSegnalaProblema() {
  const { back } = useNav()
  const toast = useToast()
  const [cat, setCat] = useState('technical')
  const [text, setText] = useState('')
  const [focus, setFocus] = useState(false)
  const valid = text.trim().length > 0

  const submit = () => {
    if (!valid) return
    toast('Thanks! Your report has been sent')
    back()
  }

  return (
    <div className="screen" data-node-id="609:4586">
      <div style={{ position: 'absolute', left: -22, top: -39, width: 507, height: 195, background: '#fff' }} />
      <p style={{ position: 'absolute', left: 25, top: 76, fontWeight: 600, fontSize: 24, lineHeight: 1.2, color: '#051d21', whiteSpace: 'nowrap' }}>
        Report a problem
      </p>
      <StatusBar />
      <button className="tap" aria-label="Close" data-node-id="609:4606" onClick={back} style={{
        position: 'absolute', left: 'calc(80% + 15.4px)', top: 64, width: 39.998, height: 39.998, borderRadius: 9,
        background: 'rgba(11,105,139,0.07)', display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}>
        <img alt="" src={a('580df.svg')} style={{ width: 15.995, height: 15.995 }} />
      </button>
      <p style={{ position: 'absolute', left: 25, top: 115, width: 334, fontWeight: 200, fontSize: 16, lineHeight: 1.4, color: '#838383' }}>
        Tell us what the problem is.
      </p>

      <div style={{ position: 'absolute', left: 25, top: 169, width: 352, display: 'flex', flexDirection: 'column', gap: 20, alignItems: 'center' }}>
        <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 10, alignItems: 'flex-start' }}>
          <p style={label}>Select a category</p>
          <div role="radiogroup" style={{ width: '100%', display: 'flex', gap: 12, alignItems: 'flex-start' }}>
            {CATEGORIES.map((c) => {
              const sel = cat === c.key
              return (
                <button key={c.key} role="radio" aria-checked={sel} className="tap" onClick={() => setCat(c.key)} style={{
                  width: 170, height: 124, flex: 'none', borderRadius: 16, background: '#fff', textAlign: 'left',
                  border: sel ? '1.5px solid #0b698b' : '1px solid #9cd3d8', padding: sel ? 12 : 12.5,
                  display: 'flex', flexDirection: 'column', gap: 8, alignItems: 'flex-start',
                }}>
                  <span style={{
                    width: 24, height: 24, borderRadius: 12, background: sel ? '#0b698b' : '#9cd3d8', flex: 'none',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}>
                    <img alt="" src={a(c.icon)} style={{ width: 14, height: 14 }} />
                  </span>
                  <span style={{ width: c.titleWidth || '100%', fontWeight: 400, fontSize: 13, lineHeight: 1.2, color: '#0b698b' }}>{c.title}</span>
                  <span style={{ width: '100%', fontWeight: 300, fontSize: 12, lineHeight: 1.2, color: '#838383' }}>{c.text}</span>
                </button>
              )
            })}
          </div>
        </div>

        <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 10, alignItems: 'flex-start' }}>
          <p style={label}>Describe the issue</p>
          <textarea value={text} onChange={(e) => setText(e.target.value)} onFocus={() => setFocus(true)} onBlur={() => setFocus(false)}
            placeholder="Tell us what’s wrong and where you found the problem." className="vis-report-textarea"
            style={{
              width: '100%', height: 140, resize: 'none', outline: 'none', borderRadius: 16, background: '#fff',
              border: focus ? '1.5px solid #0b698b' : '1px solid #9cd3d8', padding: focus ? 13.5 : 14,
              fontWeight: 300, fontSize: 12, lineHeight: 1.2, color: '#051d21', caretColor: '#0b698b',
            }} />
        </div>

        <button data-node-id="609:4630" onClick={submit} disabled={!valid} className="tap" style={{
          width: '100%', height: 55, borderRadius: 16, background: '#0b698b', opacity: valid ? 1 : 0.4,
          cursor: valid ? 'pointer' : 'not-allowed', display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <span style={{ fontWeight: 600, fontSize: 16, lineHeight: '22.5px', color: '#fff', whiteSpace: 'nowrap' }}>Submit report</span>
        </button>

        <button data-node-id="609:4632" className="ds-btn-tertiary t-v" onClick={back} style={{ width: 62, gap: 10, opacity: 0.7 }}>
          <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <span style={{ display: 'block', position: 'relative', width: 10, height: 0, transform: 'rotate(180deg)' }}>
              <span style={{ position: 'absolute', inset: '-3.68px -5%' }}><img alt="" src={a('d82e9.svg')} style={{ width: '100%', height: '100%' }} /></span>
            </span>
          </span>
          <span style={{ fontWeight: 300, fontSize: 12, lineHeight: '16px', color: '#0b698b', whiteSpace: 'nowrap' }}>Cancel</span>
        </button>
      </div>

      <VisFavTabBar active="messages" chat="248ee-vis-preferiti.svg" chatClickable
        ids={{ root: '609:4635', info: '609:4639', account: '609:4643', saved: '609:4645', list: '609:4647', chat: '609:4654', explore: '609:4659' }} />
    </div>
  )
}
