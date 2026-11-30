import {
  CarFront,
  Clock,
  Headphones,
  IndianRupee,
  ShieldCheck,
} from 'lucide-react';
import { WHY_CHOOSE_US, type WhyChooseUsItem } from '../config/business';
import { ScrollReveal } from '../components/ScrollReveal';

const ICON_MAP: Record<WhyChooseUsItem['iconName'], typeof ShieldCheck> = {
  'user-check': ShieldCheck,
  sparkles: CarFront,
  clock: Clock,
  'badge-indian-rupee': IndianRupee,
  headphones: Headphones,
};

export function WhyChooseUs() {
  return (
    <section
      id="why-choose-us"
      aria-labelledby="why-choose-heading"
      className="scroll-mt-20 border-t border-[#061727]/8 bg-[#FAF9F6] py-14 sm:py-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <h2
            id="why-choose-heading"
            className="text-center font-serif text-3xl font-bold text-[#061727] sm:text-4xl"
          >
            Why Choose Us?
          </h2>
        </ScrollReveal>

        <div className="mt-9 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5 lg:gap-5">
          {WHY_CHOOSE_US.map((item, index) => {
            const Icon = ICON_MAP[item.iconName];
            return (
              <ScrollReveal key={item.id} delay={index * 0.04}>
                <div className="flex h-full flex-col items-center justify-center rounded-[10px] border border-[#061727]/8 bg-white px-4 py-6 text-center shadow-[0_3px_16px_rgba(6,23,39,0.05)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#AF702C]/45 hover:shadow-[0_10px_24px_rgba(6,23,39,0.08)]">
                  <Icon
                    className="h-9 w-9 text-[#B5782C] stroke-[1.75]"
                    aria-hidden="true"
                  />
                  <h3 className="mt-3.5 text-sm font-bold leading-snug text-[#061727] sm:text-[15px]">
                    {item.title}
                  </h3>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
