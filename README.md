# MOTORA — Drive in comfort

MOTORA is an original automotive accessories storefront and commerce platform. It is designed around vehicle-fit floor mats, trunk liners, car covers and practical cabin accessories.

## Stack
- Next.js 15 App Router, React 19 and TypeScript
- PostgreSQL with Prisma ORM 6
- Signed admin sessions, server-side CRUD API routes and activity log
- Responsive storefront, vehicle catalogue, product collections and customer information pages

## Local setup (macOS without Docker)
1. Use Node.js 20.9 or newer.
2. Install and start PostgreSQL locally. On macOS, Postgres.app is supported; Docker is not required.
3. Create a PostgreSQL database named `motora`.
4. Copy `.env.example` to `.env`. Set your PostgreSQL username, a unique `ADMIN_PASSWORD`, and a random `AUTH_SECRET` of at least 32 characters.
5. Install dependencies: `npm install`.
6. Generate Prisma Client: `npm run db:generate`.
7. Create the initial migration: `npm run db:migrate -- --name init`.
8. Seed the administrator, categories, sample products and vehicle catalogue: `npm run db:seed`.
9. Start the app: `npm run dev`.
10. Open `http://localhost:3000`. Admin sign-in: `http://localhost:3000/admin/login`.

## Admin modules
The protected admin workspace includes products, product images, variants, vehicle fitments, categories, brands, vehicle makes/models/years, collections, collection membership, orders, customers, pages and policies, blog posts, FAQs, testimonials, media records, discount codes, product reviews, enquiries, homepage sections, navigation and store settings.

## Important launch boundaries
- Product prices, stock and fitments in the starter catalogue are demonstration data. Verify all business data before launch.
- The current product photography uses external reference image URLs for layout development. Replace these with MOTORA-owned or properly licensed supplier photographs and store them in persistent object storage before commercial launch.
- The admin media module currently manages hosted asset records; a real upload provider such as S3-compatible storage or Cloudinary must be configured for uploads.
- The product detail and cart screens are still being connected to a persistent cart and final checkout workflow. Do not accept live orders until order creation, COD/payment flow, shipping, inventory, customer accounts and email notifications have been tested end to end.
- Shipping rates, tax settings, returns and legal policies require approval for the actual business.
- Add API rate limiting, automated database backups, transactional email, image storage permissions and a production security review before accepting real customer orders.

## Production deployment
Use a dedicated PostgreSQL database and deploy the app to Vercel or another Node host. Configure `DATABASE_URL`, `ADMIN_EMAIL`, `ADMIN_PASSWORD`, `AUTH_SECRET`, `NEXT_PUBLIC_SITE_URL` and `NEXT_PUBLIC_WHATSAPP_NUMBER`. Run `npm run db:deploy` and `npm run db:seed` against the production database only after verifying the migration and seed contents. Never connect this application to a database used by another application.
