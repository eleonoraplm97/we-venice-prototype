import React from 'react'
import { useNav } from '../lib/nav.jsx'
import VisContent from './_VisContent.jsx'

export const id = '609:3636'
export const title = 'Visitatori — contenuto, audio in riproduzione'
export const group = 'Visitatori'

// Nel file Figma il frame si chiama "visitatori - messaggi - chat — EN", ma è il contenuto con l'audio in riproduzione.
// Collegamenti dal prototipo Figma: chiudi (X) → 609:1962 · "Report a problem" → 609:4586; tab bar standard.
// Aggiunti (non collegati in Figma): pausa → torna a 609:3410; barra di avanzamento cliccabile; "Saved" salva/rimuove.
export default function VisitatoriContenutoAudio() {
  const { go, replace } = useNav()
  return (
    <VisContent nodeId="609:3636" playing savedIcon="3481a.svg" onListen={{ pause: () => replace('609:3410') }} onClose={() => go('609:1962')}
      tabIds={{ root: '609:3689', info: '609:3693', account: '609:3697', saved: '609:3699', list: '609:3701', chat: '609:3708', explore: '609:3713' }} />
  )
}
