'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useCart } from '@/store/cartStore';
import { useAuth } from '@/context/AuthContext';
import { LoginModal } from '@/components/auth/LoginModal';

export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const { items, clearCart } = useCart();
  const { user, login, logout } = useAuth();

  const cartItemCount = items.reduce((total, item) => total + item.quantity, 0);

  const handleLogout = () => {
    logout();
    clearCart();
  };

  const handleSocialLogin = (provider: string) => {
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
      <nav style={{background:'white',borderBottom:'1px solid #fce7f3',padding:'14px 24px',display:'flex',alignItems:'center',justifyContent:'space-between',position:'sticky',top:'0',zIndex:50,boxShadow:'0 1px 8px rgba(0,0,0,0.06)'}}>
        
        <Link href="/" style={{fontSize:'20px',fontWeight:'700',color:'#D4537E',textDecoration:'none'}}>
          ✨ TikTokFashion
        </Link>

        <div style={{display:'flex',gap:'24px',alignItems:'center'}}>
          <Link href="/products" style={{color:'#555',textDecoration:'none',fontSize:'14px',fontWeight:'500'}}>Shop</Link>
          <Link href="/trending" style={{color:'#555',textDecoration:'none',fontSize:'14px',fontWeight:'500'}}>Trending</Link>
          <Link href="/products" style={{color:'#555',textDecoration:'none',fontSize:'14px',fontWeight:'500'}}>Community</Link>
        </div>

        <div style={{display:'flex',gap:'12px',alignItems:'center'}}>
          <Link href="/cart" style={{position:'relative',textDecoration:'none',background:'#fce7f3',border:'1px solid #D4537E',borderRadius:'20px',padding:'8px 16px',display:'flex',alignItems:'center',gap:'6px',color:'#D4537E',fontSize:'14px',fontWeight:'500'}}>
            🛒 Cart
            {cartItemCount > 0 && (
              <span style={{background:'#D4537E',color:'white',fontSize:'11px',borderRadius:'50%',width:'18px',height:'18px',display:'flex',alignItems:'center',justifyContent:'center',fontWeight:'700'}}>
                {cartItemCount}
              </span>
            )}
          </Link>

          {user ? (
            <div style={{display:'flex',alignItems:'center',gap:'8px'}}>
              <span style={{fontSize:'14px',color:'#555'}}>{user.name.split(' ')[0]}</span>
              <button onClick={handleLogout} style={{background:'#D4537E',color:'white',border:'none',padding:'8px 16px',borderRadius:'20px',cursor:'pointer',fontSize:'14px',fontWeight:'500'}}>
                Logout
              </button>
            </div>
          ) : (
            <button onClick={() => setIsLoginModalOpen(true)} style={{background:'#D4537E',color:'white',border:'none',padding:'8px 18px',borderRadius:'20px',cursor:'pointer',fontSize:'14px',fontWeight:'500'}}>
              Sign In
            </button>
          )}
        </div>
      </nav>

      <LoginModal isOpen={isLoginModalOpen} onClose={() => setIsLoginModalOpen(false)} />
    </>
  );
}
