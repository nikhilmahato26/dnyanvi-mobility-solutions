import {
  BadgeIndianRupee,
  Clock,
  Headphones,
  Sparkles,
  UserCheck,
} from 'lucide-react';
import { WHY_CHOOSE_US, type WhyChooseUsItem } from '../config/business';
import { ScrollReveal } from '../components/ScrollReveal';

const ICON_MAP: Record<WhyChooseUsItem['iconName'], typeof UserCheck> = {
  'user-check': UserCheck,
  sparkles: Sparkles,
  clock: Clock,
  'badge-indian-rupee': BadgeIndianRupee,
  headphones: Headphones,
};

export function WhyChooseUs() {
  return (
    <section
      id="why-choose-us"
      aria-labelledby="why-choose-heading"
      className="border-t border-[#061727]/8 bg-[#FAF9F6] py-14 sm:py-18"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="text-center">
            <h2
              id="why-choose-heading"
              className="font-serif text-3xl font-semibold text-[#061727] sm:text-4xl"
            >
              Why Choose Us?
            </h2>
            <p className="mx-auto mt-2.5 max-w-2xl text-sm text-[#4C5A69] sm:text-base">
              Dependable travel backed by verified chauffeurs, clean vehicles and transparent service.
            </p>
          </div>
        </ScrollReveal>

        <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5 lg:gap-5">
          {WHY_CHOOSE_US.map((item, index) => {
            const Icon = ICON_MAP[item.iconName];
            return (
              <ScrollReveal key={item.id} delay={index * 0.04}>
                <div className="flex h-full flex-col items-center rounded-[6px] border border-[#061727]/10 bg-white p-5 text-center shadow-[0_2px_14px_rgba(6,23,39,0.04)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#AF702C]/45">
                  <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full border border-[#DC9D55]/35 bg-[#FAF6EE] text-[#AF702C]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="font-serif text-base font-semibold leading-snug text-[#061727]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#4C5A69]">
                    {item.description}
                  </p>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
