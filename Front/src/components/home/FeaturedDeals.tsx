import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, TrendingUp } from 'lucide-react';
import type { Product } from '@/types';
import { useProductStore } from '@/stores/productStore';
import ProductCard from '../products/ProductCard';
import ProductModal from '../products/ProductModal';

export default function FeaturedDeals() {
  const { products } = useProductStore();
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [selectedPlanIndex, setSelectedPlanIndex] = useState<number>(0);

  const featuredIds = [
    'chatgpt-plus-private',
    'coursera-plus',
    'windows-11-pro',
    'adobe-creative-cloud-all-apps',
    'office-365-plus',
    'capcut-pro',
    'netflix-premium-4k',
    'xbox-game-pass-ultimate',
  ];

  const displayProducts = featuredIds
    .map(id => products.find(p => p.id === id))
    .filter((p): p is Product => Boolean(p));

  return (
    <>
      <section id="trending-products" className="py-6 sm:py-8">
        <div className="container-main">
          <div className="shop-heading">
            <h2><TrendingUp aria-hidden="true" /> Featured products</h2>
            <Link to="/products">View all <ArrowRight size={16} /></Link>
          </div>
          <div className="product-list">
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
