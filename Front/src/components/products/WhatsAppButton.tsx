import { motion } from 'framer-motion';
import { getWhatsAppChatLink, getTelegramChatLink } from '@/utils/whatsapp';
import storeConfig from '@/config/storeConfig.json';
import { WhatsAppColorIcon, TelegramIcon } from '@/components/common/BrandIcons';

export default function WhatsAppButton() {
  return (
    <div className="fixed bottom-5 right-3 z-30 hidden min-[1360px]:flex flex-col items-end gap-2.5 sm:gap-3 pointer-events-auto">
      {/* Telegram Floating Button */}
      <motion.a
        href={getTelegramChatLink()}
        target="_blank"
        rel="noopener noreferrer"
        id="floating-telegram"
        aria-label="Chat on Telegram"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1.8, type: 'spring', damping: 15, stiffness: 200 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        className="flex items-center gap-2 p-3 rounded-full bg-sky-500 text-white shadow-xl shadow-sky-500/20 hover:bg-sky-600 transition-all font-bold text-xs"
        title={`Chat on Telegram — @${storeConfig.telegramUsername}`}
      >
        <TelegramIcon className="w-5 h-5 flex-shrink-0" />
        <span className="sr-only">Telegram</span>
      </motion.a>

      {/* WhatsApp Floating Button */}
      <motion.a
        href={getWhatsAppChatLink()}
        target="_blank"
        rel="noopener noreferrer"
        id="floating-whatsapp"
        aria-label="Chat on WhatsApp"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 2, type: 'spring', damping: 15, stiffness: 200 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        className="relative flex items-center gap-2 p-2.5 rounded-full bg-gradient-to-br from-emerald-500 to-green-600 text-white shadow-xl shadow-emerald-500/25 hover:shadow-emerald-500/35 transition-all font-bold text-xs"
        title={`Chat on WhatsApp — ${storeConfig.whatsappNumber}`}
      >
        <WhatsAppColorIcon className="w-6 h-6 flex-shrink-0" />
        <span className="sr-only">WhatsApp</span>

      </motion.a>
    </div>
  );
}
