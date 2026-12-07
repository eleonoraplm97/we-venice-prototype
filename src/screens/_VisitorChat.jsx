import React, { useEffect, useLayoutEffect, useRef, useState } from 'react'
import StatusBar from '../components/StatusBar.jsx'
import { useNav } from '../lib/nav.jsx'
import { useStore } from '../lib/store.jsx'
import { a } from '../lib/asset.js'
import VisFavTabBar from './_VisFavTabBar.jsx'
import './VisitatoriMessaggi.css'

// Conversazioni del visitatore (Destiny). Usate dalla lista messaggi (609:1868) e dalla chat (609:2976).
// I messaggi iniziali vengono dal design; quelli inviati sono salvati in state.chats[threadId] (sendMessage).
// `avatar.crop`: ritaglio dell'immagine nel cerchio, come nel file Figma (altrimenti object-fit: cover).
export const THREADS = [
  {
    id: 'vis-venezia-stampa', name: 'Venezia Stampa', unread: 1, chevron: 'aed9e.svg', gap: 12,
    avatar: { src: 'f9611.jpg', crop: { height: '127.29%', left: '-45.46%', top: '-13.64%', width: '190.93%' } },
    preview: 'Hi Destiny! Yes, today we’re open until ...',
    seed: [
      { from: 'me', text: 'Are you open today?' },
      { from: 'them', text: 'Hi Destiny! \nYes, we’re open until 7 pm today. Drop by whenever you like!' },
      { from: 'me', text: 'Perfect, I’ll be there in half an hour' },
    ],
    replies: ['Great, see you soon!', 'Sure! Just ask for us at the counter when you arrive.'],
  },
  {
    id: 'vis-palazzo-mocenigo', name: 'Museo di Palazzo Mocenigo', unread: 2, chevron: 'aed9e.svg', gap: 13,
    avatar: { src: 'ab04a.jpg' },
    preview: 'Hello Destiny, we’ve reserved two ...',
    seed: [
      { from: 'me', text: 'Hi! Could I book two tickets for the perfume tour on Saturday?' },
      { from: 'them', text: 'Hello Destiny, we’ve reserved two tickets for you for Saturday at 11 am.' },
      { from: 'them', text: 'You can pick them up at the ticket office.' },
    ],
    replies: ['You’re welcome! Enjoy your visit.', 'Of course, we’ll be happy to help.'],
  },
  {
    id: 'vis-osteria-masa', name: 'Osteria Giorgione da Masa', unread: 0, chevron: '807e2.svg', gap: 12,
    avatar: { src: '2e329.jpg', crop: { height: '113.61%', left: '-7.36%', top: '-6.8%', width: '170.38%' } },
    preview: 'Hi! Can I book a table for two ...',
    seed: [{ from: 'me', text: 'Hi! Can I book a table for two tonight at 8 pm?' }],
    replies: ['Hi Destiny! Yes, your table for two is booked for 8 pm.', 'Perfect, see you tonight!'],
  },
  {
    id: 'vis-ramingo-lab', name: 'Ramingo LAB', unread: 0, chevron: '09ce2.svg', gap: 13,
    avatar: { src: '55fff.png' },
    preview: 'Hi! Are there any places left for the workshop? ...',
    seed: [{ from: 'me', text: 'Hi! Are there any places left for the workshop? I’d love to join on Thursday.' }],
    replies: ['Hi! Yes, there are still two places left. Shall we save one for you?', 'Done! See you on Thursday.'],
  },
]
export const getThread = (id) => THREADS.find((t) => t.id === id) || THREADS[0]

export function Avatar({ avatar, size, bg }) {
  return (
    <div style={{ position: 'relative', width: size, height: size, borderRadius: 52, overflow: 'hidden', flex: 'none', background: bg }}>
      {avatar.crop
        ? <img alt="" src={a(avatar.src)} style={{ position: 'absolute', maxWidth: 'none', ...avatar.crop }} />
        : <img alt="" src={a(avatar.src)} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />}
    </div>
  )
}

const bubbleText = { fontWeight: 300, fontSize: 14, lineHeight: 1.3, letterSpacing: 0.2, color: '#051d21', whiteSpace: 'pre-wrap', overflowWrap: 'anywhere' }

