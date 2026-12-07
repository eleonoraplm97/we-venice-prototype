import React, { createContext, useContext, useEffect, useMemo, useState } from 'react'

// Stato simulato dell'app (nessun backend): login, lingua, preferiti, messaggi, contenuti.
// Ogni volta che l'app si apre riparte da zero: lo stato vive solo in memoria durante la sessione
// e all'avvio vengono cancellati eventuali dati salvati da versioni precedenti del prototipo.
try {
  Object.keys(localStorage).filter((k) => k.startsWith('wevenice')).forEach((k) => localStorage.removeItem(k))
  sessionStorage.clear()
} catch { /* storage non disponibile */ }

export const initialState = {
  lang: 'EN',               // 'EN' | 'IT' | 'DE' | 'FR' (le schermate sono in inglese, come nel file Figma)
  pendingEmail: '',         // email digitata nel login visitatori, riusata nella registrazione
  role: null,               // null | 'visitor' | 'resident'
  user: null,               // { name, email, method: 'google' | 'email' | 'spid' }
  favorites: [],            // id dei luoghi/attività salvati
  chats: {},                // { [threadId]: [{ from: 'me'|'them', text, time }] }
  submissions: [],          // contenuti/attività inviati dal residente: { id, type, title, description, category, status, createdAt }
  mapFilters: { categories: [], distance: 400 },
  settings: { notifications: true, location: true },
}

const StoreContext = createContext(null)

export function StoreProvider({ children }) {
  const [state, setState] = useState(initialState)

  const actions = useMemo(() => ({
    set: (patch) => setState((s) => ({ ...s, ...(typeof patch === 'function' ? patch(s) : patch) })),
    setLang: (lang) => setState((s) => ({ ...s, lang })),
    login: (role, user) => setState((s) => ({ ...s, role, user })),
    logout: () => setState((s) => ({ ...s, role: null, user: null })),
    toggleFavorite: (id) => setState((s) => ({
      ...s,
      favorites: s.favorites.includes(id) ? s.favorites.filter((f) => f !== id) : [...s.favorites, id],
    })),
    isFavorite: (id) => state.favorites.includes(id),
    sendMessage: (threadId, text) => setState((s) => {
      const now = new Date()
      const time = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      return { ...s, chats: { ...s.chats, [threadId]: [...(s.chats[threadId] || []), { from: 'me', text, time }] } }
    }),
    addSubmission: (sub) => {
      const item = { id: `sub-${Date.now()}`, status: 'review', createdAt: new Date().toISOString(), ...sub }
      setState((s) => ({ ...s, submissions: [item, ...s.submissions] }))
      return item
    },
    updateSubmission: (id, patch) => setState((s) => ({
      ...s, submissions: s.submissions.map((x) => (x.id === id ? { ...x, ...patch } : x)),
    })),
    setMapFilters: (patch) => setState((s) => ({ ...s, mapFilters: { ...s.mapFilters, ...patch } })),
    setSetting: (k, v) => setState((s) => ({ ...s, settings: { ...s.settings, [k]: v } })),
    reset: () => setState(initialState),
  }), [state.favorites])

  return <StoreContext.Provider value={{ state, ...actions }}>{children}</StoreContext.Provider>
}

export const useStore = () => useContext(StoreContext)
