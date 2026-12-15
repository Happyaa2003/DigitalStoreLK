import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import type { Product } from '@/types';
import { useProductStore } from '@/stores/productStore';
import ProductCard from '../products/ProductCard';
import ProductModal from '../products/ProductModal';

export default function FeaturedDeals() {
  const { products } = useProductStore();
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [selectedPlanIndex, setSelectedPlanIndex] = useState<number>(0);

  // Get the 6 featured products (Coursera Plus is #1 most selling, all in-stock)
  const featuredIds = [
    'coursera-plus',
    'capcut-pro',
    'windows-11-pro',
    'adobe-creative-cloud-all-apps',
    'office-365-plus',
    'canva-pro',
  ];

  // Pick the 6 items in this order, or fall back to first 6
  let displayProducts = featuredIds
    .map((id) => products.find((p) => p.id === id))
    .filter(Boolean) as Product[];

  if (displayProducts.length < 6) {
    displayProducts = products.slice(0, 6);
  }

  return (
    <>
      <section id="trending-products" className="py-6 sm:py-8">
        <div className="container-main">
          <div className="shop-heading">
            <h2>Featured products</h2>
            <Link to="/products">View all <ArrowRight size={16} /></Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {displayProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onViewDetails={(p, idx) => {
                  setSelectedProduct(p);
                  setSelectedPlanIndex(idx ?? 0);
                }}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Product Details Modal */}
      {selectedProduct && (
        <ProductModal
          product={selectedProduct}
          isOpen={!!selectedProduct}
          initialPlanIndex={selectedPlanIndex}
          onClose={() => setSelectedProduct(null)}
        />
      )}
    </>
  );
}
