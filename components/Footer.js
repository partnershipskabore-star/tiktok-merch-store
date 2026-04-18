import Link from 'next/link';

export function Footer() {
  return (
    <footer className="bg-gradient-to-r from-pink-500 to-purple-600 text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="md:col-span-1">
            <div className="text-2xl font-bold mb-4 bg-gradient-to-r from-white to-pink-100 bg-clip-text text-transparent">
              TikTok Fashion
            </div>
            <p className="text-pink-100 mb-4">
              Trendy merch for the coolest TikTok creators! We bring you the latest styles and designs straight from the platform.
            </p>
            <div className="flex space-x-4">
              <Link href="#" className="text-pink-100 hover:text-white transition-colors">
                <span className="sr-only">Facebook</span>
                <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                  <path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd" />
                </svg>
              </Link>
              <Link href="#" className="text-pink-100 hover:text-white transition-colors">
                <span className="sr-only">Instagram</span>
                <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                  <path fillRule="evenodd" d="M12.316 3.051a1 1 0 01.633 1.265l-1.018 3.138 3.208 2.148a1 1 0 01.146 1.51l-2.91 2.816 1.1 3.392a1 1 0 01-1.146 1.146l-3.392-1.1-2.816 2.91a1 1 0 01-1.51-.146L9.222 16.36l-3.138 1.018a1 1 0 01-1.265-.633 1 1 0 01.633-1.265l1.018-3.138-3.208-2.148a1 1 0 01-.146-1.51l2.91-2.816-1.1-3.392a1 1 0 011.146-1.146l3.392 1.1 2.816-2.91a1 1 0 011.51.146l3.138 1.018a1 1 0 01.633 1.265zM15 16a1 1 0 11-2 0 1 1 0 012 0zm-1-6a1 1 0 100-2 1 1 0 000 2z" clipRule="evenodd" />
                </svg>
              </Link>
              <Link href="#" className="text-pink-100 hover:text-white transition-colors">
                <span className="sr-only">Twitter</span>
                <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84" />
                </svg>
              </Link>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link href="/" className="text-pink-100 hover:text-white transition-colors">Home</Link></li>
              <li><Link href="/products" className="text-pink-100 hover:text-white transition-colors">Products</Link></li>
              <li><Link href="/about" className="text-pink-100 hover:text-white transition-colors">About Us</Link></li>
              <li><Link href="/contact" className="text-pink-100 hover:text-white transition-colors">Contact</Link></li>
              <li><Link href="/faq" className="text-pink-100 hover:text-white transition-colors">FAQ</Link></li>
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Customer Service</h3>
            <ul className="space-y-2">
              <li><Link href="/shipping" className="text-pink-100 hover:text-white transition-colors">Shipping Policy</Link></li>
              <li><Link href="/returns" className="text-pink-100 hover:text-white transition-colors">Returns & Exchanges</Link></li>
              <li><Link href="/privacy" className="text-pink-100 hover:text-white transition-colors">Privacy Policy</Link></li>
              <li><Link href="/terms" className="text-pink-100 hover:text-white transition-colors">Terms of Service</Link></li>
              <li><Link href="/support" className="text-pink-100 hover:text-white transition-colors">Support</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact Us</h3>
            <ul className="space-y-2 text-pink-100">
              <li className="flex items-start">
                <svg className="h-5 w-5 mr-2 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <span>+1 (555) 123-4567</span>
              </li>
              <li className="flex items-start">
                <svg className="h-5 w-5 mr-2 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <span>support@tiktokfashion.com</span>
              </li>
              <li className="flex items-start">
                <svg className="h-5 w-5 mr-2 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span>123 Creator Street, Digital City, DC 12345</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-pink-400 mt-8 pt-8 text-center text-pink-100">
          <p>&copy; {new Date().getFullYear()} TikTok Fashion. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}