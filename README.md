# MOTORA Commerce

A custom automotive accessories storefront and commerce foundation built with Next.js App Router, TypeScript, PostgreSQL and Prisma.

## Local development (macOS without Docker)

1. Install Node.js 20.9+ and PostgreSQL (Postgres.app works on macOS).
2. Start the local PostgreSQL server.
3. Create a database named `motora` and make sure your macOS PostgreSQL role can access it.
4. Copy `.env.example` to `.env` and set `DATABASE_URL`, for example:
   `postgresql://YOUR_MAC_USERNAME@localhost:5432/motora?schema=public`
5. Install dependencies: `npm install`.
6. Generate Prisma Client: `npm run db:generate`.
7. Apply migrations: `npm run db:migrate -- --name init`.
8. Start: `npm run dev`.
9. Open `http://localhost:3000` and `http://localhost:3000/admin`.

## Current storefront foundation

- Responsive MOTORA storefront with category mega-navigation.
- Homepage sections for vehicle discovery, categories, featured products, service promises and brand story.
- Product collection, category landing, product detail, account, cart and customer information page foundations.
- Automotive product and category demo catalogue, including floor mats, trunk liners, car covers and cabin accessories.
- Distinct warm-stone, forest and copper design direction.

## Important launch limitations

This is an evolving foundation, not a production-ready commerce system yet. Catalogue products, prices, fitments and dashboard metrics are sample/demo content. Some category/product imagery is illustrative third-party reference imagery and must be replaced with MOTORA-owned or properly licensed supplier photographs before commercial launch. Do not accept real customer orders until the cart/checkout, payment or COD workflow, inventory, shipping, customer accounts, admin authentication/authorization, CRUD APIs, media storage, policy wording, privacy/security controls and operational settings are implemented and tested.

The admin dashboard is currently a visual prototype and is not yet a live authenticated management system. The customer cart and account routes are also presentation foundations only.

## Architecture

- Next.js: storefront, server routes and admin in one application.
- PostgreSQL: local Postgres.app for development; separate PostgreSQL service on Coolify for deployment.
- Prisma: relational catalogue, vehicle fitments, products, orders, customers, CMS, media, reviews and coupons.
- No Supabase dependency.

## Coolify deployment

Deploy the Next.js application with a separate persistent PostgreSQL service. Configure `DATABASE_URL` and a strong `AUTH_SECRET`. Run `npm run db:deploy` as a release step. Use persistent S3-compatible object storage for product uploads rather than ephemeral application disk.
