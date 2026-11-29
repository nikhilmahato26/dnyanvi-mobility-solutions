import { Link, useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { ChevronRight } from 'lucide-react';
import { BUSINESS } from '../config/business';
import { SERVICES_BANNER_IMAGE } from '../config/services';
import { Layout } from '../components/Layout';
import { Services } from '../sections/Services';
import { Fleet } from '../sections/Fleet';
import { CorporateBanner } from '../sections/CorporateBanner';

export function ServicesFleetPage() {
  const navigate = useNavigate();

  const handleSelectServiceForBooking = (travelType: string) => {
    navigate(`/contact?type=${encodeURIComponent(travelType)}#booking`);
  };

  const handleSelectVehicleForBooking = (vehiclePreference: string) => {
    navigate(`/contact?vehicle=${encodeURIComponent(vehiclePreference)}#booking`);
  };

  return (
    <>
      <Helmet>
        <title>Services &amp; Fleet | {BUSINESS.name}</title>
        <meta
          name="description"
          content="Explore Airport Transfers, Corporate & Business Travel, Local & City Travel, Outstation & Intercity Travel, Group Transportation, and Luxury Car Rentals from Dnyanvi Mobility Solutions."
        />
      </Helmet>

      <Layout>
        {/* Page Banner matching reference Page 2 */}
        <section
          aria-label="Services and Fleet header"
          className="relative overflow-hidden bg-[#061727] py-14 text-white sm:py-18"
        >
          <img
            src={SERVICES_BANNER_IMAGE}
            alt=""
            aria-hidden="true"
            className="absolute inset-0 h-full w-full object-cover object-center opacity-40"
          />
          <div
            className="absolute inset-0 bg-gradient-to-r from-[#061727]/95 via-[#061727]/80 to-[#061727]/45"
            aria-hidden="true"
          />

          <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h1 className="font-serif text-4xl font-semibold text-white sm:text-5xl">
              Our Services &amp; Fleet
            </h1>
            <nav
              aria-label="Breadcrumb"
              className="mt-3 flex items-center gap-2 text-xs font-medium text-slate-300"
            >
              <Link to="/" className="transition-colors hover:text-[#DC9D55]">
                Home
              </Link>
              <ChevronRight className="h-3.5 w-3.5 text-[#DC9D55]" aria-hidden="true" />
              <span className="text-[#DC9D55]">Services &amp; Fleet</span>
            </nav>
          </div>
        </section>

        <Services onSelectServiceForBooking={handleSelectServiceForBooking} />
        <Fleet onSelectVehicleForBooking={handleSelectVehicleForBooking} />
        <CorporateBanner />
      </Layout>
    </>
  );
}
