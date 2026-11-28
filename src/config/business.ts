import logoImage from '../assets/branding/logo.webp';
import heroImage from '../assets/branding/hero-sahyadri.webp';
import aboutImage from '../assets/branding/about-chauffeur.webp';

export interface NavItem {
  label: string;
  href: string;
}

export interface WhyChooseUsItem {
  id: string;
  title: string;
  description: string;
  iconName:
    | 'user-check'
    | 'sparkles'
    | 'badge-indian-rupee'
    | 'clock'
    | 'shield-check'
    | 'sliders-horizontal'
    | 'headphones'
    | 'compass';
}

export const BUSINESS = {
  name: 'Dnyanvi Mobility Solutions',
  shortName: 'Dnyanvi Mobility',
  tagline: 'Travel Made Easy!',
  closingStatement:
    'Dnyanvi Mobility Solutions – Every Journey Deserves Comfort, Safety & Trust.',
  phoneDisplay: '+91 9185097709',
  phoneHref: 'tel:+919185097709',
  whatsappDisplay: '+91 9185097709',
  whatsappNumber: '919185097709',
  whatsappHref: 'https://wa.me/919185097709',
  email: 'dnyanvimobilitysolutions@gmail.com',
  emailHref: 'mailto:dnyanvimobilitysolutions@gmail.com',
  address: {
    street: 'Sus - Pashan Rd, Near Datta Mandir',
    locality: 'Jai Bhavani Nagar, Pashan',
    cityStatePin: 'Pune, Maharashtra 411021, India',
    full: 'Sus - Pashan Rd, Near Datta Mandir, Jai Bhavani Nagar, Pashan, Pune, Maharashtra 411021, India.',
  },
  mapsUrl: 'https://maps.app.goo.gl/q14TzuR8QFtDGUTx9',
  mapsEmbedUrl:
    'https://www.google.com/maps?q=Sus+-+Pashan+Rd,+Near+Datta+Mandir,+Jai+Bhavani+Nagar,+Pashan,+Pune,+Maharashtra+411021,+India&output=embed',
  hero: {
    eyebrow: 'PREMIUM TRAVEL & MOBILITY SERVICES',
    headlineLine1: 'EVERY JOURNEY',
    headlineLine2: 'DESERVES COMFORT.',
    supportingText:
      'Discover reliable, comfortable and hassle-free travel with Dnyanvi Mobility Solutions. From local rides and airport transfers to outstation journeys, holiday packages and premium travel experiences.',
    primaryCta: 'BOOK YOUR JOURNEY',
    secondaryCta: 'EXPLORE OUR SERVICES',
    highlights: [
      'Local Travel',
      'Airport Transfers',
      'Outstation Journeys',
      'Premium Vehicles',
    ],
    image: heroImage,
    imageAlt:
      'Midnight-navy touring SUV at twilight overlooking the misty Sahyadri mountain highway near Pune',
  },
  about: {
    eyebrow: 'ABOUT DNYANVI MOBILITY SOLUTIONS',
    heading: 'YOUR JOURNEY. OUR COMMITMENT.',
    paragraphs: [
      'Dnyanvi Mobility Solutions offers reliable, comfortable and affordable car rental and travel solutions. We are committed to providing safe, convenient and hassle-free transportation for individuals, families and corporate customers.',
      'From everyday city travel to airport transfers, outstation journeys, pilgrimage tours, holiday packages and premium travel arrangements, we aim to make every journey comfortable and convenient.',
    ],
    pillars: [
      'Individuals & Families',
      'Corporate Customers',
      'Local & Outstation',
      'Pilgrimage & Holiday Tours',
    ],
    ctaLabel: 'GET IN TOUCH',
    image: aboutImage,
    imageAlt:
      'Uniformed chauffeur opening the rear door of an executive sedan outside a sunlit sandstone porch in Pune',
  },
  footerDescription:
    'Reliable, comfortable and affordable car rental and travel solutions for individuals, families and corporate customers.',
  copyrightYear: 2026,
  seo: {
    title: 'Dnyanvi Mobility Solutions | Car Rentals & Travel Services in Pune',
    description:
      'Dnyanvi Mobility Solutions offers local car rentals, airport transfers, outstation travel, holiday packages, pilgrimage tours, premium car rentals and corporate travel services in Pune.',
    canonicalPlaceholder: 'https://dnyanvimobilitysolutions.example.com/',
  },
  logo: {
    src: logoImage,
    alt: 'Dnyanvi Mobility Solutions — People, Places, Possibilities — Travel Made Easy logo',
  },
} as const;

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Our Services', href: '#services' },
  { label: 'Fleet', href: '#fleet' },
  { label: 'Destinations', href: '#destinations' },
  { label: 'Contact', href: '#contact' },
];

export const WHY_CHOOSE_US: WhyChooseUsItem[] = [
  {
    id: 'chauffeurs',
    title: 'Professional & Verified Chauffeurs',
    description:
      'Professional and verified chauffeurs for your travel requirements.',
    iconName: 'user-check',
  },
  {
    id: 'maintained-vehicles',
    title: 'Clean and Well-Maintained Vehicles',
    description:
      'Clean and well-maintained vehicles for comfortable journeys.',
    iconName: 'sparkles',
  },
  {
    id: 'pricing',
    title: 'Affordable & Competitive Pricing',
    description:
      'Travel options designed with affordable and competitive pricing in mind.',
    iconName: 'badge-indian-rupee',
  },
  {
    id: 'punctuality',
    title: 'On-Time Pickup & Drop',
    description:
      'Transportation services focused on timely pickup and drop arrangements.',
    iconName: 'clock',
  },
  {
    id: 'safety-comfort',
    title: 'Safe and Comfortable Journeys',
    description:
      'Travel experiences centered around passenger comfort and safety.',
    iconName: 'shield-check',
  },
  {
    id: 'flexible-packages',
    title: 'Flexible Travel Packages',
    description:
      'Flexible travel arrangements for different travel requirements.',
    iconName: 'sliders-horizontal',
  },
  {
    id: 'personalized-support',
    title: 'Personalized Customer Support',
    description:
      'Personalized assistance to help plan and organize your journeys.',
    iconName: 'headphones',
  },
  {
    id: 'reliable-transport',
    title: 'Reliable Transportation Services',
    description:
      'Transportation solutions for individuals, families and corporate customers.',
    iconName: 'compass',
  },
];
