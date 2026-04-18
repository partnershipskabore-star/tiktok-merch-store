'use client';

import { useState, useEffect } from 'react';
import { Navbar } from '@/components/storefront/Navbar';
import { Footer } from '@/components/storefront/Footer';

// Define the Product interface that matches the database structure
interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  images: string[];
  printful_product_id?: string;
  printful_variant_ids?: Record<string, any>;
  category: string;
  is_active: boolean;
  created_at: string;
}

// Define the Order interface
interface Order {
  id: string;
  customer_email: string;
  customer_name: string;
  shipping_address: {
    street: string;
    city: string;
    state: string;
    zip_code: string;
    country: string;
  };
  line_items: Array<{
    product_id: string;
    product_name: string;
    quantity: number;
    price: number;
  }>;
  total_amount: number;
  status: string;
  printful_order_id?: string;
  created_at: string;
}

export default function AdminDashboard() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState('');
  const [activeTab, setActiveTab] = useState('dashboard');
  const [products, setProducts] = useState<Product[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);

  // Mock authentication check - in reality this would be from your auth system
  useEffect(() => {
    const storedUsername = localStorage.getItem('admin_username');
    if (storedUsername) {
      setIsLoggedIn(true);
      setUsername(storedUsername);
    }
  }, []);

  // Mock data initialization
  useEffect(() => {
    if (isLoggedIn) {
      // Mock products data matching the correct interface
      const mockProducts: Product[] = [
        {
          id: '1',
          name: 'TikTok Trending Tee',
          description: 'This trendy TikTok tee is perfect for showcasing your style on the feed. Made with 100% organic cotton for maximum comfort.',
          price: 24.99,
          images: ['https://placehold.co/400x500/FF69B4/FFFFFF?text=TikTok+Tee'],
          printful_product_id: 'pf_12345',
          printful_variant_ids: {},
          category: 't-shirts',
          is_active: true,
          created_at: '2023-06-10T10:00:00Z'
        },
        {
          id: '2',
          name: 'Creator Hoodie',
          description: 'Our premium hoodie made for creators who want to stand out. Features a comfortable fit and high-quality material.',
          price: 49.99,
          images: ['https://placehold.co/400x500/8B5CF6/FFFFFF?text=Creator+Hoodie'],
          printful_product_id: 'pf_12346',
          printful_variant_ids: {},
          category: 'hoodies',
          is_active: true,
          created_at: '2023-06-11T11:00:00Z'
        },
        {
          id: '3',
          name: 'Sticker Pack',
          description: 'Complete sticker pack with various designs perfect for your phone, laptop, or notebook.',
          price: 12.99,
          images: ['https://placehold.co/400x500/EC4899/FFFFFF?text=Sticker+Pack'],
          printful_product_id: 'pf_12347',
          printful_variant_ids: {},
          category: 'stickers',
          is_active: true,
          created_at: '2023-06-12T12:00:00Z'
        }
      ];
      
      // Mock orders data
      const mockOrders: Order[] = [
        {
          id: '1001',
          customer_email: 'john.doe@example.com',
          customer_name: 'John Doe',
          shipping_address: {
            street: '123 Main St',
            city: 'New York',
            state: 'NY',
            zip_code: '10001',
            country: 'USA'
          },
          line_items: [
            {
              product_id: '1',
              product_name: 'TikTok Trending Tee',
              quantity: 1,
              price: 24.99
            }
          ],
          total_amount: 24.99,
          status: 'Paid',
          printful_order_id: 'po_12345',
          created_at: '2023-06-12T14:00:00Z'
        },
        {
          id: '1002',
          customer_email: 'jane.smith@example.com',
          customer_name: 'Jane Smith',
          shipping_address: {
            street: '456 Oak Ave',
            city: 'Los Angeles',
            state: 'CA',
            zip_code: '90210',
            country: 'USA'
          },
          line_items: [
            {
              product_id: '2',
              product_name: 'Creator Hoodie',
              quantity: 1,
              price: 49.99
            }
          ],
          total_amount: 49.99,
          status: 'Shipped',
          printful_order_id: 'po_12346',
          created_at: '2023-06-13T15:00:00Z'
        }
      ];
      
      setProducts(mockProducts);
      setOrders(mockOrders);
    }
  }, [isLoggedIn]);

  const handleLogout = () => {
    localStorage.removeItem('admin_username');
    setIsLoggedIn(false);
    setUsername('');
  };

  // Handle login (mock handler for demonstration)
  const handleLogin = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.target as any);
    const username = formData.get('username') as string;
    const password = formData.get('password') as string;
    
    // In a real app, you'd validate credentials here
    if (username && password) {
      localStorage.setItem('admin_username', username);
      setIsLoggedIn(true);
      setUsername(username);
    }
  };

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-white to-pink-50 flex items-center justify-center">
        <div className="bg-white rounded-2xl shadow-lg p-8 w-full max-w-md">
          <div className="text-center mb-8">
            <div className="text-6xl mb-4">🔒</div>
            <h1 className="text-2xl font-bold text-gray-800">Admin Login</h1>
            <p className="text-gray-600">Access your admin dashboard</p>
          </div>
          
          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label htmlFor="username" className="block text-sm font-medium text-gray-700 mb-2">Username</label>
              <input
                type="text"
                id="username"
                name="username"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent"
                placeholder="Enter your username"
                required
              />
            </div>
            
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">Password</label>
              <input
                type="password"
                id="password"
                name="password"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent"
                placeholder="Enter your password"
                required
              />
            </div>
            
            <button 
              type="submit"
              className="w-full bg-gradient-to-r from-pink-500 to-purple-600 text-white py-3 rounded-lg font-semibold hover:from-pink-600 hover:to-purple-700 transition-all"
            >
              Sign In
            </button>
          </form>
          
          <div className="mt-6 text-center text-sm text-gray-600">
            <p>Admin credentials required to access this section</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-pink-50">
      <Navbar />
      <main className="pt-20">
        <div className="py-8">
          <div className="container mx-auto px-4">
            <div className="flex justify-between items-center mb-8">
              <div>
                <h1 className="text-3xl font-bold">Admin Dashboard</h1>
                <p className="text-gray-600">Welcome back, {username}</p>
              </div>
              <button 
                onClick={handleLogout}
                className="bg-gray-200 hover:bg-gray-300 text-gray-800 px-4 py-2 rounded-lg transition-colors"
              >
                Logout
              </button>
            </div>
            
            <div className="flex space-x-4 mb-8 border-b">
              {['dashboard', 'products', 'orders'].map(tab => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-4 py-2 font-medium capitalize ${
                    activeTab === tab 
                      ? 'text-pink-500 border-b-2 border-pink-500' 
                      : 'text-gray-600 hover:text-gray-800'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
            
            {activeTab === 'dashboard' && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                <div className="bg-gradient-to-r from-pink-500 to-purple-600 text-white rounded-2xl p-6 shadow-lg">
                  <div className="text-3xl font-bold mb-2">1,248</div>
                  <div className="text-pink-100">Total Sales</div>
                </div>
                
                <div className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-2xl p-6 shadow-lg">
                  <div className="text-3xl font-bold mb-2">56</div>
                  <div className="text-blue-100">New Customers</div>
                </div>
                
                <div className="bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-2xl p-6 shadow-lg">
                  <div className="text-3xl font-bold mb-2">128</div>
                  <div className="text-green-100">Active Products</div>
                </div>
                
                <div className="bg-gradient-to-r from-yellow-500 to-amber-600 text-white rounded-2xl p-6 shadow-lg">
                  <div className="text-3xl font-bold mb-2">24</div>
                  <div className="text-yellow-100">Pending Orders</div>
                </div>
              </div>
            )}
            
            {activeTab === 'products' && (
              <div className="bg-white rounded-2xl shadow-md p-6 mb-8">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-xl font-bold">Products</h2>
                  <button className="bg-gradient-to-r from-pink-500 to-purple-600 text-white px-4 py-2 rounded-lg font-semibold hover:from-pink-600 hover:to-purple-700 transition-all">
                    Add New Product
                  </button>
                </div>
                
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead>
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Product</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Price</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Category</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {products.map(product => (
                        <tr key={product.id}>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="flex items-center">
                              <div className="flex-shrink-0 h-10 w-10">
                                <img 
                                  className="h-10 w-10 rounded-md" 
                                  src={product.images[0]} 
                                  alt={product.name}
                                />
                              </div>
                              <div className="ml-4">
                                <div className="text-sm font-medium text-gray-900">{product.name}</div>
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                            ${product.price.toFixed(2)}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                            {product.category}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                              product.is_active ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                            }`}>
                              {product.is_active ? 'Active' : 'Inactive'}
                            </span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                            <button className="text-indigo-600 hover:text-indigo-900 mr-3">Edit</button>
                            <button className="text-red-600 hover:text-red-900">Delete</button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
            
            {activeTab === 'orders' && (
              <div className="bg-white rounded-2xl shadow-md p-6">
                <h2 className="text-xl font-bold mb-6">Orders</h2>
                
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead>
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Order ID</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Customer</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Total</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {orders.map(order => (
                        <tr key={order.id}>
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">#{order.id}</td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                            {order.customer_name}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                            {new Date(order.created_at).toLocaleDateString()}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                            ${order.total_amount.toFixed(2)}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                              order.status === 'Paid' ? 'bg-green-100 text-green-800' :
                              order.status === 'Shipped' ? 'bg-blue-100 text-blue-800' :
                              'bg-yellow-100 text-yellow-800'
                            }`}>
                              {order.status}
                            </span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                            <button className="text-indigo-600 hover:text-indigo-900 mr-3">View</button>
                            <button className="text-green-600 hover:text-green-900">Update</button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}