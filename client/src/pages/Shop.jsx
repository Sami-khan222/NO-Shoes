import { useTheme } from '../lib/theme'
import React, { useEffect, useState } from 'react'
import { api, inr, box } from '../lib/api'
import { addItem } from '../lib/cart'
export default function Shop() {
  const { theme, label, shoe, logo, bg } = useTheme()
  const [q, setQ] = useState({ q: new URLSearchParams(location.search).get('q') || '', category: '', size: '', max: '', sort: '', page: 1 }), [d, setD] = useState(), [err, setErr] = useState('')
  useEffect(() => { let on = true; setErr(''); api('/products?' + new URLSearchParams(q)).then(r => on && setD(r)).catch(e => on && setErr(e.message)); return () => { on = false } }, [q])
  const set = k => e => setQ({ ...q, page: 1, [k]: e.target.value })
  const sel = (k, label, opts) => <select aria-label={label} className="rounded-xl border p-3" onChange={set(k)}><option value="">{label}</option>{opts.map(([v, t]) => <option key={v} value={v}>{t}</option>)}</select>
  const add = (p, size) => { addItem(p, size, 1, theme); location.href = '/checkout' }
  return <><h1 className="display text-4xl">Shop</h1>
    <div className="my-6 flex flex-wrap gap-3"><input placeholder="Search" defaultValue={q.q} className="rounded-xl border p-3" onChange={set('q')} />
      {sel('category', 'Category', ['Running', 'Sports', 'Casual', 'Lifestyle', 'Training'].map(x => [x, x]))}
      {sel('size', 'Size', [6, 7, 8, 9, 10, 11].map(x => [x, 'UK ' + x]))}
      {sel('max', 'Price', [[4000, 'Under ₹4,000'], [4500, 'Under ₹4,500']])}
      {sel('sort', 'Newest', [['low', 'Price: low to high'], ['high', 'Price: high to low'], ['popular', 'Popular']])}</div>
    {err ? <p>{err}</p> : !d ? <p>Loading</p> : !d.items.length ? <p>No shoes match. Clear a filter.</p> :
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">{d.items.map(p => <article key={p._id} className="rounded-3xl p-4 shadow-lg">
        <img loading="lazy" src={shoe} alt={p.name} /><h2 className="font-semibold">{p.name}</h2><p><b>{inr(p.price)}</b> <s>{inr(p.mrp)}</s></p>
        <select aria-label="Add size to cart" className={box} value="" onChange={e => add(p, +e.target.value)}><option value="" disabled>Add to cart: pick size</option>{p.sizes.map(s => <option key={s} value={s}>UK {s}</option>)}</select></article>)}</div>}
    <div className="mt-8 flex gap-2">{Array.from({ length: d?.pages || 0 }, (_, i) => <button key={i} className="rounded-full border px-4 py-2" onClick={() => setQ({ ...q, page: i + 1 })}>{i + 1}</button>)}</div></>
}
