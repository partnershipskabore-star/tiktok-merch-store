'use client';

import { ModernHero } from '@/components/storefront/ModernHero';
import { ImprovedProductGrid } from '@/components/storefront/ImprovedProductGrid';
import { Navbar } from '@/components/storefront/Navbar';

export default function HomePage() {
  // Mock products data
  const featuredProducts = [
    {
      id: '1',
      name: 'TikTok Trending Tee',
      price: 24.99,
      images: ['https://placehold.co/400x500/FF69B4/FFFFFF?text=TikTok+Tee'],
      category: 't-shirts',
      isNew: true,
      isTrending: true,
      rating: 4.8
    },
    {
      id: '2',
      name: 'Creator Hoodie',
      price: 49.99,
      images: ['https://placehold.co/400x500/8B5CF6/FFFFFF?text=Creator+Hoodie'],
      category: 'hoodies',
      isNew: true,
      rating: 4.9
    },
    {
      id: '3',
      name: 'Sticker Pack',
      price: 12.99,
      images: ['https://placehold.co/400x500/EC4899/FFFFFF?text=Sticker+Pack'],
      category: 'stickers',
      isTrending: true,
      rating: 4.7
    },
    {
      id: '4',
      name: 'TikTok Cap',
      price: 29.99,
      images: ['https://placehold.co/400x500/FFD700/000000?text=TikTok+Cap'],
      category: 'caps',
      rating: 4.6
    },
    {
      id: '5',
      name: 'Merch Bundle',
      price: 79.99,
      images: ['https://placehold.co/400x500/8B5CF6/FFFFFF?text=Bundle'],
      category: 'bundles',
      isNew: true,
      rating: 4.9
    },
    {
      id: '6',
      name: 'Creator Mug',
      price: 14.99,
      images: ['https://placehold.co/400x500/FF69B4/FFFFFF?text=Creator+Mug'],
      category: 'mugs',
      isTrending: true,
      rating: 4.5
    },
    {
      id: '7',
      name: 'Sweatshirt',
      price: 39.99,
      images: ['https://placehold.co/400x500/FF1493/FFFFFF?text=Sweatshirt'],
      category: 'sweatshirts',
      rating: 4.8
    },
    {
      id: '8',
      name: 'Phone Case',
      price: 19.99,
      images: ['https://placehold.co/400x500/FFB6C1/000000?text=Phone+Case'],
      category: 'accessories',
      isNew: true,
      rating: 4.7
    }
  ];

  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <ModernHero />
        
        <div className="py-16 bg-gradient-to-b from-white to-pink-50">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-4">✨ Trending Now ✨</h2>
            <p className="text-center text-gray-600 mb-12">Discover what's making waves on TikTok</p>
            
            <ImprovedProductGrid 
              products={featuredProducts} 
              title="Trending Products"
            />
          </div>
        </div>

        {/* Features Section */}
        <div className="py-16 bg-gradient-to-r from-pink-500 to-purple-600 text-white">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-12">Why Choose TikTokFashion?</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-white/10 backdrop-blur-sm p-6 rounded-2xl text-center hover:bg-white/20 transition-all">
                <div className="text-4xl mb-4">🚚</div>
                <h3 className="text-xl font-bold mb-2">Fast Shipping</h3>
                <p>Get your merch shipped worldwide in just 3-5 business days!</p>
              </div>
              
              <div className="bg-white/10 backdrop-blur-sm p-6 rounded-2xl text-center hover:bg-white/20 transition-all">
                <div className="text-4xl mb-4">💎</div>
                <h3 className="text-xl font-bold mb-2">Quality Guaranteed</h3>
                <p>Only premium materials and craftsmanship for your exclusive style!</p>
              </div>
              
              <div className="bg-white/10 backdrop-blur-sm p-6 rounded-2xl text-center hover:bg-white/20 transition-all">
                <div className="text-4xl mb-4">📱</div>
                <h3 className="text-xl font-bold mb-2">TikTok Approved</h3>
                <p>Crafted by creators, for creators. The trendiest merch for your feed!</p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}