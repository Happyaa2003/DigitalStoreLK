import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, CodeXml, Gamepad2, GraduationCap, Play, Wallet, Zap, MessageCircle } from 'lucide-react';
import categories from '@/data/categories.json';
import { getWhatsAppChatLink } from '@/utils/whatsapp';

const icons = { ai: Sparkles, developer: CodeXml, gaming: Gamepad2,
  education: GraduationCap, subscriptions: Play, wallet: Wallet };

export default function Hero() {
  return (
    <div className="container-main">
      <section className="store-hero">
        <div className="hero-copy">
          <div className="hero-kicker"><Zap size={15} fill="currentColor" /> Digital delivery across Sri Lanka</div>
          <h1>Premium tools.<br /><span>Smarter prices.</span></h1>
          <p>Shop AI subscriptions, software licenses, online courses and gaming essentials in one place.</p>
          <div className="store-actions">
            <Link to="/products">Browse products <ArrowRight size={17} /></Link>
            <a href={getWhatsAppChatLink()} target="_blank" rel="noopener noreferrer">
              <MessageCircle size={17} /> WhatsApp
            </a>
          </div>
        </div>
        <div className="shop-art" aria-hidden="true">
          <div className="orbit" />
          <div className="bolt-bag"><Zap strokeWidth={1} fill="white" /></div>
          <div className="tile tile-ai"><Sparkles /></div>
          <div className="tile tile-game"><Gamepad2 /></div>
          <div className="tile tile-code"><CodeXml /></div>
          <div className="tile tile-play"><Play fill="currentColor" /></div>
        </div>
      </section>
      <nav className="shop-categories" aria-label="Shop by category">
        {categories.map(c => {
          const Icon = icons[c.id as keyof typeof icons] ?? Sparkles;
          return <Link key={c.id} to={'/category/' + c.slug}>
            <span><Icon size={21} /></span>{c.name}
          </Link>;
        })}
      </nav>
    </div>
  );
}
