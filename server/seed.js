import mongoose from 'mongoose'
import { Product } from './models.js'
await mongoose.connect(process.env.MONGO_URI)
const rows = [['Apex Runner', 'apex-runner', 'Running', 4999], ['Court Force', 'court-force', 'Sports', 4499], ['Street Ease', 'street-ease', 'Casual', 3499], ['Metro Glide', 'metro-glide', 'Lifestyle', 3999], ['Lift Core', 'lift-core', 'Training', 4299]]
for (const [name, slug, category, price] of rows) await Product.updateOne({ slug }, { name: 'NO SHOES ' + name, slug, category, color: 'Black / Orange', price, mrp: price + 2000, sizes: [6, 7, 8, 9, 10, 11], stock: 25 }, { upsert: true })
await mongoose.disconnect()
