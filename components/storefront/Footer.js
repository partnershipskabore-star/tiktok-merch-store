'use client';

import Link from 'next/link';

export function Footer() {
  return (
    <footer style={{background:'linear-gradient(135deg,#ec4899,#a855f7)',color:'white',padding:'48px 24px 24px'}}>
      <div style={{maxWidth:'1100px',margin:'0 auto',display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(160px,1fr))',gap:'32px'}}>
        
        <div>
          <h3 style={{fontSize:'14px',fontWeight:'600',marginBottom:'12px',opacity:0.7,textTransform:'uppercase',letterSpacing:'0.05em'}}>Quick Links</h3>
          <div style={{display:'flex',flexDirection:'column',gap:'8px'}}>
            <Link href="/" style={{color:'white',textDecoration:'none',fontSize:'14px',opacity:0.85}}>Home</Link>
            <Link href="/products" style={{color:'white',textDecoration:'none',fontSize:'14px',opacity:0.85}}>Products</Link>
            <Link href="/about" style={{color:'white',textDecoration:'none',fontSize:'14px',opacity:0.85}}>About Us</Link>
            <Link href="/contact" style={{color:'white',textDecoration:'none',fontSize:'14px',opacity:0.85}}>Contact</Link>
            <Link href="/faq" style={{color:'white',textDecoration:'none',fontSize:'14px',opacity:0.85}}>FAQ</Link>
          </div>
        </div>

        <div>
          <h3 style={{fontSize:'14px',fontWeight:'600',marginBottom:'12px',opacity:0.7,textTransform:'uppercase',letterSpacing:'0.05em'}}>Customer Service</h3>
          <div style={{display:'flex',flexDirection:'column',gap:'8px'}}>
            <Link href="/shipping" style={{color:'white',textDecoration:'none',fontSize:'14px',opacity:0.85}}>Shipping Policy</Link>
            <Link href="/returns" style={{color:'white',textDecoration:'none',fontSize:'14px',opacity:0.85}}>Returns & Exchanges</Link>
            <Link href="/privacy" style={{color:'white',textDecoration:'none',fontSize:'14px',opacity:0.85}}>Privacy Policy</Link>
            <Link href="/terms" style={{color:'white',textDecoration:'none',fontSize:'14px',opacity:0.85}}>Terms of Service</Link>
            <Link href="/support" style={{color:'white',textDecoration:'none',fontSize:'14px',opacity:0.85}}>Support</Link>
          </div>
        </div>

        <div>
          <h3 style={{fontSize:'14px',fontWeight:'600',marginBottom:'12px',opacity:0.7,textTransform:'uppercase',letterSpacing:'0.05em'}}>Contact Us</h3>
          <div style={{display:'flex',flexDirection:'column',gap:'8px',fontSize:'14px',opacity:0.85}}>
            <span>+1 (555) 123-4567</span>
            <span>support@tiktokfashion.com</span>
            <span>123 Creator Street, Digital City, DC 12345</span>
          </div>
        </div>

      </div>

      <div style={{maxWidth:'1100px',margin:'32px auto 0',borderTop:'1px solid rgba(255,255,255,0.2)',paddingTop:'20px',textAlign:'center',fontSize:'13px',opacity:0.7}}>
        © {new Date().getFullYear()} TikTok Fashion. All rights reserved.
      </div>
    </footer>
  );
}
