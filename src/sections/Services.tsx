import { SERVICES } from '../config/services';
import { SectionHeading } from '../components/SectionHeading';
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
      className="border-t border-[#061727]/8 bg-[#F1F3F5] py-16 sm:py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <SectionHeading
            eyebrow="OUR SERVICES"
            title="TRAVEL SOLUTIONS FOR EVERY NEED"
            description="From everyday transportation to special journeys, discover travel solutions designed around your requirements."
          />
        </ScrollReveal>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:mt-14 lg:grid-cols-3 lg:gap-8">
          {SERVICES.map((service, index) => (
            <ScrollReveal key={service.id} delay={(index % 3) * 0.06}>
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
