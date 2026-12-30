import { useSyncExternalStore } from 'react'
import { flushSync } from 'react-dom'
export const themes = { orange: '#FF5A00', green: '#005a32', purple: '#54278f' } // dot order
let current = 'orange'
try { const s = localStorage.getItem('theme'); if (themes[s]) current = s } catch {}
const subs = new Set()
const files = t => ({ shoe: `/assets/sneaker-main-${t}.webp`, logo: `/assets/logo-${t}.png`, bg: `/assets/hero-bg-${t}.webp` })
const paint = () => {
  const r = document.documentElement.style
  r.setProperty('--brand', themes[current]); r.setProperty('--on-brand', current === 'orange' ? '#080808' : '#fff')
}
paint()
Object.keys(themes).forEach(t => Object.values(files(t)).forEach(src => { new Image().src = src }))
export function setTheme(t, x, y) {
  if (t === current) return
  const apply = () => { current = t; paint(); flushSync(() => subs.forEach(f => f())); try { localStorage.setItem('theme', t) } catch {} }
  if (!document.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) return apply()
  const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y))
  document.startViewTransition(apply).ready.then(() => document.documentElement.animate(
    { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
    { duration: 900, easing: 'ease-in-out', pseudoElement: '::view-transition-new(root)' })).catch(() => {})
}
export function useTheme() {
  const theme = useSyncExternalStore(f => { subs.add(f); return () => subs.delete(f) }, () => current)
  return { theme, label: 'Black / ' + theme[0].toUpperCase() + theme.slice(1), ...files(theme) }
}
