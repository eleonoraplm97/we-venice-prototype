import React, { useState } from 'react'
import StatusBar from '../components/StatusBar.jsx'
import Logo from '../components/Logo.jsx'
import { useNav } from '../lib/nav.jsx'
import { useStore } from '../lib/store.jsx'
import { a } from '../lib/asset.js'
import { Field, OrDivider, SignInIcon, ShieldIcon, isEmail } from './AccessoFields.jsx'
import './Accesso.css'

export const id = '609:1053'
export const title = 'Visitatori — log-in'
export const group = 'Accesso'

// Collegamenti dal prototipo Figma:
//  "Back to home" bttn_3     (609:1054) → 609:988  log-in
//  "Sign in with Google"     (609:1077) → 609:2391 mappa (login simulato con Google)
//  "Start exploring" bttn_1  (609:1091) → 609:1189 crea account (dopo validazione email/password)
export default function VisitatoriLogin() {
  const { go } = useNav()
  const { login, set } = useStore()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [errors, setErrors] = useState({})

  const validate = () => {
    const e = {}
    if (!email.trim()) e.email = 'Enter your email'
    else if (!isEmail(email)) e.email = 'Invalid email address'
    if (!password) e.password = 'Enter your password'
    else if (password.length < 6) e.password = 'At least 6 characters'
    return e
  }

  const submit = (ev) => {
    ev.preventDefault()
    // Prototipo: si entra anche con credenziali vuote o non valide (nessun controllo bloccante)
    setErrors({})
    // Come nel prototipo: l'email non ha ancora un account → schermata "Create an account"
    set({ pendingEmail: email.trim() || 'destiny97053@gmail.com' })
    go('609:1189')
  }

  const google = () => {
    login('visitor', { name: 'Destiny', email: 'destiny97053@gmail.com', method: 'google' })
    go('609:2391')
  }

  return (
    <div className="screen" data-node-id="609:1053">
      <StatusBar />
      <Logo width={112} style={{ left: 145, top: 90.97 }} />

      <div data-node-id="609:1057" style={{
        position: 'absolute', left: 51, top: 184, width: 299, display: 'flex', flexDirection: 'column', gap: 20,
        alignItems: 'center', textAlign: 'center',
      }}>
        <p style={{ fontWeight: 500, fontSize: 27, lineHeight: '16px', color: '#051d21', width: '100%' }}>Sign in as a visitor</p>
        <p style={{ fontWeight: 200, fontSize: 16, lineHeight: 1.4, color: '#838383', width: 267 }}>
          Enter your details or use Google. You only need to do this once.
        </p>
      </div>

      <form noValidate onSubmit={submit} data-node-id="609:1080" style={{
        position: 'absolute', left: 25, top: 291, width: 352, display: 'flex', flexDirection: 'column', gap: 20,
      }}>
        <Field label="email" name="email" type="email" autoComplete="email" inputMode="email"
          nodeId="609:1081" inputNodeId="609:1083" placeholder="destiny97053@gmail.com"
          value={email} error={errors.email}
          onChange={(e) => { setEmail(e.target.value); setErrors((s) => ({ ...s, email: undefined })) }} />
        <Field label="PASSWORD" name="password" type="password" autoComplete="current-password"
          nodeId="609:1086" inputNodeId="609:1088" placeholder="•••••••••"
          value={password} error={errors.password}
          onChange={(e) => { setPassword(e.target.value); setErrors((s) => ({ ...s, password: undefined })) }} />
        <button type="submit" className="ds-btn-primary acc-btn t-v" data-node-id="609:1091" style={{ width: 351 }}>
          <SignInIcon />
          Start exploring
        </button>
      </form>

      <OrDivider nodeId="609:1096" top={549} textLeft="calc(50% - 21px)" fontSize={12}
        color="rgba(11,105,139,0.4)" line="fab80.svg" />

      <button type="button" className="ds-btn-secondary acc-btn t-v" data-node-id="609:1077" onClick={google}
        style={{ position: 'absolute', left: 25, top: 580, width: 351 }}>
        <ShieldIcon src="12025.svg" />
        Sign in with Google
      </button>

      <button type="button" className="ds-btn-tertiary t-v" data-node-id="609:1054" onClick={() => go('609:988')} style={{
        position: 'absolute', left: '50%', top: 679, transform: 'translateX(-50%)', opacity: 0.7, whiteSpace: 'nowrap',
      }}>
        <span className="acc-arrow"><img alt="" src={a('ca6f0.svg')} /></span>
        Back to home
      </button>
    </div>
  )
}
