import React from 'react'
import ResidentChat from './_ResidentChat.jsx'

export const id = '611:278'
export const title = 'Residenti — chat con We Venice'
export const group = 'Residenti'

// Collegamenti dal prototipo Figma:
//  Button (X) 611:316 → Back
//  Tab bar: Group 41 611:405 → 609:3487 dashboard, Vector 611:409 → 625:6466 (My business) my business, Vector 611:410 → 609:1299 account
//  Tab "chat" 611:411 → 609:1397 messaggi (aggiunto: non collegato in Figma)
const SEED = [
  { from: 'them', text: 'We have received your proposal regarding the content “The Toletta Witch’s Alarm Clock”. Our team will review it shortly; we’ll keep you updated!', w: 216 },
  { from: 'them', text: 'Congratulations 🥳   Your content has just been published under the title “The Toletta Witch’s Alarm Clock”. \n\nYou can now find it on your dashboard – go and have a look! \n\nKeep it up – you’re doing brilliantly! 👏🏼', w: 216 },
]

export default function ResChatWeVenice() {
  return (
    <ResidentChat
      nodeId="611:278"
      threadId="wevenice"
      title="Chat with We Venice"
      avatar="wevenice"
      seed={SEED}
      ids={{ close: '611:316', tabbar: { root: '611:401', g41: '611:405', biz: '611:409', acc: '611:410', chat: '611:411' } }}
    />
  )
}
