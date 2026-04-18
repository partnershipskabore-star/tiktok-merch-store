# TikTok Merch Store Deployment Guide

## Prerequisites

Before deploying to Vercel, you'll need:

1. **GitHub Account** - For repository hosting
2. **Vercel Account** - For deployment platform  
3. **Stripe Account** - For payment processing
4. **Printful Account** - For fulfillment
5. **Supabase Account** - For database
6. **Admin Credentials** - For secure admin access
7. **SSL Certificate** - For production use (Vercel provides this automatically)

## Step-by-Step Deployment

### Step 1: Fork/Clone Repository
```bash
# Create a fork on GitHub or clone directly
git clone https://github.com/YOUR_USERNAME/tiktok-merch-store.git
cd tiktok-merch-store
```

### Step 2: Set Up Environment Variables

Create `.env.local` file with your real credentials:
```bash
# Copy the example file
cp .env.local.example .env.local

# Edit and add your real credentials
# Fill in all the values properly
```

### Step 3: Database Setup (Supabase)

1. Create a new Supabase project
2. Go to SQL Editor in your Supabase dashboard
3. Run the database schema from DATABASE_SCHEMA.md

### Step 4: Configure Stripe Webhook

1. Go to your Stripe Dashboard
2. Navigate to Developers → Webhooks
3. Add endpoint: `https://YOUR_VERCEL_URL/api/webhook/stripe`
4. Subscribe to events: `payment_intent.succeeded`, `payment_intent.payment_failed`

### Step 5: Configure Printful

1. Get API key from Printful Developer Portal
2. Add to your `.env.local` file:
   - `PRINTFUL_API_KEY=your_printful_api_key_here`

### Step 6: Deploy to Vercel

#### Option A: Vercel CLI

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel

# Or deploy with custom settings
vercel --prod
```

#### Option B: GitHub Integration

1. Push to GitHub:
```bash
git add .
git commit -m "Initial commit"
git push origin main
```

2. Connect GitHub repository to Vercel:
   - Go to vercel.com
   - Add project → Connect GitHub
   - Select your repository
   - Configure environment variables in Vercel dashboard

### Step 7: Configure Environment Variables in Vercel

In Vercel dashboard:
1. Go to Settings → Environment Variables
2. Add all environment variables from your `.env.local` file
3. Make sure to set:
   - `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`
   - `STRIPE_SECRET_KEY` 
   - `PRINTFUL_API_KEY`
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY`
   - `ADMIN_USERNAME` and `ADMIN_PASSWORD_HASH` 
   - `ADMIN_SECRET`

## Production Considerations

### Required Security Setup
1. **Admin Authentication** - Only one admin account for security
2. **HTTPS Enabled** - Vercel provides this automatically
3. **Proper CORS Configuration** - For API security
4. **Webhook Security** - Stripe webhooks require verification

### Performance Optimizations
1. **Image Optimization** - Uses Next.js Image Optimization
2. **Edge Caching** - Vercel's global CDN
3. **Code Splitting** - Next.js automatic optimization
4. **Database Indexes** - Proper indexes for performance

## Local Development

### Running Locally
```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

### Testing in Development
- Admin login: `admin` / `(your password)`
- Development database: Supabase test database
- Test Stripe keys: Use your test mode keys
- Test Printful: Use Printful's test mode

## Verification Steps

### Post-Deployment Checks
1. **Homepage loads** properly
2. **Admin login works** with your credentials
3. **Products are visible**
4. **Cart functionality works**
5. **Checkout flow works**
6. **Webhooks configured** properly:
   - `payment_intent.succeeded`
   - `payment_intent.payment_failed`
7. **Database tables created** with correct schema

## Troubleshooting Common Issues

### Build Errors
1. **Dependency Issues**: Run `npm install` and fix any version conflicts
2. **Missing ENV vars**: Check all required variables are set
3. **Database Connection**: Verify Supabase connection strings are correct

### Runtime Issues
1. **Stripe errors**: Verify webhook secret and endpoint
2. **Printful errors**: Check Printful API key
3. **Database errors**: Ensure tables were created with proper schema
4. **Authentication issues**: Verify admin password hash is correct

## File Structure Summary

```
tiktok-merch-store/
├── .env.local.example         # Example environment variables
├── DATABASE_SCHEMA.md         # Database schema 
├── DEPLOYMENT_INSTRUCTIONS.md # This file
├── README.md                  # Project documentation
├── next.config.js             # Next.js configuration
├── package.json               # Dependencies
├── tailwind.config.js         # Tailwind configuration
└── /app                       # Next.js 14 App Router pages
│   ├── layout.tsx
│   ├── page.tsx
│   ├── /products
│   │   ├── page.tsx
│   │   └── /[id]
│   │   └── page.tsx
│   ├── /cart
│   │   └── page.tsx
│   ├── /checkout
│   │   ├── page.tsx
│   │   └── success/page.tsx
│   ├── /admin
│   │   ├── login/page.tsx
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   ├── products/page.tsx
│   │   └── orders/page.tsx
│   └── /api
│       ├── auth/route.ts
│       ├── products/route.ts
│       ├── checkout/route.ts
│       └── webhook/stripe/route.ts
├── /components
│   ├── /storefront
│   ├── /checkout
│   └── /admin
├── /lib
│   ├── stripe.ts
│   ├── printful.ts
│   ├── db.ts
│   ├── auth.ts
│   └── types.ts
└── /store
    └── cartStore.ts
```

## Security Best Practices

1. **Never commit `.env.local`** to version control
2. **Use strong passwords** for admin login
3. **Rotate API keys** regularly
4. **Validate all incoming data** to prevent injection attacks
5. **Enable 2FA** where supported
6. **Monitor webhooks** for suspicious activity

## Supported Features

### Core E-commerce Features:
- ✅ Secure Admin Dashboard
- ✅ Product Management
- ✅ Shopping Cart
- ✅ Stripe Payments
- ✅ Printful Fulfillment
- ✅ Order Tracking
- ✅ Responsive Design
- ✅ Mobile-First
- ✅ SEO Friendly

### Advanced Features:
- ✅ Database Integration
- ✅ State Management
- ✅ Type Safety
- ✅ Environment Variables
- ✅ Modular Architecture
- ✅ API Route Protection

## Deployment Complete Checklist

- [ ] GitHub repository created
- [ ] Vercel project configured
- [ ] Supabase database schema deployed
- [ ] Stripe webhook configured
- [ ] Printful API key set
- [ ] All environment variables configured
- [ ] Admin credentials set up
- [ ] Build successful on Vercel
- [ ] All features working
- [ ] Security measures implemented