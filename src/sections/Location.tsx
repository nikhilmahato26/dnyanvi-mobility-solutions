import { MapPin, Navigation, Phone } from 'lucide-react';
import { BUSINESS } from '../config/business';
import { SectionHeading } from '../components/SectionHeading';
import { Button } from '../components/Button';
import { ScrollReveal } from '../components/ScrollReveal';

export function Location() {
  return (
    <section
      id="location"
      aria-labelledby="location-heading"
      className="border-t border-[#061727]/8 bg-[#F1F3F5] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <SectionHeading
            eyebrow="OUR LOCATION"
            title="VISIT OR CONNECT WITH US"
            description="Conveniently located on Sus - Pashan Road near Datta Mandir in Pashan, Pune."
          />
        </ScrollReveal>

        <div className="mt-12 grid items-stretch gap-8 lg:grid-cols-12">
          {/* Address Card */}
          <ScrollReveal className="lg:col-span-5">
            <div className="flex h-full flex-col justify-between rounded-[4px] border border-[#061727]/12 bg-white p-7 shadow-[0_6px_28px_rgba(6,23,39,0.05)] sm:p-8">
              <div>
                <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-[4px] bg-[#061727] text-[#DC9D55]">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </div>

                <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#AF702C]">
                  Office Address
                </p>
                <h3 className="mt-2 font-serif text-2xl font-semibold text-[#061727]">
                  {BUSINESS.name}
                </h3>

                <address className="mt-4 not-italic text-base leading-relaxed text-[#4C5A69]">
                  {BUSINESS.address.street},<br />
                  {BUSINESS.address.locality},<br />
                  {BUSINESS.address.cityStatePin}.
                </address>

                <div className="mt-6 border-t border-[#061727]/10 pt-5">
                  <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#AF702C]">
                    Phone &amp; WhatsApp
                  </p>
                  <a
                    href={BUSINESS.phoneHref}
                    className="mt-1.5 inline-block text-lg font-bold text-[#061727] transition-colors hover:text-[#AF702C]"
                  >
                    {BUSINESS.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button
                  href={BUSINESS.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="primary"
                  size="md"
                  leftIcon={<Navigation className="h-4 w-4" aria-hidden="true" />}
                  className="flex-1"
                >
                  GET DIRECTIONS
                </Button>
                <Button
                  href={BUSINESS.phoneHref}
                  variant="navy"
                  size="md"
                  leftIcon={<Phone className="h-4 w-4" aria-hidden="true" />}
                  className="flex-1"
                >
                  CALL NOW
                </Button>
              </div>
            </div>
          </ScrollReveal>

          {/* Interactive Google Maps Embed */}
          <ScrollReveal delay={0.1} className="lg:col-span-7">
            <div className="relative h-full min-h-[340px] overflow-hidden rounded-[4px] border border-[#061727]/12 bg-white p-2 shadow-[0_6px_28px_rgba(6,23,39,0.05)] sm:min-h-[390px]">
              <iframe
                title="Dnyanvi Mobility Solutions location on Google Maps in Pashan, Pune"
                src={BUSINESS.mapsEmbedUrl}
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full min-h-[324px] w-full rounded-[3px] border-0 bg-[#E9EDF1] sm:min-h-[374px]"
                allowFullScreen
              />
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
