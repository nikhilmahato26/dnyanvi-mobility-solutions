import { MapPin, MessageCircle } from 'lucide-react';
import type { DestinationItem } from '../config/destinations';
import { buildWhatsAppUrl } from '../lib/whatsapp';

interface DestinationCardProps {
  destination: DestinationItem;
  featured?: boolean;
  onPlanInForm?: (destinationName: string, isPilgrimage: boolean) => void;
}

export function DestinationCard({
  destination,
  featured = false,
  onPlanInForm,
}: DestinationCardProps) {
  const whatsappUrl = buildWhatsAppUrl(destination.whatsappMessage);

  return (
    <article
      className={`group relative flex flex-col justify-end overflow-hidden rounded-[4px] bg-[#061727] shadow-[0_4px_24px_rgba(6,23,39,0.12)] ${
        featured ? 'min-h-[340px] sm:min-h-[380px]' : 'min-h-[320px] sm:min-h-[340px]'
      }`}
    >
      <img
        src={destination.image}
        alt={destination.imageAlt}
        loading="lazy"
        decoding="async"
        width={1000}
        height={750}
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-108"
      />

      {/* Gradient Overlay */}
      <div
        className="absolute inset-0 bg-gradient-to-t from-[#061727] via-[#061727]/55 to-[#061727]/15 transition-opacity duration-300 group-hover:via-[#061727]/68"
        aria-hidden="true"
      />

      {/* Category Pill */}
      <div className="relative z-10 flex h-full flex-col justify-between p-5 sm:p-6">
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-[3px] border border-[#DC9D55]/45 bg-[#061727]/75 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-[#DC9D55] backdrop-blur-xs">
            <MapPin className="h-3 w-3" aria-hidden="true" />
            <span>{destination.category}</span>
          </span>
        </div>

        <div>
          <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#DC9D55]">
            {destination.region}
          </p>
          <h3 className="mt-1 font-serif text-2xl font-semibold text-white">
            {destination.name}
          </h3>
          <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-slate-200/95">
            {destination.description}
          </p>

          <div className="mt-4 flex flex-wrap items-center gap-2.5 pt-1">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[40px] items-center gap-2 rounded-[4px] bg-[#AF702C] px-4 py-2 text-[11px] font-bold uppercase tracking-[0.14em] text-white transition-colors duration-200 hover:bg-[#8D5313] cursor-pointer"
            >
              <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
              <span>PLAN YOUR TRIP</span>
            </a>

            {onPlanInForm && (
              <button
                type="button"
                onClick={() =>
                  onPlanInForm(
                    destination.name,
                    destination.category === 'Pilgrimage'
                  )
                }
                className="inline-flex min-h-[40px] items-center rounded-[4px] border border-white/30 bg-white/10 px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.1em] text-white backdrop-blur-xs transition-colors hover:border-[#DC9D55] hover:bg-[#AF702C]/25 cursor-pointer"
              >
                Enquiry Form
              </button>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
