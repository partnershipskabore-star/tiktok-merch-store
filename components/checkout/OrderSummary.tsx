'use client';

import { useCart } from '@/store/cartStore';
import { useState } from 'react';

interface OrderSummaryProps {
  onCheckout: () => void;
}

export function OrderSummary({ onCheckout }: OrderSummaryProps) {
  const { items, getTotalPrice } = useCart();
  const [isExpanded, setIsExpanded] = useState(true);

  const subtotal = getTotalPrice();
  const tax = subtotal * 0.08;
  const shipping = 0; // Free shipping in this design
  const total = subtotal + tax + shipping;

  return (
    <div className="bg-tiktok-gray rounded-lg p-6">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold">Order Summary</h2>
        <button 
          onClick={() => setIsExpanded(!isExpanded)}
          className="text-tiktok-purple hover:text-purple-300"
        >
          {isExpanded ? 'Collapse' : 'Expand'}
        </button>
      </div>
      
      {isExpanded && (
        <>
          <div className="space-y-3 mb-6">
            {items.map((item) => (
              <div key={item.id} className="flex justify-between">
                <div>
                  <span className="text-gray-300">
                    {item.quantity}x {item.name}
                  </span>
                </div>
                <span className="font-medium">${(item.price * item.quantity).toFixed(2)}</span>
              </div>
            ))}
          </div>
          
          <div className="border-t border-tiktok-purple pt-4 space-y-2 mb-6">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span>Shipping</span>
              <span>Free</span>
            </div>
            <div className="flex justify-between">
              <span>Tax</span>
              <span>${tax.toFixed(2)}</span>
            </div>
            <div className="flex justify-between font-bold text-lg pt-2 border-t border-tiktok-purple">
              <span>Total</span>
              <span>${total.toFixed(2)}</span>
            </div>
          </div>
          
          <button
            onClick={onCheckout}
            className="w-full bg-tiktok-purple text-white py-3 rounded-lg font-semibold hover:bg-purple-600 transition-colors"
          >
            Proceed to Checkout
          </button>
          
          <div className="mt-4 text-center text-sm text-gray-400">
            <p>Secure checkout with Stripe</p>
            <p className="mt-1">30-day money-back guarantee</p>
          </div>
        </>
      )}
    </div>
  );
}