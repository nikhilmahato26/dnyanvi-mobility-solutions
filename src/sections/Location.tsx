import { MapPin, Navigation, Phone } from 'lucide-react';
import { BUSINESS } from '../config/business';
import { Button } from '../components/Button';

export function Location() {
  return (
    <section
      id="location"
      aria-labelledby="office-location-heading"
      className="scroll-mt-20 border-t border-[#061727]/10 bg-white py-12 sm:py-16"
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
  );
}
