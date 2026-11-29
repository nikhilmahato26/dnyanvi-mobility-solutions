import { Link } from 'react-router-dom';
import { ArrowRight, Building2, Calendar, Car, MapPin } from 'lucide-react';
import { BUSINESS } from '../config/business';
import { ScrollReveal } from '../components/ScrollReveal';

const STAT_ICON_MAP = {
  calendar: Calendar,
  car: Car,
  'map-pin': MapPin,
  building: Building2,
} as const;

export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="bg-white py-14 sm:py-18 lg:py-22"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left: Chauffeur Image matching reference */}
          <ScrollReveal className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-[6px] border border-[#061727]/10 bg-[#061727] shadow-[0_18px_44px_rgba(6,23,39,0.12)]">
              <img
                src={BUSINESS.about.image}
                alt={BUSINESS.about.imageAlt}
                loading="lazy"
                decoding="async"
                width={1200}
                height={896}
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
          </ScrollReveal>

          {/* Right: Editorial Copy & 4 Key Highlight Tiles */}
          <ScrollReveal delay={0.08} className="lg:col-span-7">
            <div className="inline-flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.22em] text-[#AF702C]">
              <span className="h-px w-7 bg-[#AF702C]" aria-hidden="true" />
              <span>{BUSINESS.about.eyebrow}</span>
            </div>

            <h2
              id="about-heading"
              className="mt-2.5 font-serif text-3xl font-semibold text-[#061727] sm:text-4xl"
            >
              {BUSINESS.about.heading}
            </h2>

            <div className="mt-4 space-y-3 text-sm leading-relaxed text-[#4C5A69] sm:text-base">
              {BUSINESS.about.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            {/* 4 Key Stat Tiles matching reference */}
            <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {BUSINESS.about.stats.map((stat) => {
                const Icon = STAT_ICON_MAP[stat.icon];
                return (
                  <div
                    key={stat.label}
                    className="flex flex-col items-center rounded-[5px] border border-[#061727]/12 bg-[#FAF9F6] px-3 py-4 text-center shadow-2xs"
                  >
                    <div className="mb-2 flex h-9 w-9 items-center justify-center rounded-[4px] bg-[#061727]/5 text-[#AF702C]">
                      <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                    </div>
                    <p className="text-xs font-bold text-[#061727]">{stat.label}</p>
                    <p className="mt-0.5 text-[11px] text-[#4C5A69]">{stat.subLabel}</p>
                  </div>
                );
              })}
            </div>

            <div className="mt-7">
              <Link
                to="/services-fleet"
                className="inline-flex min-h-[42px] items-center gap-2 rounded-[4px] border border-[#AF702C]/40 bg-[#FAF6EE] px-5 py-2 text-xs font-bold uppercase tracking-[0.12em] text-[#AF702C] transition-colors hover:bg-[#AF702C] hover:text-white"
              >
                <span>{BUSINESS.about.ctaLabel}</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
