import { useState } from 'react';
import { DESTINATIONS, type DestinationItem } from '../config/destinations';
import { SectionHeading } from '../components/SectionHeading';
import { DestinationCard } from '../components/DestinationCard';
import { ScrollReveal } from '../components/ScrollReveal';

type FilterTab = 'All' | 'Leisure & Coast' | 'Pilgrimage';

interface DestinationsProps {
  onPlanDestinationInForm: (destinationName: string, isPilgrimage: boolean) => void;
}

export function Destinations({ onPlanDestinationInForm }: DestinationsProps) {
  const [activeFilter, setActiveFilter] = useState<FilterTab>('All');

  const filteredDestinations: DestinationItem[] = DESTINATIONS.filter((dest) => {
    if (activeFilter === 'All') return true;
    if (activeFilter === 'Leisure & Coast') {
      return dest.category === 'Hill Station' || dest.category === 'Coastal Escape';
    }
    return dest.category === 'Pilgrimage';
  });

  const filterTabs: FilterTab[] = ['All', 'Leisure & Coast', 'Pilgrimage'];

  return (
    <section
      id="destinations"
      aria-labelledby="destinations-heading"
      className="border-t border-[#061727]/8 bg-[#F1F3F5] py-16 sm:py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <SectionHeading
            eyebrow="DESTINATIONS &amp; TOURS"
            title="EXPLORE DESTINATIONS WITH US"
            description="Plan comfortable family holidays, weekend mountain drives, coastal getaways, and sacred pilgrimage tours across Maharashtra."
          />
        </ScrollReveal>

        {/* Filter Controls */}
        <div
          role="tablist"
          aria-label="Filter destinations by category"
          className="mt-9 flex flex-wrap items-center justify-center gap-2.5"
        >
          {filterTabs.map((tab) => {
            const isActive = activeFilter === tab;
            return (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveFilter(tab)}
                className={`min-h-[40px] rounded-[4px] border px-4 py-2 text-xs font-bold uppercase tracking-[0.14em] transition-all cursor-pointer ${
                  isActive
                    ? 'border-[#061727] bg-[#061727] text-white shadow-xs'
                    : 'border-[#061727]/15 bg-white text-[#1C2530] hover:border-[#AF702C] hover:text-[#AF702C]'
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>

        {/* Editorial Gallery Grid */}
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-12 lg:gap-6">
          {filteredDestinations.map((dest, index) => {
            const isFeatured = activeFilter === 'All' && index < 2;
            const colSpanClass =
              activeFilter === 'All'
                ? isFeatured
                  ? 'lg:col-span-6'
                  : 'lg:col-span-4'
                : activeFilter === 'Pilgrimage'
                  ? index < 2
                    ? 'lg:col-span-6'
                    : 'lg:col-span-4'
                  : 'lg:col-span-4';

            return (
              <ScrollReveal
                key={dest.id}
                delay={(index % 3) * 0.05}
                className={colSpanClass}
              >
                <DestinationCard
                  destination={dest}
                  featured={isFeatured}
                  onPlanInForm={onPlanDestinationInForm}
                />
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
