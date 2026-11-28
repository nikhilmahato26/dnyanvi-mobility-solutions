import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowDown,
  ArrowRight,
  Car,
  Compass,
  Plane,
  ShieldCheck,
} from 'lucide-react';
import { BUSINESS } from '../config/business';
import { Button } from '../components/Button';

const HIGHLIGHT_ICONS = [Car, Plane, Compass, ShieldCheck];

export function Hero() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="home"
      aria-label="Hero"
      className="relative flex min-h-[90vh] items-center overflow-hidden bg-[#061727] pt-24 pb-16 sm:pt-28 lg:min-h-[94vh] lg:pb-20"
    >
      {/* Background Photograph */}
      <img
        src={BUSINESS.hero.image}
        alt={BUSINESS.hero.imageAlt}
        fetchPriority="high"
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover object-center"
      />

      {/* Directional Architectural Overlays for Guaranteed Text Legibility */}
      <div
        className="absolute inset-0 bg-gradient-to-r from-[#061727]/95 via-[#061727]/78 to-[#061727]/25"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-[#061727] via-transparent to-[#061727]/55"
        aria-hidden="true"
      />

      {/* Content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          {/* Eyebrow + Tagline Pill */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-wrap items-center gap-3"
          >
            <span className="inline-flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.24em] text-[#DC9D55]">
              <span className="h-px w-7 bg-[#DC9D55]" aria-hidden="true" />
              {BUSINESS.hero.eyebrow}
            </span>
            <span className="rounded-[3px] border border-[#DC9D55]/45 bg-[#061727]/75 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-[#FAF9F6] backdrop-blur-xs">
              TRAVEL MADE EASY!
            </span>
          </motion.div>

          {/* Main H1 */}
          <motion.h1
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 font-serif text-4xl font-semibold leading-[1.08] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-[4.1rem]"
          >
            <span className="block">{BUSINESS.hero.headlineLine1}</span>
            <span className="mt-1 block text-[#DC9D55]">
              {BUSINESS.hero.headlineLine2}
            </span>
          </motion.h1>

          {/* Supporting Copy */}
          <motion.p
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 max-w-xl text-base leading-relaxed text-slate-200 sm:text-lg"
          >
            {BUSINESS.hero.supportingText}
          </motion.p>

          {/* Primary & Secondary CTAs */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center"
          >
            <Button
              href="#booking"
              variant="primary"
              size="lg"
              rightIcon={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
              className="w-full sm:w-auto"
            >
              {BUSINESS.hero.primaryCta}
            </Button>

            <Button
              href="#services"
              variant="outlineLight"
              size="lg"
              rightIcon={<ArrowDown className="h-4 w-4" aria-hidden="true" />}
              className="w-full sm:w-auto"
            >
              {BUSINESS.hero.secondaryCta}
            </Button>
          </motion.div>
        </div>

        {/* Highlights Strip */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
          className="mt-14 grid grid-cols-2 gap-3 border-t border-white/15 pt-7 sm:grid-cols-4 sm:gap-6 lg:mt-16"
        >
          {BUSINESS.hero.highlights.map((item, idx) => {
            const Icon = HIGHLIGHT_ICONS[idx % HIGHLIGHT_ICONS.length];
            return (
              <div key={item} className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[4px] border border-[#DC9D55]/35 bg-[#061727]/80 text-[#DC9D55]">
                  <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                </div>
                <span className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-100 sm:text-[13px]">
                  {item}
                </span>
              </div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
