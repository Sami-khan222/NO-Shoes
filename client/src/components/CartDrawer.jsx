import React from 'react'
import { X } from 'lucide-react'
import { useCart, write } from '../lib/cart'
import { inr, btn } from '../lib/api'
export default function CartDrawer({ open, onClose }) {
  const cart = useCart()
  if (!open) return null
  const change = (key, d) => write(cart.map(i => i.key === key ? { ...i, qty: Math.min(10, i.qty + d) } : i).filter(i => i.qty > 0))
  return <aside role="dialog" aria-label="Cart" className="fixed inset-y-0 right-0 z-50 w-full max-w-sm overflow-auto bg-white p-6 shadow-2xl">
    <button aria-label="Close" onClick={onClose} className="float-right"><X /></button>
    <h2 className="display text-2xl">Your cart</h2>
    {!cart.length && <p className="mt-4">Your cart is empty.</p>}
    {cart.map(i => <div key={i.key} className="border-b py-4"><b>{i.name || 'NO SHOES Apex Runner'}</b><p>UK {i.size}, {i.color || 'orange'}, {inr((i.price || 4999) * i.qty)}</p>
      <div className="mt-2 flex gap-4"><button aria-label="Decrease" onClick={() => change(i.key, -1)}>−</button>{i.qty}<button aria-label="Increase" onClick={() => change(i.key, 1)}>+</button><button className="ml-auto underline" onClick={() => change(i.key, -i.qty)}>Remove</button></div></div>)}
    {!!cart.length && <><p className="my-4 text-lg font-semibold">Total {inr(cart.reduce((a, i) => a + (i.price || 4999) * i.qty, 0))}</p><a className={btn + ' block text-center'} href="/checkout">Checkout</a></>}
  </aside>
}
