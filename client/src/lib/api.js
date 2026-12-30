const BASE = import.meta.env.VITE_API_URL || ''

export const api = async (url, body) => {
  const r = await fetch(BASE + '/api' + url, { credentials: 'include', ...(body && { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) }) })
  const d = await r.json().catch(() => ({}))
  if (!r.ok) throw new Error(d.message || 'Server not reachable')
  return d
}
export const inr = n => '₹' + n.toLocaleString('en-IN')
export const box = 'w-full rounded-xl border px-4 py-3'
export const btn = 'rounded-full bg-brand px-6 py-3 font-semibold transition hover:scale-105'
