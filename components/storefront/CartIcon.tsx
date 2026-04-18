import Link from 'next/link';
import { useCart } from '@/store/cartStore';
import { motion } from 'framer-motion';

export function CartIcon() {
  const { items } = useCart();
  const itemCount = items.reduce((total, item) => total + item.quantity, 0);

  return (
    <motion.div
      className="relative"
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
    >
      <Link 
        href="/cart" 
        className="p-2 text-gray-700 hover:text-pink-500 transition-colors"
      >
        <div className="relative">
          <span className="text-xl">🛒</span>
          {itemCount > 0 && (
            <motion.span 
              className="absolute -top-1 -right-1 bg-gradient-to-r from-pink-500 to-purple-600 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center shadow-md"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            >
              {itemCount}
            </motion.span>
          )}
        </div>
      </Link>
    </motion.div>
  );
}