'use client';

import { useState, useEffect } from 'react';
import { Product } from '@/lib/types';

interface ProductFormProps {
  product?: Product | null;
  onClose: () => void;
  onSave: (product: Product) => void;
}

export function ProductForm({ product, onClose, onSave }: ProductFormProps) {
  const [formData, setFormData] = useState<Partial<Product>>({
    name: '',
    description: '',
    price: 0,
    images: [],
    category: '',
    is_active: true,
  });

  useEffect(() => {
    if (product) {
      setFormData(product);
    }
  }, [product]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target as HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement;
    
    if (type === 'checkbox') {
      const checkbox = e.target as HTMLInputElement;
      setFormData(prev => ({ ...prev, [name]: checkbox.checked }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate required fields
    if (!formData.name || formData.price === undefined || formData.price <= 0) {
      alert('Please fill in all required fields correctly');
      return;
    }
    
    const productToSend: Product = {
      id: product?.id || Date.now().toString(),
      name: formData.name || '',
      description: formData.description || '',
      price: formData.price || 0,
      images: formData.images || [],
      category: formData.category || '',
      is_active: formData.is_active ?? true,
      created_at: product?.created_at || new Date().toISOString(),
    };
    
    onSave(productToSend);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-tiktok-gray rounded-lg w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold">
              {product ? 'Edit Product' : 'Add New Product'}
            </h2>
            <button 
              onClick={onClose}
              className="text-gray-400 hover:text-white text-2xl"
            >
              ×
            </button>
          </div>
          
          <form onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div className="md:col-span-2">
                <label className="block text-gray-300 mb-2">Product Name *</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name || ''}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-tiktok-dark border border-tiktok-purple rounded-lg focus:outline-none focus:ring-2 focus:ring-tiktok-purple"
                  placeholder="Enter product name"
                  required
                />
              </div>
              
              <div>
                <label className="block text-gray-300 mb-2">Price ($) *</label>
                <input
                  type="number"
                  name="price"
                  value={formData.price || ''}
                  onChange={handleChange}
                  min="0"
                  step="0.01"
                  className="w-full px-4 py-3 bg-tiktok-dark border border-tiktok-purple rounded-lg focus:outline-none focus:ring-2 focus:ring-tiktok-purple"
                  placeholder="0.00"
                  required
                />
              </div>
              
              <div>
                <label className="block text-gray-300 mb-2">Category</label>
                <select
                  name="category"
                  value={formData.category || ''}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-tiktok-dark border border-tiktok-purple rounded-lg focus:outline-none focus:ring-2 focus:ring-tiktok-purple"
                >
                  <option value="">Select Category</option>
                  <option value="t-shirts">T-Shirts</option>
                  <option value="hoodies">Hoodies</option>
                  <option value="sweatshirts">Sweatshirts</option>
                  <option value="stickers">Stickers</option>
                  <option value="caps">Caps</option>
                  <option value="mugs">Mugs</option>
                </select>
              </div>
              
              <div className="md:col-span-2">
                <label className="block text-gray-300 mb-2">Description</label>
                <textarea
                  name="description"
                  value={formData.description || ''}
                  onChange={handleChange}
                  rows={3}
                  className="w-full px-4 py-3 bg-tiktok-dark border border-tiktok-purple rounded-lg focus:outline-none focus:ring-2 focus:ring-tiktok-purple"
                  placeholder="Enter product description"
                />
              </div>
              
              <div className="md:col-span-2">
                <label className="block text-gray-300 mb-2">Images</label>
                <div className="border-2 border-dashed border-tiktok-purple rounded-lg p-6 text-center">
                  <p className="text-gray-400">Upload product images (will be stored in your image storage)</p>
                  <p className="text-sm text-gray-500 mt-2">Supports JPG, PNG up to 5MB</p>
                  <button 
                    type="button"
                    className="mt-4 text-tiktok-purple hover:text-purple-300"
                  >
                    Browse Files
                  </button>
                </div>
              </div>
              
              <div className="md:col-span-2">
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    name="is_active"
                    checked={formData.is_active ?? true}
                    onChange={handleChange}
                    className="rounded border-gray-300 text-tiktok-purple focus:ring-tiktok-purple"
                  />
                  <span className="ml-2 text-gray-300">Product is active</span>
                </label>
              </div>
            </div>
            
            <div className="flex justify-end space-x-4">
              <button
                type="button"
                onClick={onClose}
                className="px-6 py-3 border border-tiktok-purple text-tiktok-purple rounded-lg hover:bg-tiktok-gray transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-6 py-3 bg-tiktok-purple text-white rounded-lg hover:bg-purple-600 transition-colors font-semibold"
              >
                {product ? 'Update Product' : 'Add Product'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}