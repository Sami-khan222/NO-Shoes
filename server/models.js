import mongoose from 'mongoose'
const { Schema, model } = mongoose, id = ref => ({ type: Schema.Types.ObjectId, ref, required: true })
const s = { type: String, required: true, trim: true }, n = { type: Number, required: true, min: 0 }, t = { timestamps: true }
export const User = model('User', new Schema({ name: s, email: { ...s, unique: true, lowercase: true }, password: { ...s, select: false }, role: { type: String, enum: ['user', 'admin'], default: 'user' } }, t))
export const Product = model('Product', new Schema({ name: s, slug: { ...s, unique: true }, category: { ...s, index: true }, color: s, price: n, mrp: n, sizes: [Number], stock: n, sold: { type: Number, default: 0 } }, t))
export const Order = model('Order', new Schema({ user: id('User'), items: [{ product: id('Product'), name: String, size: Number, color: { type: String, enum: ['orange', 'green', 'purple'], default: 'orange' }, qty: Number, price: Number }], address: { name: s, phone: s, line: s, city: s, state: s, pin: s }, total: n, method: { type: String, enum: ['cod', 'razorpay'] }, paid: { type: Boolean, default: false }, razorpayOrderId: String, status: { type: String, enum: ['pending', 'placed', 'shipped', 'delivered', 'cancelled'], default: 'pending' } }, t))
export const Review = model('Review', new Schema({ user: id('User'), product: id('Product'), rating: { ...n, min: 1, max: 5 }, text: s }, t).index({ user: 1, product: 1 }, { unique: true }))
export const Message = model('ContactMessage', new Schema({ name: s, email: s, subject: s, message: s }, t))
export const Subscriber = model('NewsletterSubscriber', new Schema({ email: { ...s, unique: true, lowercase: true } }, t))
