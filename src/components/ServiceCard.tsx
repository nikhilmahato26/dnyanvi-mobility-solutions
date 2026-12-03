import {
  Briefcase,
  Bus,
  Car,
  Crown,
  Plane,
  Route,
  MessageCircle,
  ArrowUpRight,
} from 'lucide-react';
import type { ServiceIconName, ServiceItem } from '../config/services';
import { buildWhatsAppUrl } from '../lib/whatsapp';

const ICON_MAP: Record<ServiceIconName, typeof Car> = {
  plane: Plane,
  briefcase: Briefcase,
  car: Car,
  route: Route,
  bus: Bus,
  crown: Crown,
};

interface ServiceCardProps {
  service: ServiceItem;
  onSelectForBooking?: (travelType: string) => void;
}

export function ServiceCard({ service, onSelectForBooking }: ServiceCardProps) {
  const Icon = ICON_MAP[service.iconName];
  const whatsappUrl = buildWhatsAppUrl(service.whatsappMessage);

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-[6px] border border-[#061727]/12 bg-white shadow-[0_4px_20px_rgba(6,23,39,0.05)] transition-all duration-300 hover:-translate-y-1 hover:border-[#AF702C]/50 hover:shadow-[0_14px_34px_rgba(6,23,39,0.1)]">
      {/* 4:3 Image Frame */}
      <div className="relative aspect-[4/3] overflow-hidden bg-[#061727]">
        <img
          src={service.image}
          alt={service.imageAlt}
          loading="lazy"
          decoding="async"
          width={1200}
          height={896}
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#061727]/55 via-transparent to-transparent"
          aria-hidden="true"
        />
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex items-start gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[4px] border border-[#AF702C]/25 bg-[#FAF6EE] text-[#AF702C]">
            <Icon className="h-5 w-5" aria-hidden="true" />
          </div>
          <h3 className="font-serif text-lg font-semibold leading-snug text-[#061727] transition-colors group-hover:text-[#AF702C]">
            {service.title}
          </h3>
        </div>

        <p className="mt-3 flex-1 text-sm leading-relaxed text-[#4C5A69]">
          {service.description}
        </p>

        <div className="mt-5 flex items-center justify-between gap-2 border-t border-[#061727]/8 pt-4">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-[4px] bg-[#061727] px-3.5 py-2 text-[11px] font-bold uppercase tracking-[0.12em] text-white transition-colors duration-200 hover:bg-[#AF702C] cursor-pointer"
          >
            <MessageCircle className="h-3.5 w-3.5 text-[#25D366]" aria-hidden="true" />
            <span>Enquire Now</span>
          </a>

          {onSelectForBooking && (
            <button
              type="button"
              onClick={() => onSelectForBooking(service.bookingTypeOption)}
              className="inline-flex min-h-[38px] items-center gap-1 text-xs font-semibold text-[#AF702C] transition-colors hover:text-[#8D5313] cursor-pointer"
            >
              <span>Book Form</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