function Bubble({ m, avatar, animate }) {
  if (m.from === 'me') {
    return (
      <div className={animate ? 'vis-bubble-in' : undefined} style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'flex-end', width: '100%', flex: 'none' }}>
        <div style={{ background: '#9cd3d8', padding: '10px 12px', borderRadius: '16px 16px 4px 16px', maxWidth: 280 }}>
          <p style={bubbleText}>{m.text}</p>
        </div>
      </div>
    )
  }
  return (
    <div className={animate ? 'vis-bubble-in' : undefined} style={{ display: 'flex', gap: 6, alignItems: 'flex-end', width: '100%', flex: 'none' }}>
      <div style={{ borderRadius: 16, overflow: 'hidden', flex: 'none' }}><Avatar avatar={avatar} size={32} bg="#dbdbdb" /></div>
      <div style={{ background: '#f8f8f8', padding: '10px 12px', borderRadius: '16px 16px 16px 4px', maxWidth: 266 }}>
        <p style={bubbleText}>{m.text}</p>
      </div>
    </div>
  )
}

// Tastiera del design: i tasti funzionano davvero (scrivono nel campo). Si può usare anche la tastiera fisica.
const ROWS = ['qwertyuiop', 'asdfghjkl', 'zxcvbnm']
const NUM_ROWS = ['1234567890', '-/:;()€&@', '.,?!’"#']

function Keyboard({ onKey, onBackspace, onReturn }) {
  const [shift, setShift] = useState(false)
  const [num, setNum] = useState(false)
  const rows = num ? NUM_ROWS : ROWS
  const k = (ch) => { onKey(shift && !num ? ch.toUpperCase() : ch); if (shift) setShift(false) }
  const Key = ({ ch }) => (
    <button type="button" className="vis-key" style={{ width: 33 }} onMouseDown={(e) => e.preventDefault()} onClick={() => k(ch)}>
      {shift && !num ? ch.toUpperCase() : ch}
    </button>
  )
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 6, alignItems: 'center', width: '100%' }}>
      <div style={{ display: 'flex', gap: 3, justifyContent: 'center', width: '100%' }}>{[...rows[0]].map((c) => <Key key={c} ch={c} />)}</div>
      <div style={{ display: 'flex', gap: 3, justifyContent: 'center', width: '100%' }}>{[...rows[1]].map((c) => <Key key={c} ch={c} />)}</div>
      <div style={{ display: 'flex', gap: 11, justifyContent: 'center', width: '100%' }}>
        <button type="button" aria-label="Shift" className={`vis-key ${shift ? 'is-on' : ''}`} style={{ width: 45 }}
          onMouseDown={(e) => e.preventDefault()} onClick={() => setShift((s) => !s)}>
          <img alt="" src={a('bd140.svg')} style={{ width: 18, height: 18 }} />
        </button>
        <div style={{ display: 'flex', gap: 3, alignItems: 'center' }}>{[...rows[2]].map((c) => <Key key={c} ch={c} />)}</div>
        <button type="button" aria-label="Backspace" className="vis-key" style={{ width: 45 }} onMouseDown={(e) => e.preventDefault()} onClick={onBackspace}>
          <img alt="" src={a('5b154.svg')} style={{ width: 18, height: 18 }} />
        </button>
      </div>
      <div style={{ display: 'flex', gap: 6, justifyContent: 'center', width: '100%' }}>
        <button type="button" className="vis-key" style={{ width: 45 }} onMouseDown={(e) => e.preventDefault()} onClick={() => setNum((n) => !n)}>
          {num ? 'abc' : '123'}
        </button>
        <button type="button" className="vis-key" style={{ width: 191, fontSize: 14 }} onMouseDown={(e) => e.preventDefault()} onClick={() => onKey(' ')}>space</button>
        <button type="button" aria-label="Send" className="vis-key is-dark" style={{ width: 74 }} onMouseDown={(e) => e.preventDefault()} onClick={onReturn}>
          <img alt="" src={a('278fd.svg')} style={{ width: 24, height: 22 }} />
        </button>
      </div>
    </div>
  )
}

const nowTime = () => new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })

