'use client';

import Link from 'next/link';

export function HeroBanner() {
  return (
    <div className="relative bg-gradient-to-r from-tiktok-purple to-tiktok-pink text-white">
      <div className="container mx-auto px-4 py-24 md:py-32">
        <div className="max-w-2xl">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Official <span className="text-yellow-300">TikTok</span> Merch
          </h1>
          <p className="text-xl mb-8 opacity-90">
            Exclusive merchandise featuring the latest trends and designs from your favorite creators
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link 
              href="/products" 
              className="bg-white text-tiktok-purple font-bold py-3 px-8 rounded-full text-center hover:bg-gray-100 transition-colors"
            >
              Shop Now
            </Link>
            <Link 
              href="/products" 
              className="border-2 border-white text-white font-bold py-3 px-8 rounded-full text-center hover:bg-white hover:text-tiktok-purple transition-colors"
            >
              View Collection
            </Link>
          </div>
        </div>
      </div>
      <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-tiktok-dark to-transparent"></div>
    </div>
  );
}