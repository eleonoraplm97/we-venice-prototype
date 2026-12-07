import React from 'react'
import ResidentChat from './_ResidentChat.jsx'

export const id = '609:1650'
export const title = 'Residenti — chat con Marco (spaziatura compatta)'
export const group = 'Residenti'

// Collegamenti dal prototipo Figma:
//  Button (X) 609:1688 → Back
//  Tab bar: Group 41 609:1777 → 609:3487 dashboard, Vector 609:1781 → 625:6466 (My business) my business, Vector 609:1782 → 609:1299 account
//  Tab "chat" 609:1783 → 609:1397 messaggi (aggiunto: non collegato in Figma)
const SEED = [
  { from: 'them', text: 'Hi! I saw you run workshops on weekends', w: 212 },
  { from: 'them', text: 'Do you have one planned for November 7–8?', w: 211 },
  { from: 'me', text: 'Hi Marco!\nYes, we have one on movable-type printing techniques', w: 222 },
  { from: 'me', text: 'Would you like to book a place?', w: 222 },
]
// nota: nel design l'avatar di Marco mostra la lettera "S" — mantenuta come in Figma

export default function ResChatMarco() {
  return (
    <ResidentChat
      nodeId="609:1650"
      threadId="marco"
      title="Chat with Marco"
      avatar="S"
      seed={SEED}
      ids={{ close: '609:1688', tabbar: { root: '609:1773', g41: '609:1777', biz: '609:1781', acc: '609:1782', chat: '609:1783' } }}
    />
  )
}
