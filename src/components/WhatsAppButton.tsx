import { MessageCircle } from 'lucide-react';

const WHATSAPP_NUMBER = '254110343757';
const WHATSAPP_MESSAGE = encodeURIComponent(
  "Hello Opsloom, I'd like to discuss digital transformation solutions for our manufacturing operations."
);
export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MESSAGE}`;

export default function WhatsAppButton() {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp (+254 110 343 757)"
      className="fixed bottom-5 right-5 z-40 group flex items-center gap-2.5 rounded-full bg-[#16A34A] hover:bg-[#15803D] text-white px-4 py-3 sm:px-5 sm:py-3.5 shadow-[0_10px_28px_rgba(22,163,74,0.38)] hover:shadow-[0_14px_34px_rgba(22,163,74,0.52)] transition-all duration-200 hover:-translate-y-0.5 border border-emerald-400/40"
    >
      <span className="relative flex items-center justify-center">
        <span className="absolute inset-0 rounded-full bg-white/30 animate-ping opacity-60 pointer-events-none" />
        <MessageCircle size={22} className="relative fill-white/15" />
      </span>
      <span className="text-sm font-semibold whitespace-nowrap hidden sm:inline">
        WhatsApp Us
      </span>
    </a>
  );
}
