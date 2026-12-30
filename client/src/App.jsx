import React, { useState } from 'react'
import ColorDots from './components/ColorDots'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import CartDrawer from './components/CartDrawer'
import Home from './pages/Home'
import Shop from './pages/Shop'
import Login from './pages/Login'
import Signup from './pages/Signup'
import Account from './pages/Account'
import Checkout from './pages/Checkout'
const routes = { '/shop': Shop, '/login': Login, '/signup': Signup, '/account': Account, '/checkout': Checkout }
export default function App() {
  const [cart, setCart] = useState(false), Page = routes[location.pathname]
  return <><Navbar onCart={() => setCart(true)} />
    {Page ? <main className="mx-auto min-h-screen max-w-6xl px-5 pb-16 pt-28"><Page /></main> : <main><Home onCart={() => setCart(true)} /></main>}
    <ColorDots /><Footer /><CartDrawer open={cart} onClose={() => setCart(false)} /></>
}
