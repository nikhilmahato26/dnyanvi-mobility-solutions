import { useCallback, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { BUSINESS } from '../config/business';
import { Layout } from '../components/Layout';
import type { BookingPrefill } from '../components/BookingForm';
import { Hero } from '../sections/Hero';
import { About } from '../sections/About';
import { Services } from '../sections/Services';
import { Fleet } from '../sections/Fleet';
import { WhyChooseUs } from '../sections/WhyChooseUs';
import { CorporateBanner } from '../sections/CorporateBanner';
import { Contact } from '../sections/Contact';
import { Booking } from '../sections/Booking';
import { Location } from '../sections/Location';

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
  sameAs: [BUSINESS.social.instagramUrl, BUSINESS.social.facebookUrl],
  areaServed: ['Pune', 'Mumbai', 'Maharashtra'],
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

  return (
    <>
      <Helmet>
        <title>{BUSINESS.seo.title}</title>
        <meta name="description" content={BUSINESS.seo.description} />
        <link rel="canonical" href={BUSINESS.seo.canonicalPlaceholder} />
        <meta property="og:type" content="website" />
        <meta property="og:title" content={BUSINESS.seo.title} />
        <meta property="og:description" content={BUSINESS.seo.description} />
        <meta property="og:url" content={BUSINESS.seo.canonicalPlaceholder} />
        <meta property="og:site_name" content={BUSINESS.name} />
        <meta property="og:image" content="/logo-square.png" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={BUSINESS.seo.title} />
        <meta name="twitter:description" content={BUSINESS.seo.description} />
        <meta name="twitter:image" content="/logo-square.png" />
        <script type="application/ld+json">
          {JSON.stringify(LOCAL_BUSINESS_JSON_LD)}
        </script>
      </Helmet>

      <Layout>
        <Hero />
        <WhyChooseUs />
        <About />
        <Services onSelectServiceForBooking={handleSelectServiceForBooking} />
        <Fleet onSelectVehicleForBooking={handleSelectVehicleForBooking} />
        <CorporateBanner
          onEnquireClick={() =>
            handleSelectServiceForBooking('Corporate & Business Travel')
          }
        />
        <Contact showHeading />
        <Booking prefill={bookingPrefill} />
        <Location />
      </Layout>
    </>
  );
}
