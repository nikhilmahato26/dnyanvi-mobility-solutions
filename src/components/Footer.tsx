import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone, MessageCircle } from 'lucide-react';
import { BUSINESS, NAV_ITEMS } from '../config/business';
import { SERVICES } from '../config/services';
import { SocialLinks } from './SocialLinks';

export function Footer() {
  return (
    <footer className="border-t border-[#AF702C]/30 bg-[#061727] text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="space-y-4 lg:col-span-4">
            <Link
              to="/"
              className="inline-block rounded-[6px] bg-white p-2.5 shadow-sm"
              aria-label={`${BUSINESS.name} — Back to home`}
            >
              <img
                src={BUSINESS.logo.src}
                alt={BUSINESS.logo.alt}
                className="h-20 w-auto object-contain sm:h-24"
              />
            </Link>

            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#DC9D55]">
                {BUSINESS.tagline}
              </p>
              <p className="mt-2 max-w-sm text-sm leading-relaxed text-slate-300/90">
                {BUSINESS.footerDescription}
              </p>
            </div>

            <SocialLinks variant="footer" className="pt-1" />
          </div>

          {/* Quick Links (3 Pages Only) */}
          <div className="lg:col-span-2">
            <h3 className="font-serif text-base font-semibold text-white">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5">
              {NAV_ITEMS.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-sm text-slate-300 transition-colors hover:text-[#DC9D55]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* 6 Main Services */}
          <div className="lg:col-span-3">
            <h3 className="font-serif text-base font-semibold text-white">
              Our Services
            </h3>
            <ul className="mt-4 space-y-2.5">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <Link
                    to="/services-fleet#services"
                    className="text-sm text-slate-300 transition-colors hover:text-[#DC9D55]"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect With Us */}
          <div className="lg:col-span-3">
            <h3 className="font-serif text-base font-semibold text-white">
              Connect With Us
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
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
        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-center text-xs text-slate-400 sm:flex-row sm:text-left">
          <p>© {BUSINESS.copyrightYear} {BUSINESS.name}. All Rights Reserved.</p>
          <p className="text-[#DC9D55]/90">{BUSINESS.closingStatement}</p>
        </div>
      </div>
    </footer>
  );
}
