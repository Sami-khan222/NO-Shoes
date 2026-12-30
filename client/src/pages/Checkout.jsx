import React, { useEffect, useState } from 'react'
import { api, inr, box } from '../lib/api'
import { read, write } from '../lib/cart'
import Form from '../components/Form'
export default function Checkout() {
  const items = read(), [done, setDone] = useState(false)
  if (done) return <p>Order placed. <a className="underline" href="/account">View your orders</a></p>
  if (!items.length) return <p>Your cart is empty. <a className="underline" href="/shop">Browse shoes</a></p>
  const finish = () => { write([]); setDone(true) }
  const send = async ({ method, ...address }) => {
    if (method === 'razorpay' && !window.Razorpay) await new Promise((ok, no) => { const s = document.createElement('script'); s.src = 'https://checkout.razorpay.com/v1/checkout.js'; s.onload = ok; s.onerror = () => no(new Error('Could not load Razorpay')); document.body.append(s) })
    const { order, key } = await api('/orders', { method, address, items: items.map(i => ({ slug: i.slug || 'apex-runner', size: i.size, color: i.color, qty: i.qty })) })
    if (method === 'cod') return finish()
    new window.Razorpay({ key, order_id: order.razorpayOrderId, name: 'NO SHOES', handler: r => api('/payments/verify', r).then(finish).catch(e => alert(e.message)) }).open()
  }
  return <><h1 className="display text-4xl">Checkout</h1>
    <ul className="mt-4">{items.map(i => <li key={i.key}>{i.name || 'NO SHOES Apex Runner'}, UK {i.size}, {i.color || 'orange'} × {i.qty}: {inr((i.price || 4999) * i.qty)}</li>)}</ul>
    <p className="mt-2 font-semibold">Total {inr(items.reduce((a, i) => a + (i.price || 4999) * i.qty, 0))}</p>
    <Form fields={['name', 'phone', 'line', 'city', 'state', 'pin']} label="Place order" onSend={send}><select name="method" className={box}><option value="cod">Cash on delivery</option><option value="razorpay">Pay online (Razorpay test)</option></select></Form>
    <p>You need to <a className="underline" href="/login">log in</a> before ordering.</p></>
}
