import React from 'react'
import { useNav } from '../lib/nav.jsx'
import VisContent from './_VisContent.jsx'

export const id = '609:5512'
export const title = 'Visitatori — contenuto, audio in riproduzione (variante)'
export const group = 'Visitatori'

// Nel file Figma il frame si chiama "visitatori - messaggi - chat — EN": è una variante di 609:3636.
// Collegamenti dal prototipo Figma: "Report a problem" → 609:4586; tab bar (info, account, list, chat).
// Aggiunti (non collegati in Figma): chiudi (X) → Back, pausa → 609:5435, explore → 609:2391, "Saved" salva/rimuove.
export default function VisitatoriContenutoAudio2() {
  const { back, replace } = useNav()
  return (
    <VisContent nodeId="609:5512" playing explore="69e91.svg" onListen={{ pause: () => replace('609:5435') }} onClose={back}
      tabIds={{ root: '609:5565', explore: '609:5569', info: '609:5572', account: '609:5576', saved: '609:5578', list: '609:5580', chat: '609:5587' }} />
  )
}
