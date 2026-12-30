import { useTheme } from '../lib/theme'
import React, { useState } from 'react'
import { addItem, read } from '../lib/cart'
import { inr } from '../lib/api'
export const product = { slug: 'apex-runner', name: 'NO SHOES Apex Runner', price: 4999, mrp: 6999 }
export default function ProductCard({ onCart }) {
  const { theme, label, shoe, logo, bg } = useTheme()
  const [size, setSize] = useState(8), [qty, setQty] = useState(1)
  const add = () => addItem(product, size, qty, theme)
  return <div className="card"><article className="grid w-full max-w-4xl items-center gap-4 rounded-[2rem] bg-white p-5 shadow-2xl md:grid-cols-2 md:p-8">
    <div className="slot mx-auto aspect-[3/2] w-full max-w-sm"><img src={shoe} alt={product.name} className="w-full" /></div>
    <div><h2 className="display text-2xl sm:text-3xl">{product.name}</h2>
      <p className="my-2"><b className="text-2xl text-brand">{inr(product.price)}</b> <s className="text-gray-500">{inr(product.mrp)}</s></p>
      <div className="flex flex-wrap gap-2">{[6, 7, 8, 9, 10, 11].map(s => <button key={s} aria-pressed={s === size} onClick={() => setSize(s)} className={`h-10 w-10 rounded-full border ${s === size ? 'bg-ink text-white' : ''}`}>{s}</button>)}</div>
      <label className="my-4 block">Quantity <select value={qty} onChange={e => setQty(+e.target.value)} className="ml-2 rounded-lg border p-1">{[1, 2, 3, 4, 5].map(n => <option key={n}>{n}</option>)}</select></label>
      <div className="flex flex-wrap gap-3"><button className="inline-flex min-h-[48px] items-center justify-center whitespace-nowrap rounded-full px-7 py-3 font-semibold leading-none bg-brand" onClick={() => { add(); onCart() }}>Add to Cart</button><button className="inline-flex min-h-[48px] items-center justify-center whitespace-nowrap rounded-full px-7 py-3 font-semibold leading-none bg-ink text-white" onClick={() => { if (!read().some(i => i.key === product.slug + size + theme)) add(); location.href = '/checkout' }}>Buy Now</button></div>
    </div></article></div>
}
