'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useCart } from '@/context/CartContext';
import { useAuth } from '@/context/AuthContext';
import { LoginModal } from '@/components/auth/LoginModal';

export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { items, clearCart } = useCart();
  const { user, login, logout } = useAuth();

  const cartItemCount = items.reduce((total, item) => total + item.quantity, 0);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogout = () => {
    logout();
    clearCart(); // Clear cart on logout
  };

  const handleSocialLogin = (provider) => {
    // In a real app, this would trigger OAuth flow
    // For demo purpose we simulate a login
    const mockUser = {
      id: `user-${Date.now()}`,
      name: `TikTokFan${Math.floor(Math.random() * 1000)}`,
      email: `tiktokfan${Math.floor(Math.random() * 1000)}@tiktok.com`,
      avatar: `https://placehold.co/40x40/FF69B4/FFFFFF?text=T${provider.charAt(0)}`
    };
    
    login(mockUser);
    setIsLoginModalOpen(false);
  };

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-white/90 backdrop-blur-md shadow-lg py-2' : 'bg-transparent py-4'
      }`}>
        <div className="container mx-auto px-4 flex justify-between items-center">
          {/* Logo */}
          <Link href="/" className="text-2xl font-bold bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-transparent flex items-center">
            <span className="mr-2">✨</span>  
            <span className="font-extrabold">TikTokFashion</span>
            <span className="ml-2">🛍️</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6">
            <Link href="/products" className="font-medium hover:text-pink-500 transition-colors">
              Shop
            </Link>
            <Link href="/trending" className="font-medium hover:text-pink-500 transition-colors">
              Trending
            </Link>
            <Link href="/community" className="font-medium hover:text-pink-500 transition-colors">
              Community
            </Link>
            
            {user ? (
              <div className="flex items-center space-x-3">
                <div className="flex items-center space-x-2 bg-pink-50 px-3 py-1 rounded-full">
                  <img 
                    src={user.avatar} 
                    alt={user.name}
                    className="w-6 h-6 rounded-full"
                  />
                  <span className="text-sm font-medium">{user.name.split(' ')[0]}</span>
                </div>
                <button 
                  onClick={handleLogout}
                  className="text-sm bg-gradient-to-r from-pink-500 to-purple-600 text-white px-4 py-1 rounded-full hover:from-pink-600 hover:to-purple-700 transition-all"
                >
                  Logout
                </button>
              </div>
            ) : (
              <button 
                onClick={() => setIsLoginModalOpen(true)}
                className="text-sm bg-gradient-to-r from-pink-500 to-purple-600 text-white px-4 py-1 rounded-full hover:from-pink-600 hover:to-purple-700 transition-all"
              >
                Sign In
              </button>
            )}
          </div>

          {/* Cart and Hamburger */}
          <div className="flex items-center space-x-4">
            <Link 
              href="/cart" 
              className="relative p-2 text-gray-700 hover:text-pink-500 transition-colors"
            >
              <span className="text-xl">🛒</span>
              {cartItemCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-pink-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {cartItemCount}
                </span>
              )}
            </Link>

            <button 
              className="md:hidden text-gray-700"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {isMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white/95 backdrop-blur-lg border-t border-gray-200">
            <div className="container mx-auto px-4 py-4 flex flex-col space-y-4">
              <Link href="/products" className="font-medium hover:text-pink-500 transition-colors py-2">
                Shop
              </Link>
              <Link href="/trending" className="font-medium hover:text-pink-500 transition-colors py-2">
                Trending
              </Link>
              <Link href="/community" className="font-medium hover:text-pink-500 transition-colors py-2">
                Community
              </Link>
              
              {user ? (
                <div className="flex flex-col space-y-3 pt-2">
                  <div className="flex items-center space-x-2 bg-pink-50 px-3 py-2 rounded-lg">
                    <img 
                      src={user.avatar} 
                      alt={user.name}
                      className="w-8 h-8 rounded-full"
                    />
                    <span className="font-medium">{user.name}</span>
                  </div>
                  <button 
                    onClick={handleLogout}
                    className="text-sm bg-gradient-to-r from-pink-500 to-purple-600 text-white px-4 py-2 rounded-full hover:from-pink-600 hover:to-purple-700 transition-all w-full"
                  >
                    Logout
                  </button>
                </div>
              ) : (
                <button 
                  onClick={() => {
                    setIsMenuOpen(false);
                    setIsLoginModalOpen(true);
                  }}
                  className="text-sm bg-gradient-to-r from-pink-500 to-purple-600 text-white px-4 py-2 rounded-full hover:from-pink-600 hover:to-purple-700 transition-all w-full"
                >
                  Sign In
                </button>
              )}
            </div>
          </div>
        )}
      </nav>

      {/* Login Modal */}
      <LoginModal 
        isOpen={isLoginModalOpen} 
        onClose={() => setIsLoginModalOpen(false)} 
      />
    </>
  );
}