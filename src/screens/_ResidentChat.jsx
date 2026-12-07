import React, { useEffect, useLayoutEffect, useRef, useState } from 'react'
import StatusBar from '../components/StatusBar.jsx'
import { useNav } from '../lib/nav.jsx'
import { useStore } from '../lib/store.jsx'
import { a } from '../lib/asset.js'
import './ResidentChat.css'

// Componenti condivisi dalle schermate "Residenti — messaggi" e "Chat with …".
// (File con "_" e senza `export const id`: non viene registrato come schermata.)

const fill = { position: 'absolute', inset: 0, width: '100%', height: '100%', maxWidth: 'none' }

// ---------- Tab bar residenti con tab "Messages" attivo ----------
// ids: { root, g41, biz, acc, chat } = data-node-id dei nodi Figma della singola schermata
// chatIcon: 'e965e.svg' (lista messaggi) oppure '376af.svg' (chat)
export function ResMessagesTabBar({ ids = {}, chatIcon = '376af.svg', chatLinked = true }) {
  const { go } = useNav()
  return (
    <div data-node-id={ids.root} style={{
      position: 'absolute', left: 0, top: 743, width: 402, height: 90, zIndex: 20,
      filter: 'drop-shadow(0px 0px 2px rgba(0,0,0,0.2))',
    }}>
      <div style={{ position: 'absolute', inset: '1.11% -5.47% -5.56% -2.24%' }}>
        <img alt="" src={a('79294.svg')} style={fill} />
      </div>
      <div style={{ position: 'absolute', inset: '10% 34.83% 53.33% 56.97%' }}>
        <img alt="" src={a('7161e.svg')} style={fill} />
      </div>
      <p style={{
        position: 'absolute', left: 245.5, top: 52, transform: 'translateX(-50%)',
        fontWeight: 600, fontSize: 13, lineHeight: '10px', color: '#f17b13', textAlign: 'center', whiteSpace: 'nowrap',
      }}>Messages</p>
      {/* Group 41 → dashboard */}
      <button className="tap" aria-label="Dashboard" data-node-id={ids.g41} onClick={() => go('609:3487')}
        style={{ position: 'absolute', left: 71, top: 11, width: 31, height: 30 }}>
        <div style={{ position: 'absolute', left: 8, top: 8, width: 7, height: 14, border: '1.5px solid #f17b13', borderRadius: 2 }} />
        <div style={{ position: 'absolute', left: 16, top: 8, width: 7, height: 5, border: '1.5px solid #f17b13', borderRadius: 2 }} />
        <div style={{ position: 'absolute', left: 16, top: 13.83, width: 7, height: 8.167, border: '1.5px solid #f17b13', borderRadius: 2 }} />
      </button>
      {/* Vector → my business */}
      <button className="tap" aria-label="My business" data-node-id={ids.biz} onClick={() => go('625:6466')}
        style={{ position: 'absolute', inset: '18.89% 56.72% 62.22% 38.56%' }}>
        <img alt="" src={a('7ec79.svg')} style={fill} />
      </button>
      {/* Vector → account */}
      <button className="tap" aria-label="Account" data-node-id={ids.acc} onClick={() => go('609:1299')}
        style={{ position: 'absolute', inset: '16.67% 17.91% 63.33% 78.36%' }}>
        <img alt="" src={a('ddb0e.svg')} style={fill} />
      </button>
      {/* chat → lista messaggi */}
      <button className="tap" aria-label="Messages" data-node-id={ids.chat}
        onClick={() => go('609:1397')} // nelle chat: aggiunto, non collegato in Figma
        disabled={!chatLinked}
        style={{ position: 'absolute', inset: '18.89% 37.02% 61.21% 58.71%', cursor: chatLinked ? 'pointer' : 'default' }}>
        <img alt="" src={a(chatIcon)} style={fill} />
      </button>
    </div>
  )
}

// ---------- Avatar "We Venice" (cerchio scuro con logo secondary_black) ----------
export function WeVeniceAvatar({ size = 32, border = false, logo = { w: 22, h: 15, left: 5, top: 9 } }) {
  return (
    <div style={{
      position: 'relative', width: size, height: size, flex: 'none', borderRadius: 999,
      background: '#051d21', border: border ? '1px solid #031619' : undefined, boxSizing: 'border-box',
    }}>
      <img alt="We Venice" src={a('wv-avatar-609-1469.png')} style={{
        position: 'absolute', left: logo.left, top: logo.top, width: logo.w, height: logo.h,
      }} />
    </div>
  )
}

// ---------- Chat ----------
const bubbleText = { fontWeight: 300, fontSize: 14, lineHeight: 1.3, letterSpacing: 0.2, color: '#051d21', whiteSpace: 'pre-wrap', overflowWrap: 'anywhere' }

function Avatar({ avatar }) {
  if (avatar === 'wevenice') return <WeVeniceAvatar />
  return (
    <div style={{
      width: 32, height: 32, flex: 'none', borderRadius: 16, background: '#dbdbdb',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
    }}>
      <p style={{ fontWeight: 600, fontSize: 12, lineHeight: 'normal', color: '#051d21', whiteSpace: 'nowrap' }}>{avatar}</p>
    </div>
  )
}

