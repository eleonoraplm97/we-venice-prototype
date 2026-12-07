import React from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/stack-sans-headline'
import '@fontsource/outfit/600.css'
import './styles/global.css'
import './styles/ds.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(<App />)

// Service worker (solo nella versione pubblicata): rende l'app installabile sulla schermata Home
if ('serviceWorker' in navigator && import.meta.env.PROD) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register(`${import.meta.env.BASE_URL}sw.js`).catch(() => {})
  })
}
