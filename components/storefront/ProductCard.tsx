'use client';
import Link from 'next/link';
import { useCart } from '@/store/cartStore';

interface Product {
  id: string;
  name: string;
  price: number;
  images: string[];
  category?: string;
}

export function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.images[0],
      quantity: 1
    });
  };

  return (
    <Link href={`/products/${product.id}`} style={{textDecoration:'none',color:'inherit'}}>
      <div style={{background:'white',borderRadius:'16px',overflow:'hidden',border:'1px solid #fce7f3',boxShadow:'0 2px 8px rgba(0,0,0,0.05)',cursor:'pointer',transition:'transform 0.2s'}}>
        <div style={{height:'180px',overflow:'hidden',position:'relative',background:'linear-gradient(135deg,#fce7f3,#ede9fe)',display:'flex',alignItems:'center',justifyContent:'center'}}>
          <img src={product.images[0]} alt={product.name} style={{width:'100%',height:'100%',objectFit:'cover'}} />
        </div>
        <div style={{padding:'14px'}}>
          <div style={{fontSize:'13px',fontWeight:'500',color:'#1f2937',marginBottom:'4px'}}>{product.name}</div>
          <div style={{fontSize:'14px',fontWeight:'700',color:'#D4537E'}}>${product.price.toFixed(2)}</div>
        </div>
      </div>
    </Link>
  );
}
