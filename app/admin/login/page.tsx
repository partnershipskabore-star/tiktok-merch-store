'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function AdminLogin() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      // Simple demo authentication - in production this would call your backend
      if (username === 'admin' && password === 'password') {
        // For demo, we'll just set a localStorage flag to simulate login
        localStorage.setItem('admin_logged_in', 'true');
        // Redirect to admin dashboard
        router.push('/admin');
        router.refresh();
      } else {
        setError('Invalid username or password');
      }
    } catch (err) {
      setError('An error occurred during login');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-tiktok-dark">
      <div className="bg-tiktok-gray rounded-lg p-8 w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-tiktok-pink mb-2">Admin Login</h1>
          <p className="text-gray-400">Secure access to your merch store</p>
        </div>
        
        {error && (
          <div className="bg-red-900 text-red-100 p-3 rounded-lg mb-6">
            {error}
          </div>
        )}
        
        <form onSubmit={handleSubmit}>
          <div className="mb-6">
            <label htmlFor="username" className="block text-gray-300 mb-2">Username</label>
            <input
              id="username"
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full px-4 py-3 bg-tiktok-dark border border-tiktok-purple rounded-lg focus:outline-none focus:ring-2 focus:ring-tiktok-purple"
              placeholder="Enter your username"
              required
            />
          </div>
          
          <div className="mb-6">
            <label htmlFor="password" className="block text-gray-300 mb-2">Password</label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 bg-tiktok-dark border border-tiktok-purple rounded-lg focus:outline-none focus:ring-2 focus:ring-tiktok-purple"
              placeholder="Enter your password"
              required
            />
          </div>
          
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-tiktok-purple text-white py-3 rounded-lg font-semibold hover:bg-purple-600 transition-colors disabled:opacity-50"
          >
            {loading ? 'Logging in...' : 'Sign In'}
          </button>
        </form>
        
        <div className="mt-6 text-center text-sm text-gray-400">
          <p>Admin access only. Unauthorized access prohibited.</p>
        </div>
      </div>
    </div>
  );
}