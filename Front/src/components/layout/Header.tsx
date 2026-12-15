import { useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { ChevronDown, Menu, Moon, Sun, Search, ShoppingCart, X } from 'lucide-react';
import { useThemeStore } from '@/stores/themeStore';
import config from '@/config/storeConfig.json';
import categories from '@/data/categories.json';
import { useCartStore } from '@/stores/cartStore';
import { getAssetUrl } from '@/utils/assets';

export default function Header() {
  const [open, setOpen] = useState(false);
  const { totalCount, openCart } = useCartStore();
  const { pathname } = useLocation();
  const { theme, toggleTheme } = useThemeStore();
  const navigate = useNavigate();

  return (
    <header className="shop-header" onBlur={e => {
      if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
    }} onKeyDown={e => {
      if (e.key === 'Escape') setOpen(false);
    }}>
      <div className="container-main shop-bar">
        <Link to="/" className="shop-brand" onClick={() => setOpen(false)}>
          <img src={getAssetUrl(config.logo)} alt="" width="44" height="44" />
          {config.shopName}
        </Link>
        <nav id="shop-nav" aria-label="Main" className={open ? 'expanded' : ''}
          onClick={() => setOpen(false)}>
          <NavLink to="/">Home</NavLink>
          <NavLink to="/products">All products</NavLink>
          <button className="category-toggle" aria-expanded={open}
            onClick={e => { e.stopPropagation(); setOpen(!open); }}>
            Categories <ChevronDown size={14} />
          </button>
          <NavLink to="/faq">FAQ</NavLink>
          <NavLink to="/contact">Contact</NavLink>
          <div className="mobile-categories">
            {categories.map(c => <Link key={c.id} to={'/category/' + c.slug}>{c.name}</Link>)}
          </div>
        </nav>
        <form className={pathname === '/products' || pathname.startsWith('/category/') ? 'catalog-search' : undefined} role="search" onSubmit={e => {
          e.preventDefault();
          const query = String(new FormData(e.currentTarget).get('q')).trim();
          navigate(query ? '/products?q=' + encodeURIComponent(query) : '/products');
          e.currentTarget.reset();
          setOpen(false);
        }}>
          <button aria-label="Search"><Search size={18} /></button>
          <input name="q" type="search" aria-label="Search products" placeholder="Search products…" />
        </form>
        <button className="theme-toggle" onClick={toggleTheme}
          aria-label={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}>
          {theme === 'light' ? <Moon size={19} /> : <Sun size={20} />}
        </button>
        <button className="shop-cart" aria-label={`Cart, ${totalCount()} items`}
          onClick={() => { setOpen(false); openCart(); }}>
          <ShoppingCart size={19} /> <b>Cart</b> <span key={totalCount()}>{totalCount()}</span>
        </button>
        <button className="shop-menu" aria-expanded={open} aria-controls="shop-nav"
          aria-label="Toggle navigation" onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}
