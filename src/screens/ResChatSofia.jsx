import React from 'react'
import ResidentChat from './_ResidentChat.jsx'

export const id = '611:2'
export const title = 'Residenti — chat con Sofia'
export const group = 'Residenti'

// Collegamenti dal prototipo Figma:
//  Button (X) 611:40 → Back
//  Tab bar: Group 41 611:129 → 609:3487 dashboard, Vector 611:133 → 625:6466 (My business) my business, Vector 611:134 → 609:1299 account
//  Tab "chat" 611:135 → 609:1397 messaggi (aggiunto: non collegato in Figma)
const SEED = [
  { from: 'them', text: 'Are you open today?' },
]

export default function ResChatSofia() {
  return (
    <ResidentChat
      nodeId="611:2"
      threadId="sofia"
      title="Chat with Sofia"
      avatar="S"
      seed={SEED}
      ids={{ close: '611:40', tabbar: { root: '611:125', g41: '611:129', biz: '611:133', acc: '611:134', chat: '611:135' } }}
    />
  )
}
