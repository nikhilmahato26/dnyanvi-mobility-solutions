import localCarImg from '../assets/services/local-car-rental.webp';
import airportImg from '../assets/services/airport-transfer.webp';
import outstationImg from '../assets/services/outstation-travel.webp';
import holidayImg from '../assets/services/holiday-packages.webp';
import pilgrimageImg from '../assets/services/pilgrimage-tours.webp';
import luxuryImg from '../assets/services/luxury-rentals.webp';
import weddingImg from '../assets/services/wedding-transport.webp';
import tempoBusImg from '../assets/services/tempo-traveller-bus.webp';
import corporateImg from '../assets/services/corporate-travel.webp';

export type ServiceIconName =
  | 'car'
  | 'plane'
  | 'route'
  | 'mountain-sun'
  | 'landmark'
  | 'crown'
  | 'heart'
  | 'bus'
  | 'briefcase';

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  shortTitle: string;
  description: string;
  image: string;
  imageAlt: string;
  iconName: ServiceIconName;
  bookingTypeOption: string;
  whatsappMessage: string;
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'local-car-rental',
    number: '01',
    title: 'Local Car Rental Services',
    shortTitle: 'Local Car Rentals',
    description:
      'Convenient car rental services for local travel, city transportation, personal visits and daily requirements.',
    image: localCarImg,
    imageAlt: 'Silver executive sedan parked on a leafy urban avenue in Pune',
    iconName: 'car',
    bookingTypeOption: 'Local Car Rental',
    whatsappMessage:
      'Hello Dnyanvi Mobility Solutions, I would like to enquire about Local Car Rental Services in Pune. Please share the available vehicle options and details.',
  },
  {
    id: 'airport-transfers',
    number: '02',
    title: 'Airport Pickup & Drop Services',
    shortTitle: 'Airport Transfers',
    description:
      'Reliable and punctual airport transfers with professional chauffeurs.',
    image: airportImg,
    imageAlt: 'Midnight-navy luxury sedan waiting with chauffeur outside a modern airport terminal at dusk',
    iconName: 'plane',
    bookingTypeOption: 'Airport Pickup & Drop',
    whatsappMessage:
      'Hello Dnyanvi Mobility Solutions, I would like to enquire about Airport Pickup & Drop Services. Please share the travel options and details.',
  },
  {
    id: 'outstation-travel',
    number: '03',
    title: 'Outstation & Intercity Travel',
    shortTitle: 'Outstation Travel',
    description:
      'Comfortable one-way and round-trip transportation for outstation journeys and family trips.',
    image: outstationImg,
    imageAlt: 'Pearl-white family touring MPV driving on a scenic Sahyadri mountain expressway',
    iconName: 'route',
    bookingTypeOption: 'Outstation / Intercity',
    whatsappMessage:
      'Hello Dnyanvi Mobility Solutions, I would like to enquire about Outstation & Intercity Travel. Please share the vehicle options and details.',
  },
  {
    id: 'holiday-packages',
    number: '04',
    title: 'Holiday Packages & Sightseeing',
    shortTitle: 'Holiday Packages',
    description:
      'Customized tour packages to popular destinations like Mahabaleshwar, Lonavala, Konkan and nearby tourist attractions.',
    image: holidayImg,
    imageAlt: 'Touring MPV parked at a golden sunrise valley overlook in the Western Ghats',
    iconName: 'mountain-sun',
    bookingTypeOption: 'Holiday Package',
    whatsappMessage:
      'Hello Dnyanvi Mobility Solutions, I would like to enquire about Holiday Packages & Sightseeing trips. Please share the travel options and details.',
  },
  {
    id: 'pilgrimage-tours',
    number: '05',
    title: 'Pilgrimage & Religious Tours',
    shortTitle: 'Pilgrimage Tours',
    description:
      'Comfortable travel arrangements for Shirdi, Bhimashankar, Trimbakeshwar, Grishneshwar, Ashtavinayak and other religious destinations.',
    image: pilgrimageImg,
    imageAlt: 'Traditional black-stone Maharashtrian temple courtyard with a touring car on the approach road',
    iconName: 'landmark',
    bookingTypeOption: 'Pilgrimage Tour',
    whatsappMessage:
      'Hello Dnyanvi Mobility Solutions, I would like to enquire about Pilgrimage & Religious Tours. Please share the available travel options and details.',
  },
  {
    id: 'premium-luxury-cars',
    number: '06',
    title: 'Premium & Luxury Car Rentals',
    shortTitle: 'Luxury Car Rentals',
    description:
      'Premium vehicles with professional chauffeurs for business travel, VIP guests and special occasions.',
    image: luxuryImg,
    imageAlt: 'Dark luxury executive sedan parked beneath warm heritage stone arches at twilight',
    iconName: 'crown',
    bookingTypeOption: 'Premium / Luxury Car Rental',
    whatsappMessage:
      'Hello Dnyanvi Mobility Solutions, I would like to enquire about Premium & Luxury Car Rentals. Please share the vehicle options and details.',
  },
  {
    id: 'wedding-transport',
    number: '07',
    title: 'Wedding & Special Occasion Transportation',
    shortTitle: 'Wedding Transportation',
    description:
      'Dedicated vehicle arrangements for weddings, engagements, family functions and celebrations.',
    image: weddingImg,
    imageAlt: 'Pearl-white luxury wedding sedan adorned with cream floral arrangements in a palace courtyard',
    iconName: 'heart',
    bookingTypeOption: 'Wedding / Special Occasion',
    whatsappMessage:
      'Hello Dnyanvi Mobility Solutions, I would like to enquire about Wedding & Special Occasion Transportation. Please share the vehicle options and details.',
  },
  {
    id: 'tempo-traveller-bus',
    number: '08',
    title: 'Tempo Traveller & Bus Rentals',
    shortTitle: 'Tempo Traveller & Bus',
    description:
      'Spacious transportation solutions for group tours, family outings, corporate trips and events.',
    image: tempoBusImg,
    imageAlt: 'Spacious black executive passenger van for comfortable group travel',
    iconName: 'bus',
    bookingTypeOption: 'Tempo Traveller / Bus',
    whatsappMessage:
      'Hello Dnyanvi Mobility Solutions, I would like to enquire about Tempo Traveller & Bus Rentals for group travel. Please share the options and details.',
  },
  {
    id: 'corporate-travel',
    number: '09',
    title: 'Corporate & Business Travel',
    shortTitle: 'Corporate Travel',
    description:
      'Professional transportation solutions for corporate meetings, employee travel, business visits and official assignments.',
    image: corporateImg,
    imageAlt: 'Executive dark luxury sedan for corporate meetings and business travel',
    iconName: 'briefcase',
    bookingTypeOption: 'Corporate Travel',
    whatsappMessage:
      'Hello Dnyanvi Mobility Solutions, I would like to enquire about Corporate & Business Travel services. Please share the details.',
  },
];
