import { SERVICES } from '../config/services';
import { ServiceCard } from '../components/ServiceCard';
import { ScrollReveal } from '../components/ScrollReveal';

interface ServicesProps {
  onSelectServiceForBooking: (travelType: string) => void;
}

export function Services({ onSelectServiceForBooking }: ServicesProps) {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="scroll-mt-24 border-t border-[#061727]/8 bg-[#FAF9F6] py-14 sm:py-18 lg:py-22"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="mx-auto max-w-3xl text-center">
            <div className="inline-flex items-center justify-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.22em] text-[#AF702C]">
              <span className="h-px w-7 bg-[#AF702C]" aria-hidden="true" />
              <span>OUR SERVICES</span>
              <span className="h-px w-7 bg-[#AF702C]" aria-hidden="true" />
            </div>
            <h2
              id="services-heading"
              className="mt-2.5 font-serif text-3xl font-semibold text-[#061727] sm:text-4xl"
            >
              Comprehensive Travel Solutions
            </h2>
            <p className="mt-3 text-sm text-[#4C5A69] sm:text-base">
              Reliable, safe and comfortable transportation services for all your travel needs.
            </p>
          </div>
        </ScrollReveal>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:mt-12 lg:grid-cols-3 lg:gap-7">
          {SERVICES.map((service, index) => (
            <ScrollReveal key={service.id} delay={(index % 3) * 0.05}>
              <ServiceCard
                service={service}
                onSelectForBooking={onSelectServiceForBooking}
              />
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
