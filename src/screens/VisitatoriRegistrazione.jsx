import React, { useState } from 'react'
import StatusBar from '../components/StatusBar.jsx'
import Logo from '../components/Logo.jsx'
import { useNav } from '../lib/nav.jsx'
import { useStore } from '../lib/store.jsx'
import { useToast } from '../lib/toast.js'
import { a } from '../lib/asset.js'
import { Field, SignInIcon } from './AccessoFields.jsx'
import './Accesso.css'

export const id = '609:1189'
export const title = 'Visitatori — crea account'
export const group = 'Accesso'

// Collegamenti dal prototipo Figma:
//  "Cancel" bttn_3    (609:1190) → 609:1053 visitatori - log-in
//  "Sign up" bttn_1   (609:1193) → 609:2391 mappa (dopo validazione: login simulato come visitatore)
const VISIT_TYPES = ['Day trip', 'Weekend', 'Long stay', 'Study or work']

export default function VisitatoriRegistrazione() {
  const { go } = useNav()
  const { state, login } = useStore()
  const toast = useToast()
  const [form, setForm] = useState({ name: '', city: '', country: '', visit: VISIT_TYPES[0] })
  const [errors, setErrors] = useState({})

  const change = (k) => (e) => {
    setForm((f) => ({ ...f, [k]: e.target.value }))
    setErrors((s) => ({ ...s, [k]: undefined }))
  }

  const submit = (ev) => {
    ev.preventDefault()
    const e = {}
    if (!form.name.trim()) e.name = 'Enter your name'
    if (!form.city.trim()) e.city = 'Enter your city'
    if (!form.country.trim()) e.country = 'Enter your country'
    setErrors(e)
    if (Object.keys(e).length) return
    login('visitor', {
      name: form.name.trim(),
      email: state.pendingEmail || 'destiny97053@gmail.com',
      method: 'email',
      city: form.city.trim(), country: form.country.trim(), visitType: form.visit,
    })
    toast(`Welcome, ${form.name.trim()}!`)
    go('609:2391')
  }

  return (
    <form className="screen" data-node-id="609:1189" noValidate onSubmit={submit}>
      <StatusBar />
      <Logo width={112} style={{ left: 145, top: 90.97 }} />

      <div data-node-id="609:1198" style={{
        position: 'absolute', left: 51, top: 184, width: 299, display: 'flex', flexDirection: 'column', gap: 20,
        alignItems: 'center', textAlign: 'center',
      }}>
        <p style={{ fontWeight: 500, fontSize: 27, lineHeight: '16px', color: '#051d21', width: '100%' }}>Create an account</p>
        <p style={{ fontWeight: 200, fontSize: 16, lineHeight: 1.4, color: '#838383', width: '100%' }}>
          We couldn’t find an account with this email. Create one!
        </p>
      </div>

      <div data-node-id="609:1218" style={{
        position: 'absolute', left: 25, top: 296, width: 352, display: 'flex', flexDirection: 'column', gap: 10,
      }}>
        <Field label="Name" name="name" autoComplete="given-name" nodeId="609:1219" inputNodeId="609:1221"
          placeholder="Destiny" value={form.name} error={errors.name} onChange={change('name')} />
        <Field label="City" name="city" autoComplete="address-level2" nodeId="609:1224" inputNodeId="609:1226"
          placeholder="Santa Clara" value={form.city} error={errors.city} onChange={change('city')} />
        <Field label="Country" name="country" autoComplete="country-name" nodeId="609:1229" inputNodeId="609:1231"
          placeholder="California • USA" value={form.country} error={errors.country} onChange={change('country')} />
        <Field label="Type of visit" name="visit" nodeId="609:1234">
          <div className="acc-select-wrap">
            <select id="visit" className="ds-field acc-field t-v" data-node-id="609:1236" value={form.visit} onChange={change('visit')}>
              {VISIT_TYPES.map((v) => <option key={v} value={v}>{v}</option>)}
            </select>
            <span className="acc-chevron" data-node-id="609:1239">
              <img alt="" src={a('8713d.svg')} style={{ position: 'absolute', top: -1, left: -1, width: 14, height: 8.414, maxWidth: 'none' }} />
            </span>
          </div>
        </Field>
      </div>

      <button type="submit" className="ds-btn-primary acc-btn t-v" data-node-id="609:1193"
        style={{ position: 'absolute', left: 25, top: 645, width: 351 }}>
        <SignInIcon />
        Sign up
      </button>

      <button type="button" className="ds-btn-tertiary t-v" data-node-id="609:1190" onClick={() => go('609:1053')} style={{
        position: 'absolute', left: '50%', top: 743, transform: 'translateX(-50%)', opacity: 0.7, whiteSpace: 'nowrap',
      }}>
        <span className="acc-arrow"><img alt="" src={a('ca6f0.svg')} /></span>
        Cancel
      </button>
    </form>
  )
}
