import React, { useEffect, useState } from 'react'
import { api, inr } from '../lib/api'
export default function Account() {
  const [user, setUser] = useState(), [orders, setOrders] = useState([])
  useEffect(() => { api('/users/me').then(u => { setUser(u); api('/orders').then(setOrders) }).catch(() => location.replace('/login')) }, [])
  if (!user) return <p>Loading</p>
  return <><h1 className="display text-3xl">{user.name}</h1><p>{user.email}</p>
    <button className="underline" onClick={() => api('/auth/logout', {}).then(() => location.href = '/login')}>Log out</button>
    <h2 className="mt-6 text-xl font-semibold">Orders</h2>{!orders.length && <p>No orders yet.</p>}
    {orders.map(o => <p key={o._id} className="border-b py-2">{new Date(o.createdAt).toLocaleDateString('en-IN')}, {inr(o.total)}, {o.status}</p>)}</>
}
