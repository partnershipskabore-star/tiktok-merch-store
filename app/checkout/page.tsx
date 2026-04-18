'use client';

import { useCart } from '@/store/cartStore';
import { useState } from 'react';
import Link from 'next/link';
import { CheckoutForm } from '@/components/checkout/CheckoutForm';
import { OrderSummary } from '@/components/checkout/OrderSummary';

export default function CheckoutPage() {
  const { items } = useCart();
  const [isCheckoutComplete, setIsCheckoutComplete] = useState(false);

  if (items.length === 0) {
    return (
      <div className="container mx-auto px-4 py-12">
        <div className="text-center">
          <h1 className="text-3xl font-bold mb-4">Your Cart is Empty</h1>
          <p className="text-gray-400 mb-8">You need items in your cart to checkout.</p>
          <Link 
            href="/products" 
            className="inline-block bg-tiktok-purple text-white px-6 py-3 rounded-lg hover:bg-purple-600 transition-colors"
          >
            Browse Products
          </Link>
        </div>
      </div>
    );
  }

  const handleCheckout = () => {
    // In a real app, this would trigger the checkout flow
    setIsCheckoutComplete(true);
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Checkout</h1>
      
      {isCheckoutComplete ? (
        <div className="bg-tiktok-gray rounded-lg p-8 max-w-2xl mx-auto text-center">
          <div className="text-green-500 text-6xl mb-4">✓</div>
          <h2 className="text-2xl font-bold mb-4">Order Placed Successfully!</h2>
          <p className="text-gray-300 mb-6">
            Thank you for your purchase. You will receive a confirmation email shortly.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              href="/products" 
              className="bg-tiktok-purple text-white px-6 py-3 rounded-lg hover:bg-purple-600 transition-colors"
            >
              Continue Shopping
            </Link>
            <Link 
              href="/" 
              className="border border-tiktok-purple text-tiktok-purple px-6 py-3 rounded-lg hover:bg-tiktok-gray transition-colors"
            >
              Back to Home
            </Link>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <div className="bg-tiktok-gray rounded-lg p-6">
              <h2 className="text-xl font-bold mb-6">Shipping Information</h2>
              <CheckoutForm />
            </div>
          </div>
          
          <div>
            <OrderSummary onCheckout={handleCheckout} />
          </div>
        </div>
      )}
    </div>
  );
}