export type Language = 'en' | 'hi';

export type BikeCategory = '100cc' | '125cc' | '160cc' | 'scooter';

export interface BikeModel {
  id: string;
  name: string;
  category: BikeCategory;
  engine: string;
  power: string;
  tankOrRange: string;
  mileage: string;
  baseExShowroom: number;
  exShowroomRange: string;
  emiStart: string;
  image: string;
  badge?: string;
  techTag: string;
  specs: string[];
  highlights: { en: string[]; hi: string[] };
}

export interface ServiceItem {
  id: string;
  icon: 'bike' | 'wrench' | 'shield' | 'award' | 'cog' | 'wallet';
  title: { en: string; hi: string };
  subtitle: { en: string; hi: string };
  description: { en: string; hi: string };
  ctaLabel: { en: string; hi: string };
  whatsappMessage: string;
}

export interface TeamMember {
  name: string;
  role: { en: string; hi: string };
  phone?: string;
  initials: string;
}

export interface CustomerReview {
  name: string;
  date: string;
  rating: number;
  comment: string;
  tag: string;
}

export const DEALERSHIP = {
  name: 'Shri Sai Motors',
  hindiName: 'श्री साईं मोटर्स',
  brand: 'Hero MotoCorp Authorized Dealership & Workshop',
  hindiBrand: 'हीरो मोटोकॉर्प अधिकृत शोरूम एवं सर्विस सेंटर',
  established: '10 Nov 2010',
  address: 'No 459, Belwa Bazar, Deoria Hata Road, Mahuadih, Deoria, UP 274202',
  hindiAddress: 'नं. 459, बेलवा बाजार, देवरिया हाटा रोड, महुआडीह, देवरिया, उ.प्र. 274202',
  landmark: 'Near Indian Petrol Pump',
  hindiLandmark: 'इंडियन पेट्रोल पंप के पास',
  email: 'premkumar9336@gmail.com',
  whatsappNumber: '919336531183',
  primaryPhone: '+91 93365 31183',
  primaryTel: '+919336531183',
  mdPhone: '+91 93365 31193',
  workshopPhone: '+91 99185 31183',
  showroomPhones: ['+91 80816 91583', '+91 98389 91183', '+91 83186 85183'],
  timings: '9:00 AM – 6:00 PM',
  rating: '4.2',
  reviewCount: '120',
  googleReviewUrl: 'https://g.page/r/CWdXwzmaf7GxEAE/review',
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Shri+Sai+Motors+Hero+MotoCorp+Belwa+Bazar+Mahuadih+Deoria',
  facebookUrl: 'https://www.facebook.com/herosaimotors/',
  officialLocatorUrl:
    'https://dealers.heromotocorp.com/locator/deoria/mahuadih/shri-sai-motors-hero-motocorp-in-mahuadih-deoria--4EcpWn/home',
  stats: [
    { value: '16+', label: { en: 'Years Since 2010', hi: 'वर्षों का भरोसा (2010 से)' } },
    { value: '15,000+', label: { en: 'Happy Customers', hi: 'संतुष्ट ग्राहक' } },
    { value: '20,000+', label: { en: 'Bikes Delivered', hi: 'बाइक्स डिलीवरी' } },
    { value: '30,000+', label: { en: 'Bikes Serviced', hi: 'बाइक्स सर्विस' } },
  ],
};

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${DEALERSHIP.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

const p = (filename: string) => `/Product/${encodeURIComponent(filename)}`;

export const BIKES_CATALOG: BikeModel[] = [
  {
    id: 'splendor-xtec-2',
    name: 'SPLENDOR+ XTEC 2.0',
    category: '100cc',
    engine: '97.2cc',
    power: '5.9 kW @ 8000 rpm',
    tankOrRange: '9.8 L Fuel Tank',
    mileage: '70+ km/l*',
    baseExShowroom: 81471,
    exShowroomRange: '₹81,471 – ₹84,549',
    emiStart: '₹2,399/mo*',
    image: p('splendorplus_xtec_2.png'),
    techTag: 'i3S Technology',
    specs: [
      '97.2cc Engine Displacement',
      'Max Power 5.9 kW @ 8000 rpm',
      '9.8 L Fuel Tank',
      'i3S Technology',
    ],
    highlights: {
      en: ['97.2cc Engine Displacement', 'Max Power 5.9 kW @ 8000 rpm', '9.8 L Fuel Tank • i3S Technology'],
      hi: ['97.2cc इंजन क्षमता', '5.9 kW @ 8000 rpm पावर', '9.8 L फ्यूल टैंक • i3S तकनीक'],
    },
  },
  {
    id: 'passion-plus',
    name: 'PASSION +',
    category: '100cc',
    engine: '97.2cc',
    power: '5.9 kW @ 8000 rpm',
    tankOrRange: '11 L Fuel Tank',
    mileage: '68+ km/l*',
    baseExShowroom: 81048,
    exShowroomRange: '₹81,048',
    emiStart: '₹2,250/mo*',
    image: p('passion-plus.png'),
    techTag: 'i3S Technology',
    specs: [
      '97.2cc Engine Displacement',
      'Max Power 5.9 kW @ 8000 rpm',
      '11 L Fuel Tank',
      'i3S Technology',
    ],
    highlights: {
      en: ['97.2cc Engine Displacement', 'Max Power 5.9 kW @ 8000 rpm', '11 L Fuel Tank • i3S Technology'],
      hi: ['97.2cc इंजन क्षमता', '5.9 kW @ 8000 rpm पावर', '11 L फ्यूल टैंक • i3S तकनीक'],
    },
  },
  {
    id: 'splendor-plus',
    name: 'SPLENDOR +',
    category: '100cc',
    engine: '97.2cc',
    power: '5.9 kW @ 8000 rpm',
    tankOrRange: '9.8 L Fuel Tank',
    mileage: '70+ km/l*',
    baseExShowroom: 78912,
    exShowroomRange: '₹78,912 – ₹81,666',
    emiStart: '₹2,199/mo*',
    image: p('splendor-plus.png'),
    techTag: 'i3S Technology',
    specs: [
      '97.2 cc Engine Displacement',
      'Max Power 5.9 kW @ 8000 rpm',
      '9.8 L Fuel Tank',
      'i3S Technology',
    ],
    highlights: {
      en: ['97.2 cc Engine Displacement', 'Max Power 5.9 kW @ 8000 rpm', '9.8 L Fuel Tank • i3S Technology'],
      hi: ['97.2cc इंजन क्षमता', '5.9 kW @ 8000 rpm पावर', '9.8 L फ्यूल टैंक • i3S तकनीक'],
    },
  },
  {
    id: 'glamour-x',
    name: 'GLAMOUR X',
    category: '125cc',
    engine: '124.7cc',
    power: '8.5 kW @ 8250 rpm',
    tankOrRange: '10 L Fuel Tank',
    mileage: '60+ km/l*',
    baseExShowroom: 88500,
    exShowroomRange: '₹88,500 – ₹98,100',
    emiStart: '₹2,650/mo*',
    image: p('glamour-x.png'),
    techTag: 'AERA Tech',
    specs: [
      '124.7cc Engine Displacement',
      'Max Power 8.5 kW @ 8250 rpm',
      '10 L Fuel Tank',
      'Advanced Electronic Ride Assist (AERA) Tech',
    ],
    highlights: {
      en: ['124.7cc Engine Displacement', 'Max Power 8.5 kW @ 8250 rpm', '10 L Fuel Tank • AERA Tech'],
      hi: ['124.7cc इंजन क्षमता', '8.5 kW @ 8250 rpm पावर', '10 L टैंक • AERA टेक'],
    },
  },
  {
    id: 'xtreme-125r',
    name: 'XTREME 125R',
    category: '125cc',
    engine: '124.7cc',
    power: '11.4 BHP @ 8250 rpm',
    tankOrRange: '10 L Fuel Tank',
    mileage: '66 km/l*',
    baseExShowroom: 95000,
    exShowroomRange: '₹92,800 – ₹1,10,000',
    emiStart: '₹2,799/mo*',
    image: p('xtreme-125.png'),
    techTag: '0-60 in 5.7s',
    specs: [
      '124.7cc Engine Displacement',
      'Max Power 11.4 BHP @ 8250 rpm',
      '10 L Fuel Tank',
      '0-60 in 5.7 seconds Fastest in the Segment',
    ],
    highlights: {
      en: ['124.7cc Engine Displacement', '11.4 BHP @ 8250 rpm', '0-60 in 5.7s Fastest in Segment'],
      hi: ['124.7cc इंजन क्षमता', '11.4 BHP पावर', '5.7 सेकंड में 0-60 स्पीड'],
    },
  },
  {
    id: 'glamour-xtec',
    name: 'GLAMOUR XTEC',
    category: '125cc',
    engine: '124.7cc',
    power: '7.75 kW @ 7500 rpm',
    tankOrRange: '10 L Fuel Tank',
    mileage: '65 kmpl',
    baseExShowroom: 88500,
    exShowroomRange: '₹88,500 – ₹98,100',
    emiStart: '₹2,499/mo*',
    image: p('glamour-xtec.png'),
    techTag: '65 kmpl Mileage',
    specs: [
      '124.7cc Engine Displacement',
      'Max Power 7.75 kW @ 7500 rpm',
      '10 L Fuel Tank',
      '65 kmpl Mileage',
    ],
    highlights: {
      en: ['124.7cc Engine Displacement', 'Max Power 7.75 kW @ 7500 rpm', '10 L Tank • 65 kmpl Mileage'],
      hi: ['124.7cc इंजन क्षमता', '7.75 kW पावर', '10 L टैंक • 65 kmpl माइलेज'],
    },
  },
  {
    id: 'destini-125',
    name: 'DESTINI 125',
    category: 'scooter',
    engine: '124.6cc',
    power: '9 BHP @ 7000 rpm',
    tankOrRange: '5.3 L Fuel Tank',
    mileage: '59 kmpl*',
    baseExShowroom: 78000,
    exShowroomRange: '₹78,000 – ₹88,000',
    emiStart: '₹2,350/mo*',
    image: p('destini-125.png'),
    techTag: 'Auto-Cancel Winkers',
    specs: [
      '124.6cc Engine Displacement',
      'Max Power 9 BHP @ 7000 rpm',
      '5.3 L Fuel Tank',
      'Auto-Cancel Winkers',
    ],
    highlights: {
      en: ['124.6cc Engine Displacement', 'Max Power 9 BHP @ 7000 rpm', '5.3 L Tank • Auto-Cancel Winkers'],
      hi: ['124.6cc इंजन क्षमता', '9 BHP पावर', '5.3 L टैंक • ऑटो-कैंसिल इंडिकेटर'],
    },
  },
  {
    id: 'destini-prime',
    name: 'DESTINI PRIME',
    category: 'scooter',
    engine: '124.6cc',
    power: '9 BHP @ 7000 rpm',
    tankOrRange: '5 L Fuel Tank',
    mileage: '56 kmpl*',
    baseExShowroom: 71000,
    exShowroomRange: '₹71,000 – ₹78,600',
    emiStart: '₹2,150/mo*',
    image: p('destini-prime6a4906a1-1083-45b2-9d9b-6f8d7722f6dc.png'),
    techTag: 'i3S Technology',
    specs: [
      '124.6cc Engine Displacement',
      'Max Power 9 BHP @ 7000 rpm',
      '5 L Fuel Tank',
      'i3S Technology',
    ],
    highlights: {
      en: ['124.6cc Engine Displacement', 'Max Power 9 BHP @ 7000 rpm', '5 L Tank • i3S Technology'],
      hi: ['124.6cc इंजन क्षमता', '9 BHP पावर', '5 L टैंक • i3S तकनीक'],
    },
  },
  {
    id: 'xoom-160',
    name: 'XOOM 160',
    category: 'scooter',
    engine: '156cc',
    power: '14.6 BHP @ 8000 rpm',
    tankOrRange: '7 L Fuel Tank',
    mileage: '42+ km/l*',
    baseExShowroom: 144998,
    exShowroomRange: '₹1,44,998',
    emiStart: '₹4,099/mo*',
    image: p('xoom_160CC.png'),
    techTag: 'i3S Technology',
    specs: [
      '156cc Engine Displacement',
      'Max Power 14.6 BHP @ 8000 rpm',
      '7 L Fuel Tank',
      'i3S Technology',
    ],
    highlights: {
      en: ['156cc Engine Displacement', 'Max Power 14.6 BHP @ 8000 rpm', '7 L Tank • i3S Technology'],
      hi: ['156cc इंजन क्षमता', '14.6 BHP पावर', '7 L टैंक • i3S तकनीक'],
    },
  },
  {
    id: 'pleasure-plus-xtec',
    name: 'PLEASURE+ XTEC',
    category: 'scooter',
    engine: '110.9cc',
    power: '8 BHP @ 7000 rpm',
    tankOrRange: '4.8 L Fuel Tank',
    mileage: '50+ km/l*',
    baseExShowroom: 70900,
    exShowroomRange: '₹70,900 – ₹79,000',
    emiStart: '₹2,099/mo*',
    image: p('Pleasure-plus-xtec-nav764d9e0a-41f3-4537-870d-be3332380728.png'),
    techTag: 'i3S Technology',
    specs: [
      '110.9cc Engine Displacement',
      'Max Power 8 BHP @ 7000 rpm',
      '4.8 L Fuel Tank',
      'i3S Technology',
    ],
    highlights: {
      en: ['110.9cc Engine Displacement', 'Max Power 8 BHP @ 7000 rpm', '4.8 L Tank • i3S Technology'],
      hi: ['110.9cc इंजन क्षमता', '8 BHP पावर', '4.8 L टैंक • i3S तकनीक'],
    },
  },
  {
    id: 'splendor-plus-flex',
    name: 'SPLENDOR+ FLEX',
    category: '100cc',
    engine: '97.2cc',
    power: '6.3 kW (with E85) @ 8000 RPM',
    tankOrRange: '9.8 L Fuel Tank',
    mileage: '70+ km/l*',
    baseExShowroom: 78910,
    exShowroomRange: '₹78,910 – ₹82,710',
    emiStart: '₹2,299/mo*',
    image: p('splendor-plus-flex.png'),
    techTag: 'E85 Flex Fuel + i3S',
    specs: [
      '97.2 Engine Displacement',
      'Max Power 6.3 kW(with E85) @ 8000 RPM',
      '9.8 L Fuel Tank',
      'i3S Technology',
    ],
    highlights: {
      en: ['97.2cc Flex Fuel Engine', 'Max Power 6.3 kW (E85)', '9.8 L Tank • i3S Technology'],
      hi: ['97.2cc फ्लेक्स फ्यूल इंजन', '6.3 kW (E85) पावर', '9.8 L टैंक • i3S तकनीक'],
    },
  },
  {
    id: 'xtreme-160r-4v',
    name: 'XTREME 160R 4V',
    category: '160cc',
    engine: '163.2cc',
    power: '16.9 Ps @ 8500 rpm',
    tankOrRange: '12 L Fuel Tank',
    mileage: '48+ km/l*',
    baseExShowroom: 127000,
    exShowroomRange: '₹1,27,000 – ₹1,43,000',
    emiStart: '₹3,899/mo*',
    image: p('xtreme_160r_4vb8dde960-3dcd-4fc5-9fcf-f0f0fbe64381.png'),
    techTag: 'Panic Brake Alert',
    specs: [
      '163.2cc Engine Displacement',
      'Max Power 16.9 Ps @ 8500 rpm',
      '12 L Fuel Tank',
      'First in Segment New Panic Brake Alert',
    ],
    highlights: {
      en: ['163.2cc Engine Displacement', 'Max Power 16.9 Ps @ 8500 rpm', '12 L Tank • Panic Brake Alert'],
      hi: ['163.2cc इंजन क्षमता', '16.9 Ps पावर', '12 L टैंक • पैनिक ब्रेक अलर्ट'],
    },
  },
  {
    id: 'destini-110',
    name: 'DESTINI 110',
    category: 'scooter',
    engine: '110.9cc',
    power: '6.02 kW @ 7250 rpm',
    tankOrRange: '5.3 L Fuel Tank',
    mileage: '56.2 kmpl',
    baseExShowroom: 75000,
    exShowroomRange: '₹75,000 – ₹87,000',
    emiStart: '₹2,150/mo*',
    image: p('destini-110.jpg'),
    techTag: '56.2 kmpl Mileage',
    specs: [
      '110.9cc Engine Displacement',
      'Max Power 6.02 kW @ 7250 rpm',
      '5.3L Fuel Tank',
      'Best in Class - 56.2 kmpl Mileage',
    ],
    highlights: {
      en: ['110.9cc Engine Displacement', 'Max Power 6.02 kW @ 7250 rpm', '5.3 L Tank • 56.2 kmpl Mileage'],
      hi: ['110.9cc इंजन क्षमता', '6.02 kW पावर', '5.3 L टैंक • 56.2 kmpl माइलेज'],
    },
  },
  {
    id: 'super-splendor-xtec-2',
    name: 'SUPER SPLENDOR XTEC 2.0',
    category: '125cc',
    engine: '124.7cc',
    power: '10.7 BHP @ 7500 rpm',
    tankOrRange: '12 L Fuel Tank',
    mileage: '68 kmpl*',
    baseExShowroom: 85448,
    exShowroomRange: '₹85,448 – ₹91,000',
    emiStart: '₹2,499/mo*',
    image: p('super-splendor-xtec-2.png'),
    techTag: 'i3S Technology',
    specs: [
      '124.7cc Engine Displacement',
      'Max Power 10.7 BHP @ 7500 rpm',
      '12 L Fuel Tank',
      'i3S Technology',
    ],
    highlights: {
      en: ['124.7cc Engine Displacement', 'Max Power 10.7 BHP @ 7500 rpm', '12 L Tank • i3S Technology'],
      hi: ['124.7cc इंजन क्षमता', '10.7 BHP पावर', '12 L टैंक • i3S तकनीक'],
    },
  },
  {
    id: 'hf-deluxe-flex',
    name: 'HF DELUXE FLEX',
    category: '100cc',
    engine: '97.2cc',
    power: '6.3 kW (with E85) @ 8000 RPM',
    tankOrRange: '9.6 L Fuel Tank',
    mileage: '70+ km/l*',
    baseExShowroom: 68792,
    exShowroomRange: '₹68,792 – ₹72,792',
    emiStart: '₹1,899/mo*',
    image: p('hf-deluxe-flex.png'),
    techTag: 'E85 Flex Fuel + i3S',
    specs: [
      '97.2 Engine Displacement',
      'Max Power 6.3 kW(with E85) @ 8000 RPM',
      '9.6 L Fuel Tank',
      'i3S Technology',
    ],
    highlights: {
      en: ['97.2cc Flex Fuel Engine', 'Max Power 6.3 kW (E85)', '9.6 L Tank • i3S Technology'],
      hi: ['97.2cc फ्लेक्स फ्यूल इंजन', '6.3 kW (E85) पावर', '9.6 L टैंक • i3S तकनीक'],
    },
  },
  {
    id: 'super-splendor-xtec',
    name: 'SUPER SPLENDOR XTEC',
    category: '125cc',
    engine: '124.7cc',
    power: '10.7 BHP @ 7500 rpm',
    tankOrRange: '12 L Fuel Tank',
    mileage: '68 kmpl*',
    baseExShowroom: 84800,
    exShowroomRange: '₹84,800 – ₹91,000',
    emiStart: '₹2,450/mo*',
    image: p('super-splendor-xtec712a626e-f2ec-4726-be82-276d597f527d.png'),
    techTag: 'i3S Technology',
    specs: [
      '124.7cc Engine Displacement',
      'Max Power 10.7 BHP @ 7500 rpm',
      '12 L Fuel Tank',
      'i3S Technology',
    ],
    highlights: {
      en: ['124.7cc Engine Displacement', 'Max Power 10.7 BHP @ 7500 rpm', '12 L Tank • i3S Technology'],
      hi: ['124.7cc इंजन क्षमता', '10.7 BHP पावर', '12 L टैंक • i3S तकनीक'],
    },
  },
  {
    id: 'xoom-125',
    name: 'XOOM 125',
    category: 'scooter',
    engine: '124.6cc',
    power: '9.8 BHP @ 7250 rpm',
    tankOrRange: '5 L Fuel Tank',
    mileage: '50+ km/l*',
    baseExShowroom: 83000,
    exShowroomRange: '₹83,000 – ₹94,300',
    emiStart: '₹2,499/mo*',
    image: p('xoom_12524ee6a46-5931-4003-97cc-bbd3b6c07a62.png'),
    techTag: 'TBT Navigation',
    specs: [
      '124.6cc Engine Displacement',
      'Max Power 9.8 BHP @ 7250 rpm',
      '5 L Fuel Tank',
      'Digital Speedometer with TBT Navigation',
    ],
    highlights: {
      en: ['124.6cc Engine Displacement', 'Max Power 9.8 BHP @ 7250 rpm', 'Digital Meter with TBT Navigation'],
      hi: ['124.6cc इंजन क्षमता', '9.8 BHP पावर', 'डिजिटल स्पीडोमीटर व नेविगेशन'],
    },
  },
  {
    id: 'xtreme-160r',
    name: 'XTREME 160R',
    category: '160cc',
    engine: '163.2cc',
    power: '15 Ps @ 8500 rpm',
    tankOrRange: '12 L Fuel Tank',
    mileage: '48+ km/l*',
    baseExShowroom: 113000,
    exShowroomRange: '₹1,13,000 – ₹1,27,000',
    emiStart: '₹3,499/mo*',
    image: p('xtreme_160rc74da772-4248-4106-9bc3-4078dfe1ef4c.png'),
    techTag: 'Drag Timer',
    specs: [
      '163.2cc Engine Displacement',
      'Max Power 15 Ps @ 8500 rpm',
      '12L Fuel Tank',
      'First in Segment Drag Timer',
    ],
    highlights: {
      en: ['163.2cc Engine Displacement', 'Max Power 15 Ps @ 8500 rpm', '12 L Tank • Drag Timer'],
      hi: ['163.2cc इंजन क्षमता', '15 Ps पावर', '12 L टैंक • ड्रैग टाइमर'],
    },
  },
  {
    id: 'xpulse-200-4v',
    name: 'XPULSE 200 4V',
    category: '160cc',
    engine: '199.6cc',
    power: '18.9 BHP @ 8500 rpm',
    tankOrRange: '13 L Fuel Tank',
    mileage: '40+ km/l*',
    baseExShowroom: 149727,
    exShowroomRange: '₹1,49,727',
    emiStart: '₹4,199/mo*',
    image: p('xpulse-200-4va9e8b5bf-3a00-4771-87d6-2885ab991bf2.png'),
    techTag: 'Adjustable Suspension',
    specs: [
      '199.6cc Engine Displacement',
      'Max Power 18.9 BHP @ 8500 rpm',
      '13 L Fuel Tank',
      'Adjustable Front and Rear Suspension',
    ],
    highlights: {
      en: ['199.6cc Engine Displacement', 'Max Power 18.9 BHP @ 8500 rpm', '13 L Tank • Adjustable Suspension'],
      hi: ['199.6cc इंजन क्षमता', '18.9 BHP पावर', '13 L टैंक • एडजस्टेबल सस्पेंशन'],
    },
  },
  {
    id: 'hf-deluxe',
    name: 'HF DELUXE',
    category: '100cc',
    engine: '97.2cc',
    power: '5.9 kW @ 8000 rpm',
    tankOrRange: '9.6 L Fuel Tank',
    mileage: '70+ km/l*',
    baseExShowroom: 59477,
    exShowroomRange: '₹59,477 – ₹72,620',
    emiStart: '₹1,799/mo*',
    image: p('hf-deluxee1f1ccbf-c660-42e1-a0f9-432bb8aee11d.png'),
    techTag: 'i3S Technology',
    specs: [
      '97.2cc Engine Displacement',
      'Max Power 5.9 kW @ 8000 rpm',
      '9.6 L Fuel Tank',
      'i3S Technology',
    ],
    highlights: {
      en: ['97.2cc Engine Displacement', 'Max Power 5.9 kW @ 8000 rpm', '9.6 L Tank • i3S Technology'],
      hi: ['97.2cc इंजन क्षमता', '5.9 kW पावर', '9.6 L टैंक • i3S तकनीक'],
    },
  },
  {
    id: 'xoom-110',
    name: 'XOOM',
    category: 'scooter',
    engine: '110.9cc',
    power: '8.05 BHP @ 7250 rpm',
    tankOrRange: '5.2 L Fuel Tank',
    mileage: '50+ km/l*',
    baseExShowroom: 76000,
    exShowroomRange: '₹76,000 – ₹85,200',
    emiStart: '₹2,199/mo*',
    image: p('xoomeaf005d5-fa57-456b-a19b-d44dcfb6dd8a.png'),
    techTag: 'i3S Technology',
    specs: [
      '110.9cc Engine Displacement',
      'Max Power 8.05 BHP @ 7250 rpm',
      '5.2 L Fuel Tank',
      'i3S Technology',
    ],
    highlights: {
      en: ['110.9cc Engine Displacement', 'Max Power 8.05 BHP @ 7250 rpm', '5.2 L Tank • i3S Technology'],
      hi: ['110.9cc इंजन क्षमता', '8.05 BHP पावर', '5.2 L टैंक • i3S तकनीक'],
    },
  },
  {
    id: 'splendor-plus-xtec',
    name: 'SPLENDOR+ XTEC',
    category: '100cc',
    engine: '97.2cc',
    power: '5.9 kW @ 8000 rpm',
    tankOrRange: '9.8 L Fuel Tank',
    mileage: '70+ km/l*',
    baseExShowroom: 81471,
    exShowroomRange: '₹81,471 – ₹84,549',
    emiStart: '₹2,299/mo*',
    image: p('splendor-plus-xtec-nav8fae3bf6-c000-4ed2-9120-2eb152bbbadf.png'),
    techTag: 'i3S Technology',
    specs: [
      '97.2cc Engine Displacement',
      'Max Power 5.9 kW @ 8000 rpm',
      '9.8 L Fuel Tank',
      'i3S Technology',
    ],
    highlights: {
      en: ['97.2cc Engine Displacement', 'Max Power 5.9 kW @ 8000 rpm', '9.8 L Tank • i3S Technology'],
      hi: ['97.2cc इंजन क्षमता', '5.9 kW पावर', '9.8 L टैंक • i3S तकनीक'],
    },
  },
  {
    id: 'glamour',
    name: 'GLAMOUR',
    category: '125cc',
    engine: '124.7cc',
    power: '7.75 kW @ 7500 rpm',
    tankOrRange: '10 L Fuel Tank',
    mileage: '65 kmpl',
    baseExShowroom: 85463,
    exShowroomRange: '₹85,463 – ₹89,767',
    emiStart: '₹2,450/mo*',
    image: p('glamourf3d25d9a-6dbb-4d95-8643-45e0ad8a0295.png'),
    techTag: '65 kmpl Mileage',
    specs: [
      '124.7cc Engine Displacement',
      'Max Power 7.75 kW @ 7500 rpm',
      '10 L Fuel Tank',
      '65 kmpl Mileage',
    ],
    highlights: {
      en: ['124.7cc Engine Displacement', 'Max Power 7.75 kW @ 7500 rpm', '10 L Tank • 65 kmpl Mileage'],
      hi: ['124.7cc इंजन क्षमता', '7.75 kW पावर', '10 L टैंक • 65 kmpl माइलेज'],
    },
  },
  {
    id: 'hf-100',
    name: 'HF 100',
    category: '100cc',
    engine: '97.2cc',
    power: '5.9 kW @ 8000 rpm',
    tankOrRange: '9.1 L Fuel Tank',
    mileage: '70+ km/l*',
    baseExShowroom: 59839,
    exShowroomRange: '₹59,839',
    emiStart: '₹1,699/mo*',
    image: p('hf-100c.png'),
    techTag: 'xSENS FI Technology',
    specs: [
      '97.2cc Engine Displacement',
      'Max Power 5.9 kW @ 8000 rpm',
      '9.1 L Fuel Tank',
      'xSENS FI Technology',
    ],
    highlights: {
      en: ['97.2cc Engine Displacement', 'Max Power 5.9 kW @ 8000 rpm', '9.1 L Tank • xSENS FI Tech'],
      hi: ['97.2cc इंजन क्षमता', '5.9 kW पावर', '9.1 L टैंक • xSENS FI तकनीक'],
    },
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'sales',
    icon: 'bike',
    title: { en: 'New Hero Sales & Spot Exchange', hi: 'नई हीरो बाइक्स व एक्सचेंज' },
    subtitle: { en: 'All Hero Models Ready for Delivery', hi: 'सभी हीरो मॉडल्स तुरंत डिलीवरी के लिए तैयार' },
    description: {
      en: 'Instant test rides, transparent Deoria on-road quotes, fair exchange valuation for your old bike, and quick RC & HSRP processing.',
      hi: 'तुरंत टेस्ट राइड, देवरिया की पारदर्शी ऑन-रोड कीमत, पुरानी बाइक का सही एक्सचेंज रेट, और तेज RC व नंबर प्लेट प्रक्रिया।',
    },
    ctaLabel: { en: 'Get On-Road Price', hi: 'ऑन-रोड कीमत पूछें' },
    whatsappMessage:
      'Namaste Shri Sai Motors, mujhe nayi Hero bike/scooter ki Deoria on-road price aur exchange offer ki jankari chahiye.',
  },
  {
    id: 'service',
    icon: 'wrench',
    title: { en: '1-Hour Express Service', hi: '1-घंटे में एक्सप्रेस सर्विस' },
    subtitle: { en: '6 Hydraulic Ramps • 10 km Home Pickup', hi: '6 आधुनिक लिफ्ट रैंप • 10 किमी होम पिकअप' },
    description: {
      en: 'Automated Hero workshop with Nitrogen N2 tyre air, Hero-certified technicians, AC/comfortable waiting room, and home pickup/delivery within 10 km.',
      hi: 'नाइट्रोजन N2 एयर, प्रशिक्षित हीरो मैकेनिक, आरामदायक कस्टमर लाउंज और 10 किमी के दायरे में होम पिकअप-डिलीवरी सुविधा।',
    },
    ctaLabel: { en: 'Book Service Slot', hi: 'सर्विस स्लॉट बुक करें' },
    whatsappMessage:
      'Namaste Shri Sai Motors, mujhe apni Hero bike ki servicing book karni hai. Kripya available slot batayein.',
  },
  {
    id: 'insurance',
    icon: 'shield',
    title: { en: '5–10 Min Insurance Renewal', hi: '5–10 मिनट में इंश्योरेंस रिन्यूअल' },
    subtitle: { en: 'No Showroom Visit Needed if Active*', hi: 'एक्टिव पॉलिसी पर बाइक लाने की जरूरत नहीं*' },
    description: {
      en: 'Renew your active two-wheeler insurance over a phone call in 5–10 minutes without bringing your bike. Full accidental claim assistance at agency.',
      hi: 'यदि इंश्योरेंस अभी समाप्त नहीं हुआ है, तो शोरूम आए बिना सिर्फ कॉल पर 5–10 मिनट में रिन्यूअल। क्लेम में पूरी सहायता।',
    },
    ctaLabel: { en: 'Renew on Call / WhatsApp', hi: 'इंश्योरेंस रिन्यू कराएं' },
    whatsappMessage:
      'Namaste Shri Sai Motors, mujhe apni bike ka insurance renewal karwana hai (5-10 min call process).',
  },
  {
    id: 'goodlife',
    icon: 'award',
    title: { en: 'Hero GoodLife Membership', hi: 'Hero GoodLife मेंबरशिप' },
    subtitle: { en: '₹1 Lakh Accidental Cover + Points', hi: '₹1 लाख एक्सीडेंटल बीमा + सर्विस पॉइंट्स' },
    description: {
      en: 'Official Hero MotoCorp privilege membership with 1-year ₹1,00,000 Personal Accidental Insurance, service reward points, and digital member rewards.',
      hi: 'हीरो मोटोकॉर्प का आधिकारिक मेंबरशिप कार्ड: 1 साल का ₹1,00,000 एक्सीडेंटल बीमा, सर्विस पॉइंट्स और डिजिटल रिवॉर्ड।',
    },
    ctaLabel: { en: 'Activate GoodLife Card', hi: 'GoodLife बनवाएं' },
    whatsappMessage:
      'Namaste Shri Sai Motors, mujhe Hero GoodLife membership aur ₹1 Lakh insurance ke baare me jankari chahiye.',
  },
  {
    id: 'parts',
    icon: 'cog',
    title: { en: '100% Genuine Hero Spare Parts', hi: '100% असली हीरो स्पेयर पार्ट्स' },
    subtitle: { en: 'Hero Genuine Oil & Accessories', hi: 'जेनुइन इंजन ऑयल व एक्सेसरीज' },
    description: {
      en: 'Authorized Hero MotoCorp spare parts store stocking genuine engine oil, clutch plates, batteries, tyres, helmets, and bike accessories at MRP.',
      hi: 'शोरूम में अलग स्पेयर पार्ट्स काउंटर — असली हीरो इंजन ऑयल, बैटरी, टायर, हेलमेट और पार्ट्स सही दाम पर।',
    },
    ctaLabel: { en: 'Check Part Stock', hi: 'पार्ट्स पता करें' },
    whatsappMessage:
      'Namaste Shri Sai Motors, mujhe Hero genuine spare parts / engine oil ki availability check karni hai.',
  },
  {
    id: 'finance',
    icon: 'wallet',
    title: { en: 'Easy Two-Wheeler Finance', hi: 'आसान बाइक फाइनेंस व EMI' },
    subtitle: { en: 'Low Down Payment • Fast Approval', hi: 'कम डाउन पेमेंट • तुरंत अप्रूवल' },
    description: {
      en: 'Spot loan sanction with Aadhar, PAN, and bank passbook. Flexible monthly EMI tenures designed for families, farmers, and professionals in Deoria.',
      hi: 'आधार, पैन और बैंक पासबुक से तुरंत लोन अप्रूवल। देवरिया क्षेत्र के ग्राहकों के लिए आसान और किफायती मासिक किस्त।',
    },
    ctaLabel: { en: 'Check EMI Plan', hi: 'EMI प्लान जानें' },
    whatsappMessage:
      'Namaste Shri Sai Motors, mujhe bike finance aur minimum down payment EMI options ki jankari chahiye.',
  },
];

export const TEAM: TeamMember[] = [
  {
    name: 'Prem Prakash Singh',
    role: { en: 'Managing Director & Owner', hi: 'प्रबंध निदेशक एवं मालिक' },
    phone: '+91 93365 31193',
    initials: 'PS',
  },
  {
    name: 'Jitendra Singh',
    role: { en: 'Spare Parts Manager & Accidental Executive', hi: 'स्पेयर पार्ट्स मैनेजर एवं क्लेम अधिकारी' },
    phone: '+91 99185 04509',
    initials: 'JS',
  },
  {
    name: 'Madhukar Dwivedi',
    role: { en: 'Sales Executive', hi: 'सेल्स टीम' },
    phone: '+91 81780 88078',
    initials: 'MD',
  },
];

export const REVIEWS: CustomerReview[] = [
  {
    name: 'Archana Tiwari',
    date: '01 Dec 2026',
    rating: 5,
    comment:
      'Awesome customer service! Everyone at Shri Sai Motors listens patiently and guides you properly whether you come for a new bike or regular servicing.',
    tag: 'Customer Service',
  },
  {
    name: 'Raj Yadav',
    date: '01 Dec 2026',
    rating: 5,
    comment:
      'यहाँ बाइक की सर्विसिंग बहुत बढ़िया होती है। मैकेनिक अनुभवी हैं, हमेशा असली Hero स्पेयर पार्ट्स लगाते हैं और काम समय पर पूरा करते हैं।',
    tag: 'Bike Servicing',
  },
  {
    name: 'Aditya Rai',
    date: '01 Dec 2026',
    rating: 5,
    comment:
      'Very satisfied with the bike servicing at Shri Sai Motors. Mechanics are skilled, they use genuine Hero spare parts, and my bike feels brand new.',
    tag: 'Genuine Parts',
  },
  {
    name: 'Amit Kushwaha',
    date: '29 Nov 2026',
    rating: 5,
    comment:
      'Best Hero MotoCorp showroom in Mahuadih, Deoria! Bought my new bike from Shri Sai Motors and the delivery experience was super smooth. Staff is very helpful.',
    tag: 'New Bike Delivery',
  },
];

export const PAYMENT_METHODS = [
  'BHIM UPI / QR Scan',
  'Cash',
  'Debit Card',
  'Credit Card',
  'Visa',
  'MasterCard',
  'Easy Bike Loan / EMI',
];
