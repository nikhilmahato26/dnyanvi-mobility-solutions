import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { BUSINESS } from '../config/business';
import { ScrollReveal } from '../components/ScrollReveal';
import { SocialLinks } from '../components/SocialLinks';

interface ContactProps {
  showHeading?: boolean;
}

export function Contact({ showHeading = true }: ContactProps) {
  return (
    <section
      id="contact"
      aria-labelledby={showHeading ? 'contact-heading' : undefined}
      aria-label={showHeading ? undefined : 'Direct contact options'}
      className="scroll-mt-24 border-t border-[#061727]/10 bg-white py-12 sm:py-14"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {showHeading && (
          <ScrollReveal>
            <div className="mb-9 text-center">
              <div className="inline-flex items-center justify-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.22em] text-[#AF702C]">
                <span className="h-px w-7 bg-[#AF702C]" aria-hidden="true" />
                <span>CONTACT US</span>
                <span className="h-px w-7 bg-[#AF702C]" aria-hidden="true" />
              </div>
              <h2
                id="contact-heading"
                className="mt-2.5 font-serif text-3xl font-semibold text-[#061727] sm:text-4xl"
              >
                Get in Touch &amp; Book Your Journey
              </h2>
              <p className="mx-auto mt-2.5 max-w-2xl text-sm text-[#4C5A69] sm:text-base">
                Connect directly via call, WhatsApp, or email, or share your travel enquiry below.
              </p>
            </div>
          </ScrollReveal>
        )}

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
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
              bookings<wbr />@dnyanvimobilitysolutions.com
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

        <SocialLinks variant="contact" />
      </div>
    </section>
  );
}
