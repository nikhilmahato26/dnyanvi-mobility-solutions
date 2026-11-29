import { useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import {
  ChevronRight,
  Mail,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
} from 'lucide-react';
import { BUSINESS } from '../config/business';
import cityBannerImg from '../assets/services/service-city.webp';
import { Layout } from '../components/Layout';
import { BookingForm, type BookingPrefill } from '../components/BookingForm';
import { Button } from '../components/Button';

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
        {/* Page Banner matching reference Page 3 */}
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

        {/* 4 Contact Info Cards Row matching reference Page 3 */}
        <section
          aria-label="Direct contact options"
          className="border-b border-[#061727]/10 bg-white py-8 sm:py-10"
        >
          <div className="mx-auto grid max-w-7xl grid-cols-1 gap-4 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
            <a
              href={BUSINESS.phoneHref}
              className="group flex flex-col items-center rounded-[6px] border border-[#061727]/12 bg-[#FAF9F6] p-5 text-center transition-all hover:border-[#AF702C] hover:bg-white"
            >
              <Phone className="h-6 w-6 text-[#AF702C]" aria-hidden="true" />
              <p className="mt-2.5 text-xs font-bold uppercase tracking-[0.14em] text-[#061727]">
                Call Us
              </p>
              <p className="mt-1 text-sm font-semibold text-[#4C5A69] group-hover:text-[#AF702C]">
                {BUSINESS.phoneDisplay}
              </p>
            </a>

            <a
              href={BUSINESS.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col items-center rounded-[6px] border border-[#061727]/12 bg-[#FAF9F6] p-5 text-center transition-all hover:border-[#AF702C] hover:bg-white"
            >
              <MessageCircle className="h-6 w-6 text-[#25D366]" aria-hidden="true" />
              <p className="mt-2.5 text-xs font-bold uppercase tracking-[0.14em] text-[#061727]">
                WhatsApp Us
              </p>
              <p className="mt-1 text-sm font-semibold text-[#4C5A69] group-hover:text-[#AF702C]">
                {BUSINESS.whatsappDisplay}
              </p>
            </a>

            <a
              href={BUSINESS.emailHref}
              className="group flex flex-col items-center rounded-[6px] border border-[#061727]/12 bg-[#FAF9F6] p-5 text-center transition-all hover:border-[#AF702C] hover:bg-white"
            >
              <Mail className="h-6 w-6 text-[#AF702C]" aria-hidden="true" />
              <p className="mt-2.5 text-xs font-bold uppercase tracking-[0.14em] text-[#061727]">
                Email Us
              </p>
              <p className="mt-1 text-xs font-semibold text-[#4C5A69] group-hover:text-[#AF702C] sm:text-[13px]">
                dnyanvimobilitysolutions<wbr />@gmail.com
              </p>
            </a>

            <a
              href={BUSINESS.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col items-center rounded-[6px] border border-[#061727]/12 bg-[#FAF9F6] p-5 text-center transition-all hover:border-[#AF702C] hover:bg-white"
            >
              <MapPin className="h-6 w-6 text-[#AF702C]" aria-hidden="true" />
              <p className="mt-2.5 text-xs font-bold uppercase tracking-[0.14em] text-[#061727]">
                Our Office
              </p>
              <p className="mt-1 text-sm font-semibold text-[#4C5A69] group-hover:text-[#AF702C]">
                {BUSINESS.address.shortCity}
              </p>
            </a>
          </div>
        </section>

        {/* Booking Form Section */}
        <section
          id="booking"
          aria-label="Booking enquiry form"
          className="bg-[#FAF9F6] py-12 sm:py-16"
        >
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <BookingForm prefill={prefill} />
          </div>
        </section>

        {/* Our Office Location + Google Maps Embed matching reference Page 3 */}
        <section
          id="location"
          aria-labelledby="office-location-heading"
          className="border-t border-[#061727]/10 bg-white py-12 sm:py-16"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid items-center gap-8 lg:grid-cols-12">
              <div className="space-y-4 lg:col-span-5">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-[4px] bg-[#061727] text-[#DC9D55]">
                    <MapPin className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h2
                    id="office-location-heading"
                    className="font-serif text-2xl font-semibold text-[#061727] sm:text-3xl"
                  >
                    Our Office Location
                  </h2>
                </div>

                <p className="font-semibold text-[#061727]">{BUSINESS.name}</p>
                <address className="not-italic text-sm leading-relaxed text-[#4C5A69] sm:text-base">
                  {BUSINESS.address.street},<br />
                  {BUSINESS.address.locality},<br />
                  {BUSINESS.address.cityStatePin}
                </address>

                <div className="flex flex-wrap gap-3 pt-2">
                  <Button
                    href={BUSINESS.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="primary"
                    size="md"
                    leftIcon={<Navigation className="h-4 w-4" aria-hidden="true" />}
                  >
                    Get Directions
                  </Button>
                  <Button
                    href={BUSINESS.phoneHref}
                    variant="navy"
                    size="md"
                    leftIcon={<Phone className="h-4 w-4" aria-hidden="true" />}
                  >
                    Call Now
                  </Button>
                </div>
              </div>

              <div className="lg:col-span-7">
                <div className="overflow-hidden rounded-[6px] border border-[#061727]/15 bg-[#F1F3F5] p-1.5 shadow-sm">
                  <iframe
                    title="Dnyanvi Mobility Solutions office location on Google Maps"
                    src={BUSINESS.mapsEmbedUrl}
                    referrerPolicy="no-referrer-when-downgrade"
                    className="h-[300px] w-full rounded-[4px] border-0 sm:h-[340px]"
                    allowFullScreen
                  />
                </div>
              </div>
            </div>
          </div>
        </section>
      </Layout>
    </>
  );
}
