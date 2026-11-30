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
      className="scroll-mt-20 border-t border-[#061727]/10 bg-white py-14 sm:py-18 lg:py-22"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="mx-auto max-w-3xl text-center">
            <h2
              id="fleet-heading"
              className="font-serif text-3xl font-bold text-[#061727] sm:text-4xl"
            >
              Our Fleet
            </h2>
            <p className="mt-2.5 text-sm text-[#4C5A69] sm:text-base">
              A wide range of well-maintained vehicles for every travel requirement.
            </p>
          </div>
        </ScrollReveal>

        {/* Pill Filter Bar matching Reference */}
        <div
          role="tablist"
          aria-label="Filter vehicles by category"
          className="mt-8 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3"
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
                className={`min-h-[40px] rounded-[8px] px-5 py-2 text-xs font-bold tracking-wide transition-all duration-200 cursor-pointer border sm:text-[13px] ${
                  active
                    ? 'border-[#B67628] bg-gradient-to-b from-[#CF8E3B] to-[#AD6D22] text-white shadow-[0_4px_12px_rgba(175,112,44,0.28)]'
                    : 'border-[#061727]/10 bg-white text-[#061727] shadow-[0_2px_8px_rgba(6,23,39,0.05)] hover:border-[#AF702C]/50 hover:text-[#AF702C]'
                }`}
              >
                {filter}
              </button>
            );
          })}
        </div>

        {/* Centered 3-column Wrap Grid (balances 7 cards & filtered subsets cleanly) */}
        <div className="mt-9 flex flex-wrap justify-center gap-6 lg:mt-10 lg:gap-7">
          {visibleFleet.map((fleet) => (
            <div
              key={fleet.id}
              className="w-full sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-18.7px)]"
            >
              <FleetCard
                fleet={fleet}
                onSelectVehicle={onSelectVehicleForBooking}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
