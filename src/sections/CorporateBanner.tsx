import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { BUSINESS } from '../config/business';

interface CorporateBannerProps {
  onEnquireClick?: () => void;
}

export function CorporateBanner({ onEnquireClick }: CorporateBannerProps) {
  return (
    <section
      aria-label="Corporate Mobility Solutions"
      className="border-t border-[#DC9D55]/30 bg-gradient-to-r from-[#061727] via-[#0E243A] to-[#061727] py-10 text-white"
    >
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 sm:px-6 md:flex-row md:items-center lg:px-8">
        <div className="flex items-center gap-4">
          <div className="hidden shrink-0 overflow-hidden rounded-[6px] bg-white p-2 shadow-xs sm:block">
            <img
              src={BUSINESS.logo.src}
              alt={BUSINESS.logo.alt}
              className="h-16 w-auto object-contain lg:h-20"
            />
          </div>
          <div>
            <h2 className="font-serif text-2xl font-semibold text-[#DC9D55] sm:text-3xl">
              {BUSINESS.corporateBanner.title}
            </h2>
            <p className="mt-1 max-w-2xl text-sm text-slate-200">
              {BUSINESS.corporateBanner.description}
            </p>
          </div>
        </div>

        {onEnquireClick ? (
          <button
            type="button"
            onClick={onEnquireClick}
            className="inline-flex min-h-[46px] shrink-0 items-center justify-center gap-2 rounded-[4px] bg-[#AF702C] px-7 py-3 text-xs font-bold uppercase tracking-[0.14em] text-white shadow-md transition-colors hover:bg-[#8D5313] cursor-pointer"
          >
            <span>{BUSINESS.corporateBanner.ctaLabel}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        ) : (
          <Link
            to="/contact?type=Corporate+%26+Business+Travel#booking"
            className="inline-flex min-h-[46px] shrink-0 items-center justify-center gap-2 rounded-[4px] bg-[#AF702C] px-7 py-3 text-xs font-bold uppercase tracking-[0.14em] text-white shadow-md transition-colors hover:bg-[#8D5313]"
          >
            <span>{BUSINESS.corporateBanner.ctaLabel}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        )}
      </div>
    </section>
  );
}