function Message({ m, avatar, isNew }) {
  const mine = m.from === 'me'
  // w = larghezza del testo nel design (messaggi iniziali); i nuovi messaggi si adattano al testo (max 222px come nel design)
  const textStyle = m.w ? { ...bubbleText, width: m.w } : { ...bubbleText, maxWidth: mine ? 222 : 212 }
  return (
    <div className={isNew ? 'rc-msg-enter' : undefined} style={{
      display: 'flex', gap: 6, alignItems: 'flex-end', justifyContent: mine ? 'flex-end' : 'flex-start', width: '100%', flex: 'none',
    }}>
      {!mine && <Avatar avatar={avatar} />}
      <div style={{
        display: 'flex', flexDirection: 'column', alignItems: 'flex-start', padding: '10px 12px', flex: 'none',
        background: mine ? '#ffe3b3' : '#f8f8f8',
        borderRadius: mine ? '16px 16px 4px 16px' : '16px 16px 16px 4px',
      }}>
        <p style={textStyle}>{m.text}</p>
      </div>
    </div>
  )
}

// Raggruppa i messaggi consecutivi dello stesso mittente (gap 6 dentro il gruppo, 12 tra gruppi, come nel design)
const groupBy = (list) => list.reduce((g, m, i) => {
  const last = g[g.length - 1]
  if (last && last.from === m.from) last.items.push({ m, i })
  else g.push({ from: m.from, items: [{ m, i }] })
  return g
}, [])

const ROWS = [
  'qwertyuiop'.split(''),
  'asdfghjkl'.split(''),
  'zxcvbnm'.split(''),
]

const REPLIES = {
  sofia: 'Great, thank you! I’ll stop by this afternoon 😊',
  marco: 'Yes please! Two places for Saturday, if possible.',
  destiny: 'Thanks! It’s the large Rialto print, and I’m in the US.',
  wevenice: 'Thanks for your message! The We Venice team will get back to you soon.',
  jeff: 'Amazing, thank you so much! See you on Saturday 🙌',
}

/**
 * Chat residente.
 * props: nodeId (frame Figma), threadId (chiave in state.chats), title, avatar ('S' | 'wevenice'),
 *        seed (messaggi del design: [{ from: 'me'|'them', text, w }]),
 *        ids: { close, tabbar: { root, g41, biz, acc, chat } }
 */
