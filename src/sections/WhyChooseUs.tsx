import {
  BadgeIndianRupee,
  Clock,
  Compass,
  Headphones,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  UserCheck,
} from 'lucide-react';
import { WHY_CHOOSE_US, type WhyChooseUsItem } from '../config/business';
import { SectionHeading } from '../components/SectionHeading';
import { ScrollReveal } from '../components/ScrollReveal';

const ICON_MAP: Record<WhyChooseUsItem['iconName'], typeof ShieldCheck> = {
  'user-check': UserCheck,
  sparkles: Sparkles,
  'badge-indian-rupee': BadgeIndianRupee,
  clock: Clock,
  'shield-check': ShieldCheck,
  'sliders-horizontal': SlidersHorizontal,
  headphones: Headphones,
  compass: Compass,
};

export function WhyChooseUs() {
  return (
    <section
      id="why-choose-us"
      aria-labelledby="why-choose-heading"
      className="relative overflow-hidden bg-[#061727] py-16 text-white sm:py-20 lg:py-28"
    >
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px gold-hairline opacity-60"
        aria-hidden="true"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <SectionHeading
            eyebrow="WHY CHOOSE DNYANVI MOBILITY SOLUTIONS"
            title="COMFORT. SAFETY. TRUST."
            description="Every detail of our service is thoughtfully aligned around passenger peace of mind, punctual coordination, and dependable vehicles."
            theme="dark"
          />
        </ScrollReveal>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4 lg:gap-6">
          {WHY_CHOOSE_US.map((item, index) => {
            const Icon = ICON_MAP[item.iconName];
            return (
              <ScrollReveal key={item.id} delay={(index % 4) * 0.05}>
                <div className="group flex h-full flex-col rounded-[4px] border border-white/10 bg-[#0E243A]/75 p-6 transition-all duration-300 hover:border-[#DC9D55]/50 hover:bg-[#142A40]">
                  <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-[4px] border border-[#DC9D55]/35 bg-[#061727] text-[#DC9D55] transition-colors group-hover:bg-[#AF702C] group-hover:text-white">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="font-serif text-lg font-semibold leading-snug text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                    {item.description}
                  </p>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>

      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px gold-hairline opacity-60"
        aria-hidden="true"
      />
    </section>
  );
}
