# Supabase Database Schema

This is the required database schema for the TikTok Merch Store. Apply these tables to your Supabase project.

## Products Table
```sql
CREATE TABLE products (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  description TEXT,
  price DECIMAL(10,2) NOT NULL,
  images TEXT[], -- Array of image URLs
  printful_product_id TEXT, -- Links to Printful
  printful_variant_ids JSONB, -- Size/color variants
  category TEXT,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW()
);
```

## Orders Table
```sql
CREATE TABLE orders (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  stripe_payment_intent TEXT UNIQUE,
  customer_email TEXT NOT NULL,
  customer_name TEXT NOT NULL,
  shipping_address JSONB NOT NULL,
  line_items JSONB NOT NULL,
  total_amount DECIMAL(10,2),
  status TEXT DEFAULT 'pending', -- pending, paid, fulfilled, shipped
  printful_order_id TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);
```

## Admin Users Table (Optional - for enhanced security)
```sql
CREATE TABLE admin_users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  username TEXT UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);
```

## Required Indexes
```sql
-- For faster product queries
CREATE INDEX idx_products_category ON products(category);
CREATE INDEX idx_products_active ON products(is_active);
CREATE INDEX idx_products_created_at ON products(created_at DESC);

-- For faster order queries
CREATE INDEX idx_orders_customer_email ON orders(customer_email);
CREATE INDEX idx_orders_status ON orders(status);
CREATE INDEX idx_orders_created_at ON orders(created_at DESC);
```

## Column Descriptions

### Products Table:
- `id`: Unique identifier for each product
- `name`: Product name
- `description`: Detailed product description
- `price`: Product price in USD
- `images`: Array of image URLs for the product
- `printful_product_id`: ID linking to Printful product
- `printful_variant_ids`: JSON mapping variant IDs to Printful variants
- `category`: Product category for filtering
- `is_active`: Boolean to control visibility
- `created_at`: Timestamp when product was added

### Orders Table:
- `id`: Unique identifier for each order
- `stripe_payment_intent`: Stripe PaymentIntent ID
- `customer_email`: Customer's email address
- `customer_name`: Customer's name
- `shipping_address`: JSON containing shipping details
- `line_items`: JSON array of ordered items
- `total_amount`: Total order amount
- `status`: Current order status
- `printful_order_id`: ID from Printful after fulfillment
- `created_at`: Timestamp when order was placed