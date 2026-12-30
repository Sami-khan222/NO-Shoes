import express from 'express'
import cors from 'cors'
import mongoose from 'mongoose'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import crypto from 'crypto'
import cookies from 'cookie-parser'
import rateLimit from 'express-rate-limit'
import Razorpay from 'razorpay'
import { User, Product, Order, Review, Message, Subscriber } from './models.js'

const { MONGO_URI, JWT_SECRET, RAZORPAY_KEY_ID: key_id, RAZORPAY_KEY_SECRET: key_secret } = process.env
if (!MONGO_URI || !JWT_SECRET) throw new Error('Set MONGO_URI and JWT_SECRET in server/.env')
const rzp = key_id && key_secret ? new Razorpay({ key_id, key_secret }) : null
const app = express()
const { CLIENT_URL } = process.env
const cookie = { httpOnly: true, sameSite: CLIENT_URL ? 'none' : 'lax', secure: !!CLIENT_URL || process.env.NODE_ENV === 'production' }
if (CLIENT_URL) {
  app.use(cors({ origin: CLIENT_URL, credentials: true }))
  // block writes coming from other websites
  app.use((req, res, next) => req.method !== 'GET' && req.headers.origin !== CLIENT_URL ? res.status(403).json({ message: 'Origin not allowed' }) : next())
}
app.use(express.json({ limit: '20kb' }), cookies())
const fail = (status, message) => { throw Object.assign(new Error(message), { status }) }

const auth = async (req, res, next) => {
  try { req.user = await User.findById(jwt.verify(req.cookies.token, JWT_SECRET).id) } catch {}
  req.user ? next() : res.status(401).json({ message: 'Please log in' })
}
const admin = (req, res, next) => req.user.role === 'admin' ? next() : res.status(403).json({ message: 'Admins only' })
const signIn = (res, u) => res.cookie('token', jwt.sign({ id: u.id }, JWT_SECRET, { expiresIn: '7d' }), { ...cookie, maxAge: 6048e5 }).json({ name: u.name, email: u.email, role: u.role })
const limit = rateLimit({ windowMs: 15 * 60e3, limit: 30 })

app.post('/api/auth/register', limit, async (req, res) => {
  const { name, email, password } = req.body
  if (typeof password !== 'string' || password.length < 8) fail(400, 'Password needs at least 8 characters')
  signIn(res, await User.create({ name, email, password: await bcrypt.hash(password, 12) }))
})
app.post('/api/auth/login', limit, async (req, res) => {
  const u = await User.findOne({ email: String(req.body.email).toLowerCase() }).select('+password')
  if (!u || !await bcrypt.compare(String(req.body.password), u.password)) fail(401, 'Wrong email or password')
  signIn(res, u)
})
app.post('/api/auth/logout', (req, res) => res.clearCookie('token', cookie).json({}))
app.get('/api/users/me', auth, (req, res) => res.json(req.user))

app.get('/api/products', async (req, res) => {
  const { q, category, color, size, max, sort, page = 1 } = req.query, f = {}
  if (q) f.name = { $regex: String(q).replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), $options: 'i' }
  if (category) f.category = String(category)
  if (color) f.color = String(color)
  if (size) f.sizes = Number(size)
  if (max) f.price = { $lte: Number(max) }
  const order = { low: { price: 1 }, high: { price: -1 }, popular: { sold: -1 } }[sort] || { createdAt: -1 }
  const p = Math.max(1, parseInt(page) || 1)
  const [items, total] = await Promise.all([Product.find(f).sort(order).skip((p - 1) * 8).limit(8), Product.countDocuments(f)])
  res.json({ items, pages: Math.ceil(total / 8) })
})
app.get('/api/reviews/:product', async (req, res) => res.json(await Review.find({ product: req.params.product }).populate('user', 'name')))
app.post('/api/reviews/:product', auth, async (req, res) => res.status(201).json(await Review.create({ user: req.user.id, product: req.params.product, rating: req.body.rating, text: req.body.text })))

