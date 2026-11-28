import { useEffect, useState } from 'react';
import { MessageCircle, ArrowUp } from 'lucide-react';
import { BUSINESS } from '../config/business';

export function WhatsAppButton() {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowBackToTop(window.scrollY > 520);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="fixed bottom-4 right-4 z-40 flex flex-col items-end gap-2.5 sm:bottom-6 sm:right-6">
      {showBackToTop && (
        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Back to top"
          title="Back to top"
          className="inline-flex h-11 w-11 items-center justify-center rounded-[4px] border border-[#061727]/15 bg-[#FAF9F6]/95 text-[#061727] shadow-lg backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#AF702C] hover:text-[#AF702C] cursor-pointer"
        >
          <ArrowUp className="h-4.5 w-4.5" aria-hidden="true" />
        </button>
      )}

      <a
        href={BUSINESS.whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Dnyanvi Mobility Solutions on WhatsApp"
        className="group inline-flex min-h-[48px] items-center gap-2.5 rounded-[4px] border border-[#DC9D55]/45 bg-[#061727] px-4 py-3 text-xs font-bold uppercase tracking-[0.12em] text-white shadow-[0_10px_28px_rgba(6,23,39,0.28)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#AF702C]"
      >
        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#25D366] text-white shadow-xs">
          <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
        </span>
        <span className="hidden sm:inline">WhatsApp Us</span>
      </a>
    </div>
  );
}
