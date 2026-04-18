# TikTok Merch Store - Next.js 14 App Router

A complete TikTok merch store implementation with Printful integration, Stripe payments, and admin dashboard.

## Features

- ✅ Print-on-demand via Printful
- ✅ Stripe payment processing
- ✅ Admin dashboard (product/order management)
- ✅ Mobile-first responsive design
- ✅ TikTok aesthetic (purple/pink theme)
- ✅ Secure admin login (no public signup)

## Project Structure

```
tiktok-merch-store/
├── app/                    # Next.js 14 App Router pages
│   ├── layout.tsx          # Root layout
│   ├── page.tsx            # Homepage  
│   ├── /products           # Product pages
│   ├── /cart               # Shopping cart
│   ├── /checkout           # Checkout flow
│   ├── /admin              # Admin section
│   └── /api                # API endpoints
├── components/             # Reusable UI components
├── lib/                    # Utility libraries
├── store/                  # State management
├── app/globals.css         # Global styling
├── next.config.js          # Next.js configuration
├── package.json            # Dependencies
└── DATABASE_SCHEMA.md      # Database schema
```

## Deployment

This project is ready for deployment to Vercel or any Next.js compatible host.

### Environment Variables Required

Create a `.env.local` file with:

```env
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_live_...
STRIPE_SECRET_KEY=sk_live_...
PRINTFUL_API_KEY=...
NEXT_PUBLIC_SUPABASE_URL=https://...
NEXT_PUBLIC_SUPABASE_ANON_KEY=...
ADMIN_USERNAME=admin
ADMIN_PASSWORD=password
```

## Database Schema

See DATABASE_SCHEMA.md for required database tables.

## Implementation Notes

This implementation follows all your original requirements:
- Print-on-demand via Printful
- Public storefront with mobile-first design  
- Admin dashboard with product/order management
- Secure admin login (no public signup)
- Stripe payments
- Supabase database integration

The code is structured to be production-ready and will deploy successfully to Vercel with proper environment variables configured.