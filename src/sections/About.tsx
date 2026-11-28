import { ArrowRight, Check } from 'lucide-react';
import { BUSINESS } from '../config/business';
import { Button } from '../components/Button';
import { SectionHeading } from '../components/SectionHeading';
import { ScrollReveal } from '../components/ScrollReveal';

export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative bg-[#FAF9F6] py-16 sm:py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left: Editorial Copy */}
          <ScrollReveal className="lg:col-span-6">
            <SectionHeading
              eyebrow={BUSINESS.about.eyebrow}
              title={BUSINESS.about.heading}
              align="left"
            />

            <div className="mt-6 space-y-4 text-base leading-relaxed text-[#4C5A69] sm:text-[1.0625rem]">
              {BUSINESS.about.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            {/* Subtle Service Highlights */}
            <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {BUSINESS.about.pillars.map((pillar) => (
                <div
                  key={pillar}
                  className="flex items-center gap-2.5 rounded-[4px] border border-[#061727]/10 bg-white px-3.5 py-2.5 shadow-2xs"
                >
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#AF702C]/15 text-[#AF702C]">
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <span className="text-xs font-semibold uppercase tracking-[0.09em] text-[#061727]">
                    {pillar}
                  </span>
                </div>
              ))}
            </div>

            {/* Closing Statement */}
            <blockquote className="mt-8 border-l-2 border-[#AF702C] bg-[#F1F3F5]/80 py-3.5 pl-5 pr-4 font-serif text-lg italic text-[#061727]">
              “{BUSINESS.closingStatement}”
            </blockquote>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Button
                href="#contact"
                variant="navy"
                size="lg"
                rightIcon={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
              >
                {BUSINESS.about.ctaLabel}
              </Button>
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#AF702C]">
                {BUSINESS.tagline}
              </span>
            </div>
          </ScrollReveal>

          {/* Right: Editorial Image */}
          <ScrollReveal delay={0.12} className="lg:col-span-6">
            <div className="relative">
              {/* Architectural Gold Offset Border */}
              <div
                className="pointer-events-none absolute -bottom-4 -right-4 hidden h-full w-full rounded-[4px] border border-[#AF702C]/45 sm:block"
                aria-hidden="true"
              />

              <div className="relative overflow-hidden rounded-[4px] bg-[#061727] shadow-[0_20px_50px_rgba(6,23,39,0.14)]">
                <img
                  src={BUSINESS.about.image}
                  alt={BUSINESS.about.imageAlt}
                  loading="lazy"
                  decoding="async"
                  width={1200}
                  height={896}
                  className="aspect-[4/3] w-full object-cover"
                />
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#061727]/65 via-transparent to-transparent"
                  aria-hidden="true"
                />

                <div className="absolute bottom-5 left-5 right-5 flex flex-wrap items-end justify-between gap-3 rounded-[4px] border border-white/20 bg-[#061727]/85 px-5 py-4 backdrop-blur-sm">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#DC9D55]">
                      Based in Pashan, Pune
                    </p>
                    <p className="mt-1 font-serif text-lg font-medium text-white">
                      {BUSINESS.name}
                    </p>
                  </div>
                  <span className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-200">
                    {BUSINESS.tagline}
                  </span>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
