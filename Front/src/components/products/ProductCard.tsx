import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, ChevronDown, Flame, Minus, Plus, ShoppingCart } from 'lucide-react';
import type { Product, Plan } from '@/types';
import categories from '@/data/categories.json';
import { getPrice } from '@/utils/pricing';
import { createWhatsAppLink, createTelegramLink } from '@/utils/whatsapp';
import { usePricingStore } from '@/stores/pricingStore';
import { useCartStore } from '@/stores/cartStore';
import { WhatsAppIcon, TelegramIcon } from '@/components/common/BrandIcons';
import { getAssetUrl } from '@/utils/assets';

interface ProductCardProps {
  product: Product;
  onViewDetails: (product: Product, planIndex: number) => void;
}

export default function ProductCard({ product, onViewDetails }: ProductCardProps) {
  const [quantity, setQuantity] = useState(1);
  const [index, setIndex] = useState(() => Math.max(0, product.plans.findIndex(p => p.available !== false)));
  const region = usePricingStore(state => state.region);
  const { items, addItem, openCart } = useCartStore();
  const plan: Plan = product.plans[index] ?? product.plans[0] ?? {
    id: product.id + '-default',
    name: 'Standard',
    price: {},
  };
  const out = product.available === false || plan.available === false;
  const inCart = items.some(i => i.product.id === product.id && i.selectedPlan.id === plan.id);
  const showDetails = () => onViewDetails(product, index);
  const category = categories.find(c => c.id === product.category)?.name ?? product.category;
  const image = plan.image || product.image;

  return (
    <motion.article
      className="shop-item"
      data-category={product.category}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '80px' }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
    >
      <div className="item-meta">
        {product.badge === 'Best Seller' && !out ? (
          <span className="bestseller"><Flame size={14} fill="currentColor" /> {product.badge}</span>
        ) : <span>{category}</span>}
        <span className={out ? 'sold' : 'stock'}>{out ? 'Out of stock' : 'In stock'}</span>
      </div>
      <h3><button onClick={showDetails}>{product.name}</button></h3>
      <button className="item-image" onClick={showDetails} aria-label={'View details for ' + product.name}>
        <img key={image} src={getAssetUrl(image)} alt={product.name} loading="lazy" />
        <span>View details <ArrowUpRight size={15} /></span>
      </button>
      {product.plans.length > 1 ? (
        <label className="item-plan">
          {plan.name}<ChevronDown size={16} />
          <select aria-label={'Choose plan for ' + product.name} value={index}
            onChange={e => setIndex(Number(e.target.value))}>
            {product.plans.map((p, i) => (
              <option key={p.id} value={i}>
                {p.name} · {p.available === false || product.available === false ? 'Out of stock' : getPrice(p.price, region)}
              </option>
            ))}
          </select>
        </label>
      ) : <div className="item-plan">{plan.name}</div>}
      <div className="item-price" aria-live="polite">
        <div>
          <strong key={plan.id}>{getPrice(plan.price, region)}</strong>
          {plan.normalPrice && <del>{getPrice(plan.normalPrice, region)}</del>}
        </div>
        {plan.duration && <span>{plan.duration}</span>}
      </div>
      <div className="item-actions">
        {!out && !inCart && (
          <div className="item-qty">
            <button aria-label="Decrease quantity" disabled={quantity === 1}
              onClick={() => setQuantity(quantity - 1)}><Minus size={13} /></button>
            {quantity}
            <button aria-label="Increase quantity" onClick={() => setQuantity(quantity + 1)}><Plus size={13} /></button>
          </div>
        )}
        <button disabled={out} onClick={() => {
          if (!inCart) addItem(product, plan, quantity);
          openCart();
        }}>
          <ShoppingCart size={16} />
          {out ? 'Sold out' : inCart ? 'View cart' : 'Add to cart'}
        </button>
        <a href={createWhatsAppLink(product, plan, region)} aria-label={'WhatsApp about ' + product.name}
          target="_blank" rel="noopener noreferrer"><WhatsAppIcon className="size-4 fill-current" /></a>
        <a href={createTelegramLink(product, plan, region)} aria-label={'Telegram about ' + product.name}
          target="_blank" rel="noopener noreferrer"><TelegramIcon className="size-4 fill-current" /></a>
      </div>
    </motion.article>
  );
}
