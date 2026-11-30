import airportImg from './../assets/services/service-airport.webp';
import corporateImg from './../assets/services/service-corporate.webp';
import cityImg from './../assets/services/service-city.webp';
import outstationImg from './../assets/services/service-outstation.webp';
import groupImg from './../assets/services/service-group.webp';
import luxuryImg from './../assets/services/service-luxury.webp';

export type ServiceIconName =
  | 'plane'
  | 'briefcase'
  | 'car'
  | 'route'
  | 'bus'
  | 'crown';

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

export const SERVICES_BANNER_IMAGE = airportImg;

export const SERVICES: ServiceItem[] = [
  {
    id: 'airport-transfers',
    number: '01',
    title: 'Airport Transfers',
    shortTitle: 'Airport Transfers',
    description:
      'On-time pickup & drop services to and from the airport with verified chauffeurs and luggage assistance.',
    image: airportImg,
    imageAlt: 'Modern international airport terminal at golden dusk with aircraft ascending',
    iconName: 'plane',
    bookingTypeOption: 'Airport Transfers',
    whatsappMessage:
      'Hello Dnyanvi Mobility Solutions, I would like to enquire about Airport Transfers. Please share availability and rates.',
  },
  {
    id: 'corporate-business-travel',
    number: '02',
    title: 'Corporate & Business Travel',
    shortTitle: 'Corporate Travel',
    description:
      'Employee transportation, business meetings and corporate events managed with punctual executive precision.',
    image: corporateImg,
    imageAlt: 'Modern glass corporate office towers in a landscaped business park',
    iconName: 'briefcase',
    bookingTypeOption: 'Corporate & Business Travel',
    whatsappMessage:
      'Hello Dnyanvi Mobility Solutions, I would like to enquire about Corporate & Business Travel services. Please share details.',
  },
  {
    id: 'local-city-travel',
    number: '03',
    title: 'Local & City Travel',
    shortTitle: 'Local & City Travel',
    description:
      'Flexible and comfortable travel within the city for meetings, office commutes and personal use.',
    image: cityImg,
    imageAlt: 'Clean urban multi-lane expressway and modern city skyline in daylight',
    iconName: 'car',
    bookingTypeOption: 'Local & City Travel',
    whatsappMessage:
      'Hello Dnyanvi Mobility Solutions, I would like to enquire about Local & City Travel in Pune. Please share available packages.',
  },
  {
    id: 'outstation-intercity-travel',
    number: '04',
    title: 'Outstation & Intercity Travel',
    shortTitle: 'Outstation Travel',
    description:
      'Intercity travel for business, family trips and long-distance one-way or round-trip journeys.',
    image: outstationImg,
    imageAlt: 'Scenic winding mountain highway through lush green hills at morning light',
    iconName: 'route',
    bookingTypeOption: 'Outstation & Intercity Travel',
    whatsappMessage:
      'Hello Dnyanvi Mobility Solutions, I would like to enquire about Outstation & Intercity Travel. Please share vehicle options and rates.',
  },
  {
    id: 'group-transportation',
    number: '05',
    title: 'Group Transportation',
    shortTitle: 'Group Transportation',
    description:
      'Tempo Travellers, Urbania and buses for group travel, corporate events and family outings.',
    image: groupImg,
    imageAlt: 'Group of travelers smiling beside a white Tempo Traveller at a scenic Western Ghats mountain viewpoint',
    iconName: 'bus',
    bookingTypeOption: 'Group Transportation',
    whatsappMessage:
      'Hello Dnyanvi Mobility Solutions, I would like to enquire about Group Transportation (Tempo Traveller / Urbania / Bus). Please share details.',
  },
  {
    id: 'premium-luxury-rentals',
    number: '06',
    title: 'Premium & Luxury Car Rentals',
    shortTitle: 'Luxury Car Rentals',
    description:
      'Executive and luxury vehicles for business travel, VIP guests and special occasions.',
    image: luxuryImg,
    imageAlt: 'Executive passenger seated comfortably in a chauffeur-driven black luxury sedan cruising along a tree-lined avenue',
    iconName: 'crown',
    bookingTypeOption: 'Premium & Luxury Car Rentals',
    whatsappMessage:
      'Hello Dnyanvi Mobility Solutions, I would like to enquire about Premium & Luxury Car Rentals. Please share available vehicles and rates.',
  },
];
