import { BookingForm, type BookingPrefill } from '../components/BookingForm';

interface BookingProps {
  prefill?: BookingPrefill;
}

export function Booking({ prefill }: BookingProps) {
  return (
    <section
      id="booking"
      aria-label="Booking enquiry form"
      className="scroll-mt-24 bg-[#FAF9F6] py-12 sm:py-16"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <BookingForm prefill={prefill} />
      </div>
    </section>
  );
}
