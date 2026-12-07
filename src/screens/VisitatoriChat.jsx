import React from 'react'
import { useStore } from '../lib/store.jsx'
import VisitorChat from './_VisitorChat.jsx'

export const id = '609:2976'
export const title = 'Visitatori — chat'
export const group = 'Visitatori'

// Chat con l'attività scelta nella lista messaggi (state.visChatThread; default Venezia Stampa, come nel design).
// Collegamenti dal prototipo Figma: chiudi (X) → Back
//  tab bar: explore → 609:2391, list → 609:2084, saved → 609:1962, info → 609:2804, account → 609:2700
// Interazione: campo di testo reale, invio con bottone / Enter / tasto "return" della tastiera del design,
// risposta automatica finta dopo ~1,5 s.
export default function VisitatoriChat() {
  const { state } = useStore()
  return (
    <VisitorChat nodeId="609:2976" threadId={state.visChatThread || 'vis-venezia-stampa'}
      ids={{
        close: '609:3023', conversation: '609:3108', composer: '609:3026',
        tabs: { root: '609:2979', info: '609:2983', account: '609:2987', saved: '609:2989', list: '609:2991', chat: '609:2998', explore: '609:3003' },
      }} />
  )
}
