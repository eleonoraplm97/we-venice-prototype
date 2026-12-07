import React from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/stack-sans-headline'
import '@fontsource/outfit/600.css'
import './styles/global.css'
import './styles/ds.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(<App />)
