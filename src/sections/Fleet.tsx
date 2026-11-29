import { useState } from 'react';
import {
  FLEET_CATEGORIES,
  FLEET_FILTERS,
  type FleetFilterKey,
} from '../config/fleet';
import { FleetCard } from '../components/FleetCard';
import { ScrollReveal } from '../components/ScrollReveal';

interface FleetProps {
  onSelectVehicleForBooking: (vehiclePreference: string) => void;
}

export function Fleet({ onSelectVehicleForBooking }: FleetProps) {
  const [activeFilter, setActiveFilter] = useState<FleetFilterKey>('All Vehicles');

  const visibleFleet =
    activeFilter === 'All Vehicles'
      ? FLEET_CATEGORIES
      : FLEET_CATEGORIES.filter((item) => item.filterKey === activeFilter);

  return (
    <section
      id="fleet"
      aria-labelledby="fleet-heading"
      className="border-t border-[#061727]/10 bg-white py-14 sm:py-18 lg:py-22"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="mx-auto max-w-3xl text-center">
            <h2
              id="fleet-heading"
              className="font-serif text-3xl font-semibold text-[#061727] sm:text-4xl"
            >
              Our Fleet
            </h2>
            <p className="mt-3 text-sm text-[#4C5A69] sm:text-base">
              A wide range of well-maintained vehicles with seating capacity and AC/Non-AC options for every travel requirement.
            </p>
          </div>
        </ScrollReveal>

        {/* Category Filter Tabs matching reference */}
        <div
          role="tablist"
          aria-label="Filter vehicles by category"
          className="mt-8 flex flex-wrap items-center justify-center gap-2"
        >
          {FLEET_FILTERS.map((filter) => {
            const active = activeFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveFilter(filter)}
                className={`rounded-[4px] px-4 py-2 text-xs font-bold uppercase tracking-[0.1em] transition-all cursor-pointer border ${
                  active
                    ? 'border-[#AF702C] bg-[#AF702C] text-white shadow-xs'
                    : 'border-[#061727]/15 bg-[#FAF9F6] text-[#061727] hover:border-[#AF702C] hover:text-[#AF702C]'
                }`}
              >
                {filter}
              </button>
            );
          })}
        </div>

        {/* Fleet Cards Grid */}
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
          {visibleFleet.map((fleet) => (
            <FleetCard
              key={fleet.id}
              fleet={fleet}
              onSelectVehicle={onSelectVehicleForBooking}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
