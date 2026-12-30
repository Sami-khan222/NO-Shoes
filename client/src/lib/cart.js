import React, { useEffect, useState } from 'react'

export const read = () => { try { return JSON.parse(localStorage.getItem('cart')) || [] } catch { return [] } }
export const write = c => { localStorage.setItem('cart', JSON.stringify(c)); dispatchEvent(new Event('cart')) }
export const addItem = (p, size, qty = 1, color = 'orange') => {
  const c = read(), key = p.slug + size + color, i = c.find(x => x.key === key)
  if (i) i.qty = Math.min(10, i.qty + qty); else c.push({ key, slug: p.slug, name: p.name, price: p.price, mrp: p.mrp, size, qty, color })
  write(c)
}
export function useCart() {
  const [c, set] = useState(read)
  useEffect(() => { const f = () => set(read()); addEventListener('cart', f); return () => removeEventListener('cart', f) }, [])
  return c
}
