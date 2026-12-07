import React from 'react'
import { a } from '../lib/asset.js'

// Componenti condivisi dalle schermate di log-in (nessun `id` esportato: non è una schermata).

export const isEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim())

// Etichetta + campo di testo del DS (ds-field) con stato errore.
// L'errore compare sulla riga dell'etichetta, così il layout del design non si sposta.
export function Field({ label, error, theme = 't-v', nodeId, inputNodeId, children, ...input }) {
  const errId = error ? `${input.name}-err` : undefined
  return (
    <div className={theme} data-node-id={nodeId} style={{ display: 'flex', flexDirection: 'column', gap: 8, width: '100%' }}>
      <div className="acc-label-row">
        <label className="acc-label" htmlFor={input.name}>{label}</label>
        {error && <span id={errId} className="ds-field-error" role="alert">{error}</span>}
      </div>
      {children || (
        <input
          id={input.name} data-node-id={inputNodeId}
          className={`ds-field acc-field ${theme} ${error ? 'is-error' : ''}`}
          aria-invalid={!!error} aria-describedby={errId}
          {...input}
        />
      )}
    </div>
  )
}

// Linea "— or —" (gruppo con testo "or" e due Vector 22 da 143 px)
export function OrDivider({ top, line, color, fontSize, textLeft, nodeId }) {
  const ln = (left) => (
    <div style={{ position: 'absolute', left, top: top + 8, width: 143, height: 0 }}>
      <img alt="" src={a(line)} style={{ position: 'absolute', top: -0.5, left: 0, width: 143, height: 1, maxWidth: 'none' }} />
    </div>
  )
  return (
    <div data-node-id={nodeId}>
      <p style={{ position: 'absolute', left: textLeft, top, fontWeight: 300, fontSize, lineHeight: '16px', color, whiteSpace: 'nowrap' }}>or</p>
      {ln(25)}
      {ln('calc(60% - 7.2px)')}
    </div>
  )
}

// Icona "sign in" (a68b0.svg, 14.625×14 con inset -5.36% / -5.13%)
export function SignInIcon() {
  return (
    <span style={{ position: 'relative', width: 14.625, height: 14, flex: 'none' }}>
      <img alt="" src={a('a68b0.svg')} style={{ position: 'absolute', top: -0.75, left: -0.75, width: 16.125, height: 15.5, maxWidth: 'none' }} />
    </span>
  )
}

// Icona scudo 16×16 (inset -3.13%)
export function ShieldIcon({ src }) {
  return (
    <span style={{ position: 'relative', width: 16, height: 16, flex: 'none' }}>
      <img alt="" src={a(src)} style={{ position: 'absolute', top: -0.5, left: -0.5, width: 17, height: 17, maxWidth: 'none' }} />
    </span>
  )
}
