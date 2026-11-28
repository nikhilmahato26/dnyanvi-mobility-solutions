import { useCallback, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { BUSINESS } from '../config/business';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { WhatsAppButton } from '../components/WhatsAppButton';
import type { BookingPrefill } from '../components/BookingForm';
import { Hero } from '../sections/Hero';
import { About } from '../sections/About';
import { Services } from '../sections/Services';
import { Fleet } from '../sections/Fleet';
import { Destinations } from '../sections/Destinations';
import { WhyChooseUs } from '../sections/WhyChooseUs';
import { Booking } from '../sections/Booking';
import { Location } from '../sections/Location';
import { Contact } from '../sections/Contact';

const LOCAL_BUSINESS_JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: BUSINESS.name,
  slogan: BUSINESS.tagline,
  description: BUSINESS.seo.description,
  telephone: BUSINESS.phoneDisplay,
  email: BUSINESS.email,
  address: {
    '@type': 'PostalAddress',
    streetAddress: `${BUSINESS.address.street}, ${BUSINESS.address.locality}`,
    addressLocality: 'Pune',
    addressRegion: 'Maharashtra',
    postalCode: '411021',
    addressCountry: 'IN',
  },
  hasMap: BUSINESS.mapsUrl,
  areaServed: [
    'Pune',
    'Mahabaleshwar',
    'Lonavala',
    'Konkan',
    'Shirdi',
    'Maharashtra',
  ],
};

export function Home() {
  const [bookingPrefill, setBookingPrefill] = useState<BookingPrefill | undefined>(
    undefined
  );

  const scrollToBooking = useCallback(() => {
    const el = document.getElementById('booking');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleSelectServiceForBooking = useCallback(
    (travelType: string) => {
      setBookingPrefill({ travelType, nonce: Date.now() });
      scrollToBooking();
    },
    [scrollToBooking]
  );

  const handleSelectVehicleForBooking = useCallback(
    (vehiclePreference: string) => {
      setBookingPrefill({ vehiclePreference, nonce: Date.now() });
      scrollToBooking();
    },
    [scrollToBooking]
  );

  const handlePlanDestinationInForm = useCallback(
    (destinationName: string, isPilgrimage: boolean) => {
      setBookingPrefill({
        destination: destinationName,
        travelType: isPilgrimage ? 'Pilgrimage Tour' : 'Holiday Package',
        nonce: Date.now(),
      });
      scrollToBooking();
    },
    [scrollToBooking]
  );

  return (
    <>
      <Helmet>
        <title>{BUSINESS.seo.title}</title>
        <meta name="description" content={BUSINESS.seo.description} />
        <link rel="canonical" href={BUSINESS.seo.canonicalPlaceholder} />

        {/* Open Graph Metadata */}
        <meta property="og:type" content="website" />
        <meta property="og:title" content={BUSINESS.seo.title} />
        <meta property="og:description" content={BUSINESS.seo.description} />
        <meta property="og:url" content={BUSINESS.seo.canonicalPlaceholder} />
        <meta property="og:site_name" content={BUSINESS.name} />
        <meta property="og:image" content="/logo-square.png" />

        {/* Twitter Metadata */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={BUSINESS.seo.title} />
        <meta name="twitter:description" content={BUSINESS.seo.description} />
        <meta name="twitter:image" content="/logo-square.png" />

        {/* LocalBusiness Structured Data */}
        <script type="application/ld+json">
          {JSON.stringify(LOCAL_BUSINESS_JSON_LD)}
        </script>
      </Helmet>

      <div className="min-h-screen bg-[#FAF9F6] text-[#1C2530]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-[4px] focus:bg-[#061727] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to main content
        </a>

        <Navbar />

        <main id="main-content">
          <Hero />
          <About />
          <Services onSelectServiceForBooking={handleSelectServiceForBooking} />
          <Fleet onSelectVehicleForBooking={handleSelectVehicleForBooking} />
          <Destinations onPlanDestinationInForm={handlePlanDestinationInForm} />
          <WhyChooseUs />
          <Booking prefill={bookingPrefill} />
          <Location />
          <Contact />
        </main>

        <Footer />
        <WhatsAppButton />
      </div>
    </>
  );
}
