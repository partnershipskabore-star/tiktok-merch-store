'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';

interface Product {
  id: string;
  name: string;
  price: number;
  images: string[];
  category: string;
  isNew?: boolean;
  isTrending?: boolean;
  rating: number;
}

export function ImprovedProductGrid({ 
  products, 
  title = "Featured Products" 
}: { 
  products: Product[]; 
  title?: string; 
}) {
  const [hoveredProduct, setHoveredProduct] = useState<string | null>(null);

  return (
    <div className="mt-8">
      <h2 className="text-2xl font-bold text-center mb-8">{title}</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {products.map((product) => (
          <motion.div
            key={product.id}
            className="group"
            whileHover={{ y: -10 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            onHoverStart={() => setHoveredProduct(product.id)}
            onHoverEnd={() => setHoveredProduct(null)}
          >
            <div className="relative rounded-2xl overflow-hidden bg-gradient-to-br from-white to-pink-50 shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100">
              {/* Product Image */}
              <div className="relative h-64 flex items-center justify-center bg-gradient-to-br from-pink-50 to-purple-50">
                <img 
                  src={product.images[0]} 
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                
                {/* Badge Overlay */}
                {product.isNew && (
                  <span className="absolute top-3 left-3 bg-gradient-to-r from-pink-500 to-purple-600 text-white text-xs font-bold px-3 py-1 rounded-full flex items-center">
                    <span className="mr-1">🆕</span> NEW
                  </span>
                )}
                {product.isTrending && (
                  <span className="absolute top-3 left-3 bg-gradient-to-r from-yellow-500 to-orange-500 text-white text-xs font-bold px-3 py-1 rounded-full flex items-center">
                    <span className="mr-1">🔥</span> HOT
                  </span>
                )}
              </div>
              
              {/* Product Info */}
              <div className="p-5">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-semibold text-gray-800 group-hover:text-pink-500 transition-colors">
                    {product.name}
                  </h3>
                  <span className="text-lg font-bold text-pink-500">${product.price.toFixed(2)}</span>
                </div>
                
                <div className="flex justify-between items-center mt-4">
                  <div className="flex items-center">
                    <span className="text-yellow-400 mr-1">⭐</span>
                    <span className="text-sm text-gray-600">{product.rating}</span>
                  </div>
                  
                  <Link 
                    href={`/products/${product.id}`}
                    className="bg-gradient-to-r from-pink-500 to-purple-600 text-white px-4 py-2 rounded-full text-sm font-medium hover:from-pink-600 hover:to-purple-700 transition-all shadow-md hover:shadow-lg"
                  >
                    View Details
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}