'use client';

import Link from 'next/link';

export function ModernHero() {
  return (
    <div className="relative overflow-hidden bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-600 text-white">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_100%,rgba(0,0,0,0.1),transparent_50%)]"></div>
      </div>
      
      <div className="container mx-auto px-4 py-24 md:py-32 relative">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="text-center md:text-left">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
              Trendy <span className="bg-gradient-to-r from-yellow-300 to-pink-300 bg-clip-text text-transparent">Merch</span> for 
              <br />
              <span className="bg-gradient-to-r from-yellow-300 to-pink-300 bg-clip-text text-transparent">TikTok Creators</span>
            </h1>
            
            <p className="text-xl md:text-2xl mb-8 text-pink-100 max-w-2xl">
              Exclusive designs crafted by creators, for creators. Stand out with our premium merchandise!
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <Link 
                href="/products" 
                className="bg-white text-pink-600 hover:bg-pink-50 font-bold px-8 py-4 rounded-full text-lg shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300"
              >
                Shop Now
              </Link>
              
              <Link 
                href="/about" 
                className="bg-transparent border-2 border-white text-white hover:bg-white/10 font-bold px-8 py-4 rounded-full text-lg shadow-lg hover:shadow-xl transition-all duration-300"
              >
                Learn More
              </Link>
            </div>
          </div>
          
          <div className="flex justify-center">
            <div className="relative">
              <div className="w-64 h-64 md:w-80 md:h-80 bg-white/20 rounded-full absolute -top-4 -left-4 animate-pulse"></div>
              <div className="w-64 h-64 md:w-80 md:h-80 bg-gradient-to-br from-yellow-300 to-pink-300 rounded-full relative z-10 flex items-center justify-center shadow-2xl">
                <div className="text-6xl">✨</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}