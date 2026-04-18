'use client';
import { ProductCard } from './ProductCard';

// ============================================
// ADD, REMOVE, OR EDIT PRODUCTS HERE ONLY
// ============================================
const products = [
  { id: '1', name: 'TikTok Creator T-Shirt', price: 24.99, images: ['https://placehold.co/300x400/8B5CF6/FFFFFF?text=TikTok+T-Shirt'], category: 't-shirts' },
  { id: '2', name: 'TikTok Hoodie', price: 49.99, images: ['https://placehold.co/300x400/EC4899/FFFFFF?text=TikTok+Hoodie'], category: 'hoodies' },
  { id: '3', name: 'Creator Sweatshirt', price: 39.99, images: ['https://placehold.co/300x400/8B5CF6/FFFFFF?text=Creator+Sweatshirt'], category: 'sweatshirts' },
  { id: '4', name: 'TikTok Stickers Pack', price: 12.99, images: ['https://placehold.co/300x400/EC4899/FFFFFF?text=Stickers+Pack'], category: 'stickers' },
  { id: '5', name: 'Creator Cap', price: 29.99, images: ['https://placehold.co/300x400/8B5CF6/FFFFFF?text=Creator+Cap'], category: 'caps' },
  { id: '6', name: 'TikTok Mug', price: 14.99, images: ['https://placehold.co/300x400/EC4899/FFFFFF?text=TikTok+Mug'], category: 'mugs' },
  // TO ADD A PRODUCT: copy the line above, change the id, name, price, image url and category
  // TO REMOVE A PRODUCT: delete its line
];
// ============================================

export function ProductGrid({ categoryId }: { categoryId?: string }) {
  const filtered = categoryId ? products.filter(p => p.category === categoryId) : products;

  return (
    <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(180px,1fr))',gap:'16px'}}>
      {filtered.map(product => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
