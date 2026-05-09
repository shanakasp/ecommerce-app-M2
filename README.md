# Ecommerce App — Full-Stack Large Website

Modern full-stack ecommerce: **React (Vite + Tailwind)** frontend and **Node.js (Express, ES modules)** backend with **MongoDB**. Built as a large, multi-page site with strong APIs and a strong design.

## Stack

- **Frontend:** React 18, Vite, Tailwind CSS, React Router
- **Backend:** Node.js, Express, **TypeScript** (ES module `import` syntax), JWT auth, express-validator
- **Database:** MongoDB (Mongoose)

## Features

- **Auth:** Register, login, profile, protected routes
- **Shop:** Products (paginated, filter by category, search, sort), categories, product detail with related products
- **Cart & checkout:** Cart (persisted in localStorage), checkout, order confirmation
- **User account:** Profile, order history, saved addresses
- **Wishlist:** Add/remove products (logged-in users)
- **Reviews:** Product reviews (rating + comment, one per user per product)
- **Content pages:** About, Contact, FAQ, Privacy, Terms, Shipping (from DB)
- **SEO-friendly:** Search page, category pages, 404

## Quick start

### 1. MongoDB

Ensure MongoDB is running locally (e.g. `mongod` or Docker):

```bash
docker run -d -p 27017:27017 --name mongo mongo:latest
```

### 2. Backend

```bash
cd ecommerce-app/server
cp .env.example .env
# Set JWT_SECRET in .env for production
npm install
npm run dev
```

Server runs at **http://localhost:5000**.

#### Seed database (recommended)

```bash
cd server
node scripts/seed.js
```

Adds categories, sample products, and content pages (about, contact, faq, privacy, terms, shipping).

### 3. Frontend

```bash
cd ecommerce-app/client
npm install
npm run dev
```

App runs at **http://localhost:3000** and proxies `/api` to the backend.

## Scripts

| Location   | Command                | Description                    |
|-----------|------------------------|--------------------------------|
| `server/` | `npm run dev`          | Start API with tsx watch (TypeScript) |
| `server/` | `npm run build`        | Compile TypeScript to `dist/`         |
| `server/` | `npm start`            | Start API (run `npm run build` first) |
| `server/` | `npm run seed`         | Seed DB (tsx scripts/seed.ts)         |
| `client/` | `npm run dev`          | Vite dev server                |
| `client/` | `npm run build`        | Production build               |
| `client/` | `npm run preview`      | Preview production build       |

## API Reference

### Health
- `GET /api/health` — Health check

### Auth
- `POST /api/auth/register` — Register (body: name, email, password)
- `POST /api/auth/login` — Login (body: email, password)
- `GET /api/auth/me` — Current user (Bearer token)
- `PUT /api/auth/profile` — Update profile (Bearer token)

### Products
- `GET /api/products` — List products (query: `page`, `limit`, `sort`, `category`, `featured`, `search`)
- `GET /api/products/featured` — Featured products (`?limit=8`)
- `GET /api/products/related/:slug` — Related products
- `GET /api/products/:slug` — Product by slug
- `POST /api/products` — Create product

### Categories
- `GET /api/categories` — List categories
- `POST /api/categories` — Create category

### Orders
- `POST /api/orders` — Create order (optional Bearer; links to user if present)
- `GET /api/orders/my` — My orders (Bearer token, query: `page`, `limit`)
- `GET /api/orders/:orderId` — Get order by ID (optional auth)

### Reviews
- `GET /api/reviews/product/:productId` — Reviews for product
- `POST /api/reviews/product/:productId` — Create review (Bearer token, body: rating, comment)

### Content
- `GET /api/content` — List content pages (slug, title)
- `GET /api/content/:slug` — Get page by slug

### User (all require Bearer token)
- `GET /api/users/wishlist` — Wishlist
- `POST /api/users/wishlist/:productId` — Toggle wishlist
- `DELETE /api/users/wishlist/:productId` — Remove from wishlist
- `POST /api/users/addresses` — Add address
- `PUT /api/users/addresses/:addressId` — Update address
- `DELETE /api/users/addresses/:addressId` — Delete address

## Project structure

```
ecommerce-app/
├── client/
│   ├── src/
│   │   ├── api/           # API client (auth, products, orders, reviews, content, wishlist)
│   │   ├── components/    # Layout, Header, Footer, ProductCard, ProtectedRoute
│   │   ├── context/       # CartContext, AuthContext
│   │   └── pages/         # Home, Products, ProductDetail, Cart, Checkout, OrderConfirmation,
│   │                      # Login, Register, Account (Profile, OrderHistory, Addresses),
│   │                      # Wishlist, Search, Category, ContentPage, NotFound
│   └── ...
├── server/
│   ├── config/           # DB connection
│   ├── controllers/      # auth, product, category, order, review, content, user
│   ├── middleware/       # auth (protect, optionalAuth), errorHandler
│   ├── models/           # User, Category, Product, Order, Review, Content
│   ├── routes/
│   └── scripts/seed.js
└── README.md
```

## Environment

**Server (`.env`):**

- `PORT` — API port (default: 5000)
- `MONGODB_URI` — MongoDB connection string
- `JWT_SECRET` — Secret for JWT (required in production)
- `JWT_EXPIRE` — Token expiry (default: 7d)

Frontend uses Vite proxy: `/api` → `http://localhost:5000` in development.
