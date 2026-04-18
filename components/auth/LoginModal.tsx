'use client';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function LoginModal({ isOpen, onClose }: LoginModalProps) {
  if (!isOpen) return null;

  const handleGoogleLogin = async () => {
    await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: `${window.location.origin}/auth/callback`
      }
    });
  };

  return (
    <div style={{position:'fixed',inset:0,background:'rgba(0,0,0,0.5)',display:'flex',alignItems:'center',justifyContent:'center',zIndex:1000}} onClick={onClose}>
      <div style={{background:'white',borderRadius:'20px',padding:'40px',width:'100%',maxWidth:'400px',margin:'16px',textAlign:'center'}} onClick={e => e.stopPropagation()}>
        <button onClick={onClose} style={{position:'absolute',top:'16px',right:'20px',background:'none',border:'none',fontSize:'20px',cursor:'pointer',color:'#9ca3af'}}>✕</button>
        
        <div style={{fontSize:'32px',marginBottom:'16px'}}>✨</div>
        <h2 style={{fontSize:'22px',fontWeight:'700',color:'#1f2937',marginBottom:'8px'}}>Welcome to TikTokFashion</h2>
        <p style={{fontSize:'14px',color:'#6b7280',marginBottom:'32px'}}>Sign in to start shopping and track your orders</p>

        <button onClick={handleGoogleLogin} style={{width:'100%',display:'flex',alignItems:'center',justifyContent:'center',gap:'12px',padding:'14px',borderRadius:'30px',border:'1px solid #e5e7eb',background:'white',cursor:'pointer',fontSize:'15px',fontWeight:'500',color:'#1f2937',marginBottom:'12px',boxShadow:'0 1px 4px rgba(0,0,0,0.08)'}}>
          <svg width="20" height="20" viewBox="0 0 24 24">
            <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
            <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
            <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
            <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
          </svg>
          Continue with Google
        </button>

        <p style={{fontSize:'12px',color:'#9ca3af',marginTop:'20px'}}>
          By continuing you agree to our Terms of Service and Privacy Policy
        </p>
      </div>
    </div>
  );
}
