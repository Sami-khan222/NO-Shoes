import React from 'react'
import { api } from '../lib/api'
import Form from './Form'
const cols = [['Explore', [['Home', '/'], ['Shop', '/shop'], ['About', '/#about'], ['Contact', '/#contact']]], ['Account', [['Log in', '/login'], ['Sign up', '/signup'], ['My orders', '/account'], ['Checkout', '/checkout']]]]
export default function Footer() {
  return <footer className="bg-ink px-5 py-12 text-white">
    <div className="mx-auto grid max-w-6xl gap-8 sm:grid-cols-2 lg:grid-cols-4">
      <div><p className="display text-2xl">NO <span className="text-brand">SHOES</span></p><p className="mt-2 text-gray-400">Step beyond limits.</p></div>
      {cols.map(([t, items]) => <nav key={t}><h3 className="font-semibold">{t}</h3>{items.map(([l, h]) => <a key={l} href={h} className="mt-2 block text-gray-400 hover:text-brand">{l}</a>)}</nav>)}
      <div className="text-ink"><h3 className="font-semibold text-white">Newsletter</h3><Form fields={['email']} label="Subscribe" onSend={async v => { await api('/newsletter', v); return <span className="text-white">Subscribed.</span> }} /></div>
    </div>
    <p className="mx-auto mt-10 max-w-6xl border-t border-white/20 pt-5 text-sm text-gray-400">© {new Date().getFullYear()} NO SHOES</p>
  </footer>
}
