import { Info } from 'lucide-react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import { FLEET_CATEGORIES } from '../config/fleet';
import { SectionHeading } from '../components/SectionHeading';
import { FleetCard } from '../components/FleetCard';
import { ScrollReveal } from '../components/ScrollReveal';

interface FleetProps {
  onSelectVehicleForBooking: (vehiclePreference: string) => void;
}

export function Fleet({ onSelectVehicleForBooking }: FleetProps) {
  return (
    <section
      id="fleet"
      aria-labelledby="fleet-heading"
      className="border-t border-[#061727]/8 bg-[#FAF9F6] py-16 sm:py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <SectionHeading
            eyebrow="OUR FLEET"
            title="FIND THE RIGHT VEHICLE FOR YOUR JOURNEY"
            description="From comfortable sedans and spacious SUVs to premium vehicles and group transportation, explore our fleet categories."
          />
        </ScrollReveal>

        {/* Representative Photography Transparency Note */}
        <ScrollReveal delay={0.08}>
          <div className="mx-auto mt-6 flex max-w-2xl items-start gap-2.5 rounded-[4px] border border-[#061727]/10 bg-white px-4 py-3 text-xs leading-relaxed text-[#4C5A69] sm:items-center">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#AF702C] sm:mt-0" aria-hidden="true" />
            <span>
              Vehicle images shown are representative of each fleet category. Contact us with your dates and requirements to confirm suitable vehicle options.
            </span>
          </div>
        </ScrollReveal>

        {/* Mobile Carousel View */}
        <div className="mt-10 md:hidden">
          <Swiper
            modules={[Pagination]}
            spaceBetween={16}
            slidesPerView={1.08}
            pagination={{ clickable: true }}
            className="pb-10"
          >
            {FLEET_CATEGORIES.map((fleet) => (
              <SwiperSlide key={fleet.id} className="h-auto">
                <FleetCard
                  fleet={fleet}
                  onSelectVehicle={onSelectVehicleForBooking}
                />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        {/* Tablet & Desktop Grid */}
        <div className="mt-12 hidden gap-6 md:grid md:grid-cols-2 lg:mt-14 lg:grid-cols-3 lg:gap-8">
          {FLEET_CATEGORIES.map((fleet, index) => (
            <ScrollReveal key={fleet.id} delay={(index % 3) * 0.06}>
              <FleetCard
                fleet={fleet}
                onSelectVehicle={onSelectVehicleForBooking}
              />
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
