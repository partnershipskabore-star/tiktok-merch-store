'use client';
import { use, useState } from 'react';
import Link from 'next/link';
import { useCart } from '@/store/cartStore';

export default function ProductDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const { addItem } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState('M');
  const [added, setAdded] = useState(false);

  const products: Record<string, any> = {
    '1': { name: 'TikTok Creator T-Shirt', price: 24.99, category: 'T-Shirts', image: 'https://placehold.co/600x600/8B5CF6/FFFFFF?text=TikTok+T-Shirt', description: 'Official TikTok creator t-shirt. 100% sustainable cotton.' },
    '2': { name: 'TikTok Hoodie', price: 49.99, category: 'Hoodies', image: 'https://placehold.co/600x600/EC4899/FFFFFF?text=TikTok+Hoodie', description: 'Premium TikTok hoodie. Super soft fleece interior.' },
    '3': { name: 'Creator Sweatshirt', price: 39.99, category: 'Sweatshirts', image: 'https://placehold.co/600x600/8B5CF6/FFFFFF?text=Creator+Sweatshirt', description: 'Cozy creator sweatshirt for everyday wear.' },
    '4': { name: 'TikTok Stickers Pack', price: 12.99, category: 'Stickers', image: 'https://placehold.co/600x600/EC4899/FFFFFF?text=Stickers+Pack', description: 'Pack of 20 premium waterproof stickers.' },
    '5': { name: 'Creator Cap', price: 29.99, category: 'Caps', image: 'https://placehold.co/600x600/8B5CF6/FFFFFF?text=Creator+Cap', description: 'Stylish cap with embroidered logo.' },
    '6': { name: 'TikTok Mug', price: 14.99, category: 'Mugs', image: 'https://placehold.co/600x600/EC4899/FFFFFF?text=TikTok+Mug', description: '11oz ceramic mug. Dishwasher safe.' },
  };

  const product = products[id] || products['1'];

  const handleAddToCart = () => {
    addItem({ id, name: product.name, price: product.price, image: product.image, quantity });
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div style={{minHeight:'100vh',background:'#fdf2f8',padding:'32px 16px'}}>
      <div style={{maxWidth:'900px',margin:'0 auto'}}>
        <Link href="/products" style={{color:'#D4537E',textDecoration:'none',fontSize:'14px'}}>← Back to Products</Link>
        <div style={{background:'white',borderRadius:'16px',overflow:'hidden',display:'grid',gridTemplateColumns:'1fr 1fr',marginTop:'16px',boxShadow:'0 2px 12px rgba(0,0,0,0.06)'}}>
          <div style={{background:'linear-gradient(135deg,#fce7f3,#ede9fe)',display:'flex',alignItems:'center',justifyContent:'center',padding:'48px',minHeight:'400px'}}>
            <img src={product.image} alt={product.name} style={{maxWidth:'100%',maxHeight:'300px',objectFit:'contain',borderRadius:'12px'}} />
          </div>
          <div style={{padding:'40px'}}>
            <span style={{background:'#fce7f3',color:'#D4537E',fontSize:'12px',padding:'4px 12px',borderRadius:'20px'}}>{product.category}</span>
            <h1 style={{fontSize:'28px',fontWeight:'700',color:'#1f2937',margin:'12px 0 8px'}}>{product.name}</h1>
            <p style={{fontSize:'28px',fontWeight:'700',color:'#D4537E',margin:'0 0 16px'}}>${product.price.toFixed(2)}</p>
            <p style={{color:'#6b7280',fontSize:'14px',marginBottom:'24px'}}>{product.description}</p>
            <p style={{fontSize:'14px',fontWeight:'500',color:'#374151',marginBottom:'8px'}}>Size</p>
            <div style={{display:'flex',gap:'8px',marginBottom:'20px'}}>
              {['XS','S','M','L','XL'].map(s => (
                <button key={s} onClick={() => setSelectedSize(s)} style={{width:'40px',height:'40px',borderRadius:'8px',border: selectedSize===s ? '2px solid #D4537E' : '1px solid #e5e7eb',background: selectedSize===s ? '#D4537E' : 'white',color: selectedSize===s ? 'white' : '#374151',cursor:'pointer',fontSize:'13px',fontWeight:'500'}}>{s}</button>
              ))}
            </div>
            <p style={{fontSize:'14px',fontWeight:'500',color:'#374151',marginBottom:'8px'}}>Quantity</p>
            <div style={{display:'flex',alignItems:'center',gap:'12px',marginBottom:'24px'}}>
              <button onClick={() => setQuantity(Math.max(1,quantity-1))} style={{width:'32px',height:'32px',borderRadius:'8px',border:'1px solid #e5e7eb',background:'white',cursor:'pointer',fontSize:'18px'}}>-</button>
              <span style={{fontWeight:'600',fontSize:'16px'}}>{quantity}</span>
              <button onClick={() => setQuantity(quantity+1)} style={{width:'32px',height:'32px',borderRadius:'8px',border:'1px solid #e5e7eb',background:'white',cursor:'pointer',fontSize:'18px'}}>+</button>
            </div>
            <button onClick={handleAddToCart} style={{width:'100%',background:'#D4537E',color:'white',border:'none',padding:'14px',borderRadius:'30px',fontSize:'16px',fontWeight:'600',cursor:'pointer'}}>
              {added ? '✓ Added to Cart!' : 'Add to Cart'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
