import React from 'react'
import ResidentChat from './_ResidentChat.jsx'

export const id = '611:433'
export const title = 'Residenti — chat con Jeff'
export const group = 'Residenti'

// Collegamenti dal prototipo Figma:
//  Button (X) 611:471 → Back
//  Tab bar: Group 41 611:560 → 609:3487 dashboard, Vector 611:564 → 625:6466 (My business) my business, Vector 611:565 → 609:1299 account
//  Tab "chat" 611:566 → 609:1397 messaggi (aggiunto: non collegato in Figma)
const SEED = [
  { from: 'them', text: 'Hi, are there any places left on the workshop? I’ll be in Venice next weekend with my girlfriend and I’d like to treat her to it for her birthday', w: 212 },
  { from: 'me', text: 'Hi Jeff! You’re in luck – we’ve got the last two places available. It starts at 2 pm – is that OK with you?', w: 222 },
  { from: 'them', text: 'Perfect! Can I pay on arrival?', w: 212 },
  { from: 'me', text: 'Sure, no problem 😊 See you on Saturday!', w: 222 },
]

export default function ResChatJeff() {
  return (
    <ResidentChat
      nodeId="611:433"
      threadId="jeff"
      title="Chat with Jeff"
      avatar="J"
      seed={SEED}
      ids={{ close: '611:471', tabbar: { root: '611:556', g41: '611:560', biz: '611:564', acc: '611:565', chat: '611:566' } }}
    />
  )
}
