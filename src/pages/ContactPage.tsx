import { useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { ChevronRight } from 'lucide-react';
import { BUSINESS } from '../config/business';
import cityBannerImg from '../assets/services/service-city.webp';
import { Layout } from '../components/Layout';
import type { BookingPrefill } from '../components/BookingForm';
import { Contact } from '../sections/Contact';
import { Booking } from '../sections/Booking';
import { Location } from '../sections/Location';

export function ContactPage() {
  const [searchParams] = useSearchParams();

  const prefill: BookingPrefill | undefined = useMemo(() => {
    const travelType = searchParams.get('type') || undefined;
    const vehiclePreference = searchParams.get('vehicle') || undefined;
    if (!travelType && !vehiclePreference) return undefined;
    return {
      travelType,
      vehiclePreference,
      nonce: Date.now(),
    };
  }, [searchParams]);

  return (
    <>
      <Helmet>
        <title>Contact &amp; Booking | {BUSINESS.name}</title>
        <meta
          name="description"
          content="Book your ride or contact Dnyanvi Mobility Solutions in Pashan, Pune via phone, WhatsApp, email, or our online booking enquiry form."
        />
      </Helmet>

      <Layout>
        <section
          aria-label="Contact and Booking header"
          className="relative overflow-hidden bg-[#061727] py-14 text-white sm:py-18"
        >
          <img
            src={cityBannerImg}
            alt=""
            aria-hidden="true"
            className="absolute inset-0 h-full w-full object-cover object-center opacity-35"
          />
          <div
            className="absolute inset-0 bg-gradient-to-r from-[#061727]/95 via-[#061727]/82 to-[#061727]/50"
            aria-hidden="true"
          />

          <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h1 className="font-serif text-4xl font-semibold text-white sm:text-5xl">
              Contact Us /<br className="sm:hidden" /> Book Your Journey
            </h1>
            <nav
              aria-label="Breadcrumb"
              className="mt-3 flex items-center gap-2 text-xs font-medium text-slate-300"
            >
              <Link to="/" className="transition-colors hover:text-[#DC9D55]">
                Home
              </Link>
              <ChevronRight className="h-3.5 w-3.5 text-[#DC9D55]" aria-hidden="true" />
              <span className="text-[#DC9D55]">Contact &amp; Booking</span>
            </nav>
          </div>
        </section>

        <Contact showHeading={false} />
        <Booking prefill={prefill} />
        <Location />
      </Layout>
    </>
  );
}
