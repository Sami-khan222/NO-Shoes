import React from 'react'
const values = [['Our mission', 'Make everyday sneakers that feel light, look sharp and last.'], ['Our vision', 'To be a footwear name people reach for without thinking twice.'], ['Our values', 'Comfort first, honest pricing and design with a clear identity.']]
export default function About() {
  return <section id="about" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-16 sm:py-24">
    <h2 className="display text-3xl sm:text-4xl">About <span className="text-brand">us</span></h2>
    <p className="mt-4 max-w-2xl">NO SHOES is a sneaker brand built around one idea: step beyond limits. We design in black and orange for people who are always moving.</p>
    <div className="mt-8 grid gap-4 md:grid-cols-3">{values.map(([t, d]) => <article key={t} className="rounded-3xl bg-gray-100 p-6"><h3 className="sub text-xl">{t}</h3><p className="mt-2">{d}</p></article>)}</div>
  </section>
}
