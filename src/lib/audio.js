import { useEffect, useRef, useState } from 'react'
import { a } from './asset.js'

// Audio del contenuto editoriale "The Toletta Witch’s Alarm Clock" (voce: ElevenLabs, 1:16).
// Un solo elemento audio condiviso da tutte le schermate con il lettore, così la riproduzione
// continua se si passa da una schermata con il lettore all'altra.
export const AUDIO_TOTAL = 76 // secondi (1:16)
export const fmtTime = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`

let el = null
let mounted = 0
const get = () => {
  if (!el) { el = new Audio(a('toletta-witch-audio.mp3')); el.preload = 'auto' }
  return el
}

// Da chiamare dentro il click di "Listen now": i browser dei telefoni avviano l'audio solo dopo un tocco.
export const startAudio = () => {
  const e = get()
  if (e.ended || e.currentTime >= AUDIO_TOTAL - 0.5) e.currentTime = 0
  e.play().catch(() => {})
}
export const stopAudio = () => { if (el) el.pause() }

// Stato del lettore per una schermata: tempo, play/pausa, spostamento sulla barra.
// L'audio si ferma quando si esce da tutte le schermate con il lettore.
export function useAudio({ onEnd } = {}) {
  const e = get()
  const [t, setT] = useState(e.currentTime)
  const [playing, setPlaying] = useState(!e.paused)
  const endRef = useRef(onEnd)
  endRef.current = onEnd

  useEffect(() => {
    mounted++
    const sync = () => { setT(e.currentTime); setPlaying(!e.paused) }
    const ended = () => { sync(); endRef.current?.() }
    e.addEventListener('timeupdate', sync)
    e.addEventListener('play', sync)
    e.addEventListener('pause', sync)
    e.addEventListener('ended', ended)
    if (e.paused && !e.ended) e.play().catch(() => {}) // se si arriva qui senza "Listen now"
    sync()
    return () => {
      mounted--
      e.removeEventListener('timeupdate', sync)
      e.removeEventListener('play', sync)
      e.removeEventListener('pause', sync)
      e.removeEventListener('ended', ended)
      setTimeout(() => { if (mounted === 0) e.pause() }, 0)
    }
  }, [e])

  const dur = Number.isFinite(e.duration) && e.duration > 0 ? e.duration : AUDIO_TOTAL
  return {
    t: Math.min(t, dur),
    total: AUDIO_TOTAL,          // durata mostrata (1:16)
    progress: Math.min(t / dur, 1), // 0–1 per la barra
    playing,
    toggle: () => { if (e.paused) { if (e.ended) e.currentTime = 0; e.play().catch(() => {}) } else e.pause() },
    pause: () => e.pause(),
    seek: (k) => { e.currentTime = Math.min(Math.max(k, 0), 1) * dur; setT(e.currentTime) },
  }
}
