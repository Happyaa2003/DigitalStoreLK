import { create } from 'zustand';
import defaultProducts from '@/data/products.json';
import type { Product } from '@/types';

const CATALOG_URL =
  'https://digitalstorelk-agent.digitalstorelk.workers.dev/storefront/products.json';
const CACHE_KEY = 'digitalstore-cached-products-dashboard-v1';
const CACHE_TIME_KEY = 'digitalstore-cached-products-time-dashboard-v1';

// 1. Initial cached products from localStorage or bundled default
function getInitialProducts(): Product[] {
  try {
    const cached = localStorage.getItem(CACHE_KEY);
    if (cached) {
      const parsed = JSON.parse(cached);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed as Product[];
      }
    }
  } catch {
    // Ignore storage parse errors
  }
  return defaultProducts as Product[];
}

interface ProductStore {
  products: Product[];
  isLoading: boolean;
  lastUpdated: number | null;
  fetchLatest: (force?: boolean) => Promise<void>;
}

export const useProductStore = create<ProductStore>((set, get) => ({
  products: getInitialProducts(),
  isLoading: false,
  lastUpdated: null,

  fetchLatest: async (force = false) => {
    if (get().isLoading) return;
    // Avoid spamming requests if checked within the last 30 seconds unless forced
    const now = Date.now();
    const lastCheck = get().lastUpdated;
    if (!force && lastCheck && now - lastCheck < 30_000) {
      return;
    }

    set({ isLoading: true });

    try {
      const res = await fetch(CATALOG_URL, {
        cache: 'no-store',
        signal: AbortSignal.timeout(10000),
        headers: { Accept: 'application/json' },
      });

      if (!res.ok) {
        throw new Error(`Failed to fetch latest products: ${res.status}`);
      }

      const data = await res.json();
      if (Array.isArray(data) && data.length > 0) {
        if (!data.every(p => p && typeof p.id === 'string' && typeof p.name === 'string' &&
          Array.isArray(p.plans) && p.plans.length && p.plans.every((plan: Product['plans'][number]) => plan?.price))) {
          throw new Error('Incomplete storefront catalog');
        }
        set({
          products: data as Product[],
          isLoading: false,
          lastUpdated: now,
        });

        // Cache in localStorage for instant offline / repeat visits
        try {
          localStorage.setItem(CACHE_KEY, JSON.stringify(data));
          localStorage.setItem(CACHE_TIME_KEY, now.toString());
        } catch {
          // Ignore storage quota errors
        }
      } else {
        set({ isLoading: false });
      }
    } catch {
      // In case of network failure or offline, keep existing / bundled products
      set({ isLoading: false });
    }
  },
}));

// Automatically trigger background fetch upon initial application load
if (typeof window !== 'undefined') {
  window.addEventListener('focus', () => void useProductStore.getState().fetchLatest());
  setTimeout(() => {
    useProductStore.getState().fetchLatest();
  }, 100);
}
