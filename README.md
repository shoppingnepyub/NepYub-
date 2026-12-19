# NepYub Shopping

Nepal's online marketplace — a Next.js (App Router) + TypeScript + Tailwind CSS
storefront with a customer dashboard, admin panel, and seller panel scaffold,
built on Firebase (Authentication, Firestore, Storage).

This is a **project scaffold**: the customer-facing storefront (home, product,
cart, checkout, search, auth pages) runs out of the box on mock data. The
admin and seller panels are wired up with real layouts, tables, and forms but
use mock data too, and the Firebase/payment-gateway integration points are
clearly marked with `TODO` comments — you'll need your own Firebase project
and merchant accounts to make them live.

## What's included

- Homepage: hero banner, category menu, flash sale with live countdown,
  today's deals, featured/trending/new/best-seller/recommended rails,
  popular brands, customer reviews
- Product page: image gallery with zoom, video slot, description, specs,
  reviews, Q&A, similar products, stock/delivery/seller info, buy now / add
  to cart / wishlist / share
- Cart: quantity update, remove, coupon code, shipping, total
- Checkout: Nepal address form (province/district/municipality/ward),
  Cash on Delivery / eSewa / Khalti / Fonepay / Bank Transfer selection
- Auth: email/password, Google, and Nepali mobile OTP (Firebase Phone Auth),
  forgot password
- Customer dashboard: orders (with cancel), tracking status, wishlist,
  addresses, notifications, reviews, profile + change password
- Admin panel: dashboard analytics, product/category/order/customer/coupon/
  banner/review/notification management, reports, settings
- Seller panel: products, orders, earnings, store profile
- Firestore & Storage security rules (`firestore.rules`, `storage.rules`)
- API routes for products and orders using Firebase Admin, with Zod
  validation on the orders endpoint

## Tech stack

Next.js 14 (App Router) · React 18 · TypeScript · Tailwind CSS · Firebase
(Auth, Firestore, Storage) · Zod · lucide-react

## Getting started

```bash
npm install
cp .env.local.example .env.local   # then fill in your Firebase keys — see below
npm run dev
```

Open http://localhost:3000. Without Firebase keys, the storefront still works
fully (it runs on the sample data in `src/lib/mock-data.ts`); auth and any
Firestore-backed API calls will show a "Firebase isn't configured" message
until you complete the setup below.

## Firebase setup

You don't have a Firebase project yet — here's how to create one and get the
values `.env.local` needs.

1. **Create the project.** Go to https://console.firebase.google.com →
   "Add project" → name it (e.g. `nepyub-shopping`) → follow the prompts
   (Google Analytics is optional).
