import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { FLEET_CATEGORIES } from '../config/fleet';
import { ScrollReveal } from '../components/ScrollReveal';

export function FleetGlance() {
  const glanceCars = FLEET_CATEGORIES.filter((c) => c.showOnHomeGlance);

  return (
    <section
      id="fleet-glance"
      aria-labelledby="fleet-glance-heading"
      className="border-t border-[#061727]/8 bg-white py-14 sm:py-18 lg:py-22"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="text-center">
            <h2
              id="fleet-glance-heading"
              className="font-serif text-3xl font-semibold text-[#061727] sm:text-4xl"
            >
              Our Fleet at a Glance
            </h2>
            <p className="mx-auto mt-2.5 max-w-2xl text-sm text-[#4C5A69] sm:text-base">
              Well-maintained sedans, MUVs, SUVs and group coaches suited for every journey.
            </p>
          </div>
        </ScrollReveal>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {glanceCars.map((car, index) => (
            <ScrollReveal key={car.id} delay={index * 0.05}>
              <Link
                to="/services-fleet#fleet"
                className="group flex h-full flex-col overflow-hidden rounded-[6px] border border-[#061727]/12 bg-[#FAF9F6] shadow-[0_3px_16px_rgba(6,23,39,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-[#AF702C]/50 hover:bg-white hover:shadow-[0_12px_28px_rgba(6,23,39,0.09)]"
              >
                <div className="aspect-[16/10] overflow-hidden bg-[#F1F3F5]">
                  <img
                    src={car.image}
                    alt={car.imageAlt}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-4 text-center">
                  <h3 className="font-serif text-lg font-semibold text-[#061727] group-hover:text-[#AF702C]">
                    {car.category}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-[#4C5A69]">
                    ({car.seatingCapacity})
                  </p>
                </div>
              </Link>
            </ScrollReveal>
          ))}
        </div>

        <div className="mt-9 text-center">
          <Link
            to="/services-fleet#fleet"
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-[4px] border border-[#AF702C]/45 bg-[#FAF6EE] px-6 py-2.5 text-xs font-bold uppercase tracking-[0.14em] text-[#AF702C] transition-colors hover:bg-[#AF702C] hover:text-white"
          >
            <span>View All Vehicles</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
