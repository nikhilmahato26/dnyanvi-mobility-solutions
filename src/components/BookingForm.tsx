import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  CheckCircle2,
  Loader2,
  MessageCircle,
  RotateCcw,
  Calendar,
  MapPin,
  Users,
  CarFront,
  AlertCircle,
} from 'lucide-react';
import { buildWhatsAppUrl } from '../lib/whatsapp';
import { Button } from './Button';

export const TRAVEL_TYPE_OPTIONS = [
  'Local Car Rental',
  'Airport Pickup & Drop',
  'Outstation / Intercity',
  'Holiday Package',
  'Pilgrimage Tour',
  'Premium / Luxury Car Rental',
  'Wedding / Special Occasion',
  'Tempo Traveller / Bus',
  'Corporate Travel',
] as const;

export const VEHICLE_PREFERENCE_OPTIONS = [
  'Sedan',
  'SUV / MUV',
  'Premium / Luxury Car',
  'Innova Crysta / Hycross',
  'Tempo Traveller / Urbania',
  'Mini Bus / Luxury Coach',
  'No Preference',
] as const;

function getTodayLocalISO(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

const bookingSchema = z
  .object({
    fullName: z
      .string()
      .trim()
      .min(2, 'Please enter your full name (at least 2 characters).')
      .max(100, 'Name is too long.'),
    phone: z
      .string()
      .trim()
      .refine(
        (val) => {
          const digits = val.replace(/\D/g, '');
          return digits.length >= 10 && digits.length <= 15;
        },
        { message: 'Please enter a valid 10-digit phone or WhatsApp number.' }
      ),
    email: z
      .string()
      .trim()
      .refine(
        (val) => val === '' || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val),
        { message: 'Please enter a valid email address or leave it blank.' }
      ),
    travelType: z.enum(TRAVEL_TYPE_OPTIONS, {
      errorMap: () => ({ message: 'Please select a travel type.' }),
    }),
    pickupLocation: z
      .string()
      .trim()
      .min(2, 'Please enter your pickup location (e.g., Pashan, Pune).')
      .max(150),
    destination: z.string().trim().max(150),
    pickupDate: z
      .string()
      .min(1, 'Please select a pickup date.')
      .refine((val) => val >= getTodayLocalISO(), {
        message: 'Pickup date cannot be in the past.',
      }),
    returnDate: z.string(),
    passengers: z
      .string()
      .trim()
      .refine(
        (val) =>
          val === '' ||
          (/^\d+$/.test(val) && Number(val) >= 1 && Number(val) <= 120),
        { message: 'Enter a valid passenger count between 1 and 120.' }
      ),
    vehiclePreference: z.enum(VEHICLE_PREFERENCE_OPTIONS, {
      errorMap: () => ({ message: 'Please select a vehicle preference.' }),
    }),
    message: z.string().trim().max(800, 'Message cannot exceed 800 characters.'),
  })
  .superRefine((data, ctx) => {
    if (
      data.travelType !== 'Local Car Rental' &&
      data.destination.trim().length < 2
    ) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['destination'],
        message: 'Please enter your destination or drop location.',
      });
    }
    if (data.returnDate && data.pickupDate && data.returnDate < data.pickupDate) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['returnDate'],
        message: 'Return date must be on or after the pickup date.',
      });
    }
  });

export type BookingFormValues = z.infer<typeof bookingSchema>;

export interface BookingPrefill {
  travelType?: string;
  vehiclePreference?: string;
  destination?: string;
  nonce?: number;
}

interface BookingFormProps {
  prefill?: BookingPrefill;
}

