'use client';

import { useState } from 'react';
import { useCart } from '@/store/cartStore';
import { useRouter } from 'next/navigation';

export function CheckoutForm() {
  const { items, getTotalPrice, clearCart } = useCart();
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    address: '',
    address2: '',
    city: '',
    state: '',
    zip: '',
    country: 'US',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    
    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }
    
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^\S+@\S+\.\S+$/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }
    
    if (!formData.address.trim()) {
      newErrors.address = 'Address is required';
    }
    
    if (!formData.city.trim()) {
      newErrors.city = 'City is required';
    }
    
    if (!formData.state.trim()) {
      newErrors.state = 'State is required';
    }
    
    if (!formData.zip.trim()) {
      newErrors.zip = 'ZIP code is required';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }
    
    setIsLoading(true);
    
    try {
      // In a real app, this would create the checkout with Stripe
      // This is a mock to demonstrate the flow
      
      // Save order to database (simplified example)
      const orderData = {
        customer_name: formData.name,
        customer_email: formData.email,
        shipping_address: {
          name: formData.name,
          address_line1: formData.address,
          address_line2: formData.address2,
          city: formData.city,
          state: formData.state,
          postal_code: formData.zip,
          country: formData.country
        },
        line_items: items.map(item => ({
          product_id: item.id,
          variant_id: 'default', // In reality this would be specific to the product
          quantity: item.quantity,
          price: item.price,
          name: item.name
        })),
        total_amount: getTotalPrice(),
        status: 'pending'
      };
      
      // Mock API call
      console.log('Order data:', orderData);
      
      // Clear cart and redirect to success page
      clearCart();
      router.push('/checkout/success');
      
    } catch (error) {
      console.error('Checkout error:', error);
      alert('There was an error processing your order. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <h2 className="text-xl font-bold mb-4">Shipping Information</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-gray-300 mb-2">Full Name *</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              className={`w-full px-4 py-3 bg-tiktok-dark border rounded-lg focus:outline-none focus:ring-2 ${
                errors.name ? 'border-red-500 focus:ring-red-500' : 'border-tiktok-purple focus:ring-tiktok-purple'
              }`}
              placeholder="John Doe"
            />
            {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
          </div>
          
          <div>
            <label className="block text-gray-300 mb-2">Email *</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              className={`w-full px-4 py-3 bg-tiktok-dark border rounded-lg focus:outline-none focus:ring-2 ${
                errors.email ? 'border-red-500 focus:ring-red-500' : 'border-tiktok-purple focus:ring-tiktok-purple'
              }`}
              placeholder="john@example.com"
            />
            {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
          </div>
        </div>
      </div>
      
      <div>
        <label className="block text-gray-300 mb-2">Address *</label>
        <input
          type="text"
          name="address"
          value={formData.address}
          onChange={handleInputChange}
          className={`w-full px-4 py-3 bg-tiktok-dark border rounded-lg focus:outline-none focus:ring-2 ${
            errors.address ? 'border-red-500 focus:ring-red-500' : 'border-tiktok-purple focus:ring-tiktok-purple'
          }`}
          placeholder="123 Main Street"
        />
        {errors.address && <p className="text-red-500 text-sm mt-1">{errors.address}</p>}
      </div>
      
      <div>
        <label className="block text-gray-300 mb-2">Apartment, suite, etc. (optional)</label>
        <input
          type="text"
          name="address2"
          value={formData.address2}
          onChange={handleInputChange}
          className="w-full px-4 py-3 bg-tiktok-dark border border-tiktok-purple rounded-lg focus:outline-none focus:ring-2 focus:ring-tiktok-purple"
          placeholder="Apartment 4B"
        />
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label className="block text-gray-300 mb-2">City *</label>
          <input
            type="text"
            name="city"
            value={formData.city}
            onChange={handleInputChange}
            className={`w-full px-4 py-3 bg-tiktok-dark border rounded-lg focus:outline-none focus:ring-2 ${
              errors.city ? 'border-red-500 focus:ring-red-500' : 'border-tiktok-purple focus:ring-tiktok-purple'
            }`}
            placeholder="New York"
          />
          {errors.city && <p className="text-red-500 text-sm mt-1">{errors.city}</p>}
        </div>
        
        <div>
          <label className="block text-gray-300 mb-2">State *</label>
          <input
            type="text"
            name="state"
            value={formData.state}
            onChange={handleInputChange}
            className={`w-full px-4 py-3 bg-tiktok-dark border rounded-lg focus:outline-none focus:ring-2 ${
              errors.state ? 'border-red-500 focus:ring-red-500' : 'border-tiktok-purple focus:ring-tiktok-purple'
            }`}
            placeholder="NY"
          />
          {errors.state && <p className="text-red-500 text-sm mt-1">{errors.state}</p>}
        </div>
        
        <div>
          <label className="block text-gray-300 mb-2">ZIP Code *</label>
          <input
            type="text"
            name="zip"
            value={formData.zip}
            onChange={handleInputChange}
            className={`w-full px-4 py-3 bg-tiktok-dark border rounded-lg focus:outline-none focus:ring-2 ${
              errors.zip ? 'border-red-500 focus:ring-red-500' : 'border-tiktok-purple focus:ring-tiktok-purple'
            }`}
            placeholder="10001"
          />
          {errors.zip && <p className="text-red-500 text-sm mt-1">{errors.zip}</p>}
        </div>
      </div>
      
      <div>
        <label className="block text-gray-300 mb-2">Country</label>
        <select
          name="country"
          value={formData.country}
          onChange={handleInputChange}
          className="w-full px-4 py-3 bg-tiktok-dark border border-tiktok-purple rounded-lg focus:outline-none focus:ring-2 focus:ring-tiktok-purple"
        >
          <option value="US">United States</option>
          <option value="CA">Canada</option>
          <option value="UK">United Kingdom</option>
        </select>
      </div>
      
      <div className="pt-6">
        <button
          type="submit"
          disabled={isLoading}
          className="w-full bg-tiktok-purple text-white py-3 rounded-lg font-semibold hover:bg-purple-600 transition-colors disabled:opacity-50"
        >
          {isLoading ? 'Processing...' : 'Place Order'}
        </button>
      </div>
    </form>
  );
}