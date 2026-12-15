import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, CodeXml, Gamepad2, GraduationCap, Play, Wallet, Zap } from 'lucide-react';
import categories from '@/data/categories.json';
import { getWhatsAppChatLink } from '@/utils/whatsapp';
import { getAssetUrl } from '@/utils/assets';
import { WhatsAppColorIcon } from '../common/BrandIcons';

const icons = { ai: Sparkles, developer: CodeXml, gaming: Gamepad2,
  education: GraduationCap, subscriptions: Play, wallet: Wallet };

// Positions are relative to the uncropped 3:2 illustration.
const shortcuts = [
  { app: 'Microsoft', x: 12, y: 53 },
  { app: 'ChatGPT', x: 25, y: 27 },
  { app: 'Coursera', x: 47, y: 15 },
  { app: 'Canva', x: 73, y: 18 },
  { app: 'Netflix', x: 89, y: 42 },
  { app: 'Adobe', x: 74, y: 70 },
];

export default function Hero() {
  return (
    <div className="container-main">
      <section className="store-hero">
        <div className="hero-copy">
          <div className="hero-kicker"><Zap size={15} fill="currentColor" /> Digital delivery across Sri Lanka</div>
          <h1>Premium apps.<br /><span>Smarter prices.</span></h1>
          <p>Explore AI tools, software, courses and entertainment subscriptions. Choose a plan and order in minutes.</p>
          <div className="store-actions">
            <Link to="/products">Shop all products <ArrowRight size={17} /></Link>
            <a href={getWhatsAppChatLink()} target="_blank" rel="noopener noreferrer">
              <WhatsAppColorIcon className="size-5" /> WhatsApp
            </a>
          </div>
        </div>
        <nav className="app-art" aria-label="Browse by app">
          <img src={getAssetUrl('/assets/brand/digital-laptop.webp')} alt="" width="1152" height="768" fetchPriority="high" />
          {shortcuts.map(({app, x, y}) => (
            <Link key={app} to={'/products?q=' + app} aria-label={'Shop ' + app}
              style={{ left: x + '%', top: y + '%' }}>
              <span>{app} <ArrowRight size={13} /></span>
            </Link>
          ))}
        </nav>
      </section>
      <nav className="shop-categories" aria-label="Shop by category">
        {categories.map(c => {
          const Icon = icons[c.id as keyof typeof icons] ?? Sparkles;
          return <Link key={c.id} to={'/category/' + c.slug} data-category={c.id}>
            <span><Icon size={22} /></span>{c.name}
          </Link>;
        })}
      </nav>
    </div>
  );
}
