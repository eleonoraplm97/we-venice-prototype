import React, { useEffect, useRef, useState } from 'react'
import StatusBar from '../components/StatusBar.jsx'
import Logo from '../components/Logo.jsx'
import { useNav } from '../lib/nav.jsx'
import { a } from '../lib/asset.js'

export const id = '609:947'
export const title = 'Splash page'
export const group = 'Accesso'

// Figma: AFTER_TIMEOUT 2s → "log-in — EN" (609:988).
// Il logo è l'animazione fornita dall'autrice (splash-logo.mp4, 2 s): si passa al log-in poco dopo la fine
// dell'animazione, così il logo completo resta visibile un istante. Se il video non parte, si usa il logo statico.
const HOLD_AFTER_MS = 600
const FALLBACK_MS = 4000

// posizione del video calcolata in modo che, a fine animazione, il logo coincida con quello del frame Figma
// (logo: 256 px di larghezza a 73, 284.26; nel video il logo occupa 826×298 px a partire da 27, 28 su 880×360)
const K = 256 / 826
const VIDEO = { left: 73 - 27 * K, top: 284.26 - 28 * K, width: 880 * K, height: 360 * K }

// immagine bianca 1×1 mostrata prima che il video parta (al posto del nero di alcuni browser)
const WHITE = 'data:image/gif;base64,R0lGODlhAQABAIAAAP///wAAACH5BAEAAAAALAAAAAABAAEAAAICRAEAOw=='

export default function Splash() {
  const { replace } = useNav()
  const [failed, setFailed] = useState(false)
  const done = useRef(false)

  const next = () => { if (!done.current) { done.current = true; replace('609:988') } }
  const afterEnd = () => setTimeout(next, HOLD_AFTER_MS)

  const video = useRef(null)
  useEffect(() => {
    const t = setTimeout(next, failed ? 2000 : FALLBACK_MS)
    // es. iPhone in risparmio energetico: l'autoplay è bloccato → mostro il logo statico
    const c = failed ? null : setTimeout(() => {
      const v = video.current
      if (v && v.paused && v.currentTime === 0) setFailed(true)
    }, 900)
    return () => { clearTimeout(t); if (c) clearTimeout(c) }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [failed])

  return (
    <div className="screen" data-node-id="609:947">
      <StatusBar />
      {failed ? (
        <Logo style={{ left: 73, top: 284.26 }} width={256} />
      ) : (
        // il video sta in un riquadro bianco più piccolo di 2 px per lato: su alcuni telefoni il bordo del video
        // veniva disegnato con un filetto scuro, così il bordo resta fuori dal riquadro (i margini del video sono bianchi)
        <div style={{ position: 'absolute', left: VIDEO.left + 2, top: VIDEO.top + 2, width: VIDEO.width - 4, height: VIDEO.height - 4, overflow: 'hidden', background: '#fff', pointerEvents: 'none' }}>
          <video
            ref={video}
            src={a('splash-logo.mp4')}
            poster={WHITE}
            autoPlay muted playsInline preload="auto" disablePictureInPicture
            onEnded={afterEnd}
            onError={() => setFailed(true)}
            aria-label="We Venice"
            style={{ position: 'absolute', left: -2, top: -2, width: VIDEO.width, height: VIDEO.height, objectFit: 'fill', background: '#fff', border: 0, outline: 'none' }}
          />
        </div>
      )}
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
