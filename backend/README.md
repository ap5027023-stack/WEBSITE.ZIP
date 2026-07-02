# Bibliotheca — Backend

Backend for **Bibliotheca**, a books & premium-stationery e-commerce storefront (Next.js/React + React Router frontend already built). This repo currently contains **architecture scaffolding only** — no business logic, no routes, no controllers. That is intentional (Phase 1). Phase 2 will implement the API surface described below.

Stack: **Node.js · Express · PostgreSQL · Prisma · JWT · bcrypt · dotenv · express-validator** (TypeScript).

---

## 1. Frontend Analysis Summary

### Pages found
| Page | Route | Purpose |
|---|---|---|
| `HomePage` | `/` | Hero, categories, flash sales, bundles, testimonials, featured authors |
| `ProductListingPage` | `/products` | Browse/search/filter/sort products by category, price, rating, stock |
| `ProductDetailPage` | `/products/:id` | Product detail, image gallery, add to cart/wishlist, reviews & Q&A |
| `CheckoutPage` | `/checkout` | Multi-step checkout: address → payment → review → place order |
| `OrderSuccessPage` | `/order-success` | Order confirmation screen |
| `UserDashboard` | `/dashboard` | Account overview, orders, wishlist, addresses, rewards, settings |

### Components found
`Header` (nav, mega-menu, live search, cart/wishlist/account icons), `Footer`, `CartDrawer`, `ProductCard`, `Layout`, `ImageWithFallback`, plus a full `shadcn/ui` primitive library (dialog, form, table, tabs, etc.) used across pages.

### Forms found
- **Checkout — Contact & Delivery**: name, email, phone, address, city, state, pincode, shipping method, gift-wrap toggle + gift note.
- **Checkout — Payment**: method selector (UPI / Card / NetBanking / COD), UPI ID field, card fields (number, expiry, CVV, name).
- **Checkout — Coupon**: coupon code input + apply.
- **Header — Search**: live product search-as-you-type.
- **Product Listing — Filters**: category, rating, price range, in-stock, "search within results", sort.
- **Dashboard — Address**: add/edit saved address (label, name, address, phone, default flag) — UI present, not yet wired.
- Implied but **not yet built in frontend**: Login / Register / Forgot-password forms (dashboard assumes an already-authenticated user), Product review submission form, Admin product/order management forms.

### Entities identified
`User`, `Address`, `Product`, `Category`, `Review`, `Wishlist`, `Cart` / `CartItem`, `Order` / `OrderItem`, `Coupon`, `Bundle`, `RewardPoints` (points ledger), `Author`, `Notification`, `ReturnRequest`.

### CRUD operations identified
- **Products**: list/search/filter (R), get by id (R), create/update/delete (C/U/D — admin).
- **Categories**: list (R), create/update/delete (C/U/D — admin).
- **Cart**: get (R), add item (C), update quantity (U), remove item (D).
- **Wishlist**: get (R), toggle add/remove (C/D).
- **Addresses**: list (R), create (C), update (U), delete (D), set default (U).
- **Orders**: create from cart (C), list user's orders (R), get order detail (R), cancel (U), admin: update status (U).
- **Reviews**: list by product (R), create (C), mark helpful (U), admin: delete (D).
- **Coupons**: validate/apply (R), admin: create/update/delete (C/U/D).
- **Users**: register (C), get profile (R), update profile (U), deactivate (D — admin).
- **Rewards**: get balance/history (R), redeem (U).

### Authentication requirements
- Register (email + password), Login (JWT access + refresh token), Logout, Get current user (`/me`), Password reset flow, `bcrypt` password hashing, route-protection middleware, role-based access (`USER` vs `ADMIN`).

### Admin features (implied, not yet in frontend UI)
Product CRUD, category CRUD, order management (status updates), coupon management, review moderation, user management — needed to populate the storefront and dashboard the frontend already renders.

### Dashboard features
Profile overview, order history + status + invoice download, wishlist, saved addresses, rewards/points ledger + redemption, notifications, returns/refunds, account settings, referral code.

### Upload requirements
Product images (multiple per product), category images, user avatar upload — `multer` handling with type/size validation, stored under `uploads/` and served statically (swap for S3-compatible storage later if needed).

---

## 2. Planned Folder Structure

```
backend/
├── src/
│   ├── config/         # env loader, Prisma client instance, multer config, logger config
│   ├── controllers/    # request handlers (auth, users, products, categories, cart,
│   │                   #   wishlist, orders, addresses, reviews, coupons, rewards, admin, uploads)
│   ├── routes/         # express.Router() per resource, mounted in app.ts
│   ├── services/       # business logic, isolated from Express req/res
│   ├── middlewares/    # authenticate, authorize (roles), errorHandler, notFound, upload (multer)
│   ├── validators/     # express-validator chains per route
│   ├── utils/          # jwt helpers, password hashing, response formatter, async handler, pagination
│   ├── types/          # shared TS types/interfaces, express Request augmentation
│   ├── app.ts          # Express app + global middleware (done — scaffold only)
│   └── server.ts       # process entry point (done — scaffold only)
├── prisma/
│   ├── schema.prisma   # datasource/generator only for now — models added in Phase 2
│   └── seed.ts         # placeholder
├── uploads/
│   ├── products/
│   ├── avatars/
│   └── misc/
├── logs/
├── package.json
├── tsconfig.json
├── .env.example
├── .gitignore
└── README.md
```

## 3. Setup (once Phase 2 logic is added)

```bash
cd backend
npm install
cp .env.example .env      # fill in DATABASE_URL, JWT secrets, etc.
npm run prisma:migrate
npm run dev
```

## 4. Status

- [x] Frontend analysis complete
- [x] Backend project architecture created
- [ ] Prisma schema (models) — next phase
- [ ] Auth (JWT + bcrypt) — next phase
- [ ] Resource APIs (products, cart, orders, etc.) — next phase
- [ ] Admin APIs — next phase
- [ ] File upload endpoints — next phase

**No business logic or API endpoints have been implemented yet, per scope for this task.**
