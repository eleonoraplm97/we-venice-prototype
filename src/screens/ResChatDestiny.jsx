import React from 'react'
import ResidentChat from './_ResidentChat.jsx'

export const id = '611:140'
export const title = 'Residenti — chat con Destiny'
export const group = 'Residenti'

// Collegamenti dal prototipo Figma:
//  Button (X) 611:178 → Back
//  Tab bar: Group 41 611:267 → 609:3487 dashboard, Vector 611:271 → 625:6466 (My business) my business, Vector 611:272 → 609:1299 account
//  Tab "chat" 611:273 → 609:1397 messaggi (aggiunto: non collegato in Figma)
const SEED = [
  { from: 'them', text: 'Hi! Do you deliver overseas? I popped into the workshop but the print unfortunately was too large.', w: 212 },
  { from: 'me', text: 'Hi Destiny! Yes, of course! Let me know which print you’re interested in and which country you’re in, so I can give you the final price.', w: 222 },
]

export default function ResChatDestiny() {
  return (
    <ResidentChat
      nodeId="611:140"
      threadId="destiny"
      title="Chat with Destiny"
      avatar="D"
      seed={SEED}
      ids={{ close: '611:178', tabbar: { root: '611:263', g41: '611:267', biz: '611:271', acc: '611:272', chat: '611:273' } }}
    />
  )
}