2. **Register a Web app.** In the project's Overview page, click the `</>`
   icon → register an app (nickname doesn't matter) → Firebase shows you a
   `firebaseConfig` object. Copy each value into the matching
   `NEXT_PUBLIC_FIREBASE_*` variable in `.env.local`.
3. **Enable Authentication methods.** Authentication → Sign-in method → enable:
   - Email/Password
   - Google
   - Phone (for Nepali mobile OTP sign-in — you'll also want to add your
     test numbers under "Phone numbers for testing" while developing, since
     real SMS costs apply per verification)
4. **Create a Firestore database.** Firestore Database → Create database →
   start in production mode → pick a region close to Nepal (e.g.
   `asia-south1`). Then deploy the included rules:
   ```bash
   npm install -g firebase-tools
   firebase login
   firebase use --add        # select your project
   firebase deploy --only firestore:rules,firestore:indexes,storage
   ```
5. **Enable Storage** (Storage → Get started) for product images, review
   photos, and avatars. The `storage.rules` file in this repo is deployed by
   the same command above.
6. **Seed sample data (optional).** Once your Admin SDK credentials (next
   step) are in `.env.local`, run:
   ```bash
   npm run seed
   ```
   This upserts the sample products and categories from
   `src/lib/mock-data.ts` into Firestore, so `/products` and `/categories`
   aren't empty while you build out the rest of the app. Safe to re-run.
7. **Generate an Admin SDK service account** (needed for the API routes under
   `src/app/api/**`, which use `firebase-admin`): Project Settings → Service
   Accounts → "Generate new private key". Open the downloaded JSON and copy:
   - `project_id` → `FIREBASE_ADMIN_PROJECT_ID`
   - `client_email` → `FIREBASE_ADMIN_CLIENT_EMAIL`
   - `private_key` → `FIREBASE_ADMIN_PRIVATE_KEY` (keep the `\n` sequences
     literally, wrapped in quotes, exactly as in `.env.local.example`)

   **Never commit this JSON file or paste its contents anywhere public** —
   it grants full admin access to your Firebase project.

## Admin panel security

`ADMIN_EMAIL` / `ADMIN_PASSWORD` in `.env.local` are **development bootstrap
placeholders only** (used by `src/app/api/admin/login/route.ts` to let you
into the admin panel before any real admin account exists). They are not a
production auth mechanism. Before deploying:

1. Create a real user for yourself via the normal sign-up flow or the
   Firebase Console.
2. Set a custom claim on that user using the Admin SDK:
   ```js
   await adminAuth().setCustomUserClaims(uid, { role: "admin" });
   ```
3. Replace the admin login route to verify a Firebase ID token and check
   `decodedToken.role === "admin"`, then set a secure session cookie.
4. Remove or rotate `ADMIN_EMAIL` / `ADMIN_PASSWORD` once real admin auth is
   in place.

The same pattern (custom claim + matching check in `firestore.rules`) applies
to sellers — see the `isSeller()` rule helper in `firestore.rules`.

## Payment gateways

The checkout UI supports Cash on Delivery, eSewa, Khalti, Fonepay, and Bank
Transfer. Only Cash on Delivery works end-to-end without extra setup. To go
live with the others, you'll need merchant accounts:

- **eSewa**: https://developer.esewa.com.np — merchant ID + secret key
- **Khalti**: https://docs.khalti.com — public + secret key
- **Fonepay**: apply via your bank/Fonepay directly for a merchant code

Add the resulting keys to `.env.local`, then extend
`src/app/api/orders/route.ts` to call each gateway's initiate-payment API and
redirect the user, confirming payment only from the gateway's server-side
callback/webhook — never from a client-side "success" message.

Stripe is included as a dependency for future international-card support but
isn't wired into checkout.

## Firestore schema

```
/users/{uid}
  fullName, email, mobile, photoUrl, role ("customer"|"admin"|"seller"),
  addresses: Address[], wishlist: string[], createdAt

/products/{productId}
  slug, title, brand, category, price, originalPrice, currency, stock,
  images: {url, alt}[], videoUrl, description, specifications: {[k]: string},
  rating, reviewCount, sellerId, sellerName, deliveryEstimateDays,
  tags: string[], flashSaleEndsAt
  /questions/{questionId}
    question, answer, userId, createdAt

/orders/{orderId}
  userId, items: CartItem[], subtotal, shippingCost, discount, total,
  status ("pending"|"confirmed"|"packed"|"shipped"|"out_for_delivery"|
          "delivered"|"cancelled"),
  paymentMethod, shippingAddress: Address, createdAt, updatedAt

/categories/{categoryId}
  name, slug, icon

/coupons/{couponId}
  code, discountPercent, expiresAt, active

/reviews/{reviewId}
  productId, userId, userName, rating, comment, images: string[], createdAt

/sellers/{sellerId}
  storeName, ownerName, mobile, email, approved, rating

/banners/{bannerId}
  title, imageUrl, placement, active, linkUrl
```

Full TypeScript types matching this schema are in `src/lib/types.ts`.
Sample product/category data (used until Firestore is connected) lives in
`src/lib/mock-data.ts` — its shape mirrors the schema above, so swapping mock
functions for real Firestore queries is a drop-in change once your database
is seeded.

## Project structure

```
src/
  app/                  Routes (App Router) — see below
    products/[id]/      Product detail page
    cart/, checkout/
    auth/login|register|forgot-password/(+ login/phone)
    dashboard/           Customer account area
    admin/               Admin panel (dashboard, products, orders, ...)
    seller/              Seller panel (dashboard, products, orders, ...)
    api/products/, api/orders/, api/admin/login/
  components/
    layout/    Navbar, Footer
    home/      Hero, FlashSale, ProductRail, CategoryMenu, brands/reviews
    product/   ImageGallery, ProductActions, ProductReviews, ProductQA
    cart/      CartItemRow
    admin/     StatCard, DataTable
    ui/        Button, Badge, OrderStatusPill
  context/     CartContext (localStorage-backed), AuthContext (Firebase)
  lib/         firebase.ts, firebase-admin.ts, types.ts, mock-data.ts,
               utils.ts, nepal-locations.ts
```

## Deploying to Vercel

1. Push this project to a GitHub/GitLab/Bitbucket repo.
2. In Vercel: New Project → import the repo → framework preset "Next.js"
   (auto-detected).
3. Add every variable from `.env.local` under Project Settings →
   Environment Variables (both `NEXT_PUBLIC_*` and the server-only ones).
   `FIREBASE_ADMIN_PRIVATE_KEY` needs its `\n` sequences preserved — paste it
   exactly as it appears in your `.env.local`.
4. Deploy. Vercel builds with `next build` and serves the API routes as
   serverless functions automatically.
5. In the Firebase Console, add your Vercel domain (and any custom domain)
   under Authentication → Settings → Authorized domains, or Google/Phone
   sign-in will fail on the deployed site.

## What to build next

This scaffold intentionally stops short of a few things that need your own
accounts/credentials to be meaningful:

- Wiring `src/lib/mock-data.ts` reads over to real Firestore queries
- Finishing the eSewa/Khalti/Fonepay redirect + webhook flow in
  `src/app/api/orders/route.ts`
- Enforcing the admin/seller role checks described above (custom claims +
  a server-side guard in `admin/layout.tsx` and `seller/layout.tsx`)
- Image/video upload flows for sellers adding products (Firebase Storage)
- Push notifications via Firebase Cloud Messaging for the admin
  "Notifications" panel