export default function VisitorChat({ nodeId, threadId, ids = {} }) {
  const { back } = useNav()
  const { state, sendMessage, set } = useStore()
  const thread = getThread(threadId)
  const [text, setText] = useState('')
  const [typing, setTyping] = useState(false)
  const scrollRef = useRef(null)
  const inputRef = useRef(null)
  const timers = useRef([])
  const sent = state.chats[thread.id] || []
  const messages = [...thread.seed, ...sent]

  // Aprendo la chat i messaggi risultano letti (badge nella lista messaggi).
  useEffect(() => {
    if (!(state.visReadThreads || []).includes(thread.id)) set((s) => ({ visReadThreads: [...(s.visReadThreads || []), thread.id] }))
  }, [thread.id]) // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => () => timers.current.forEach(clearTimeout), [])

  useLayoutEffect(() => {
    const el = scrollRef.current
    if (el) el.scrollTop = el.scrollHeight
  }, [messages.length, typing])

  const send = () => {
    const t = text.trim()
    if (!t) return
    sendMessage(thread.id, t)
    setText('')
    // risposta automatica finta dopo ~1,5 s
    const n = sent.filter((m) => m.from === 'them').length
    const reply = thread.replies[n % thread.replies.length]
    timers.current.push(setTimeout(() => setTyping(true), 500))
    timers.current.push(setTimeout(() => {
      setTyping(false)
      set((s) => ({ chats: { ...s.chats, [thread.id]: [...(s.chats[thread.id] || []), { from: 'them', text: reply, time: nowTime() }] } }))
    }, 1700))
  }

  return (
    <div className="screen" data-node-id={nodeId}>
      <div style={{ position: 'absolute', left: -22, top: -53, width: 507, height: 195, background: '#fff' }} />
      <div style={{ position: 'absolute', left: 25, top: 76, width: 300, fontWeight: 600, fontSize: 24, lineHeight: 1.2, color: '#051d21' }}>
        <p style={{ whiteSpace: 'pre' }}>Chat with </p>
        <p style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{thread.name}</p>
      </div>
      <StatusBar />
      <button className="tap" aria-label="Close" data-node-id={ids.close} onClick={back} style={{
        position: 'absolute', left: 'calc(80% + 15.4px)', top: 64, width: 39.998, height: 39.998, borderRadius: 9,
        background: 'rgba(11,105,139,0.07)', display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}>
        <img alt="" src={a('580df.svg')} style={{ width: 15.995, height: 15.995 }} />
      </button>

      {/* conversazione: i messaggi si allineano in basso e la lista scorre */}
      <div ref={scrollRef} className="scroll-y" data-node-id={ids.conversation} style={{ position: 'absolute', left: 20, top: 141, width: 362, height: 291 }}>
        <div style={{ minHeight: '100%', display: 'flex', flexDirection: 'column', gap: 12, justifyContent: 'flex-end' }}>
          {messages.map((m, i) => <Bubble key={i} m={m} avatar={thread.avatar} animate={i >= thread.seed.length} />)}
          {typing && (
            <div style={{ display: 'flex', gap: 6, alignItems: 'flex-end', flex: 'none' }}>
              <div style={{ borderRadius: 16, overflow: 'hidden' }}><Avatar avatar={thread.avatar} size={32} bg="#dbdbdb" /></div>
              <div className="vis-typing" style={{ background: '#f8f8f8', padding: '14px 12px', borderRadius: '16px 16px 16px 4px' }}><span /><span /><span /></div>
            </div>
          )}
        </div>
      </div>

      <div data-node-id={ids.composer} style={{
        position: 'absolute', left: 0, top: 447, width: 402, background: '#fff', borderTop: '1px solid rgba(11,105,139,0.3)',
        padding: '12px 20px', display: 'flex', flexDirection: 'column', gap: 10, alignItems: 'flex-start',
      }}>
        <form onSubmit={(e) => { e.preventDefault(); send() }} style={{ display: 'flex', gap: 10, alignItems: 'center', width: '100%' }}>
          <label className="vis-chat-field" style={{
            flex: '1 0 0', minWidth: 1, height: 48, display: 'flex', gap: 8, alignItems: 'center', padding: '0 11px',
            borderRadius: 24, background: 'rgba(11,105,139,0.07)',
          }}>
            <img alt="" src={a('1ecde.svg')} style={{ width: 20, height: 20, flex: 'none' }} />
            <img alt="" src={a('b75e0.svg')} style={{ width: 18, height: 18, flex: 'none' }} />
            <input ref={inputRef} className="vis-chat-input" value={text} onChange={(e) => setText(e.target.value)}
              placeholder="Write a reply..." aria-label="Write a reply" />
          </label>
          <button type="submit" className="tap vis-send" aria-label="Send" style={{
            width: 40, height: 40, borderRadius: 20, background: '#0b698b', flex: 'none',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <img alt="" src={a('d69c2.svg')} style={{ width: 18, height: 18 }} />
          </button>
        </form>
        <Keyboard onKey={(c) => setText((t) => t + c)} onBackspace={() => setText((t) => t.slice(0, -1))} onReturn={send} />
      </div>

      <VisFavTabBar active="messages" ids={ids.tabs} />
    </div>
  )
}
