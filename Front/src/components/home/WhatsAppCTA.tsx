import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { getWhatsAppChatLink, getTelegramChatLink } from '@/utils/whatsapp';
import { WhatsAppColorIcon, TelegramIcon } from '@/components/common/BrandIcons';

export default function WhatsAppCTA() {
  return (
    <section className="container-main shop-support">
      <div>
        <h2>Need help choosing a plan?</h2>
        <p>Message us about pricing, activation or your order.</p>
      </div>
      <div className="store-actions">
        <a href={getWhatsAppChatLink()} target="_blank" rel="noopener noreferrer">
          <WhatsAppColorIcon className="size-4" /> WhatsApp
        </a>
        <a href={getTelegramChatLink()} target="_blank" rel="noopener noreferrer">
          <TelegramIcon className="size-4 fill-current" /> Telegram
        </a>
        <Link to="/products">All products <ArrowRight size={16} /></Link>
      </div>
    </section>
  );
}
