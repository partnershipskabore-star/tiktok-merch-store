'use client';
import { useState } from 'react';
import Link from 'next/link';
import { ProductCard } from '@/components/storefront/ProductCard';

const trendingProducts = [
  { id: '2', name: 'TikTok Hoodie', price: 49.99, images: ['https://placehold.co/300x400/EC4899/FFFFFF?text=TikTok+Hoodie'], category: 'hoodies' },
  { id: '5', name: 'Creator Cap', price: 29.99, images: ['https://placehold.co/300x400/8B5CF6/FFFFFF?text=Creator+Cap'], category: 'caps' },
  { id: '6', name: 'TikTok Mug', price: 14.99, images: ['https://placehold.co/300x400/EC4899/FFFFFF?text=TikTok+Mug'], category: 'mugs' },
  { id: '1', name: 'TikTok Creator T-Shirt', price: 24.99, images: ['https://placehold.co/300x400/8B5CF6/FFFFFF?text=TikTok+T-Shirt'], category: 't-shirts' },
  { id: '3', name: 'Creator Sweatshirt', price: 39.99, images: ['https://placehold.co/300x400/8B5CF6/FFFFFF?text=Creator+Sweatshirt'], category: 'sweatshirts' },
  { id: '4', name: 'TikTok Stickers Pack', price: 12.99, images: ['https://placehold.co/300x400/EC4899/FFFFFF?text=Stickers+Pack'], category: 'stickers' },
];

const tabs = ['All', 'hoodies', 'caps', 'mugs', 't-shirts', 'sweatshirts'];

export default function TrendingPage() {
  const [activeTab, setActiveTab] = useState('All');

  const filtered = activeTab === 'All'
    ? trendingProducts
    : trendingProducts.filter(p => p.category === activeTab);

  return (
    <div style={{minHeight:'100vh',background:'#fdf2f8'}}>
      <div style={{background:'linear-gradient(135deg,#fce7f3,#ede9fe)',padding:'48px 24px',textAlign:'center'}}>
        <div style={{display:'inline-block',background:'#D4537E',color:'white',padding:'4px 14px',borderRadius:'20px',fontSize:'12px',fontWeight:'500',marginBottom:'12px'}}>🔥 Updated Daily</div>
        <h1 style={{fontSize:'32px',fontWeight:'700',color:'#1f2937',marginBottom:'8px'}}>What is Trending Now</h1>
        <p style={{fontSize:'15px',color:'#6b7280',marginBottom:'24px'}}>The hottest drops from your favorite TikTok creators</p>
        <div style={{display:'flex',gap:'8px',justifyContent:'center',flexWrap:'wrap'}}>
          {tabs.map(tab => (
            <button key={tab} onClick={() => setActiveTab(tab)} style={{padding:'8px 18px',borderRadius:'20px',fontSize:'13px',fontWeight:'500',cursor:'pointer',border:'1px solid #fce7f3',background:activeTab===tab?'#D4537E':'white',color:activeTab===tab?'white':'#6b7280',textTransform:'capitalize'}}>
              {tab}
            </button>
          ))}
        </div>
      </div>

      <div style={{maxWidth:'1100px',margin:'0 auto',padding:'32px 24px'}}>
        <div style={{display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:'12px',marginBottom:'32px'}}>
          {[['2.4K','Items sold today'],['48','New drops'],['12K','Happy customers']].map(([num,label]) => (
            <div key={label} style={{background:'white',borderRadius:'12px',padding:'16px',textAlign:'center',border:'1px solid #fce7f3'}}>
              <div style={{fontSize:'22px',fontWeight:'700',color:'#D4537E'}}>{num}</div>
              <div style={{fontSize:'12px',color:'#9ca3af',marginTop:'2px'}}>{label}</div>
            </div>
          ))}
        </div>

        <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',marginBottom:'16px'}}>
          <h2 style={{fontSize:'18px',fontWeight:'600',color:'#1f2937'}}>🔥 Hot Right Now</h2>
          <Link href="/products" style={{fontSize:'13px',color:'#D4537E',textDecoration:'none'}}>See all</Link>
        </div>

        <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(180px,1fr))',gap:'16px'}}>
          {filtered.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </div>
  );
}