app.post('/api/orders', auth, async (req, res) => {
  const { items, address, method } = req.body
  if (!Array.isArray(items) || !items.length || items.length > 20) fail(400, 'Cart is empty or too large')
  if (!/^\d{6}$/.test(address?.pin) || !/^\d{10}$/.test(address?.phone)) fail(400, 'Enter a 6-digit PIN and 10-digit phone')
  if (method === 'razorpay' && !rzp) fail(503, 'Online payment is not set up')
  const lines = await Promise.all(items.map(async i => {
    const p = await Product.findOne({ slug: String(i.slug) })
    if (!p || !p.sizes.includes(i.size) || !Number.isInteger(i.qty) || i.qty < 1 || i.qty > 10 || p.stock < i.qty) fail(400, 'An item is unavailable')
    return { product: p.id, name: p.name, size: i.size, color: i.color, qty: i.qty, price: p.price }
  }))
  const order = new Order({ user: req.user.id, items: lines, address, method, total: lines.reduce((a, l) => a + l.price * l.qty, 0) })
  await order.validate()
  if (method === 'razorpay') order.razorpayOrderId = (await rzp.orders.create({ amount: order.total * 100, currency: 'INR', receipt: order.id })).id
  else { order.status = 'placed'; await take(order) }
  await order.save()
  res.status(201).json({ order, key: key_id })
})
const take = o => Promise.all(o.items.map(i => Product.updateOne({ _id: i.product }, { $inc: { stock: -i.qty, sold: i.qty } })))
app.post('/api/payments/verify', auth, async (req, res) => {
  const { razorpay_order_id: oid, razorpay_payment_id: pid, razorpay_signature: sig } = req.body
  if (!rzp) fail(503, 'Online payment is not set up')
  const good = Buffer.from(crypto.createHmac('sha256', key_secret).update(`${oid}|${pid}`).digest('hex')), got = Buffer.from(String(sig))
  if (good.length !== got.length || !crypto.timingSafeEqual(good, got)) fail(400, 'Payment check failed')
  const o = await Order.findOneAndUpdate({ razorpayOrderId: String(oid), user: req.user.id, paid: false }, { paid: true, status: 'placed' }, { new: true })
  if (o) await take(o)
  res.json({ ok: true })
})
app.get('/api/orders', auth, async (req, res) => res.json(await Order.find({ user: req.user.id }).sort('-createdAt')))

app.post('/api/contact', limit, async (req, res) => { const { name, email, subject, message } = req.body; await Message.create({ name, email, subject, message }); res.status(201).json({}) })
app.post('/api/newsletter', limit, async (req, res) => { await Subscriber.create({ email: req.body.email }); res.status(201).json({}) })

const a = express.Router(); app.use('/api/admin', auth, admin, a)
a.get('/stats', async (req, res) => {
  const [sales] = await Order.aggregate([{ $match: { status: { $in: ['placed', 'shipped', 'delivered'] } } }, { $group: { _id: null, total: { $sum: '$total' }, orders: { $sum: 1 } } }])
  res.json({ ...sales, customers: await User.countDocuments({ role: 'user' }) })
})
a.get('/orders', async (req, res) => res.json(await Order.find().sort('-createdAt').limit(100)))
a.patch('/orders/:id', async (req, res) => res.json(await Order.findByIdAndUpdate(req.params.id, { status: req.body.status }, { new: true, runValidators: true })))
a.get('/customers', async (req, res) => res.json(await User.find({ role: 'user' }).limit(100)))
a.post('/products', async (req, res) => res.status(201).json(await Product.create(req.body)))
a.patch('/products/:id', async (req, res) => res.json(await Product.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true })))
a.delete('/products/:id', async (req, res) => { await Product.findByIdAndDelete(req.params.id); res.json({}) })

app.use((err, req, res, next) => {
  const status = err.status || (err.code === 11000 ? 409 : ['ValidationError', 'CastError'].includes(err.name) ? 400 : 500)
  if (status === 500) console.error(err)
  res.status(status).json({ message: err.code === 11000 ? 'Already exists' : status === 500 ? 'Something went wrong' : err.message })
})
await mongoose.connect(MONGO_URI)
app.listen(4000, () => console.log('API on :4000'))
