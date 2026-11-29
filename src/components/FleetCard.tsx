import { ArrowRight, MessageCircle, Snowflake, Users } from 'lucide-react';
import type { FleetCategory } from '../config/fleet';
import { buildWhatsAppUrl } from '../lib/whatsapp';

interface FleetCardProps {
  fleet: FleetCategory;
  onSelectVehicle?: (vehiclePreference: string) => void;
}

export function FleetCard({ fleet, onSelectVehicle }: FleetCardProps) {
  const whatsappUrl = buildWhatsAppUrl(fleet.whatsappMessage);

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-[6px] border border-[#061727]/12 bg-white shadow-[0_4px_20px_rgba(6,23,39,0.05)] transition-all duration-300 hover:-translate-y-1 hover:border-[#AF702C]/55 hover:shadow-[0_14px_34px_rgba(6,23,39,0.1)]">
      {/* Vehicle Photograph */}
      <div className="relative aspect-[16/10] overflow-hidden bg-[#F1F3F5]">
        <img
          src={fleet.image}
          alt={fleet.imageAlt}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
        />
      </div>

      {/* Details Body */}
      <div className="flex flex-1 flex-col p-5 text-center">
        <h3 className="font-serif text-xl font-semibold text-[#061727]">
          {fleet.category}
        </h3>
        <p className="mt-0.5 text-xs font-semibold text-[#AF702C]">
          {fleet.models}
        </p>

        {/* Seating Capacity + AC/Non-AC Row */}
        <div className="mt-3 flex flex-wrap items-center justify-center gap-2 text-xs text-[#1C2530]">
          <span className="inline-flex items-center gap-1 rounded-[3px] border border-[#061727]/10 bg-[#FAF9F6] px-2.5 py-1 font-medium">
            <Users className="h-3.5 w-3.5 text-[#AF702C]" aria-hidden="true" />
            <span>{fleet.seatingCapacity}</span>
          </span>
          <span className="inline-flex items-center gap-1 rounded-[3px] border border-[#061727]/10 bg-[#FAF9F6] px-2.5 py-1 font-medium">
            <Snowflake className="h-3.5 w-3.5 text-[#AF702C]" aria-hidden="true" />
            <span>{fleet.acDetails}</span>
          </span>
        </div>

        <p className="mt-3 flex-1 text-xs leading-relaxed text-[#4C5A69]">
          {fleet.description}
        </p>

        {/* Actions */}
        <div className="mt-5 flex items-center gap-2 border-t border-[#061727]/8 pt-4">
          {onSelectVehicle ? (
            <button
              type="button"
              onClick={() => onSelectVehicle(fleet.bookingPreferenceOption)}
              className="inline-flex min-h-[40px] flex-1 items-center justify-center gap-1.5 rounded-[4px] bg-[#AF702C] px-3 py-2 text-[11px] font-bold uppercase tracking-[0.12em] text-white transition-colors duration-200 hover:bg-[#8D5313] cursor-pointer"
            >
              <span>Enquire Now</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          ) : null}

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`WhatsApp enquiry for ${fleet.category}`}
            className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-[4px] border border-[#061727]/15 bg-[#FAF9F6] px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.1em] text-[#061727] transition-colors hover:border-[#AF702C] hover:text-[#AF702C]"
          >
            <MessageCircle className="h-3.5 w-3.5 text-[#25D366]" aria-hidden="true" />
            <span>WhatsApp</span>
          </a>
        </div>
      </div>
    </article>
  );
}
