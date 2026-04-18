// Type definitions for the TikTok merch store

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

export interface AdminUser {
  id: string;
  username: string;
  password_hash: string;
}