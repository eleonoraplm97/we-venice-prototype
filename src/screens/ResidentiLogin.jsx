import React, { useState } from 'react'
import StatusBar from '../components/StatusBar.jsx'
import Logo from '../components/Logo.jsx'
import { useNav } from '../lib/nav.jsx'
import { useStore } from '../lib/store.jsx'
import { useToast } from '../lib/toast.js'
import { a } from '../lib/asset.js'
import { Field, OrDivider, SignInIcon, ShieldIcon, isEmail } from './AccessoFields.jsx'
import './Accesso.css'

export const id = '609:1121'
export const title = 'Residenti — log-in'
export const group = 'Accesso'

// Collegamenti dal prototipo Figma:
//  "Sign in" (Frame 23, 609:1155)       → 609:1511 (dopo validazione email/password: login simulato residente)
//  "Back to home" (Group 40, 609:1164)  → 609:988  log-in
// aggiunto: non collegato in Figma — "Sign in with SPID / CIE" (609:1122) esegue un login simulato
// (nessun servizio esterno) e porta alla stessa schermata di "Sign in" (609:1511).
const RESIDENT = { name: 'Luca Rossi', email: 'lucarossi@gmail.com' }

export default function ResidentiLogin() {
  const { go } = useNav()
  const { login } = useStore()
  const toast = useToast()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [errors, setErrors] = useState({})

  const submit = (ev) => {
    ev.preventDefault()
    const e = {}
    if (!email.trim()) e.email = 'Enter your email'
    else if (!isEmail(email)) e.email = 'Invalid email address'
    if (!password) e.password = 'Enter your password'
    else if (password.length < 6) e.password = 'At least 6 characters'
    setErrors(e)
    if (Object.keys(e).length) return
    login('resident', { name: RESIDENT.name, email: email.trim(), method: 'email' })
    go('609:1511')
  }

  const spid = () => {
    login('resident', { ...RESIDENT, method: 'spid' })
    toast('Identity verified with SPID / CIE')
    go('609:1511')
  }

  return (
    <div className="screen" data-node-id="609:1121">
      <StatusBar />
      <Logo width={112} style={{ left: 145, top: 90.97 }} />

      <p data-node-id="609:1125" style={{
        position: 'absolute', left: 200, top: 194, transform: 'translateX(-50%)',
        fontWeight: 500, fontSize: 27, lineHeight: '16px', color: '#051d21', textAlign: 'center', whiteSpace: 'nowrap',
      }}>Sign in as a resident</p>
      <p data-node-id="609:1126" style={{
        position: 'absolute', left: 'calc(20% + 120.1px)', top: 230, width: 235, transform: 'translateX(-50%)',
        fontWeight: 200, fontSize: 16, lineHeight: 1.4, color: '#838383', textAlign: 'center',
      }}>Verify your identity just once, using SPID or CIE.</p>

      <button type="button" className="ds-btn-secondary acc-btn t-r" data-node-id="609:1122" onClick={spid}
        style={{ position: 'absolute', left: 25, top: 290, width: 351, fontSize: 15 }}>
        <ShieldIcon src="47714.svg" />
        Sign in with SPID / CIE
      </button>

      <OrDivider nodeId="609:1160" top={358} textLeft="calc(50% - 18px)" fontSize={11}
        color="rgba(241,123,19,0.3)" line="8d7c8.svg" />

      <form noValidate onSubmit={submit} data-node-id="609:1144" style={{
        position: 'absolute', left: 25, top: 394, width: 352, display: 'flex', flexDirection: 'column', gap: 20,
      }}>
        <Field theme="t-r" label="email" name="email" type="email" autoComplete="email" inputMode="email"
          nodeId="609:1145" inputNodeId="609:1147" placeholder="lucarossi@gmail.com"
          value={email} error={errors.email}
          onChange={(e) => { setEmail(e.target.value); setErrors((s) => ({ ...s, email: undefined })) }} />
        <Field theme="t-r" label="PASSWORD" name="password" type="password" autoComplete="current-password"
          nodeId="609:1150" inputNodeId="609:1152" placeholder="•••••••••"
          value={password} error={errors.password}
          onChange={(e) => { setPassword(e.target.value); setErrors((s) => ({ ...s, password: undefined })) }} />
        <button type="submit" className="ds-btn-primary acc-btn t-r" data-node-id="609:1155"
          style={{ width: 351, height: 55, fontSize: 15 }}>
          <SignInIcon />
          Sign in
        </button>
      </form>

      {/* Group 40: freccia a x=139, testo a x=159 (opacità 70%) */}
      <button type="button" className="ds-btn-tertiary t-r" data-node-id="609:1164" onClick={() => go('609:988')} style={{
        position: 'absolute', left: 139, top: 679, alignItems: 'flex-start', opacity: 0.7, whiteSpace: 'nowrap',
      }}>
        <span className="acc-arrow" style={{ marginTop: 8 }}><img alt="" src={a('e8a92.svg')} /></span>
        Back to home
      </button>
    </div>
  )
}
