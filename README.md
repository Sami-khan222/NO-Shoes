# NO SHOES
1. MongoDB Atlas: create a free cluster and database user, allow your IP, copy the connection string.
2. `cd server && npm install && cp .env.example .env` (fill it; Razorpay test keys are optional), then `npm run seed && npm run dev`.
3. `cd client && npm install && npm run dev`.

Admin: register, then set that user's `role` to `admin` in Atlas.

## API (/api)
- auth: POST register, login, logout; GET users/me
- GET products (q, category, color, size, max, sort, page)
- reviews/:productId: GET, POST
- orders: GET, POST; POST payments/verify
- POST contact, newsletter
- admin: GET stats, orders, customers; PATCH orders/:id; POST/PATCH/DELETE products

## Not built
Admin screens and charts, product detail page, image uploads, database cart, address book, extra homepage sections, About page, GLB 3D model.
