import React from 'react'
import { api } from '../lib/api'
import Form from '../components/Form'
export default function Login({ signup }) {
  return <div className="mx-auto flex max-w-md flex-col items-center">
    <h1 className="display text-3xl sm:text-4xl">{signup ? 'Sign up' : 'Log in'}</h1>
    <Form fields={signup ? ['name', 'email', 'password'] : ['email', 'password']} label={signup ? 'Create account' : 'Log in'}
      onSend={async v => { await api(signup ? '/auth/register' : '/auth/login', v); location.href = '/account' }} />
    <a className="underline" href={signup ? '/login' : '/signup'}>{signup ? 'I already have an account' : 'Create an account'}</a>
  </div>
}
