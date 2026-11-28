import { Phone, MessageCircle, CheckCircle2 } from 'lucide-react';
import { BUSINESS } from '../config/business';
import { SectionHeading } from '../components/SectionHeading';
import { BookingForm, type BookingPrefill } from '../components/BookingForm';
import { ScrollReveal } from '../components/ScrollReveal';

interface BookingProps {
  prefill?: BookingPrefill;
}

const BOOKING_NOTES = [
  'Select your travel type, pickup point, destination, and preferred dates.',
  'Choose your preferred vehicle category or leave it as No Preference for tailored recommendations.',
  'Send your structured enquiry straight to our WhatsApp desk for prompt personal assistance.',
];

export function Booking({ prefill }: BookingProps) {
  return (
    <section
      id="booking"
      aria-labelledby="booking-heading"
      className="bg-[#FAF9F6] py-16 sm:py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Guidance Column */}
          <ScrollReveal className="lg:col-span-4 space-y-6">
            <SectionHeading
              eyebrow="BOOKING ENQUIRY"
              title="PLAN YOUR JOURNEY WITH US"
              description="Tell us about your travel requirements and our team can assist you with your enquiry."
              align="left"
            />

            <div className="space-y-3.5 rounded-[4px] border border-[#061727]/10 bg-white p-5 shadow-2xs">
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#AF702C]">
                How It Works
              </p>
              <ul className="space-y-3">
                {BOOKING_NOTES.map((note) => (
                  <li key={note} className="flex items-start gap-2.5 text-sm leading-relaxed text-[#4C5A69]">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#AF702C]"
                      aria-hidden="true"
                    />
                    <span>{note}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-[4px] bg-[#061727] p-6 text-white">
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#DC9D55]">
                Prefer Speaking Directly?
              </p>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                Call or message us directly for custom itineraries, corporate travel coordination, or group vehicle enquiries.
              </p>
              <div className="mt-4 space-y-2.5">
                <a
                  href={BUSINESS.phoneHref}
                  className="flex items-center gap-2.5 text-sm font-semibold text-white transition-colors hover:text-[#DC9D55]"
                >
                  <Phone className="h-4 w-4 text-[#DC9D55]" aria-hidden="true" />
                  <span>{BUSINESS.phoneDisplay}</span>
                </a>
                <a
                  href={BUSINESS.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 text-sm font-semibold text-white transition-colors hover:text-[#DC9D55]"
                >
                  <MessageCircle className="h-4 w-4 text-[#DC9D55]" aria-hidden="true" />
                  <span>Chat on WhatsApp</span>
                </a>
              </div>
            </div>
          </ScrollReveal>

          {/* Right Form Column */}
          <ScrollReveal delay={0.1} className="lg:col-span-8">
            <BookingForm prefill={prefill} />
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
