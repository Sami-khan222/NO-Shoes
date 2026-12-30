import { useTheme } from '../lib/theme'
import React, { useEffect, useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Hero from '../components/Hero'
import ProductCard, { product } from '../components/ProductCard'
import About from '../components/About'
import Contact from '../components/Contact'
import { inr } from '../lib/api'
gsap.registerPlugin(ScrollTrigger)
const desktop = '(min-width:900px) and (prefers-reduced-motion:no-preference)'
export default function Home({ onCart }) {
  const { theme, label, shoe, logo, bg } = useTheme()
  const root = useRef()
  useLayoutEffect(() => {
    const mm = gsap.matchMedia(root)
    mm.add(desktop, () => {
      const $ = s => root.current.querySelector(s), shoe = $('.shoe'), slot = $('.slot'), stage = $('.stage')
      const to = x => { const s = slot.getBoundingClientRect(), p = stage.getBoundingClientRect()
        return x ? s.left - p.left + s.width / 2 - shoe.offsetLeft - shoe.offsetWidth / 2 : s.top - p.top + s.height / 2 - shoe.offsetTop - shoe.offsetHeight / 2 }
      gsap.set(['.info', '.card', '.slot img'], { autoAlpha: 0 })
      gsap.timeline({ scrollTrigger: { trigger: '.story', start: 'top top', end: 'bottom bottom', scrub: 1, invalidateOnRefresh: true } })
        .to('.intro', { autoAlpha: 0, x: -80 })
        .to('.bg', { scale: 1.2, opacity: 0.35 }, '<')
        .to(shoe, { x: () => innerWidth / 2 - shoe.offsetLeft - shoe.offsetWidth / 2, rotationY: 28, rotation: 8, transformPerspective: 1200 }, '<')
        .to(shoe, { rotationY: 0, rotation: 19, scale: 0.8, y: 40 })
        .to('.info', { autoAlpha: 1 }, '<')
        .to('.info', { autoAlpha: 0 }, '+=0.4')
        .to('.card', { autoAlpha: 1 })
        .to(shoe, { x: () => to(true), y: () => to(false), rotation: 0, scale: () => slot.offsetWidth / shoe.offsetWidth, duration: 1 }, '<')
        .to('.slot img', { autoAlpha: 1, duration: 0.1 })
        .to(shoe, { autoAlpha: 0, duration: 0.1 }, '<')
    })
    mm.add('(max-width:899px) and (prefers-reduced-motion:no-preference)', () => {
      const $ = s => root.current.querySelector(s), shoe = $('.shoe'), slot = $('.slot'), stage = $('.stage')
      const centre = el => { let x = el.offsetWidth / 2, y = el.offsetHeight / 2; for (let n = el; n && n !== stage; n = n.offsetParent) { x += n.offsetLeft; y += n.offsetTop } return { x, y } }
      gsap.set('.slot img', { autoAlpha: 0 })
      gsap.timeline({ scrollTrigger: { trigger: stage, start: 'top top', endTrigger: slot, end: 'center 55%', scrub: 0.6, invalidateOnRefresh: true } })
        .to(shoe, { x: () => (centre(slot).x - centre(shoe).x) / 2, y: () => (centre(slot).y - centre(shoe).y) / 2, rotationY: 25, rotation: 16, transformPerspective: 900 })
        .to(shoe, { x: () => centre(slot).x - centre(shoe).x, y: () => centre(slot).y - centre(shoe).y, rotationY: 0, rotation: 0, scale: () => slot.offsetWidth / shoe.offsetWidth })
        .to('.slot img', { autoAlpha: 1, duration: 0.05 })
        .to(shoe, { autoAlpha: 0, duration: 0.05 }, '<')
    })
    return () => mm.revert()
  }, [])
  useEffect(() => { if (location.hash) setTimeout(() => document.querySelector(location.hash)?.scrollIntoView(), 100) }, [])
  const watch = () => matchMedia(desktop).matches ? scrollTo({ top: root.current.querySelector('.story').offsetHeight - innerHeight }) : root.current.querySelector('.card').scrollIntoView({ block: 'center' })
  return <div ref={root}>
    <div className="story"><div className="stage">
      <Hero onWatch={watch} />
      <div className="scene">
        <div className="bgwrap"><img src={bg} alt="" className="bg" /></div>
        <div className="shoe"><img src={shoe} alt={product.name} className="float w-full drop-shadow-2xl" /></div>
      </div>
      <div className="info"><h2 className="display text-4xl">{product.name}</h2><p className="mt-2 text-lg"><b className="text-brand">{inr(product.price)}</b>, {label}, UK 6 to 11</p></div>
      <ProductCard onCart={onCart} />
    </div></div>
    <About /><Contact />
  </div>
}
