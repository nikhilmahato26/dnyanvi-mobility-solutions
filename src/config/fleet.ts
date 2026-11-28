import sedanImg from '../assets/fleet/sedan.webp';
import suvMuvImg from '../assets/fleet/suv-muv.webp';
import premiumLuxuryImg from '../assets/fleet/premium-luxury.webp';
import innovaHycrossImg from '../assets/fleet/innova-crysta-hycross.webp';
import innovaCrystaImg from '../assets/fleet/innova-crysta.webp';
import tempoTravellerImg from '../assets/fleet/tempo-traveller.webp';
import luxuryCoachImg from '../assets/fleet/luxury-coach.webp';

export interface FleetCategory {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  idealFor: string[];
  image: string;
  secondaryImage?: string;
  imageAlt: string;
  bookingPreferenceOption: string;
  whatsappMessage: string;
}

export const FLEET_CATEGORIES: FleetCategory[] = [
  {
    id: 'sedan-cars',
    title: 'Sedan Cars',
    subtitle: 'City & Executive Comfort',
    description:
      'Refined sedans suited for daily city commuting, airport transfers, business meetings, and comfortable personal travel.',
    idealFor: ['City Travel', 'Airport Transfers', 'Executive Rides'],
    image: sedanImg,
    imageAlt: 'Representative photograph of a modern executive sedan car',
    bookingPreferenceOption: 'Sedan',
    whatsappMessage:
      'Hello Dnyanvi Mobility Solutions, I would like to enquire about Sedan Cars for my journey. Please share the available options and details.',
  },
  {
    id: 'suv-muv-cars',
    title: 'SUV & MUV Cars',
    subtitle: 'Spacious Family Touring',
    description:
      'Spacious multi-utility and sport-utility vehicles designed for comfortable family journeys, luggage convenience, and highway rides.',
    idealFor: ['Family Outings', 'Outstation Trips', 'Weekend Tours'],
    image: suvMuvImg,
    imageAlt: 'Representative photograph of a spacious family MUV vehicle',
    bookingPreferenceOption: 'SUV / MUV',
    whatsappMessage:
      'Hello Dnyanvi Mobility Solutions, I would like to enquire about SUV & MUV Cars. Please share the available travel options and details.',
  },
  {
    id: 'premium-luxury-cars',
    title: 'Premium & Luxury Cars',
    subtitle: 'Chauffeur-Driven Prestige',
    description:
      'Executive luxury sedans curated for VIP guests, senior leadership travel, weddings, and milestone special occasions.',
    idealFor: ['VIP Guests', 'Corporate Leadership', 'Special Occasions'],
    image: premiumLuxuryImg,
    imageAlt: 'Representative photograph of a premium executive luxury sedan',
    bookingPreferenceOption: 'Premium / Luxury Car',
    whatsappMessage:
      'Hello Dnyanvi Mobility Solutions, I would like to enquire about Premium & Luxury Cars. Please share the available vehicle options and details.',
  },
  {
    id: 'toyota-innova-crysta-hycross',
    title: 'Toyota Innova Crysta & Hycross',
    subtitle: 'Signature Highway Touring',
    description:
      'Trusted long-distance MPVs admired for generous cabin space, smooth ride quality, and effortless comfort across highways and ghat roads.',
    idealFor: ['Long Outstation', 'Pilgrimage Circuits', 'Corporate Delegations'],
    image: innovaHycrossImg,
    secondaryImage: innovaCrystaImg,
    imageAlt: 'Representative photograph of Toyota Innova Hycross and Innova Crysta vehicles',
    bookingPreferenceOption: 'Innova Crysta / Hycross',
    whatsappMessage:
      'Hello Dnyanvi Mobility Solutions, I would like to enquire about Toyota Innova Crysta & Hycross. Please share the available travel options and details.',
  },
  {
    id: 'tempo-traveller-urbania',
    title: 'Tempo Traveller & Urbania',
    subtitle: 'Group & Family Expeditions',
    description:
      'High-roof passenger vans including Force Tempo Traveller and Force Urbania options tailored for smooth group travel and family tours.',
    idealFor: ['Group Pilgrimages', 'Family Reunions', 'Team Outings'],
    image: tempoTravellerImg,
    imageAlt: 'Representative photograph of a Force Tempo Traveller touring van on a mountain highway',
    bookingPreferenceOption: 'Tempo Traveller / Urbania',
    whatsappMessage:
      'Hello Dnyanvi Mobility Solutions, I would like to enquire about Tempo Traveller & Urbania rentals. Please share the available options and details.',
  },
  {
    id: 'mini-buses-luxury-coaches',
    title: 'Mini Buses & Luxury Coaches',
    subtitle: 'Large Group & Event Charters',
    description:
      'Coordinated mini buses and luxury passenger coaches for large wedding parties, institutional tours, conferences, and group retreats.',
    idealFor: ['Wedding Guests', 'Corporate Events', 'Large Group Tours'],
    image: luxuryCoachImg,
    imageAlt: 'Representative photograph of a modern executive passenger coach bus',
    bookingPreferenceOption: 'Mini Bus / Luxury Coach',
    whatsappMessage:
      'Hello Dnyanvi Mobility Solutions, I would like to enquire about Mini Buses & Luxury Coaches. Please share the available travel options and details.',
  },
];
