/** Static, on-brand content for THE YOT. Remote imagery is loaded over the network. */

export const IMG = {
  heroArch:
    'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1000&q=80',
  cellar:
    'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=1000&q=80',
  diningRoom:
    'https://images.unsplash.com/photo-1592861956120-e524fc739696?auto=format&fit=crop&w=900&q=80',
  cellarRoom:
    'https://images.unsplash.com/photo-1474722883778-792e7990302f?auto=format&fit=crop&w=900&q=80',
  sanctum:
    'https://images.unsplash.com/photo-1470337458703-46ad1756a187?auto=format&fit=crop&w=900&q=80',
  plated:
    'https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=900&q=80',
  ribeye:
    'https://images.unsplash.com/photo-1600891964092-4316c288032e?auto=format&fit=crop&w=900&q=80',
  service:
    'https://images.unsplash.com/photo-1528605248644-14dd04022da1?auto=format&fit=crop&w=1000&q=80',
  privateAffairs:
    'https://images.unsplash.com/photo-1559329007-40df8a9345d8?auto=format&fit=crop&w=900&q=80',
  avatar:
    'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=400&q=80',
} as const;

export type Environment = {
  id: string;
  name: string;
  tagline: string;
  image: string;
};

export const environments: Environment[] = [
  { id: 'dining', name: 'The Dining Room', tagline: 'Seasonal tasting, served at dusk', image: IMG.diningRoom },
  { id: 'cellar', name: 'The Cellar', tagline: 'A vaulted archive of rare vintages', image: IMG.cellarRoom },
  { id: 'sanctum', name: 'Sanctum', tagline: 'After hours, by invitation only', image: IMG.sanctum },
];

export type MenuItem = {
  id: string;
  name: string;
  description: string;
  price: number;
  tag?: string;
};

export const beginnings: MenuItem[] = [
  {
    id: 'b1',
    name: 'Cellar-Aged Gougères',
    description: 'Comté, cracked black pepper, truffle honey',
    price: 24,
    tag: 'Signature',
  },
  {
    id: 'b2',
    name: 'Oyster & Verjus',
    description: 'Fine de claire, frozen verjus, dill oil',
    price: 32,
  },
  {
    id: 'b3',
    name: 'Smoked Stone Bream',
    description: 'Charred leek, brown butter, sea herbs',
    price: 28,
  },
];

export const principalDishes: MenuItem[] = [
  {
    id: 'p1',
    name: 'Dry-Aged Ribeye',
    description: '45-day aged, bone marrow jus, confit shallot',
    price: 96,
    tag: 'The Cut',
  },
  {
    id: 'p2',
    name: 'Line-Caught Turbot',
    description: 'Beurre blanc, smoked roe, sea vegetables',
    price: 74,
  },
  {
    id: 'p3',
    name: 'Heritage Carrot',
    description: 'Slow-roasted, hazelnut dukkah, aged sherry',
    price: 46,
  },
];

export type Vintage = { id: string; name: string; year: string; price: number };

export const vintages: Vintage[] = [
  { id: 'v1', name: 'Domaine de la Roche', year: '2004', price: 38 },
  { id: 'v2', name: 'Château Pierre Noire', year: '2009', price: 52 },
  { id: 'v3', name: 'Clos du Silence', year: '2012', price: 44 },
  { id: 'v4', name: 'Maison Sterling Brut', year: '2016', price: 29 },
];

export type Scan = {
  id: string;
  name: string;
  detail: string;
  status: 'verified' | 'denied' | 'pending';
  time: string;
};

export const recentScans: Scan[] = [
  { id: 's1', name: 'Adrian Vale', detail: 'Club Pass · Tier I', status: 'verified', time: '23:14' },
  { id: 's2', name: 'Marisol Quinn', detail: 'Guest of Member', status: 'verified', time: '23:09' },
  { id: 's3', name: 'Unknown Pass', detail: 'Expired credential', status: 'denied', time: '22:58' },
  { id: 's4', name: 'Theo Bram', detail: 'Awaiting age check', status: 'pending', time: '22:51' },
];

export type AssistOption = {
  id: string;
  title: string;
  description: string;
  icon: 'shield' | 'hand-left' | 'sparkles';
};

export const assistOptions: AssistOption[] = [
  {
    id: 'a1',
    title: 'On-Site Security',
    description: 'A discreet member of our team will reach you within minutes.',
    icon: 'shield',
  },
  {
    id: 'a2',
    title: 'Discreet Support',
    description: 'Step away quietly. We will arrange a safe exit and transport.',
    icon: 'hand-left',
  },
  {
    id: 'a3',
    title: 'Private Assistant',
    description: 'Your dedicated concierge for anything, at any hour.',
    icon: 'sparkles',
  },
];

export const vipTables = [
  { id: 'T01', seats: 4, zone: 'Mezzanine', status: 'open' as const },
  { id: 'T02', seats: 6, zone: 'Mezzanine', status: 'open' as const },
  { id: 'T03', seats: 2, zone: 'Window', status: 'held' as const },
  { id: 'T04', seats: 8, zone: 'Atrium', status: 'open' as const },
  { id: 'T05', seats: 4, zone: 'Atrium', status: 'open' as const },
  { id: 'T06', seats: 10, zone: 'Private', status: 'open' as const },
  { id: 'T07', seats: 6, zone: 'Window', status: 'held' as const },
  { id: 'T08', seats: 4, zone: 'Mezzanine', status: 'open' as const },
];

export const member = {
  name: 'Juliana V. Sterling',
  tier: 'Founding Member',
  since: '2019',
  memberId: 'YOT · 0042',
  avatar: IMG.avatar,
};
