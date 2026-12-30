import { useTheme } from '../lib/theme'
import React, { useEffect, useState } from 'react'
import { Home, ShoppingBag, Info, Mail, Search, ShoppingCart, User, Menu, X } from 'lucide-react'
import { useCart } from '../lib/cart'
const links = [['Home', '/', Home], ['Shop', '/shop', ShoppingBag], ['About', '/#about', Info], ['Contact', '/#contact', Mail]]
export default function Navbar({ onCart }) {
  const { theme, label, shoe, logo, bg } = useTheme()
  const [menu, setMenu] = useState(false), [search, setSearch] = useState(false)
  const [active, setActive] = useState(location.pathname)
  const count = useCart().reduce((n, i) => n + i.qty, 0)
  useEffect(() => {
    if (location.pathname !== '/') return
    const f = () => setActive(['contact', 'about'].reduce((found, id) => found || (document.getElementById(id)?.getBoundingClientRect().top < innerHeight / 2 ? '/#' + id : ''), '') || '/')
    addEventListener('scroll', f, { passive: true }); return () => removeEventListener('scroll', f)
  }, [])
  return <header className="fixed inset-x-2 top-2 z-40 mx-auto max-w-6xl sm:inset-x-4 sm:top-3">
    <nav className="flex h-14 items-center justify-between gap-2 rounded-full bg-brand px-2 shadow-xl sm:h-16">
      <a href="/" className="flex items-center gap-2"><img src={logo} alt="" className="h-14 w-14 sm:h-[72px] sm:w-[72px]" /><span className="display whitespace-nowrap text-sm sm:text-xl">NO SHOES</span></a>
      <div className={`${menu ? 'flex' : 'hidden'} absolute inset-x-0 top-full mt-2 flex-col gap-1 rounded-3xl bg-brand p-3 shadow-xl lg:static lg:mt-0 lg:flex lg:flex-row lg:p-0 lg:shadow-none`}>
        {links.map(([l, href, Icon]) => <a key={l} href={href} onClick={() => setMenu(false)} className={`flex items-center gap-2 rounded-full px-5 py-2 font-semibold hover:bg-white/80 hover:text-ink ${active === href ? 'bg-white text-ink' : ''}`}><Icon size={20} strokeWidth={2.5} />{l}</a>)}
      </div>
      <div className="flex items-center gap-3 pr-2 sm:gap-4">
        <button aria-label="Search" onClick={() => setSearch(!search)}><Search size={22} /></button>
        <a aria-label="Log in or account" href="/account"><User size={22} /></a>
        <button aria-label="Cart" onClick={onCart} className="relative"><ShoppingCart size={22} /><b className="absolute -right-2 -top-2 rounded-full bg-ink px-1.5 text-xs text-white">{count}</b></button>
        <button aria-label="Menu" aria-expanded={menu} className="lg:hidden" onClick={() => setMenu(!menu)}>{menu ? <X /> : <Menu />}</button>
      </div>
    </nav>
    {search && <form action="/shop" className="mt-2"><input autoFocus style={{ color: '#080808' }} name="q" placeholder="Search sneakers, then press Enter" className="w-full rounded-full border bg-white px-5 py-3 shadow-xl" /></form>}
  </header>
}
