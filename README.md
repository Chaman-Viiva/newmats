# DRIVORA — Fit for every mile

DRIVORA is a full-stack automotive accessories storefront and admin-managed commerce platform. It follows the broad capabilities and customer journeys of a specialist vehicle-mat retailer, with an original identity, layout and copy.

## Stack
- Next.js 16 App Router, React 19 and TypeScript
- PostgreSQL with Prisma ORM 7 and the PostgreSQL driver adapter
- Protected admin sessions, server-side CRUD APIs and activity log
- Responsive storefront, vehicle finder, product catalogue, shopping bag and cash-on-delivery order requests

## Local setup
1. Use Node.js 22.18 or newer.
2. Copy .env.example to .env. Set a unique ADMIN_PASSWORD and ADMIN_SESSION_SECRET.
3. Start PostgreSQL: docker compose up -d.
4. Install dependencies: npm install.
5. Generate the client: npx prisma generate.
6. Create the database tables: npx prisma migrate dev --name init.
7. Seed the initial administrator and starter catalogue: npm run db:seed.
8. Start the app: npm run dev.
9. Open http://localhost:3000. Admin: /admin/login.

The compose password is for local development only. Change it and DATABASE_URL together before exposing the database outside your machine.

## Admin modules
Products, product image records, variants, vehicle fitments, categories, brands, vehicle makes/models/years, collections, collection membership, orders, customers, pages and policies, blog posts, FAQs, testimonials, media records, discount codes, product reviews, enquiries, homepage sections, navigation and store settings.

The database also includes customer addresses, newsletter subscribers and activity logs. Brand settings include store name, tagline, logo URL, primary/accent colours, contact details, social links, announcement and delivery threshold. Header, footer and homepage copy read editable database records.

## Production deployment
Use a dedicated PostgreSQL database and deploy the app to Vercel or another Node host. Configure DATABASE_URL, ADMIN_EMAIL, ADMIN_PASSWORD, ADMIN_SESSION_SECRET, NEXT_PUBLIC_SITE_URL and NEXT_PUBLIC_WHATSAPP_NUMBER. Run npx prisma migrate deploy and npm run db:seed against the production database before opening the store. Never connect this application to a database used by another application.

## Current launch boundaries
- Included Unsplash photos are starter editorial images to demonstrate layouts. Replace these with authentic product, vehicle fitment and factory photographs.
- The media library currently stores hosted asset URLs, filenames and alt text. Actual file upload needs a configured image host/object-storage account such as Cloudinary or S3.
- Checkout recalculates prices from PostgreSQL and creates COD order requests. Online card payments are not configured.
- Shipping rates, tax settings, returns and legal policies are starter text. Approve these for the actual business before launch.
- The generic admin editor manages the listed records. Advanced bulk imports, visual page-builder controls and full multi-image gallery management can be expanded once the final catalogue and assets are available.
- Add API rate limiting, transactional email, image storage permissions, automated database backups and a production security review before accepting real customer orders.
