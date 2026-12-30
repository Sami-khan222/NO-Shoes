import React, { useEffect, useState } from 'react'
import { box, btn } from '../lib/api'
export default function Form({ fields, label, onSend, children }) {
  const [msg, setMsg] = useState(''), [busy, setBusy] = useState(false)
  const submit = async e => {
    e.preventDefault(); setBusy(true); setMsg('')
    try { setMsg(await onSend(Object.fromEntries(new FormData(e.target))) || '') } catch (x) { setMsg(x.message) }
    setBusy(false)
  }
  return <form onSubmit={submit} className="mt-6 grid w-full max-w-md gap-3">
    {fields.map(f => <input key={f} name={f} aria-label={f} placeholder={f[0].toUpperCase() + f.slice(1)} type={['email', 'password'].includes(f) ? f : 'text'} required className={box} />)}
    {children}<button disabled={busy} className={btn}>{busy ? 'Please wait' : label}</button><p role="status">{msg}</p>
  </form>
}
