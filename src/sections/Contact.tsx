import { Mail, MapPin, MessageCircle, Navigation, Phone } from 'lucide-react';
import { BUSINESS } from '../config/business';
import { SectionHeading } from '../components/SectionHeading';
import { ContactCard } from '../components/ContactCard';
import { Button } from '../components/Button';
import { ScrollReveal } from '../components/ScrollReveal';

export function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="border-t border-[#061727]/8 bg-[#FAF9F6] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <SectionHeading
            eyebrow="CONTACT US"
            title="LET'S MAKE YOUR NEXT JOURNEY EASY"
            description="Reach out by phone, WhatsApp, or email for local rides, airport transfers, outstation tours, luxury rentals, and corporate mobility."
          />
        </ScrollReveal>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          <ScrollReveal delay={0}>
            <ContactCard
              icon={<Phone className="h-5 w-5" aria-hidden="true" />}
              label="Call Us"
              value={BUSINESS.phoneDisplay}
              href={BUSINESS.phoneHref}
              actionLabel="CALL NOW"
            />
          </ScrollReveal>

          <ScrollReveal delay={0.05}>
            <ContactCard
              icon={<MessageCircle className="h-5 w-5" aria-hidden="true" />}
              label="WhatsApp"
              value={BUSINESS.whatsappDisplay}
              href={BUSINESS.whatsappHref}
              external
              actionLabel="WHATSAPP US"
            />
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <ContactCard
              icon={<Mail className="h-5 w-5" aria-hidden="true" />}
              label="Email"
              value={BUSINESS.email}
              href={BUSINESS.emailHref}
              actionLabel="SEND EMAIL"
            />
          </ScrollReveal>

          <ScrollReveal delay={0.15}>
            <ContactCard
              icon={<MapPin className="h-5 w-5" aria-hidden="true" />}
              label="Pashan, Pune"
              value={`${BUSINESS.address.street}, ${BUSINESS.address.locality}`}
              href={BUSINESS.mapsUrl}
              external
              actionLabel="GET DIRECTIONS"
            />
          </ScrollReveal>
        </div>

        {/* Direct Action Bar */}
        <ScrollReveal delay={0.18}>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3.5 rounded-[4px] border border-[#AF702C]/30 bg-white p-6 shadow-xs">
            <Button
              href={BUSINESS.phoneHref}
              variant="navy"
              size="md"
              leftIcon={<Phone className="h-4 w-4" aria-hidden="true" />}
            >
              CALL NOW
            </Button>
            <Button
              href={BUSINESS.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              variant="primary"
              size="md"
              leftIcon={<MessageCircle className="h-4 w-4" aria-hidden="true" />}
            >
              WHATSAPP US
            </Button>
            <Button
              href={BUSINESS.emailHref}
              variant="outline"
              size="md"
              leftIcon={<Mail className="h-4 w-4" aria-hidden="true" />}
            >
              SEND EMAIL
            </Button>
            <Button
              href={BUSINESS.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              variant="outline"
              size="md"
              leftIcon={<Navigation className="h-4 w-4" aria-hidden="true" />}
            >
              GET DIRECTIONS
            </Button>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