export default function ResidentChat({ nodeId, threadId, title, avatar, seed = [], ids = {} }) {
  const { back } = useNav()
  const { state, sendMessage, set } = useStore()
  const [text, setText] = useState('')
  const [shift, setShift] = useState(false)
  const listRef = useRef(null)
  const inputRef = useRef(null)

  const sent = state.chats[threadId] || []
  const all = [...seed, ...sent]
  const groups = groupBy(all)

  // scorre in fondo all'apertura e a ogni nuovo messaggio
  const mounted = useRef(false)
  useLayoutEffect(() => {
    const el = listRef.current
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: mounted.current ? 'smooth' : 'auto' })
    mounted.current = true
  }, [all.length])

  const timers = useRef([])
  useEffect(() => () => timers.current.forEach(clearTimeout), [])

  const send = () => {
    const t = text.trim()
    if (!t) return
    sendMessage(threadId, t)
    setText('')
    // risposta automatica finta dopo ~1,5 s
    const reply = REPLIES[threadId]
    if (reply) {
      timers.current.push(setTimeout(() => {
        set((s) => {
          const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
          return { chats: { ...s.chats, [threadId]: [...(s.chats[threadId] || []), { from: 'them', text: reply, time }] } }
        })
      }, 1500))
    }
  }

  // tastiera disegnata nel design: i tasti scrivono davvero nel campo
  const press = (k) => {
    if (k === 'shift') return setShift((v) => !v)
    if (k === 'back') setText((v) => v.slice(0, -1))
    else if (k === 'space') setText((v) => v + ' ')
    else if (k === 'return') send()
    else if (k === '123') return
    else { setText((v) => v + (shift ? k.toUpperCase() : k)); setShift(false) }
  }
  const keyProps = (k) => ({
    onMouseDown: (e) => e.preventDefault(), // non toglie il focus al campo
    onClick: () => press(k),
  })

  return (
    <div className="screen t-r" data-node-id={nodeId}>
      <StatusBar />
      <p style={{
        position: 'absolute', left: 25, top: 76, fontWeight: 600, fontSize: 24, lineHeight: 1.2, color: '#051d21', whiteSpace: 'nowrap',
      }}>{title}</p>

      {/* Button (X) → Back */}
      <button className="tap" aria-label="Close" data-node-id={ids.close} onClick={() => back('609:1397')} style={{
        position: 'absolute', left: 'calc(80% + 15.4px)', top: 64, width: 39.998, height: 39.998,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        background: 'rgba(248,207,170,0.15)', border: '1px solid rgba(241,123,19,0.3)', borderRadius: 9,
      }}>
        <div style={{ position: 'relative', width: 15.995, height: 15.995 }}>
          <img alt="" src={a('4f7b0.svg')} style={fill} />
        </div>
      </button>

      {/* chat-conversation: 362×320, i messaggi stanno in basso e la lista scorre */}
      <div ref={listRef} className="scroll-y" data-name="chat-conversation" style={{
        position: 'absolute', left: 20, top: 117, width: 362, height: 320,
        display: 'flex', flexDirection: 'column',
      }}>
        <div style={{ marginTop: 'auto', display: 'flex', flexDirection: 'column', gap: 12, width: '100%' }}>
          {groups.map((g, gi) => (
            <div key={gi} style={{ display: 'flex', flexDirection: 'column', gap: 6, width: '100%' }}>
              {g.items.map(({ m, i }) => <Message key={i} m={m} avatar={avatar} isNew={i >= seed.length} />)}
            </div>
          ))}
        </div>
      </div>

      {/* composer-area */}
      <div style={{
        position: 'absolute', left: 0, top: 447, width: 402, background: '#fff',
        borderTop: '1px solid rgba(241,123,19,0.3)', padding: '12px 20px',
        display: 'flex', flexDirection: 'column', gap: 10, alignItems: 'flex-start',
      }}>
        <form style={{ display: 'flex', gap: 10, alignItems: 'center', width: '100%' }}
          onSubmit={(e) => { e.preventDefault(); send() }}>
          <div className="rc-field" onClick={() => inputRef.current?.focus()} style={{
            flex: '1 0 0', minWidth: 1, height: 48, display: 'flex', gap: 8, alignItems: 'center', padding: '0 12px',
            background: 'rgba(248,207,170,0.15)', borderRadius: 24, cursor: 'text',
          }}>
            <div style={{ position: 'relative', width: 20, height: 20, flex: 'none' }}>
              <img alt="" src={a('cb8ef.svg')} style={fill} />
            </div>
            <div style={{ position: 'relative', width: 18, height: 18, flex: 'none' }}>
              <img alt="" src={a('0e0d6.svg')} style={fill} />
            </div>
            <input ref={inputRef} className="rc-input" value={text} onChange={(e) => setText(e.target.value)}
              placeholder="Write a reply..." aria-label="Write a reply" enterKeyHint="send" />
          </div>
          <button type="submit" className="rc-send" aria-label="Send" style={{
            width: 40, height: 40, flex: 'none', borderRadius: 20, background: '#f17b13',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <div style={{ position: 'relative', width: 18, height: 18 }}>
              <img alt="" src={a('d69c2-res-messaggi.svg')} style={fill} />
            </div>
          </button>
        </form>

        {/* keyboard */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6, alignItems: 'center', width: '100%' }}>
          <div style={{ display: 'flex', gap: 3, justifyContent: 'center', width: '100%' }}>
            {ROWS[0].map((k) => <button type="button" key={k} className="rc-key" style={{ width: 33 }} {...keyProps(k)}>{shift ? k.toUpperCase() : k}</button>)}
          </div>
          <div style={{ display: 'flex', gap: 3, justifyContent: 'center', width: '100%' }}>
            {ROWS[1].map((k) => <button type="button" key={k} className="rc-key" style={{ width: 33 }} {...keyProps(k)}>{shift ? k.toUpperCase() : k}</button>)}
          </div>
          <div style={{ display: 'flex', gap: 11, justifyContent: 'center', width: '100%' }}>
            <button type="button" aria-label="Shift" className={`rc-key ${shift ? 'is-on' : ''}`} style={{ width: 45 }} {...keyProps('shift')}>
              <div style={{ position: 'relative', width: 18, height: 18 }}><img alt="" src={a('638d4.svg')} style={fill} /></div>
            </button>
            <div style={{ display: 'flex', gap: 3, alignItems: 'center' }}>
              {ROWS[2].map((k) => <button type="button" key={k} className="rc-key" style={{ width: 33 }} {...keyProps(k)}>{shift ? k.toUpperCase() : k}</button>)}
            </div>
            <button type="button" aria-label="Delete" className="rc-key" style={{ width: 45 }} {...keyProps('back')}>
              <div style={{ position: 'relative', width: 18, height: 18 }}><img alt="" src={a('cb382.svg')} style={fill} /></div>
            </button>
          </div>
          <div style={{ display: 'flex', gap: 6, justifyContent: 'center', width: '100%' }}>
            <button type="button" className="rc-key" style={{ width: 45 }} {...keyProps('123')}>123</button>
            <button type="button" className="rc-key" style={{ width: 191, fontSize: 14 }} {...keyProps('space')}>space</button>
            <button type="button" aria-label="Return" className="rc-key is-return" style={{ width: 74 }} {...keyProps('return')}>
              <div style={{ position: 'relative', width: 24, height: 22 }}><img alt="" src={a('278fd.svg')} style={fill} /></div>
            </button>
          </div>
        </div>
      </div>

      <ResMessagesTabBar ids={ids.tabbar} chatIcon="376af.svg" />
    </div>
  )
}
