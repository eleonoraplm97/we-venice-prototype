import React from 'react'
import { useNav } from '../lib/nav.jsx'
import VisContent from './_VisContent.jsx'

export const id = '609:5435'
export const title = 'Visitatori — preferiti, contenuto (variante)'
export const group = 'Visitatori'

// Variante del frame 609:3410 (nessuna schermata vi è collegata in Figma).
// Collegamenti dal prototipo Figma: "Report a problem" → 609:4586; tab bar standard.
// Aggiunti (non collegati in Figma): "Listen now" → 609:5512, chiudi (X) → Back, "Saved" salva/rimuove.
export default function VisitatoriPreferitiContenuto2() {
  const { go, back } = useNav()
  return (
    <VisContent nodeId="609:5435" explore="9c0cc.svg" onListen={{ play: () => go('609:5512') }} onClose={back}
      tabIds={{ root: '609:5485', explore: '609:5489', info: '609:5492', account: '609:5496', saved: '609:5498', list: '609:5500', chat: '609:5507' }} />
  )
}
