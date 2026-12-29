# Demo E-Commerce Backend

Node.js + Express + MongoDB (Mongoose) backend with Authentication, Email Verification, Profile Management, 6 Categories, Products, Cart, and Orders.

## Setup

1. Copy `.env.example` to `.env` and update `MONGO_URI` and `JWT_SECRET` (plus SMTP credentials if you want real emails; otherwise verification URLs are printed to the server console).
2. Install dependencies:
   ```bash
   npm install
   ```
3. Seed the 6 categories & sample products:
   ```bash
   npm run seed
   ```
4. Start the server:
   ```bash
   npm run dev
   ```

## API Endpoints

### Auth (`/api/auth`)
- `POST /api/auth/register` — Register (`name`, `email`, `password`, optional `phone`)
- `GET /api/auth/verify-email/:token` or `POST /api/auth/verify-email` — Verify email
- `POST /api/auth/resend-verification` — Resend verification email (`email`)
- `POST /api/auth/login` — Login (`email`, `password`) -> returns JWT `token`

### Profile (`/api/profile`) — Requires `Authorization: Bearer <token>`
- `GET /api/profile` — Get logged-in user profile
- `PUT /api/profile` — Update `name`, `phone`, `avatar`, `address`
- `PUT /api/profile/change-password` — Update password (`currentPassword`, `newPassword`)

### Categories (`/api/categories`)
- `GET /api/categories` — Fetch all 6 active categories
- `GET /api/categories/:slug` — Fetch category details + products

### Products (`/api/products`)
- `GET /api/products` — Supports `?category=slug`, `?search=...`, `?featured=true`, `?page=1&limit=12`
- `GET /api/products/:id` — Single product details

### Cart (`/api/cart`) & Orders (`/api/orders`) — Requires `Authorization: Bearer <token>`
- `GET /api/cart`, `POST /api/cart/add`, `PUT /api/cart/update`, `DELETE /api/cart/remove/:productId`
- `POST /api/orders`, `GET /api/orders/my-orders`, `GET /api/orders/:id`
"# Ecommerce-Backend" 
