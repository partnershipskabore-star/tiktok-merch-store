'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { CartIcon } from '@/components/storefront/CartIcon';

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white/90 backdrop-blur-sm shadow-md py-2' : 'bg-transparent py-4'}`}>
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link href="/" className="flex items-center">
            <div className="text-2xl font-bold bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-transparent">
              TikTok Fashion
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link href="/" className="font-medium hover:text-pink-500 transition-colors">Home</Link>
            <Link href="/products" className="font-medium hover:text-pink-500 transition-colors">Products</Link>
            <Link href="/about" className="font-medium hover:text-pink-500 transition-colors">About</Link>
            <Link href="/contact" className="font-medium hover:text-pink-500 transition-colors">Contact</Link>
          </nav>

          {/* Right side icons */}
          <div className="hidden md:flex items-center space-x-6">
            <Link href="/admin" className="font-medium hover:text-pink-500 transition-colors">Admin</Link>
            <Link href="/cart" className="relative">
              <CartIcon />
            </Link>
          </div>

          {/* Mobile menu button */}
          <button 
            className="md:hidden text-gray-700"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path>
              </svg>
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden mt-4 py-4 border-t">
            <div className="flex flex-col space-y-4">
              <Link href="/" className="font-medium hover:text-pink-500 transition-colors" onClick={() => setIsMenuOpen(false)}>Home</Link>
              <Link href="/products" className="font-medium hover:text-pink-500 transition-colors" onClick={() => setIsMenuOpen(false)}>Products</Link>
              <Link href="/about" className="font-medium hover:text-pink-500 transition-colors" onClick={() => setIsMenuOpen(false)}>About</Link>
              <Link href="/contact" className="font-medium hover:text-pink-500 transition-colors" onClick={() => setIsMenuOpen(false)}>Contact</Link>
              <Link href="/admin" className="font-medium hover:text-pink-500 transition-colors" onClick={() => setIsMenuOpen(false)}>Admin</Link>
              <Link href="/cart" className="font-medium hover:text-pink-500 transition-colors" onClick={() => setIsMenuOpen(false)}>Cart</Link>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}