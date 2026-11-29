import dzireImg from '../assets/fleet/WhatsApp Image 2026-11-28 at 22.10.47.jpeg';
import crystaImg from '../assets/fleet/WhatsApp Image 2026-11-28 at 22.10.47 (2).jpeg';
import hycrossImg from '../assets/fleet/WhatsApp Image 2026-11-28 at 22.10.48.jpeg';
import fortunerImg from '../assets/fleet/WhatsApp Image 2026-11-28 at 22.10.47 (1).jpeg';
import mercedesImg from '../assets/fleet/WhatsApp Image 2026-11-28 at 22.10.46.jpeg';
import tempoTravellerImg from '../assets/fleet/tempo-traveller.webp';
import luxuryCoachImg from '../assets/fleet/luxury-coach.webp';

export type FleetFilterKey =
  | 'All Vehicles'
  | 'Sedan'
  | 'MUV'
  | 'SUV'
  | 'Luxury'
  | 'Tempo Traveller'
  | 'Bus';

export const FLEET_FILTERS: FleetFilterKey[] = [
  'All Vehicles',
  'Sedan',
  'MUV',
  'SUV',
  'Luxury',
  'Tempo Traveller',
  'Bus',
];

export interface FleetCategory {
  id: string;
  filterKey: Exclude<FleetFilterKey, 'All Vehicles'>;
  category: string;
  models: string;
  seatingCapacity: string;
  acDetails: 'AC' | 'AC / Non-AC';
  description: string;
  image: string;
  imageAlt: string;
  bookingPreferenceOption: string;
  whatsappMessage: string;
  showOnHomeGlance?: boolean;
}

export const FLEET_CATEGORIES: FleetCategory[] = [
  {
    id: 'sedan',
    filterKey: 'Sedan',
    category: 'Sedan',
    models: 'Dzire / Etios',
    seatingCapacity: '4 + 1 Seater',
    acDetails: 'AC',
    description:
      'Comfortable and fuel-efficient sedans ideal for city commutes, airport transfers and solo or small-family travel.',
    image: dzireImg,
    imageAlt: 'Dnyanvi Mobility Solutions white Maruti Suzuki Dzire sedan',
    bookingPreferenceOption: 'Sedan (Dzire / Etios)',
    whatsappMessage:
      'Hello Dnyanvi Mobility Solutions, I would like to enquire about Sedan (Dzire / Etios, 4 + 1 Seater AC). Please share availability and rates.',
    showOnHomeGlance: true,
  },
  {
    id: 'muv',
    filterKey: 'MUV',
    category: 'MUV',
    models: 'Innova Crysta / Ertiga / Carens',
    seatingCapacity: '6 + 1 / 7 + 1 Seater',
    acDetails: 'AC',
    description:
      'Spacious multi-utility vehicles with generous cabin room and luggage capacity for family trips and intercity travel.',
    image: crystaImg,
    imageAlt: 'Dnyanvi Mobility Solutions white Toyota Innova Crysta MUV',
    bookingPreferenceOption: 'MUV (Innova Crysta / Ertiga)',
    whatsappMessage:
      'Hello Dnyanvi Mobility Solutions, I would like to enquire about MUV (6 + 1 / 7 + 1 Seater AC). Please share availability and rates.',
    showOnHomeGlance: true,
  },
  {
    id: 'premium-muv',
    filterKey: 'MUV',
    category: 'Premium MUV',
    models: 'Innova Hycross / Crysta',
    seatingCapacity: '6 + 1 / 7 + 1 Seater',
    acDetails: 'AC',
    description:
      'Flagship Toyota Innova Hycross touring MPV offering whisper-quiet hybrid comfort for corporate delegations and long highway journeys.',
    image: hycrossImg,
    imageAlt: 'Dnyanvi Mobility Solutions white Toyota Innova Hycross Premium MUV',
    bookingPreferenceOption: 'Premium MUV (Innova Hycross)',
    whatsappMessage:
      'Hello Dnyanvi Mobility Solutions, I would like to enquire about Premium MUV (Innova Hycross, 6 + 1 / 7 + 1 Seater AC). Please share availability and rates.',
  },
  {
    id: 'suv',
    filterKey: 'SUV',
    category: 'SUV',
    models: 'Toyota Fortuner',
    seatingCapacity: '6 + 1 Seater',
    acDetails: 'AC',
    description:
      'Commanding full-size SUV combining road presence, power and refined comfort for executive travel and premium tours.',
    image: fortunerImg,
    imageAlt: 'Dnyanvi Mobility Solutions white Toyota Fortuner SUV',
    bookingPreferenceOption: 'SUV (Toyota Fortuner)',
    whatsappMessage:
      'Hello Dnyanvi Mobility Solutions, I would like to enquire about Toyota Fortuner SUV (6 + 1 Seater AC). Please share availability and rates.',
    showOnHomeGlance: true,
  },
  {
    id: 'luxury-sedan',
    filterKey: 'Luxury',
    category: 'Luxury Sedan',
    models: 'Mercedes-Benz E220 / Luxury Fleet',
    seatingCapacity: '4 + 1 Seater',
    acDetails: 'AC',
    description:
      'Chauffeur-driven executive luxury sedan tailored for VIP guests, senior corporate leadership and special occasions.',
    image: mercedesImg,
    imageAlt: 'Dnyanvi Mobility Solutions white Mercedes-Benz E220 luxury sedan',
    bookingPreferenceOption: 'Luxury Sedan (Mercedes-Benz)',
    whatsappMessage:
      'Hello Dnyanvi Mobility Solutions, I would like to enquire about Luxury Sedan (Mercedes-Benz E220, 4 + 1 Seater AC). Please share availability and rates.',
  },
  {
    id: 'tempo-traveller',
    filterKey: 'Tempo Traveller',
    category: 'Tempo Traveller',
    models: 'Urbania / Tempo Traveller',
    seatingCapacity: '10 / 13 / 16 / 17 Seater',
    acDetails: 'AC / Non-AC',
    description:
      'Spacious high-roof vans designed for group outings, corporate team travel, family events and airport group transfers.',
    image: tempoTravellerImg,
    imageAlt: 'Force Tempo Traveller group transport vehicle',
    bookingPreferenceOption: 'Tempo Traveller / Urbania',
    whatsappMessage:
      'Hello Dnyanvi Mobility Solutions, I would like to enquire about Tempo Traveller / Urbania (10/13/16/17 Seater). Please share availability and rates.',
    showOnHomeGlance: true,
  },
  {
    id: 'bus-coaches',
    filterKey: 'Bus',
    category: 'Bus & Coaches',
    models: 'Mini Bus / Luxury Coach',
    seatingCapacity: '35 / 43 / 45 / 49 Seater',
    acDetails: 'AC / Non-AC',
    description:
      'Large-capacity luxury coaches and buses for corporate conferences, employee transport, weddings and group charters.',
    image: luxuryCoachImg,
    imageAlt: 'Modern luxury passenger coach bus',
    bookingPreferenceOption: 'Mini Bus / Luxury Coach',
    whatsappMessage:
      'Hello Dnyanvi Mobility Solutions, I would like to enquire about Mini Bus / Luxury Coach (35/43/45/49 Seater). Please share availability and rates.',
  },
];
