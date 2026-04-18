'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export function AdminSidebar() {
  const pathname = usePathname();

  const navItems = [
    { name: 'Dashboard', href: '/admin' },
    { name: 'Products', href: '/admin/products' },
    { name: 'Orders', href: '/admin/orders' },
  ];

  return (
    <div className="w-64 bg-tiktok-dark border-r border-tiktok-purple min-h-screen p-4">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-tiktok-pink">Admin Panel</h1>
        <p className="text-gray-400 text-sm">TikTok Merch Store</p>
      </div>
      
      <nav>
        <ul className="space-y-2">
          {navItems.map((item) => (
            <li key={item.href}>
              <Link 
                href={item.href}
                className={`block py-2 px-4 rounded-lg transition-colors ${
                  pathname === item.href 
                    ? 'bg-tiktok-purple text-white' 
                    : 'text-gray-300 hover:bg-tiktok-gray hover:text-white'
                }`}
              >
                {item.name}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      
      <div className="absolute bottom-4 w-56">
        <div className="bg-tiktok-gray rounded-lg p-4">
          <h3 className="font-semibold text-sm mb-2">System Status</h3>
          <div className="flex items-center">
            <div className="w-3 h-3 bg-green-500 rounded-full mr-2"></div>
            <span className="text-xs text-gray-400">Online</span>
          </div>
        </div>
      </div>
    </div>
  );
}