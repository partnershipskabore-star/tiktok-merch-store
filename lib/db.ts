// Database client for Supabase integration
import { createClient } from '@supabase/supabase-js';

// Create a single supabase client for interacting with your database
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Types for database operations
export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  images: string[];
  printful_product_id?: string;
  printful_variant_ids?: Record<string, string>;
  category?: string;
  is_active: boolean;
  created_at: string;
}

export interface Order {
  id: string;
  stripe_payment_intent: string;
  customer_email: string;
  customer_name: string;
  shipping_address: {
    name: string;
    address_line1: string;
    address_line2?: string;
    city: string;
    state: string;
    postal_code: string;
    country: string;
  };
  line_items: Array<{
    product_id: string;
    variant_id: string;
    quantity: number;
    price: number;
    name: string;
  }>;
  total_amount: number;
  status: 'pending' | 'paid' | 'fulfilled' | 'shipped';
  printful_order_id?: string;
  created_at: string;
}