import React from 'react'
import { useNav } from '../lib/nav.jsx'
import VisContent from './_VisContent.jsx'

export const id = '609:3410'
export const title = 'Visitatori — preferiti, contenuto'
export const group = 'Visitatori'

// Collegamenti dal prototipo Figma:
//  "Listen now" → 609:3636 (audio in riproduzione) · "Report a problem" → 609:4586 · chiudi (X) → Back
//  tab bar: explore → 609:2391, list → 609:2084, chat → 609:1868, info → 609:2804, account → 609:2700
// Aggiunto: "Saved" salva/rimuove il contenuto dai preferiti.
export default function VisitatoriPreferitiContenuto() {
  const { go, back } = useNav()
  return (
    <VisContent nodeId="609:3410" onListen={{ play: () => go('609:3636') }} onClose={back}
      tabIds={{ root: '609:3460', info: '609:3464', account: '609:3468', saved: '609:3470', list: '609:3472', chat: '609:3479', explore: '609:3484' }} />
  )
}
