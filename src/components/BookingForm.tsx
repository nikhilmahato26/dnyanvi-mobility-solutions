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
  Send,
} from 'lucide-react';
import { buildWhatsAppUrl } from '../lib/whatsapp';
import { Button } from './Button';

export const TRAVEL_TYPE_OPTIONS = [
  'Airport Transfers',
  'Corporate & Business Travel',
  'Local & City Travel',
  'Outstation & Intercity Travel',
  'Group Transportation',
  'Premium & Luxury Car Rentals',
] as const;

export const VEHICLE_PREFERENCE_OPTIONS = [
  'Sedan (Dzire / Etios)',
  'MUV (Innova Crysta / Ertiga)',
  'Premium MUV (Innova Hycross)',
  'SUV (Toyota Rumion / Ertiga)',
  'Premium SUV (Toyota Fortuner)',
  'Luxury Sedan (Mercedes-Benz)',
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
        { message: 'Please enter a valid 10-digit mobile / WhatsApp number.' }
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
      .min(1, 'Please select a travel date.')
      .refine((val) => val >= getTodayLocalISO(), {
        message: 'Travel date cannot be in the past.',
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
      data.travelType !== 'Local & City Travel' &&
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
        message: 'Return date must be on or after the travel date.',
      });
    }
  });

export type BookingFormValues = z.infer<typeof bookingSchema>;

export interface BookingPrefill {
  travelType?: string;
  vehiclePreference?: string;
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
      travelType: 'Airport Transfers',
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

