import dzireImg from '../assets/fleet/WhatsApp Image 2026-11-28 at 22.10.47.jpeg';
import crystaImg from '../assets/fleet/WhatsApp Image 2026-11-28 at 22.10.47 (2).jpeg';
import hycrossImg from '../assets/fleet/WhatsApp Image 2026-11-28 at 22.10.48.jpeg';
import suvBrandImg from '../assets/fleet/suv-brand-plate.webp';
import fortunerImg from '../assets/fleet/WhatsApp Image 2026-11-28 at 22.10.47 (1).jpeg';
import tempoTravellerImg from '../assets/fleet/tempo-traveller.webp';
import luxuryCoachImg from '../assets/fleet/luxury-coach.webp';

export type FleetFilterKey =
  | 'All Vehicles'
  | 'Sedan'
  | 'MUV'
  | 'SUV'
  | 'Premium SUV'
  | 'Tempo Traveller'
  | 'Bus';

export const FLEET_FILTERS: FleetFilterKey[] = [
  'All Vehicles',
  'Sedan',
  'MUV',
  'SUV',
  'Premium SUV',
  'Tempo Traveller',
  'Bus',
];

export interface FleetCategory {
  id: string;
  filterKey: Exclude<FleetFilterKey, 'All Vehicles'>;
  category: string;
  models?: string;
  seatingCapacity: string;
  acDetails: 'AC' | 'AC / Non-AC';
  image: string;
  imageAlt: string;
  bookingPreferenceOption: string;
  whatsappMessage: string;
}

export const FLEET_CATEGORIES: FleetCategory[] = [
  {
    id: 'sedan',
    filterKey: 'Sedan',
    category: 'Sedan',
    models: 'Dzire / Etios',
    seatingCapacity: '4 + 1 Seater',
    acDetails: 'AC',
    image: dzireImg,
    imageAlt: 'Dnyanvi Mobility Solutions white sedan vehicle',
    bookingPreferenceOption: 'Sedan (Dzire / Etios)',
    whatsappMessage:
      'Hello Dnyanvi Mobility Solutions, I would like to enquire about Sedan (Dzire / Etios, 4 + 1 Seater AC). Please share availability and rates.',
  },
  {
    id: 'muv',
    filterKey: 'MUV',
    category: 'MUV',
    models: 'Ertiga / Carens',
    seatingCapacity: '6 + 1 / 7 + 1 Seater',
    acDetails: 'AC',
    image: crystaImg,
    imageAlt: 'Dnyanvi Mobility Solutions white MUV family touring vehicle',
    bookingPreferenceOption: 'MUV (Innova Crysta / Ertiga)',
    whatsappMessage:
      'Hello Dnyanvi Mobility Solutions, I would like to enquire about MUV (Ertiga / Carens, 6 + 1 / 7 + 1 Seater AC). Please share availability and rates.',
  },
  {
    id: 'premium-muv',
    filterKey: 'MUV',
    category: 'Premium MUV',
    models: 'Innova Crysta / Hycross',
    seatingCapacity: '6 + 1 / 7 + 1 Seater',
    acDetails: 'AC',
    image: hycrossImg,
    imageAlt: 'Dnyanvi Mobility Solutions white Toyota Innova Hycross Premium MUV',
    bookingPreferenceOption: 'Premium MUV (Innova Hycross)',
    whatsappMessage:
      'Hello Dnyanvi Mobility Solutions, I would like to enquire about Premium MUV (Innova Crysta / Hycross, 6 + 1 / 7 + 1 Seater AC). Please share availability and rates.',
  },
  {
    id: 'suv-standard',
    filterKey: 'SUV',
    category: 'SUV',
    models: 'Toyota Rumion / Ertiga',
    seatingCapacity: '6 + 1 / 7 + 1 Seater',
    acDetails: 'AC',
    image: suvBrandImg,
    imageAlt: 'Dnyanvi Mobility Solutions white SUV with Dnyanvi Mobility brand logo plate',
    bookingPreferenceOption: 'SUV (Toyota Rumion / Ertiga)',
    whatsappMessage:
      'Hello Dnyanvi Mobility Solutions, I would like to enquire about SUV (Toyota Rumion / Ertiga, 6 + 1 / 7 + 1 Seater AC). Please share availability and rates.',
  },
  {
    id: 'suv',
    filterKey: 'Premium SUV',
    category: 'Premium SUV',
    models: 'Toyota Fortuner',
    seatingCapacity: '6 + 1 Seater',
    acDetails: 'AC',
    image: fortunerImg,
    imageAlt: 'Dnyanvi Mobility Solutions white Toyota Fortuner Premium SUV',
    bookingPreferenceOption: 'Premium SUV (Toyota Fortuner)',
    whatsappMessage:
      'Hello Dnyanvi Mobility Solutions, I would like to enquire about Premium SUV (Toyota Fortuner, 6 + 1 Seater AC). Please share availability and rates.',
  },
  {
    id: 'tempo-traveller',
    filterKey: 'Tempo Traveller',
    category: 'Tempo Traveller',
    models: 'Urbania / Tempo Traveller',
    seatingCapacity: '(10 / 13 / 16 / 17 Seater',
    acDetails: 'AC',
    image: tempoTravellerImg,
    imageAlt: 'Dnyanvi Mobility Solutions white Force Urbania touring van',
    bookingPreferenceOption: 'Tempo Traveller / Urbania',
    whatsappMessage:
      'Hello Dnyanvi Mobility Solutions, I would like to enquire about Tempo Traveller (Urbania / Tempo Traveller, 10 / 13 / 16 / 17 Seater AC). Please share availability and rates.',
  },
  {
    id: 'bus-coaches',
    filterKey: 'Bus',
    category: 'Bus & Coaches',
    seatingCapacity: '(35 / 43 / 45 / 49 Seater',
    acDetails: 'AC',
    image: luxuryCoachImg,
    imageAlt: 'Dnyanvi Mobility Solutions white Volvo luxury passenger coach bus',
    bookingPreferenceOption: 'Mini Bus / Luxury Coach',
    whatsappMessage:
      'Hello Dnyanvi Mobility Solutions, I would like to enquire about Bus & Coaches (35 / 43 / 45 / 49 Seater AC). Please share availability and rates.',
  },
];
