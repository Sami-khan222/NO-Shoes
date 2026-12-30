import React from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import './index.css'
// always open at the top (unless the link points to a section)
history.scrollRestoration = 'manual'
if (!location.hash) window.scrollTo(0, 0)
createRoot(document.getElementById('root')).render(<App />)
