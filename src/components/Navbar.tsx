import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, Phone, MessageCircle, ArrowRight } from 'lucide-react';
import { BUSINESS, NAV_ITEMS } from '../config/business';
import { Button } from './Button';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20 || document.documentElement.scrollTop > 20);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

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

  return (
    <header
      className={`sticky top-0 inset-x-0 z-50 transition-all duration-300 bg-[#061727] text-white border-b ${
        scrolled
          ? 'border-[#DC9D55]/35 shadow-[0_8px_28px_rgba(6,23,39,0.32)]'
          : 'border-[#DC9D55]/20'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-1.5 sm:px-6 sm:py-2 lg:px-8">
        {/* Brand Logo */}
        <Link
          to="/"
          className="group flex shrink-0 items-center gap-3 rounded-[4px] focus-visible:outline-2 focus-visible:outline-[#DC9D55]"
          aria-label={`${BUSINESS.name} — Home`}
        >
          <div className="overflow-hidden rounded-[6px] bg-white px-2.5 py-1 shadow-xs transition-transform duration-200 group-hover:scale-[1.01]">
            <img
              src={BUSINESS.logo.src}
              alt={BUSINESS.logo.alt}
              className="h-14 w-auto object-contain sm:h-16 lg:h-[70px]"
            />
          </div>
        </Link>

        {/* Desktop Navigation — 3 Main Pages */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-8 lg:flex">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `relative py-2 text-sm font-semibold tracking-wide transition-colors duration-200 after:absolute after:bottom-0 after:left-0 after:h-[2px] after:bg-[#DC9D55] after:transition-all after:duration-200 ${
                  isActive
                    ? 'text-[#DC9D55] after:w-full'
                    : 'text-slate-200 hover:text-[#DC9D55] after:w-0 hover:after:w-full'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Desktop Phone + CTA */}
        <div className="hidden items-center gap-4 lg:flex">
          <a
            href={BUSINESS.phoneHref}
            className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wide text-slate-200 transition-colors hover:text-[#DC9D55]"
            aria-label={`Call ${BUSINESS.phoneDisplay}`}
          >
            <Phone className="h-3.5 w-3.5 text-[#DC9D55]" aria-hidden="true" />
            <span>{BUSINESS.phoneDisplay}</span>
          </a>

          <Link
            to="/contact#booking"
            className="inline-flex min-h-[40px] items-center justify-center rounded-[4px] bg-[#AF702C] px-4 py-2 text-xs font-bold uppercase tracking-[0.12em] text-white shadow-sm transition-all duration-200 hover:bg-[#8D5313]"
          >
            Book Your Journey
          </Link>
        </div>

        {/* Mobile Hamburger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation-drawer"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex h-10 w-10 items-center justify-center rounded-[4px] border border-white/25 bg-[#0E243A] text-white transition-colors hover:border-[#DC9D55] lg:hidden cursor-pointer"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      <div
        id="mobile-navigation-drawer"
        className={`overflow-hidden border-t border-white/10 bg-[#0E243A] text-white transition-all duration-300 lg:hidden ${
          mobileOpen ? 'max-h-[460px] opacity-100' : 'max-h-0 opacity-0 pointer-events-none'
        }`}
      >
        <div className="mx-auto max-w-7xl space-y-4 px-4 py-5 sm:px-6">
          <nav aria-label="Mobile navigation" className="grid gap-1">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `flex items-center justify-between rounded-[4px] px-3 py-3 text-sm font-semibold tracking-wide transition-colors ${
                    isActive
                      ? 'bg-[#061727] text-[#DC9D55]'
                      : 'text-slate-100 hover:bg-[#061727]/60 hover:text-[#DC9D55]'
                  }`
                }
              >
                <span>{item.label}</span>
                <ArrowRight className="h-4 w-4 text-[#DC9D55]" aria-hidden="true" />
              </NavLink>
            ))}
          </nav>

          <div className="space-y-3 border-t border-white/10 pt-4">
            <div className="grid grid-cols-2 gap-2.5">
              <Button
                href={BUSINESS.phoneHref}
                variant="outlineLight"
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
                variant="outlineLight"
                size="sm"
                leftIcon={<MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />}
                className="w-full"
              >
                WhatsApp
              </Button>
            </div>
            <Link
              to="/contact#booking"
              onClick={() => setMobileOpen(false)}
              className="inline-flex min-h-[44px] w-full items-center justify-center rounded-[4px] bg-[#AF702C] px-5 py-2.5 text-xs font-bold uppercase tracking-[0.14em] text-white transition-colors hover:bg-[#8D5313]"
            >
              Book Your Journey
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
