import { Mail, MapPin, Phone, MessageCircle } from 'lucide-react';
import { BUSINESS, NAV_ITEMS } from '../config/business';
import { Button } from './Button';

const FOOTER_SERVICES = [
  'Local Car Rentals',
  'Airport Transfers',
  'Outstation Travel',
  'Holiday Packages',
  'Pilgrimage Tours',
  'Corporate Travel',
];

export function Footer() {
  return (
    <footer className="border-t border-[#AF702C]/25 bg-[#061727] text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <a
              href="#home"
              className="inline-block rounded-[4px] bg-[#FDFDFD] p-2.5 shadow-sm ring-1 ring-white/15"
              aria-label={`${BUSINESS.name} — Back to top`}
            >
              <img
                src={BUSINESS.logo.src}
                alt={BUSINESS.logo.alt}
                className="h-16 w-auto object-contain"
              />
            </a>

            <div>
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#DC9D55]">
                {BUSINESS.tagline}
              </p>
              <p className="mt-2.5 max-w-sm text-sm leading-relaxed text-slate-300/90">
                {BUSINESS.footerDescription}
              </p>
            </div>

            <Button href="#booking" variant="primary" size="md">
              BOOK YOUR JOURNEY
            </Button>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="font-serif text-base font-semibold text-white">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-sm text-slate-300 transition-colors hover:text-[#DC9D55]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h3 className="font-serif text-base font-semibold text-white">
              Services
            </h3>
            <ul className="mt-4 space-y-2.5">
              {FOOTER_SERVICES.map((serviceLabel) => (
                <li key={serviceLabel}>
                  <a
                    href="#services"
                    className="text-sm text-slate-300 transition-colors hover:text-[#DC9D55]"
                  >
                    {serviceLabel}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h3 className="font-serif text-base font-semibold text-white">
              Connect With Us
            </h3>
            <ul className="mt-4 space-y-3.5 text-sm">
              <li>
                <a
                  href={BUSINESS.phoneHref}
                  className="inline-flex items-start gap-2.5 text-slate-200 transition-colors hover:text-[#DC9D55]"
                >
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#DC9D55]" aria-hidden="true" />
                  <span>{BUSINESS.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={BUSINESS.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-start gap-2.5 text-slate-200 transition-colors hover:text-[#DC9D55]"
                >
                  <MessageCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#DC9D55]" aria-hidden="true" />
                  <span>WhatsApp: {BUSINESS.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={BUSINESS.emailHref}
                  className="inline-flex items-start gap-2.5 break-all text-slate-200 transition-colors hover:text-[#DC9D55]"
                >
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#DC9D55]" aria-hidden="true" />
                  <span>{BUSINESS.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={BUSINESS.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-start gap-2.5 text-slate-300 transition-colors hover:text-[#DC9D55]"
                >
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#DC9D55]" aria-hidden="true" />
                  <span>
                    {BUSINESS.address.street},<br />
                    {BUSINESS.address.locality},<br />
                    {BUSINESS.address.cityStatePin}
                  </span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-7 text-center text-xs text-slate-400 sm:flex-row sm:text-left">
          <p>© {BUSINESS.copyrightYear} {BUSINESS.name}. All Rights Reserved.</p>
          <p className="text-[#DC9D55]/90">{BUSINESS.closingStatement}</p>
        </div>
      </div>
    </footer>
  );
}
