import {
  Briefcase,
  Bus,
  Car,
  Crown,
  Heart,
  Landmark,
  MessageCircle,
  Mountain,
  Plane,
  Route,
  ArrowUpRight,
} from 'lucide-react';
import type { ServiceIconName, ServiceItem } from '../config/services';
import { buildWhatsAppUrl } from '../lib/whatsapp';

const ICON_MAP: Record<ServiceIconName, typeof Car> = {
  car: Car,
  plane: Plane,
  route: Route,
  'mountain-sun': Mountain,
  landmark: Landmark,
  crown: Crown,
  heart: Heart,
  bus: Bus,
  briefcase: Briefcase,
};

interface ServiceCardProps {
  service: ServiceItem;
  onSelectForBooking?: (travelType: string) => void;
}

export function ServiceCard({ service, onSelectForBooking }: ServiceCardProps) {
  const Icon = ICON_MAP[service.iconName];
  const whatsappUrl = buildWhatsAppUrl(service.whatsappMessage);

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-[4px] border border-[#061727]/10 bg-white shadow-[0_2px_16px_rgba(6,23,39,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-[#AF702C]/45 hover:shadow-[0_14px_34px_rgba(6,23,39,0.09)]">
      {/* 4:3 Image Frame */}
      <div className="relative aspect-[4/3] overflow-hidden bg-[#061727]">
        <img
          src={service.image}
          alt={service.imageAlt}
          loading="lazy"
          decoding="async"
          width={1000}
          height={750}
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#061727]/65 via-[#061727]/10 to-transparent"
          aria-hidden="true"
        />
        <span className="absolute left-4 top-4 rounded-[3px] bg-[#061727]/80 px-2.5 py-1 text-[11px] font-bold tracking-[0.18em] text-[#DC9D55] backdrop-blur-xs">
          {service.number}
        </span>
        <div className="absolute bottom-3.5 right-4 flex h-10 w-10 items-center justify-center rounded-[4px] border border-[#DC9D55]/40 bg-[#061727]/85 text-[#DC9D55] backdrop-blur-xs">
          <Icon className="h-4.5 w-4.5" aria-hidden="true" />
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-serif text-xl font-semibold leading-snug text-[#061727] transition-colors group-hover:text-[#AF702C]">
          {service.title}
        </h3>
        <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#4C5A69]">
          {service.description}
        </p>

        <div className="mt-6 flex items-center justify-between gap-3 border-t border-[#061727]/8 pt-4">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[40px] items-center gap-2 rounded-[4px] bg-[#061727] px-4 py-2 text-[11px] font-bold uppercase tracking-[0.14em] text-white transition-colors duration-200 hover:bg-[#AF702C] cursor-pointer"
          >
            <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
            <span>ENQUIRE NOW</span>
          </a>

          {onSelectForBooking && (
            <button
              type="button"
              onClick={() => onSelectForBooking(service.bookingTypeOption)}
              className="inline-flex min-h-[40px] items-center gap-1 text-xs font-semibold text-[#AF702C] transition-colors hover:text-[#8D5313] cursor-pointer"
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
