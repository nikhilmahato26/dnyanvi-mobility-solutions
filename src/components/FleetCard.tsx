import { ArrowRight, Snowflake, Users } from 'lucide-react';
import type { FleetCategory } from '../config/fleet';
import { buildWhatsAppUrl } from '../lib/whatsapp';

interface FleetCardProps {
  fleet: FleetCategory;
  onSelectVehicle?: (vehiclePreference: string) => void;
}

export function FleetCard({ fleet, onSelectVehicle }: FleetCardProps) {
  const whatsappUrl = buildWhatsAppUrl(fleet.whatsappMessage);
  const hasOpenParen = fleet.seatingCapacity.startsWith('(');

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-[10px] border border-[#061727]/10 bg-white shadow-[0_4px_20px_rgba(6,23,39,0.06)] transition-all duration-300 hover:-translate-y-1 hover:border-[#AF702C]/50 hover:shadow-[0_14px_34px_rgba(6,23,39,0.1)]">
      {/* Clean Vehicle Showcase Image */}
      <div className="relative aspect-[16/10] overflow-hidden bg-[#F4F5F7]">
        <img
          src={fleet.image}
          alt={fleet.imageAlt}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
        />
      </div>

      {/* Centered Card Details matching Reference */}
      <div className="flex flex-1 flex-col items-center px-5 pt-4 pb-6 text-center">
        <h3 className="font-serif text-xl font-bold text-[#061727]">
          {fleet.category}
        </h3>

        {fleet.models && (
          <p className="mt-0.5 text-sm font-medium text-[#1C2530]">
            {fleet.models}
          </p>
        )}

        {/* Seating Capacity | AC Meta Line */}
        <div className="mt-2.5 flex flex-wrap items-center justify-center gap-2 text-xs font-medium text-[#1C2530]">
          <span className="inline-flex items-center gap-1.5">
            <Users className="h-3.5 w-3.5 text-[#061727]" aria-hidden="true" />
            <span>{fleet.seatingCapacity}</span>
          </span>
          <span className="text-[#061727]/30" aria-hidden="true">
            |
          </span>
          <span className="inline-flex items-center gap-1">
            <Snowflake className="h-3.5 w-3.5 text-[#061727]" aria-hidden="true" />
            <span>
              {fleet.acDetails}
              {hasOpenParen ? ')' : ''}
            </span>
          </span>
        </div>

        {/* Single Centered Golden Enquire CTA matching Reference */}
        <div className="mt-auto w-full pt-5">
          {onSelectVehicle ? (
            <button
              type="button"
              onClick={() => onSelectVehicle(fleet.bookingPreferenceOption)}
              className="inline-flex min-h-[42px] w-full max-w-[200px] items-center justify-center gap-2 rounded-[6px] bg-gradient-to-b from-[#CF8E3B] to-[#AD6D22] px-5 py-2.5 text-xs font-bold tracking-wide text-white shadow-[0_4px_12px_rgba(175,112,44,0.28)] transition-all duration-200 hover:from-[#BD7D2D] hover:to-[#965B17] hover:shadow-[0_6px_16px_rgba(175,112,44,0.36)] cursor-pointer"
            >
              <span>Enquire Now</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          ) : (
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[42px] w-full max-w-[200px] items-center justify-center gap-2 rounded-[6px] bg-gradient-to-b from-[#CF8E3B] to-[#AD6D22] px-5 py-2.5 text-xs font-bold tracking-wide text-white shadow-[0_4px_12px_rgba(175,112,44,0.28)] transition-all duration-200 hover:from-[#BD7D2D] hover:to-[#965B17]"
            >
              <span>Enquire Now</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
