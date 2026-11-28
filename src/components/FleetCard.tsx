import { useState } from 'react';
import { MessageCircle, ArrowUpRight, Images } from 'lucide-react';
import type { FleetCategory } from '../config/fleet';
import { buildWhatsAppUrl } from '../lib/whatsapp';

interface FleetCardProps {
  fleet: FleetCategory;
  onSelectVehicle?: (vehiclePreference: string) => void;
}

export function FleetCard({ fleet, onSelectVehicle }: FleetCardProps) {
  const [showSecondary, setShowSecondary] = useState(false);
  const currentImage = showSecondary && fleet.secondaryImage ? fleet.secondaryImage : fleet.image;
  const whatsappUrl = buildWhatsAppUrl(fleet.whatsappMessage);

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-[4px] border border-[#061727]/12 bg-white shadow-[0_2px_18px_rgba(6,23,39,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-[#AF702C]/50 hover:shadow-[0_14px_34px_rgba(6,23,39,0.09)]">
      {/* Image */}
      <div className="relative aspect-[4/3] overflow-hidden bg-[#061727]">
        <img
          src={currentImage}
          alt={fleet.imageAlt}
          loading="lazy"
          decoding="async"
          width={1000}
          height={750}
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#061727]/65 via-transparent to-transparent"
          aria-hidden="true"
        />

        <span className="absolute left-3.5 top-3.5 rounded-[3px] bg-[#061727]/78 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-white/90 backdrop-blur-xs">
          Representative Photo
        </span>

        {fleet.secondaryImage && (
          <button
            type="button"
            onClick={() => setShowSecondary((prev) => !prev)}
            className="absolute bottom-3.5 right-3.5 inline-flex items-center gap-1.5 rounded-[3px] border border-white/30 bg-[#061727]/80 px-2.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.1em] text-white backdrop-blur-xs transition-colors hover:border-[#DC9D55] hover:text-[#DC9D55] cursor-pointer"
            aria-label={`Switch between ${fleet.title} representative views`}
          >
            <Images className="h-3 w-3" aria-hidden="true" />
            <span>{showSecondary ? 'View Hycross' : 'View Crysta'}</span>
          </button>
        )}
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-6">
        <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#AF702C]">
          {fleet.subtitle}
        </span>
        <h3 className="mt-1.5 font-serif text-[1.35rem] font-semibold leading-snug text-[#061727]">
          {fleet.title}
        </h3>
        <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#4C5A69]">
          {fleet.description}
        </p>

        {/* Ideal For Tags */}
        <div className="mt-4 flex flex-wrap gap-1.5">
          {fleet.idealFor.map((tag) => (
            <span
              key={tag}
              className="rounded-[3px] border border-[#061727]/10 bg-[#F1F3F5] px-2.5 py-1 text-[11px] font-medium text-[#1C2530]"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Actions */}
        <div className="mt-6 flex flex-col gap-2.5 border-t border-[#061727]/8 pt-4">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-[4px] bg-[#AF702C] px-4 py-2 text-[11px] font-bold uppercase tracking-[0.12em] text-white transition-colors duration-200 hover:bg-[#8D5313] cursor-pointer"
          >
            <MessageCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>ENQUIRE ABOUT THIS VEHICLE</span>
          </a>

          {onSelectVehicle && (
            <button
              type="button"
              onClick={() => onSelectVehicle(fleet.bookingPreferenceOption)}
              className="inline-flex min-h-[38px] w-full items-center justify-center gap-1.5 rounded-[4px] border border-[#061727]/15 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.11em] text-[#061727] transition-colors hover:border-[#AF702C] hover:text-[#AF702C] cursor-pointer"
              title="Prefill this vehicle in the booking enquiry form"
            >
              <span>Select in Booking Form</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
