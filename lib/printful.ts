// Printful API integration
import axios from 'axios';

const PRINTFUL_API_KEY = process.env.PRINTFUL_API_KEY;
const PRINTFUL_BASE_URL = 'https://api.printful.com';

if (!PRINTFUL_API_KEY) {
  throw new Error('PRINTFUL_API_KEY is not configured');
}

export const printfulClient = axios.create({
  baseURL: PRINTFUL_BASE_URL,
  headers: {
    'Authorization': `Bearer ${PRINTFUL_API_KEY}`,
    'Content-Type': 'application/json',
  },
});

// Types
export interface PrintfulProduct {
  id: string;
  name: string;
  thumbnail_url: string;
  variants: Array<{
    id: string;
    name: string;
    price: number;
    images: string[];
  }>;
}

export interface PrintfulOrder {
  id: string;
  status: 'confirmed' | 'processing' | 'shipped' | 'delivered';
  recipient: {
    name: string;
    address1: string;
    address2?: string;
    city: string;
    province: string;
    postal_code: string;
    country: string;
    phone: string;
  };
  items: Array<{
    variant_id: string;
    quantity: number;
    retail_price: number;
  }>;
}

// Printful API functions
export async function getPrintfulProducts(): Promise<PrintfulProduct[]> {
  try {
    const response = await printfulClient.get('/store/products');
    return response.data.result;
  } catch (error) {
    console.error('Error fetching Printful products:', error);
    throw error;
  }
}

export async function createPrintfulOrder(orderData: {
  recipient: {
    name: string;
    address1: string;
    address2?: string;
    city: string;
    province: string;
    postal_code: string;
    country: string;
    phone: string;
  };
  items: Array<{
    variant_id: string;
    quantity: number;
  }>;
}): Promise<PrintfulOrder> {
  try {
    const response = await printfulClient.post('/orders', {
      recipient: orderData.recipient,
      items: orderData.items,
    });
    return response.data.result;
  } catch (error) {
    console.error('Error creating Printful order:', error);
    throw error;
  }
}