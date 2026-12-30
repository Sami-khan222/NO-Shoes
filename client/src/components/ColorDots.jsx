import React from 'react'
import { themes, setTheme, useTheme } from '../lib/theme'
export default function ColorDots() {
  const { theme } = useTheme()
  return <div className="fixed right-1 top-1/2 z-30 flex -translate-y-1/2 flex-col rounded-full bg-white/90 p-1 shadow-lg sm:right-4">
    {Object.entries(themes).map(([name, hex]) => <button key={name} aria-label={name + ' colour'} aria-pressed={theme === name} className="grid h-8 w-8 place-items-center"
      onClick={e => { const r = e.currentTarget.getBoundingClientRect(); setTheme(name, r.x + r.width / 2, r.y + r.height / 2) }}>
      <span style={{ background: hex }} className={`h-4 w-4 rounded-full ${theme === name ? 'ring-2 ring-ink ring-offset-2' : ''}`} /></button>)}
  </div>
}
