import React, { useEffect } from 'react'
import StatusBar from '../components/StatusBar.jsx'
import Logo from '../components/Logo.jsx'
import { useNav } from '../lib/nav.jsx'

export const id = '609:947'
export const title = 'Splash page'
export const group = 'Accesso'

// Figma: AFTER_TIMEOUT 2s → "log-in — EN" (609:988)
export default function Splash() {
  const { replace } = useNav()
  useEffect(() => {
    const t = setTimeout(() => replace('609:988'), 2000)
    return () => clearTimeout(t)
  }, [replace])

  return (
    <div className="screen" data-node-id="609:947">
      <StatusBar />
      <Logo style={{ left: 73, top: 284.26 }} width={256} />
      <p style={{
        position: 'absolute', left: 200.46, top: 426.49, width: 247.5, transform: 'translateX(-50%)',
        fontWeight: 400, fontSize: 24, lineHeight: 1.3, color: '#051d21', textAlign: 'center',
      }}>
        Connecting people and places
      </p>
      <p style={{
        position: 'absolute', left: 'calc(20% + 120.1px)', top: 642, width: 231, transform: 'translateX(-50%)',
        fontWeight: 300, fontSize: 14, lineHeight: 1.3, letterSpacing: 0.2, color: '#838383', textAlign: 'center',
      }}>
        Made in Venice by locals
      </p>
    </div>
  )
}
