import React, { createContext, useCallback, useContext, useEffect, useState } from 'react'

// Navigazione tra schermate, basata sugli ID dei frame Figma.
// L'URL usa l'hash (#/609-988) così funziona su GitHub Pages senza configurazioni server.
export const START_SCREEN = '609:947' // splash page — EN

const idFromHash = () => {
  const h = window.location.hash.replace(/^#\/?/, '')
  return h ? h.replace('-', ':') : START_SCREEN
}
const hashFromId = (id) => `#/${id.replace(':', '-')}`

const NavContext = createContext(null)

export function NavProvider({ children }) {
  // All'apertura l'app riparte sempre dalla splash, anche se l'indirizzo contiene un'altra schermata
  const [current, setCurrent] = useState(() => {
    try { window.history.replaceState(null, '', hashFromId(START_SCREEN)) } catch { /* */ }
    return START_SCREEN
  })
  const [depth, setDepth] = useState(0) // quante schermate abbiamo aperto in questa sessione

  useEffect(() => {
    const onHash = () => setCurrent(idFromHash())
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  const go = useCallback((id) => {
    if (!id || id === idFromHash()) return
    setDepth((d) => d + 1)
    window.location.hash = hashFromId(id)
  }, [])

  const replace = useCallback((id) => {
    window.history.replaceState(null, '', hashFromId(id))
    setCurrent(id)
  }, [])

  // "Back" come nel prototipo Figma: torna alla schermata precedente
  const back = useCallback((fallback) => {
    if (depth > 0) {
      setDepth((d) => d - 1)
      window.history.back()
    } else if (fallback) {
      replace(fallback)
    }
  }, [depth, replace])

  return (
    <NavContext.Provider value={{ current, go, back, replace }}>
      {children}
    </NavContext.Provider>
  )
}

export const useNav = () => useContext(NavContext)
