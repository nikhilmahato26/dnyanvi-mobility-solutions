import logoImage from '../assets/branding/logo.webp';
import heroBgImage from '../assets/branding/hero-sahyadri.webp';
import heroVehicleImage from '../assets/fleet/WhatsApp Image 2026-11-28 at 22.10.48.jpeg';
import aboutImage from '../assets/branding/about-chauffeur.webp';

export interface NavItem {
  label: string;
  to: string;
}

export interface WhyChooseUsItem {
  id: string;
  title: string;
  description: string;
  iconName:
    | 'user-check'
    | 'sparkles'
    | 'clock'
    | 'badge-indian-rupee'
    | 'headphones';
}

export const BUSINESS = {
  name: 'Dnyanvi Mobility Solutions',
  shortName: 'Dnyanvi Mobility',
  tagline: 'Travel Made Easy!',
  closingStatement:
    'Dnyanvi Mobility Solutions – Every Journey Deserves Comfort, Safety & Trust.',
  phoneDisplay: '+91 91850 97709',
  phoneHref: 'tel:+919185097709',
  whatsappDisplay: '+91 91850 97709',
  whatsappNumber: '919185097709',
  whatsappHref: 'https://wa.me/919185097709',
  email: 'bookings@dnyanvimobilitysolutions.com',
  emailHref: 'mailto:bookings@dnyanvimobilitysolutions.com',
  address: {
    street: 'Sus - Pashan Rd, Near Datta Mandir',
    locality: 'Jai Bhavani Nagar, Pashan',
    cityStatePin: 'Pune, Maharashtra - 411021, India',
    shortCity: 'Pune, Maharashtra',
    full: 'Sus - Pashan Rd, Near Datta Mandir, Jai Bhavani Nagar, Pashan, Pune, Maharashtra 411021, India.',
  },
  mapsUrl: 'https://maps.app.goo.gl/q14TzuR8QFtDGUTx9',
  mapsEmbedUrl:
    'https://www.google.com/maps?q=Sus+-+Pashan+Rd,+Near+Datta+Mandir,+Jai+Bhavani+Nagar,+Pashan,+Pune,+Maharashtra+411021,+India&output=embed',
  social: {
    instagramUrl: 'https://www.instagram.com/dnyanvimobilitysolutions/',
    instagramHandle: '@dnyanvimobilitysolutions',
    facebookUrl: 'https://www.facebook.com/share/1Ev1Aw8nSp/',
    facebookLabel: 'Facebook',
  },
  hero: {
    eyebrow: 'PREMIUM CAR RENTAL & CORPORATE MOBILITY SOLUTIONS',
    headlineLine1: 'Your Journey.',
    headlineLine2: 'Our Responsibility.',
    supportingText:
      'Reliable, Comfortable and Professional Transportation Solutions for Individuals, Families and Corporates.',
    primaryCta: 'Book Your Journey',
    secondaryCta: 'Get a Quote',
    quickServices: [
      { label: 'Airport Transfers', icon: 'plane', to: '/services-fleet#services' },
      { label: 'Corporate Travel', icon: 'briefcase', to: '/services-fleet#services' },
      { label: 'Local & City Travel', icon: 'car', to: '/services-fleet#services' },
      { label: 'Outstation Travel', icon: 'route', to: '/services-fleet#services' },
      { label: 'Group Transportation', icon: 'bus', to: '/services-fleet#services' },
    ],
    bgImage: heroBgImage,
    vehicleImage: heroVehicleImage,
    imageAlt:
      'Dnyanvi Mobility Solutions white Toyota Innova Hycross executive MPV at golden hour',
  },
  about: {
    eyebrow: 'ABOUT US',
    heading: 'Dnyanvi Mobility Solutions',
    paragraphs: [
      'A Pune-based mobility company offering reliable, comfortable and professional car rental solutions for individuals, families and corporate clients.',
      'From punctual airport transfers and flexible local city travel to intercity outstation journeys, group transportation and executive corporate mobility, every trip is backed by verified chauffeurs and well-maintained vehicles.',
    ],
    stats: [
      { label: 'Since Feb 2026', subLabel: 'Established', icon: 'calendar' },
      { label: '30+ Vehicles', subLabel: 'Modern Fleet', icon: 'car' },
      { label: 'Pune Based', subLabel: 'Pashan Office', icon: 'map-pin' },
      { label: 'Individual & Corporate', subLabel: 'Clientele', icon: 'building' },
    ],
    ctaLabel: 'Know More',
    image: aboutImage,
    imageAlt:
      'Uniformed chauffeur opening the door of a luxury sedan for a passenger in Pune',
  },
  corporateBanner: {
    title: 'Corporate Mobility Solutions',
    description:
      'Reliable and flexible transportation for employee travel, business meetings and corporate events.',
    ctaLabel: 'Enquire Now',
  },
  footerDescription:
    'Premium Car Rental & Corporate Mobility Solutions in Pune for individuals, families, and corporate clients.',
  copyrightYear: 2026,
  seo: {
    title: 'Dnyanvi Mobility Solutions | Car Rentals & Corporate Mobility in Pune',
    description:
      'Dnyanvi Mobility Solutions offers Airport Transfers, Corporate & Business Travel, Local & City Travel, Outstation & Intercity Travel, Group Transportation, and Premium & Luxury Car Rentals in Pune.',
    canonicalPlaceholder: 'https://dnyanvimobilitysolutions.example.com/',
  },
  logo: {
    src: logoImage,
    alt: 'Dnyanvi Mobility Solutions logo',
  },
} as const;

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', to: '/' },
  { label: 'Services & Fleet', to: '/services-fleet' },
  { label: 'Contact', to: '/contact' },
];

export const WHY_CHOOSE_US: WhyChooseUsItem[] = [
  {
    id: 'chauffeurs',
    title: 'Verified Chauffeurs',
    description: 'Uniformed, experienced and background-verified drivers.',
    iconName: 'user-check',
  },
  {
    id: 'maintained-vehicles',
    title: 'Well-Maintained Vehicles',
    description: 'Clean, sanitized and regularly serviced fleet.',
    iconName: 'sparkles',
  },
  {
    id: 'punctuality',
    title: 'On-Time Service',
    description: 'Punctual pickups for flights, meetings and schedules.',
    iconName: 'clock',
  },
  {
    id: 'pricing',
    title: 'Transparent Billing',
    description: 'Clear pricing with zero hidden surprises.',
    iconName: 'badge-indian-rupee',
  },
  {
    id: 'personalized-support',
    title: 'Dedicated Support',
    description: 'Direct assistance on call and WhatsApp whenever needed.',
    iconName: 'headphones',
  },
];
