import { WhatsAppGlyph } from './Icons';

interface FloatingWhatsAppProps {
  onClick: () => void;
}

export function FloatingWhatsApp({ onClick }: FloatingWhatsAppProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="Chat with us on WhatsApp"
      className="fixed bottom-6 right-6 z-50 inline-flex items-center gap-2.5 rounded-full bg-whatsapp text-on-whatsapp px-4 py-3 shadow-lg transition-transform duration-150 ease-out hover:-translate-y-1 hover:shadow-xl cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-whatsapp focus-visible:ring-offset-2"
    >
      <WhatsAppGlyph size={22} />
      <span className="hidden sm:inline font-label text-label-lg whitespace-nowrap">WhatsApp</span>
    </button>
  );
}
