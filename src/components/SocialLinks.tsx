import { Facebook, Instagram } from 'lucide-react';
import { BUSINESS } from '../config/business';

interface SocialLinksProps {
  variant?: 'hero' | 'contact' | 'footer';
  className?: string;
}

const SOCIAL_ITEMS = [
  {
    name: 'Instagram',
    href: BUSINESS.social.instagramUrl,
    handle: BUSINESS.social.instagramHandle,
    Icon: Instagram,
    ariaLabel: 'Follow Dnyanvi Mobility Solutions on Instagram',
  },
  {
    name: 'Facebook',
    href: BUSINESS.social.facebookUrl,
    handle: BUSINESS.social.facebookLabel,
    Icon: Facebook,
    ariaLabel: 'Follow Dnyanvi Mobility Solutions on Facebook',
  },
] as const;

export function SocialLinks({ variant = 'footer', className = '' }: SocialLinksProps) {
  if (variant === 'hero') {
    return (
      <div className={`flex flex-wrap items-center gap-3 ${className}`}>
        <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-slate-300">
          Follow Us
        </span>
        <span className="h-3.5 w-px bg-white/25" aria-hidden="true" />
        <div className="flex flex-wrap items-center gap-2.5">
          {SOCIAL_ITEMS.map(({ name, href, Icon, ariaLabel }) => (
            <a
              key={name}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={ariaLabel}
              className="inline-flex min-h-[36px] items-center gap-1.5 rounded-[4px] border border-white/20 bg-[#0E243A]/70 px-3 py-1.5 text-xs font-semibold text-slate-100 backdrop-blur-xs transition-all duration-200 hover:border-[#DC9D55] hover:text-[#DC9D55]"
            >
              <Icon className="h-3.5 w-3.5 text-[#DC9D55]" aria-hidden="true" />
              <span>{name}</span>
            </a>
          ))}
        </div>
      </div>
    );
  }

  if (variant === 'contact') {
    return (
      <div
        className={`mt-5 flex flex-col items-center justify-between gap-4 rounded-[6px] border border-[#061727]/12 bg-[#FAF9F6] px-5 py-4 sm:flex-row ${className}`}
      >
        <div className="text-center sm:text-left">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#AF702C]">
            Connect on Social Media
          </p>
          <p className="mt-0.5 text-xs text-[#4C5A69]">
            Follow our latest fleet updates, journeys, and announcements.
          </p>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-3">
          {SOCIAL_ITEMS.map(({ name, href, handle, Icon, ariaLabel }) => (
            <a
              key={name}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={ariaLabel}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-[4px] border border-[#061727]/15 bg-white px-4 py-2 text-xs font-semibold text-[#061727] shadow-2xs transition-all duration-200 hover:border-[#AF702C] hover:text-[#AF702C]"
            >
              <Icon className="h-4 w-4 text-[#AF702C]" aria-hidden="true" />
              <span>{name === 'Instagram' ? handle : name}</span>
            </a>
          ))}
        </div>
      </div>
    );
  }

  // Footer variant
  return (
    <div className={`flex flex-wrap items-center gap-2.5 ${className}`}>
      {SOCIAL_ITEMS.map(({ name, href, Icon, ariaLabel }) => (
        <a
          key={name}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={ariaLabel}
          className="inline-flex min-h-[38px] items-center gap-2 rounded-[4px] border border-white/15 bg-[#0E243A] px-3 py-1.5 text-xs font-semibold text-slate-200 transition-colors duration-200 hover:border-[#DC9D55] hover:bg-[#AF702C] hover:text-white"
        >
          <Icon className="h-3.5 w-3.5 text-[#DC9D55]" aria-hidden="true" />
          <span>{name}</span>
        </a>
      ))}
    </div>
  );
}
