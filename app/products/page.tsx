import { ProductGrid } from '@/components/storefront/ProductGrid';

export default function ProductsPage() {
  return (
    <div className="min-h-screen">
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-8">All Products</h1>
        <ProductGrid />
      </main>
    </div>
  );
}
