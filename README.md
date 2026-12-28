# MOTORA Commerce

A custom automotive accessories commerce platform built with Next.js App Router, TypeScript and PostgreSQL/Prisma. Working brand: **MOTORA** (placeholder).

## Local setup
1. Install Node.js 20.9+ and Docker Desktop.
2. Copy `.env.example` to `.env` and change the secrets.
3. Start PostgreSQL: `docker compose up -d`.
4. Install dependencies: `npm install`.
5. Generate Prisma client: `npm run db:generate`.
6. Create schema: `npm run db:migrate -- --name init`.
7. Start: `npm run dev`.
8. Open http://localhost:3000 and http://localhost:3000/admin.

## Architecture
- Next.js: storefront, server routes and admin in one application.
- PostgreSQL: portable local Docker database, later a Coolify PostgreSQL service.
- Prisma: relational catalogue, vehicle fitments, products, orders, customers, CMS, media, reviews and coupons.
- No Supabase dependency.

## Current status
This is the first visual foundation and initial relational schema. Catalogue content and dashboard metrics are demonstration data. The admin dashboard is a UI prototype, not yet authenticated or connected to live CRUD operations. Do not use for real orders or customer data until auth, APIs, validation, secure media uploads, checkout and security hardening are complete.

## Planned modules
Editable brand/theme/navigation/homepage; product/category/vehicle fitment management; inventory and bulk import/export; orders, COD, shipping and discounts; CMS pages, FAQs, policies, blog, reviews and enquiries; role-based admin, audit logs and analytics.

## Coolify
Deploy the Next.js app with a separate PostgreSQL service. Configure `DATABASE_URL` and `AUTH_SECRET`. Run `npm run db:deploy` as a release step. Use persistent S3-compatible object storage for uploaded media rather than ephemeral app disk.
