import React from 'react'
import { ArrowRight, Play, Feather, ShieldCheck, Gem } from 'lucide-react'
const features = [[Feather, 'Ultra Light', 'Weight', 'text-ink'], [ShieldCheck, 'All-Day', 'Comfort', 'text-brand'], [Gem, 'Premium', 'Quality', 'text-brand']]
export default function Hero({ onWatch }) {
  return <section className="intro">
    <p className="mb-4 flex items-center gap-3 text-xs tracking-[.25em]"><span className="h-px w-10 bg-ink" />WELCOME TO NO SHOES</p>
    <h1 className="display whitespace-nowrap text-[clamp(2rem,8.5vw,3.5rem)] leading-none lg:text-[clamp(3.5rem,min(6vw,11vh),7rem)]"><span className="text-brand">NO</span> SHOES</h1>
    <h2 className="sub mt-2 text-[clamp(1.25rem,5.5vw,2.25rem)] lg:text-[clamp(1.75rem,min(3.2vw,5.8vh),3.6rem)]">Step Beyond <span className="text-brand">Limits</span></h2>
    <p className="my-4">Premium sneakers for every step.<br />Stylish. Comfortable. Unstoppable.</p>
    <div className="flex flex-wrap items-center gap-4">
      <a href="/shop" className="flex items-center gap-3 rounded-full bg-ink px-7 py-4 font-semibold text-white">Shop Now <ArrowRight size={20} /></a>
      <button className="flex items-center gap-3 font-semibold" onClick={onWatch}><span className="grid h-14 w-14 place-items-center rounded-full border bg-white shadow-lg"><Play size={20} fill="currentColor" /></span>Watch Video</button>
    </div>
    <ul className="mt-6 grid grid-cols-3 gap-2 text-[11px] font-semibold sm:flex sm:gap-8 sm:text-sm">{features.map(([Icon, a, b, c]) => <li key={a} className="flex flex-col items-start gap-2 sm:flex-row sm:items-center"><Icon className={'h-8 w-8 ' + c} /><span>{a}<br />{b}</span></li>)}</ul>
  </section>
}