  const isAirportTransfer = watchedTravelType === 'Airport Transfers';
  const isLocalTravel = watchedTravelType === 'Local & City Travel';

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
    setSubmittedUrl(null);
  }, [prefill, setValue]);

  const onSubmit = async (data: BookingFormValues) => {
    await new Promise((resolve) => setTimeout(resolve, 250));

    const destinationText =
      data.destination.trim() ||
      (data.travelType === 'Local & City Travel' ? 'Within Pune City' : 'Not specified');

    const lines = [
      'Hello Dnyanvi Mobility Solutions,',
      '',
      'I would like to enquire about a travel booking.',
      '',
      `Name: ${data.fullName.trim()}`,
      `Mobile Number: ${data.phone.trim()}`,
      ...(data.email.trim() ? [`Email: ${data.email.trim()}`] : []),
      `Travel Type: ${data.travelType}`,
      `Vehicle Preference: ${data.vehiclePreference}`,
      `Pickup Location: ${data.pickupLocation.trim()}`,
      `Destination: ${destinationText}`,
      `Travel Date: ${data.pickupDate}`,
      `Return Date: ${data.returnDate || 'Not specified'}`,
      `Passengers: ${data.passengers.trim() || 'Not specified'}`,
      '',
      'Additional Requirements:',
      data.message.trim() || 'None',
      '',
      'Please share vehicle availability and quotation.',
    ];

    const url = buildWhatsAppUrl(lines.join('\n'));
    setSubmittedUrl(url);
    setSubmittedSummary(
      `${data.travelType} • ${data.pickupLocation.trim()} to ${destinationText} (${data.pickupDate})`
    );
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const inputBase =
    'w-full rounded-[4px] border border-[#061727]/18 bg-[#FAF9F6] px-3.5 py-2.5 text-sm text-[#1C2530] placeholder:text-[#4C5A69]/65 transition-colors focus:border-[#AF702C] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#AF702C]/20';
  const labelBase =
    'mb-1.5 block text-xs font-bold uppercase tracking-[0.1em] text-[#061727]';

  return (
    <div className="overflow-hidden rounded-[6px] border border-[#061727]/15 bg-white shadow-[0_14px_45px_rgba(6,23,39,0.09)]">
      {/* Dark Navy Header Bar matching reference */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-[#061727] px-6 py-4 text-white sm:px-8">
        <div className="flex items-center gap-2.5">
          <Calendar className="h-5 w-5 text-[#DC9D55]" aria-hidden="true" />
          <h2 className="font-serif text-xl font-semibold sm:text-2xl">
            Book Your Journey
          </h2>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-[3px] border border-[#DC9D55]/35 bg-[#0E243A] px-2.5 py-1 text-[11px] font-medium text-[#DC9D55]">
          <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
          Instant WhatsApp Enquiry
        </span>
      </div>

      <div className="p-6 sm:p-8">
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
                  Your WhatsApp enquiry message is ready.
                </p>
                {submittedSummary && (
                  <p className="text-xs font-medium text-[#4C5A69]">
                    {submittedSummary}
                  </p>
                )}
                <div className="flex flex-wrap gap-2.5 pt-1">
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
          {/* Row 1: Full Name & Mobile Number */}
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="fullName" className={labelBase}>
                Full Name <span className="text-[#AF702C]">*</span>
              </label>
              <input
                id="fullName"
                type="text"
                autoComplete="name"
                placeholder="Enter your name"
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
                Mobile Number <span className="text-[#AF702C]">*</span>
              </label>
              <input
                id="phone"
                type="tel"
                autoComplete="tel"
                placeholder="Enter mobile number"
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
          </div>

          {/* Row 2: Email ID & Travel Type */}
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="email" className={labelBase}>
                Email ID <span className="text-[10px] font-normal text-[#4C5A69]">(Optional)</span>
              </label>
              <input
                id="email"
                type="email"
                autoComplete="email"
                placeholder="Enter email address"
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

            <div>
              <label htmlFor="travelType" className={labelBase}>
                Travel Type <span className="text-[#AF702C]">*</span>
              </label>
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

          {/* Row 3: Vehicle Preference & Travel Date */}
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="vehiclePreference" className={labelBase}>
                <span className="inline-flex items-center gap-1.5">
                  <CarFront className="h-3.5 w-3.5 text-[#AF702C]" aria-hidden="true" />
                  Vehicle Preference{' '}
                  <span className="text-[10px] font-normal text-[#4C5A69]">(Optional)</span>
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

            <div>
              <label htmlFor="pickupDate" className={labelBase}>
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="h-3.5 w-3.5 text-[#AF702C]" aria-hidden="true" />
                  Travel Date <span className="text-[#AF702C]">*</span>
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
          </div>

          {/* Row 4: Pickup Location & Drop Destination */}
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="pickupLocation" className={labelBase}>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-[#AF702C]" aria-hidden="true" />
                  Pickup Location <span className="text-[#AF702C]">*</span>
                </span>
              </label>
              <input
                id="pickupLocation"
                type="text"
                placeholder={
                  isAirportTransfer
                    ? 'e.g., Pune Airport / Pashan'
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
                  {isLocalTravel ? 'City Areas (Optional)' : 'Drop / Destination'}{' '}
                  {!isLocalTravel && <span className="text-[#AF702C]">*</span>}
                </span>
              </label>
              <input
                id="destination"
                type="text"
                placeholder={
                  isLocalTravel
                    ? 'e.g., Hinjewadi, Baner, Koregaon Park'
                    : isAirportTransfer
                      ? 'e.g., Pune Airport / Mumbai T2'
                      : 'e.g., Mumbai / Nashik / Corporate Office'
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

          {/* Row 5: Return Date & No. of Passengers */}
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="returnDate" className={labelBase}>
                Return Date{' '}
                <span className="text-[10px] font-normal text-[#4C5A69]">(Optional)</span>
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
                  No. of Passengers{' '}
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

          {/* Row 6: Additional Requirements */}
          <div>
            <label htmlFor="message" className={labelBase}>
              Additional Requirements{' '}
              <span className="text-[10px] font-normal text-[#4C5A69]">(Optional)</span>
            </label>
            <textarea
              id="message"
              rows={3}
              placeholder="e.g., Pick up time, special request, luggage, etc."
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
          <Button
            type="submit"
            variant="primary"
            size="lg"
            disabled={isSubmitting}
            leftIcon={
              isSubmitting ? (
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              ) : (
                <Send className="h-4 w-4" aria-hidden="true" />
              )
            }
            className="w-full"
          >
            {isSubmitting ? 'Preparing WhatsApp Enquiry...' : 'Send Enquiry on WhatsApp'}
          </Button>
        </form>
      </div>
    </div>
  );
}
