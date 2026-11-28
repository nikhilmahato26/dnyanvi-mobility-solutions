import { useEffect, useState } from 'react';
import { Menu, X, Phone, MessageCircle, ArrowRight } from 'lucide-react';
import { BUSINESS, NAV_ITEMS } from '../config/business';
import { Button } from './Button';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36 || document.documentElement.scrollTop > 36);
    };
    onScroll();
    const rafId = requestAnimationFrame(onScroll);
    const timerId = window.setTimeout(onScroll, 120);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('hashchange', onScroll);
    return () => {
      cancelAnimationFrame(rafId);
      window.clearTimeout(timerId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('hashchange', onScroll);
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth >= 1024) setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || mobileOpen
          ? 'bg-[#FAF9F6]/97 text-[#061727] shadow-[0_6px_28px_rgba(6,23,39,0.08)] backdrop-blur-md border-b border-[#061727]/10'
          : 'bg-gradient-to-b from-[#061727]/85 via-[#061727]/55 to-transparent text-white'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-2.5 sm:px-6 lg:px-8">
        {/* Supplied Dnyanvi Mobility Solutions Logo */}
        <a
          href="#home"
          onClick={handleLinkClick}
          className="group flex shrink-0 items-center gap-3 focus-visible:outline-2 focus-visible:outline-[#AF702C] rounded-[4px]"
          aria-label={`${BUSINESS.name} — Home`}
        >
          <div className="overflow-hidden rounded-[4px] bg-[#FDFDFD] px-2 py-1 shadow-xs ring-1 ring-[#061727]/10 transition-transform duration-200 group-hover:scale-[1.01]">
            <img
              src={BUSINESS.logo.src}
              alt={BUSINESS.logo.alt}
              className="h-11 w-auto object-contain sm:h-12 md:h-13"
            />
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-6 xl:gap-8 lg:flex">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`relative py-1.5 text-[13px] font-semibold uppercase tracking-[0.11em] transition-colors duration-200 after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-0 after:bg-[#AF702C] after:transition-all after:duration-200 hover:after:w-full ${
                scrolled
                  ? 'text-[#061727]/85 hover:text-[#AF702C]'
                  : 'text-white/90 hover:text-[#DC9D55]'
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Desktop Action & CTA */}
        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={BUSINESS.phoneHref}
            className={`hidden xl:inline-flex items-center gap-1.5 text-xs font-semibold tracking-wide transition-colors ${
              scrolled
                ? 'text-[#061727]/80 hover:text-[#AF702C]'
                : 'text-white/85 hover:text-[#DC9D55]'
            }`}
            aria-label={`Call ${BUSINESS.phoneDisplay}`}
          >
            <Phone className="h-3.5 w-3.5 text-[#AF702C]" aria-hidden="true" />
            <span>{BUSINESS.phoneDisplay}</span>
          </a>

          <Button href="#booking" variant="primary" size="sm">
            BOOK YOUR JOURNEY
          </Button>
        </div>

        {/* Mobile Hamburger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation-drawer"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className={`inline-flex h-11 w-11 items-center justify-center rounded-[4px] border transition-colors lg:hidden cursor-pointer ${
            scrolled || mobileOpen
              ? 'border-[#061727]/15 text-[#061727] hover:bg-[#061727]/5'
              : 'border-white/25 bg-[#061727]/40 text-white hover:bg-[#061727]/70'
          }`}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      <div
        id="mobile-navigation-drawer"
        className={`overflow-hidden border-t border-[#061727]/10 bg-[#FAF9F6] text-[#061727] transition-all duration-300 lg:hidden ${
          mobileOpen ? 'max-h-[540px] opacity-100' : 'max-h-0 opacity-0 pointer-events-none'
        }`}
      >
        <div className="mx-auto max-w-7xl space-y-4 px-4 py-5 sm:px-6">
          <nav aria-label="Mobile navigation" className="grid gap-1">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={handleLinkClick}
                className="flex items-center justify-between rounded-[4px] px-3 py-3 text-sm font-semibold uppercase tracking-[0.12em] text-[#061727] transition-colors hover:bg-[#061727]/5 hover:text-[#AF702C]"
              >
                <span>{item.label}</span>
                <ArrowRight className="h-4 w-4 text-[#AF702C]" aria-hidden="true" />
              </a>
            ))}
          </nav>

          <div className="border-t border-[#061727]/10 pt-4 space-y-3">
            <div className="grid grid-cols-2 gap-2.5">
              <Button
                href={BUSINESS.phoneHref}
                variant="outline"
                size="sm"
                leftIcon={<Phone className="h-3.5 w-3.5" aria-hidden="true" />}
                className="w-full"
              >
                Call Now
              </Button>
              <Button
                href={BUSINESS.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                variant="navy"
                size="sm"
                leftIcon={<MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />}
                className="w-full"
              >
                WhatsApp
              </Button>
            </div>
            <Button
              href="#booking"
              onClick={handleLinkClick}
              variant="primary"
              size="md"
              className="w-full"
            >
              BOOK YOUR JOURNEY
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
