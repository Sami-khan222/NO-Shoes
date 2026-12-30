import React from 'react'
import { api } from '../lib/api'
import Form from './Form'
export default function Contact() {
  return <section id="contact" className="mx-auto grid max-w-6xl scroll-mt-24 gap-8 px-5 py-16 md:grid-cols-2">
    <div><h2 className="display text-3xl sm:text-4xl">Contact <span className="text-brand">us</span></h2>
      <p className="mt-4">Questions about sizing or an order? Send us a message.</p>
      <p className="mt-4">hello@noshoes.example<br />+91 00000 00000<br />Mon to Sat, 10am to 6pm</p></div>
    <Form fields={['name', 'email', 'subject', 'message']} label="Send message" onSend={async v => { await api('/contact', v); return 'Message sent.' }} />
  </section>
}