export function BookingForm({ prefill }: BookingFormProps) {
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);
  const [submittedSummary, setSubmittedSummary] = useState<string | null>(null);
  const todayISO = getTodayLocalISO();

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<BookingFormValues>({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      fullName: '',
      phone: '',
      email: '',
      travelType: 'Outstation / Intercity',
      pickupLocation: '',
      destination: '',
      pickupDate: todayISO,
      returnDate: '',
      passengers: '',
      vehiclePreference: 'No Preference',
      message: '',
    },
  });

  const watchedTravelType = watch('travelType');
  const watchedPickupDate = watch('pickupDate');

  const isMultiDaySuggested =
    watchedTravelType === 'Outstation / Intercity' ||
    watchedTravelType === 'Holiday Package' ||
    watchedTravelType === 'Pilgrimage Tour' ||
    watchedTravelType === 'Wedding / Special Occasion';

  const isAirportTransfer = watchedTravelType === 'Airport Pickup & Drop';
  const isLocalTravel = watchedTravelType === 'Local Car Rental';

  useEffect(() => {
    if (!prefill) return;
    if (
      prefill.travelType &&
      (TRAVEL_TYPE_OPTIONS as readonly string[]).includes(prefill.travelType)
    ) {
      setValue(
        'travelType',
        prefill.travelType as (typeof TRAVEL_TYPE_OPTIONS)[number],
        { shouldValidate: false }
      );
    }
    if (
      prefill.vehiclePreference &&
      (VEHICLE_PREFERENCE_OPTIONS as readonly string[]).includes(
        prefill.vehiclePreference
      )
    ) {
      setValue(
        'vehiclePreference',
        prefill.vehiclePreference as (typeof VEHICLE_PREFERENCE_OPTIONS)[number],
        { shouldValidate: false }
      );
    }
    if (prefill.destination) {
      setValue('destination', prefill.destination, { shouldValidate: false });
    }
    setSubmittedUrl(null);
  }, [prefill, setValue]);

  const onSubmit = async (data: BookingFormValues) => {
    await new Promise((resolve) => setTimeout(resolve, 300));

    const destinationText =
      data.destination.trim() ||
      (data.travelType === 'Local Car Rental' ? 'Local City Travel' : 'Not specified');

    const lines = [
      'Hello Dnyanvi Mobility Solutions,',
      '',
      'I would like to enquire about a travel booking.',
      '',
      `Name: ${data.fullName.trim()}`,
      `Phone: ${data.phone.trim()}`,
      ...(data.email.trim() ? [`Email: ${data.email.trim()}`] : []),
      `Travel Type: ${data.travelType}`,
      `Pickup Location: ${data.pickupLocation.trim()}`,
      `Destination: ${destinationText}`,
      `Pickup Date: ${data.pickupDate}`,
      `Return Date: ${data.returnDate || 'Not specified'}`,
      `Passengers: ${data.passengers.trim() || 'Not specified'}`,
      `Vehicle Preference: ${data.vehiclePreference}`,
      '',
      'Additional Details:',
      data.message.trim() || 'None',
      '',
      'Please share the available travel options and details.',
      '',
      'Thank you.',
    ];

    const formattedMessage = lines.join('\n');
    const url = buildWhatsAppUrl(formattedMessage);

    setSubmittedUrl(url);
    setSubmittedSummary(
      `${data.travelType} • ${data.pickupLocation.trim()} to ${destinationText} (${data.pickupDate})`
    );

    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const inputBase =
    'w-full rounded-[4px] border border-[#061727]/18 bg-[#FAF9F6] px-3.5 py-2.5 text-sm text-[#1C2530] placeholder:text-[#4C5A69]/65 transition-colors focus:border-[#AF702C] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#AF702C]/20';
  const labelBase =
    'mb-1.5 block text-xs font-bold uppercase tracking-[0.12em] text-[#061727]';

  return (
    <div className="rounded-[4px] border border-[#061727]/12 bg-white p-6 shadow-[0_14px_45px_rgba(6,23,39,0.08)] sm:p-8 lg:p-10">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-[#061727]/10 pb-5">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#AF702C]">
            Instant WhatsApp Enquiry
          </span>
          <h3 className="mt-1 font-serif text-2xl font-semibold text-[#061727]">
            Share Your Journey Details
          </h3>
        </div>
        <div className="inline-flex items-center gap-2 rounded-[4px] bg-[#F1F3F5] px-3 py-1.5 text-xs font-medium text-[#1C2530]">
          <MessageCircle className="h-3.5 w-3.5 text-[#AF702C]" aria-hidden="true" />
          <span>Opens directly in WhatsApp</span>
        </div>
      </div>

      {submittedUrl && (
        <div
          role="status"
          aria-live="polite"
          className="mb-6 rounded-[4px] border border-emerald-700/25 bg-emerald-50/80 p-5 text-[#061727]"
        >
          <div className="flex items-start gap-3">
            <CheckCircle2
              className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700"
              aria-hidden="true"
            />
            <div className="flex-1 space-y-2">
              <p className="text-sm font-bold text-[#061727]">
                Your WhatsApp enquiry message has been prepared.
              </p>
              {submittedSummary && (
                <p className="text-xs font-medium text-[#4C5A69]">
                  {submittedSummary}
                </p>
              )}
              <p className="text-xs leading-relaxed text-[#4C5A69]">
                Please send the pre-filled message in WhatsApp to connect with our team.
                Submitting this form prepares an enquiry and does not confirm a booking until our team responds with vehicle options and availability.
              </p>
              <div className="flex flex-wrap gap-2.5 pt-2">
                <Button
                  href={submittedUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="primary"
                  size="sm"
                  leftIcon={<MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />}
                >
                  Open WhatsApp Chat
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setSubmittedUrl(null);
                    setSubmittedSummary(null);
                    reset();
                  }}
                  leftIcon={<RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />}
                >
                  New Enquiry
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
        {/* Row 1: Name, Phone, Email */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <label htmlFor="fullName" className={labelBase}>
              Full Name <span className="text-[#AF702C]">*</span>
            </label>
            <input
              id="fullName"
              type="text"
              autoComplete="name"
              placeholder="e.g., Rohan Kulkarni"
              className={`${inputBase} ${errors.fullName ? 'border-red-600' : ''}`}
              aria-invalid={Boolean(errors.fullName)}
              {...register('fullName')}
            />
            {errors.fullName && (
              <p className="mt-1.5 flex items-center gap-1 text-xs font-medium text-red-600">
                <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{errors.fullName.message}</span>
              </p>
            )}
          </div>

          <div>
            <label htmlFor="phone" className={labelBase}>
              Phone Number <span className="text-[#AF702C]">*</span>
            </label>
            <input
              id="phone"
              type="tel"
              autoComplete="tel"
              placeholder="e.g., +91 98XXXXXXXX"
              className={`${inputBase} ${errors.phone ? 'border-red-600' : ''}`}
              aria-invalid={Boolean(errors.phone)}
              {...register('phone')}
            />
            {errors.phone && (
              <p className="mt-1.5 flex items-center gap-1 text-xs font-medium text-red-600">
                <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{errors.phone.message}</span>
              </p>
            )}
          </div>

          <div className="sm:col-span-2 lg:col-span-1">
            <label htmlFor="email" className={labelBase}>
              Email Address <span className="text-[10px] font-normal text-[#4C5A69]">(Optional)</span>
            </label>
            <input
              id="email"
              type="email"
              autoComplete="email"
              placeholder="name@example.com"
              className={`${inputBase} ${errors.email ? 'border-red-600' : ''}`}
              aria-invalid={Boolean(errors.email)}
              {...register('email')}
            />
            {errors.email && (
              <p className="mt-1.5 flex items-center gap-1 text-xs font-medium text-red-600">
                <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{errors.email.message}</span>
              </p>
            )}
          </div>
        </div>

        {/* Row 2: Travel Type & Vehicle Preference */}
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="travelType" className={labelBase}>
              Travel Type <span className="text-[#AF702C]">*</span>
            </label>
            <div className="relative">
              <select
                id="travelType"
                className={inputBase}
                {...register('travelType')}
              >
                {TRAVEL_TYPE_OPTIONS.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="vehiclePreference" className={labelBase}>
              <span className="inline-flex items-center gap-1.5">
                <CarFront className="h-3.5 w-3.5 text-[#AF702C]" aria-hidden="true" />
                Vehicle Preference
              </span>
            </label>
            <select
              id="vehiclePreference"
              className={inputBase}
              {...register('vehiclePreference')}
            >
              {VEHICLE_PREFERENCE_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Row 3: Pickup & Destination */}
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="pickupLocation" className={labelBase}>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-[#AF702C]" aria-hidden="true" />
                {isAirportTransfer
                  ? 'Pickup Location / Airport Terminal'
                  : 'Pickup Location'}{' '}
                <span className="text-[#AF702C]">*</span>
              </span>
            </label>
            <input
              id="pickupLocation"
              type="text"
              placeholder={
                isAirportTransfer
                  ? 'e.g., Pune Airport / Mumbai T2 / Pashan'
                  : 'e.g., Pashan, Pune'
              }
              className={`${inputBase} ${errors.pickupLocation ? 'border-red-600' : ''}`}
              aria-invalid={Boolean(errors.pickupLocation)}
              {...register('pickupLocation')}
            />
            {errors.pickupLocation && (
              <p className="mt-1.5 flex items-center gap-1 text-xs font-medium text-red-600">
                <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{errors.pickupLocation.message}</span>
              </p>
            )}
          </div>

          <div>
            <label htmlFor="destination" className={labelBase}>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-[#AF702C]" aria-hidden="true" />
                {isLocalTravel
                  ? 'City Areas / Destination (Optional)'
                  : isAirportTransfer
                    ? 'Drop Destination / Hotel / Airport'
                    : 'Destination'}{' '}
                {!isLocalTravel && <span className="text-[#AF702C]">*</span>}
              </span>
            </label>
            <input
              id="destination"
              type="text"
              placeholder={
                isLocalTravel
                  ? 'e.g., Local Pune visits / Baner / Koregaon Park'
                  : isAirportTransfer
                    ? 'e.g., Pune Airport / Mumbai Airport / Home Address'
                    : 'e.g., Mahabaleshwar / Shirdi / Lonavala'
              }
              className={`${inputBase} ${errors.destination ? 'border-red-600' : ''}`}
              aria-invalid={Boolean(errors.destination)}
              {...register('destination')}
            />
            {errors.destination && (
              <p className="mt-1.5 flex items-center gap-1 text-xs font-medium text-red-600">
                <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{errors.destination.message}</span>
              </p>
            )}
          </div>
        </div>

        {/* Row 4: Dates & Passengers */}
        <div className="grid gap-5 sm:grid-cols-3">
          <div>
            <label htmlFor="pickupDate" className={labelBase}>
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5 text-[#AF702C]" aria-hidden="true" />
                Pickup Date <span className="text-[#AF702C]">*</span>
              </span>
            </label>
            <input
              id="pickupDate"
              type="date"
              min={todayISO}
              className={`${inputBase} ${errors.pickupDate ? 'border-red-600' : ''}`}
              aria-invalid={Boolean(errors.pickupDate)}
              {...register('pickupDate')}
            />
            {errors.pickupDate && (
              <p className="mt-1.5 flex items-center gap-1 text-xs font-medium text-red-600">
                <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{errors.pickupDate.message}</span>
              </p>
            )}
          </div>

          <div>
            <label htmlFor="returnDate" className={labelBase}>
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5 text-[#AF702C]" aria-hidden="true" />
                Return Date{' '}
                <span className="text-[10px] font-normal text-[#4C5A69]">
                  {isMultiDaySuggested ? '(Optional · Round trip)' : '(Optional)'}
                </span>
              </span>
            </label>
            <input
              id="returnDate"
              type="date"
              min={watchedPickupDate || todayISO}
              className={`${inputBase} ${errors.returnDate ? 'border-red-600' : ''}`}
              aria-invalid={Boolean(errors.returnDate)}
              {...register('returnDate')}
            />
            {errors.returnDate && (
              <p className="mt-1.5 flex items-center gap-1 text-xs font-medium text-red-600">
                <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{errors.returnDate.message}</span>
              </p>
            )}
          </div>

          <div>
            <label htmlFor="passengers" className={labelBase}>
              <span className="inline-flex items-center gap-1.5">
                <Users className="h-3.5 w-3.5 text-[#AF702C]" aria-hidden="true" />
                Passengers{' '}
                <span className="text-[10px] font-normal text-[#4C5A69]">(Optional)</span>
              </span>
            </label>
            <input
              id="passengers"
              type="number"
              min={1}
              max={120}
              placeholder="e.g., 4"
              className={`${inputBase} ${errors.passengers ? 'border-red-600' : ''}`}
              aria-invalid={Boolean(errors.passengers)}
              {...register('passengers')}
            />
            {errors.passengers && (
              <p className="mt-1.5 flex items-center gap-1 text-xs font-medium text-red-600">
                <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{errors.passengers.message}</span>
              </p>
            )}
          </div>
        </div>

        {/* Row 5: Message */}
        <div>
          <label htmlFor="message" className={labelBase}>
            Message &amp; Additional Travel Requirements{' '}
            <span className="text-[10px] font-normal text-[#4C5A69]">(Optional)</span>
          </label>
          <textarea
            id="message"
            rows={3}
            placeholder={
              isAirportTransfer
                ? 'Share preferred pickup time, flight number, or luggage notes...'
                : 'Share preferred pickup time, sightseeing stops, luggage notes, or any special requests...'
            }
            className={`${inputBase} resize-y ${errors.message ? 'border-red-600' : ''}`}
            aria-invalid={Boolean(errors.message)}
            {...register('message')}
          />
          {errors.message && (
            <p className="mt-1.5 flex items-center gap-1 text-xs font-medium text-red-600">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.message.message}</span>
            </p>
          )}
        </div>

        {/* Submit */}
        <div className="flex flex-col items-start justify-between gap-4 border-t border-[#061727]/10 pt-5 sm:flex-row sm:items-center">
          <p className="text-xs leading-relaxed text-[#4C5A69]">
            Submitting sends your enquiry details directly via WhatsApp to{' '}
            <strong className="font-semibold text-[#061727]">
              +91 9185097709
            </strong>{' '}
            for personalized assistance.
          </p>

          <Button
            type="submit"
            variant="primary"
            size="lg"
            disabled={isSubmitting}
            leftIcon={
              isSubmitting ? (
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              ) : (
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
              )
            }
            className="w-full shrink-0 sm:w-auto"
          >
            {isSubmitting ? 'PREPARING ENQUIRY...' : 'SEND ENQUIRY ON WHATSAPP'}
          </Button>
        </div>
      </form>
    </div>
  );
}
