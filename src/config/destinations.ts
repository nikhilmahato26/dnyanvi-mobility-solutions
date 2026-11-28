import mahabaleshwarImg from '../assets/destinations/mahabaleshwar.webp';
import lonavalaImg from '../assets/destinations/lonavala.webp';
import konkanImg from '../assets/destinations/konkan.webp';
import shirdiImg from '../assets/destinations/shirdi.webp';
import bhimashankarImg from '../assets/destinations/bhimashankar.webp';
import trimbakeshwarImg from '../assets/destinations/trimbakeshwar.webp';
import grishneshwarImg from '../assets/destinations/grishneshwar.webp';
import ashtavinayakImg from '../assets/destinations/ashtavinayak.webp';

export interface DestinationItem {
  id: string;
  name: string;
  category: 'Hill Station' | 'Coastal Escape' | 'Pilgrimage';
  region: string;
  description: string;
  image: string;
  imageAlt: string;
  whatsappMessage: string;
}

export const DESTINATIONS: DestinationItem[] = [
  {
    id: 'mahabaleshwar',
    name: 'Mahabaleshwar',
    category: 'Hill Station',
    region: 'Satara, Western Ghats',
    description:
      'Misty Sahyadri valleys, panoramic plateaus, strawberry orchards, and serene hill viewpoints ideal for family getaways from Pune.',
    image: mahabaleshwarImg,
    imageAlt: 'Panoramic emerald valleys and winding river vistas of Mahabaleshwar in the Western Ghats',
    whatsappMessage:
      'Hello Dnyanvi Mobility Solutions, I would like to enquire about a trip to Mahabaleshwar. Please share the travel options and details.',
  },
  {
    id: 'lonavala',
    name: 'Lonavala',
    category: 'Hill Station',
    region: 'Sahyadri Range, Pune District',
    description:
      'Dramatic green mountain ridges, monsoon-fed cliffs, scenic ghat bends, and refreshing weekend escapes just a smooth drive away.',
    image: lonavalaImg,
    imageAlt: 'Lush green Western Ghats mountain peaks and mist in Lonavala, Maharashtra',
    whatsappMessage:
      'Hello Dnyanvi Mobility Solutions, I would like to enquire about a trip to Lonavala. Please share the travel options and details.',
  },
  {
    id: 'konkan',
    name: 'Konkan',
    category: 'Coastal Escape',
    region: 'Maharashtra Coastline',
    description:
      'Sunlit golden shorelines, palm-fringed coastal drives, historic sea forts, and tranquil beach towns along the Arabian Sea.',
    image: konkanImg,
    imageAlt: 'Serene sandy coastline and gentle Arabian Sea waves in the Konkan region of Maharashtra',
    whatsappMessage:
      'Hello Dnyanvi Mobility Solutions, I would like to enquire about a trip to Konkan. Please share the travel options and details.',
  },
  {
    id: 'shirdi',
    name: 'Shirdi',
    category: 'Pilgrimage',
    region: 'Ahilyanagar District, Maharashtra',
    description:
      'Revered spiritual destination welcoming pilgrims for peaceful darshan, comfortable family visits, and serene outstation journeys.',
    image: shirdiImg,
    imageAlt: 'Golden spire and stone facade of Shri Sai Baba Samadhi Mandir in Shirdi, Maharashtra',
    whatsappMessage:
      'Hello Dnyanvi Mobility Solutions, I would like to enquire about a trip to Shirdi. Please share the travel options and details.',
  },
  {
    id: 'bhimashankar',
    name: 'Bhimashankar',
    category: 'Pilgrimage',
    region: 'Sahyadri Hills, Pune District',
    description:
      'Sacred Jyotirlinga shrine surrounded by lush Sahyadri forest hills, offering an unforgettable blend of devotion and mountain tranquility.',
    image: bhimashankarImg,
    imageAlt: 'Ancient stone shikhara of Bhimashankar Jyotirlinga Temple amidst green hills in Maharashtra',
    whatsappMessage:
      'Hello Dnyanvi Mobility Solutions, I would like to enquire about a trip to Bhimashankar. Please share the travel options and details.',
  },
  {
    id: 'trimbakeshwar',
    name: 'Trimbakeshwar',
    category: 'Pilgrimage',
    region: 'Trimbak, Nashik District',
    description:
      'Historic black-stone Jyotirlinga temple nestled at the foothills of Brahmagiri, known for timeless Hemadpanthi stonework.',
    image: trimbakeshwarImg,
    imageAlt: 'Carved black-stone architecture of Trimbakeshwar Shiva Temple in Nashik district',
    whatsappMessage:
      'Hello Dnyanvi Mobility Solutions, I would like to enquire about a trip to Trimbakeshwar. Please share the travel options and details.',
  },
  {
    id: 'grishneshwar',
    name: 'Grishneshwar',
    category: 'Pilgrimage',
    region: 'Verul (Ellora), Maharashtra',
    description:
      'Intricately sculpted red-stone Jyotirlinga temple situated beside the heritage Ellora caves corridor for memorable spiritual tours.',
    image: grishneshwarImg,
    imageAlt: 'Traditional carved spire and stone architecture of Grishneshwar Temple near Ellora, Maharashtra',
    whatsappMessage:
      'Hello Dnyanvi Mobility Solutions, I would like to enquire about a trip to Grishneshwar. Please share the travel options and details.',
  },
  {
    id: 'ashtavinayak',
    name: 'Ashtavinayak',
    category: 'Pilgrimage',
    region: 'Eight Sacred Temples, Maharashtra',
    description:
      'Thoughtfully paced multi-temple travel across Maharashtra’s revered eight Ganesha shrines for families and devotional groups.',
    image: ashtavinayakImg,
    imageAlt: 'Facade of Shri Mahaganapati temple at Ranjangaon on the Ashtavinayak pilgrimage circuit',
    whatsappMessage:
      'Hello Dnyanvi Mobility Solutions, I would like to enquire about an Ashtavinayak pilgrimage trip. Please share the travel options and details.',
  },
];
