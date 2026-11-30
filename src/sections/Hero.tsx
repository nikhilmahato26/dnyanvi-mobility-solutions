import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  Briefcase,
  Bus,
  Car,
  Plane,
  Route,
} from 'lucide-react';
import { BUSINESS } from '../config/business';
import { SocialLinks } from '../components/SocialLinks';

const QUICK_ICON_MAP = {
  plane: Plane,
  briefcase: Briefcase,
  car: Car,
  route: Route,
  bus: Bus,
} as const;

export function Hero() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="home"
      aria-label="Hero"
      className="relative overflow-hidden bg-[#061727]"
    >
      {/* Sunset Highway Backdrop */}
      <img
        src={BUSINESS.hero.bgImage}
        alt=""
        aria-hidden="true"
        fetchPriority="high"
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover object-center opacity-50"
      />
      <div
        className="absolute inset-0 bg-gradient-to-r from-[#061727] via-[#061727]/88 to-[#061727]/45"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-[#061727] via-transparent to-[#061727]/60"
        aria-hidden="true"
      />

      {/* Hero Main Grid */}
      <div className="relative z-10 mx-auto max-w-7xl px-4 pt-12 pb-10 sm:px-6 sm:pt-16 sm:pb-12 lg:px-8 lg:pt-20 lg:pb-14">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          {/* Left Copy Column */}
          <div className="lg:col-span-6">
            <motion.p
              initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#DC9D55] sm:text-xs"
            >
              {BUSINESS.hero.eyebrow}
            </motion.p>

            <motion.h1
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.06 }}
              className="mt-4 font-serif text-4xl font-semibold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[3.75rem]"
            >
              <span className="block">{BUSINESS.hero.headlineLine1}</span>
              <span className="mt-1 block text-[#DC9D55]">
                {BUSINESS.hero.headlineLine2}
              </span>
            </motion.h1>

            <motion.p
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.12 }}
              className="mt-5 max-w-xl text-base leading-relaxed text-slate-200 sm:text-lg"
            >
              {BUSINESS.hero.supportingText}
            </motion.p>

            {/* Primary & Secondary CTAs */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.18 }}
              className="mt-7 flex flex-col gap-3.5 sm:flex-row sm:items-center"
            >
              <Link
                to="/contact#booking"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[4px] bg-[#AF702C] px-7 py-3 text-xs font-bold uppercase tracking-[0.14em] text-white shadow-md transition-all duration-200 hover:bg-[#8D5313] sm:text-sm"
              >
                <span>{BUSINESS.hero.primaryCta}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              <Link
                to="/services-fleet"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[4px] border border-white/35 bg-[#0E243A]/75 px-7 py-3 text-xs font-bold uppercase tracking-[0.14em] text-white backdrop-blur-xs transition-all duration-200 hover:border-[#DC9D55] hover:text-[#DC9D55] sm:text-sm"
              >
                <span>{BUSINESS.hero.secondaryCta}</span>
              </Link>
            </motion.div>

            {/* Social Links (Instagram & Facebook) */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.24 }}
              className="mt-5"
            >
              <SocialLinks variant="hero" />
            </motion.div>
          </div>

          {/* Right Uploaded Vehicle Showcase */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.12 }}
            className="lg:col-span-6"
          >
            <div className="relative overflow-hidden rounded-[8px] border border-[#DC9D55]/35 bg-[#0E243A] shadow-[0_24px_60px_rgba(0,0,0,0.45)]">
              <img
                src={BUSINESS.hero.vehicleImage}
                alt={BUSINESS.hero.imageAlt}
                fetchPriority="high"
                decoding="async"
                className="aspect-[16/10] w-full object-cover object-center"
              />
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#061727]/70 via-transparent to-transparent"
                aria-hidden="true"
              />
              <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-xs text-white">
                <span className="rounded-[3px] bg-[#061727]/85 px-2.5 py-1 font-semibold tracking-wider text-[#DC9D55] uppercase">
                  Chauffeur-Driven Fleet
                </span>
                <span className="rounded-[3px] bg-[#061727]/85 px-2.5 py-1 font-medium text-slate-200">
                  Pune &amp; Outstation
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom 5-Service Dark Strip matching reference image */}
      <div className="relative z-10 border-t border-[#DC9D55]/25 bg-[#061727]/95 backdrop-blur-sm">
        <div className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-y divide-white/10 sm:grid-cols-3 lg:grid-cols-5 lg:divide-y-0">
          {BUSINESS.hero.quickServices.map((item) => {
            const Icon = QUICK_ICON_MAP[item.icon];
            return (
              <Link
                key={item.label}
                to={item.to}
                className="group flex flex-col items-center justify-center gap-2 px-4 py-4 text-center transition-colors hover:bg-[#0E243A]"
              >
                <Icon
                  className="h-5 w-5 text-[#DC9D55] transition-transform duration-200 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
                <span className="text-xs font-semibold tracking-wide text-slate-100 group-hover:text-[#DC9D55]">
                  {item.label}
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
