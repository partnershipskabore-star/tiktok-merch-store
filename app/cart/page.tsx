'use client';

import { useCart } from '@/store/cartStore';
import { useAuth } from '@/context/AuthContext';
import { useState } from 'react';
import Link from 'next/link';

export default function CartPage() {
  const { items, removeItem, updateQuantity, getTotalPrice } = useCart();
  const { user, login } = useAuth();
  const [isLoading, setIsLoading] = useState(false);

  const handleUpdateQuantity = (id: string, newQuantity: number) => {
    if (newQuantity >= 1) {
      updateQuantity(id, newQuantity);
    }
  };

  const handleRemoveItem = (id: string) => {
    removeItem(id);
  };

  const handleCheckout = () => {
    if (!user) {
      alert('Please log in to proceed with checkout!');
      return;
    }
    
    setIsLoading(true);
    // Simulate checkout process
    setTimeout(() => {
      alert('Checkout initiated! Please complete the payment process.');
      setIsLoading(false);
    }, 500);
  };

  // Handle login with social networks
  const handleSocialLogin = (provider: string) => {
    // In a real app, this would trigger OAuth flow
    // For demo purpose we simulate a login
    const mockUser = {
      id: `user-${Date.now()}`,
      name: `TikTokFan${Math.floor(Math.random() * 1000)}`,
      email: `tiktokfan${Math.floor(Math.random() * 1000)}@tiktok.com`,
      avatar: `https://placehold.co/40x40/FF69B4/FFFFFF?text=T${provider.charAt(0)}`
    };
    
    login(mockUser);
  };

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-pink-50 to-purple-50 py-16">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <div className="text-8xl mb-6">🛍️</div>
            <h1 className="text-4xl font-bold text-gray-800 mb-4">Your Cart is Empty</h1>
            <p className="text-gray-600 text-xl mb-8">Fill it with the hottest TikTok fashion!</p>
            
            <div className="max-w-md mx-auto">
              <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">
                <h3 className="font-bold text-lg mb-3">Why wait?</h3>
                <ul className="text-left text-gray-600 space-y-2">
                  <li className="flex items-start">
                    <span className="text-pink-500 mr-2">✨</span>
                    <span>Latest trends from your favorite creators</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-pink-500 mr-2">💎</span>
                    <span>Premium quality at affordable prices</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-pink-500 mr-2">🚚</span>
                    <span>Fast shipping worldwide</span>
                  </li>
                </ul>
              </div>
              
              <Link 
                href="/products" 
                className="bg-gradient-to-r from-pink-500 to-purple-600 text-white px-8 py-4 rounded-full font-bold text-lg hover:from-pink-600 hover:to-purple-700 transition-all transform hover:scale-105 shadow-lg"
              >
                Discover Trending Items
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 to-purple-50 py-16">
      <div className="container mx-auto px-4">
        <h1 className="text-3xl font-bold text-center mb-12 text-gray-800">🛒 Your Shopping Cart</h1>
        
        {!user ? (
          <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow-lg p-8 mb-12">
            <div className="text-center">
              <h2 className="text-2xl font-bold mb-4">Almost There! 🎉</h2>
              <p className="text-gray-600 mb-6">
                Sign in to complete your purchase and unlock your shopping experience!
              </p>
              
              <div className="flex flex-col sm:flex-row justify-center gap-4 mb-8">
                <button 
                  onClick={() => handleSocialLogin('google')}
                  className="flex items-center justify-center space-x-2 bg-gradient-to-r from-green-500 to-teal-500 text-white px-6 py-3 rounded-full font-medium hover:from-green-600 hover:to-teal-600 transition-all"
                >
                  <span>🌐</span>
                  <span>Sign in with Google</span>
                </button>
                <button 
                  onClick={() => handleSocialLogin('apple')}
                  className="flex items-center justify-center space-x-2 bg-black text-white px-6 py-3 rounded-full font-medium hover:bg-gray-800 transition-all"
                >
                  <span>🍎</span>
                  <span>Sign in with Apple</span>
                </button>
              </div>
              
              <p className="text-sm text-gray-500">
                Or sign in with your TikTok account to continue
              </p>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
                {items.map((item) => (
                  <div key={item.id} className="flex items-center p-6 border-b border-gray-100 last:border-b-0">
                    <div className="w-24 h-24 mr-6 relative">
                      <img 
                        src={item.image} 
                        alt={item.name}
                        className="w-full h-full object-cover rounded-lg"
                      />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-lg mb-1">{item.name}</h3>
                      <p className="text-pink-500 font-bold">${item.price.toFixed(2)}</p>
                    </div>
                    <div className="flex items-center">
                      <button 
                        onClick={() => handleUpdateQuantity(item.id, item.quantity - 1)}
                        className="w-8 h-8 flex items-center justify-center border border-gray-300 rounded-l-lg hover:bg-gray-50"
                      >
                        -
                      </button>
                      <span className="w-12 h-8 flex items-center justify-center border-y border-gray-300">
                        {item.quantity}
                      </span>
                      <button 
                        onClick={() => handleUpdateQuantity(item.id, item.quantity + 1)}
                        className="w-8 h-8 flex items-center justify-center border border-gray-300 rounded-r-lg hover:bg-gray-50"
                      >
                        +
                      </button>
                    </div>
                    <div className="ml-8 w-24 text-right">
                      <p className="font-semibold">${(item.price * item.quantity).toFixed(2)}</p>
                    </div>
                    <button 
                      onClick={() => handleRemoveItem(item.id)}
                      className="ml-6 text-red-500 hover:text-red-700"
                    >
                      Remove
                    </button>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="sticky top-24">
              <div className="bg-white rounded-2xl shadow-lg p-6">
                <h2 className="text-xl font-bold mb-6">Order Summary</h2>
                
                <div className="space-y-4 mb-6">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span>${getTotalPrice().toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Shipping</span>
                    <span>Free</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Tax</span>
                    <span>${(getTotalPrice() * 0.08).toFixed(2)}</span>
                  </div>
                  <div className="border-t border-gray-200 pt-4 flex justify-between font-bold text-lg">
                    <span>Total</span>
                    <span>${(getTotalPrice() * 1.08).toFixed(2)}</span>
                  </div>
                </div>
                
                <button
                  onClick={handleCheckout}
                  disabled={isLoading}
                  className="w-full bg-gradient-to-r from-pink-500 to-purple-600 text-white py-4 rounded-full font-semibold hover:from-pink-600 hover:to-purple-700 transition-all disabled:opacity-50 mb-4"
                >
                  {isLoading ? 'Processing...' : 'Proceed to Checkout'}
                </button>
                
                <p className="text-center text-sm text-gray-500">
                  Secure checkout with Stripe
                </p>
                
                <div className="mt-6">
                  <h3 className="font-bold mb-3 text-center">Continue Shopping</h3>
                  <Link 
                    href="/products" 
                    className="block text-center bg-gray-100 hover:bg-gray-200 py-2 rounded-lg transition-colors"
                  >
                    Browse Products
                  </Link>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}