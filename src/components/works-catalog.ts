export interface Work {
  category: string;
  client: string;
  title: string;
  route: string;
  images: [string, string, string, string];
  tags: string[];
  metadata: [string, string];
  featured?: boolean;
}

const works = {
  liora: {
    category: 'Hotel',
    client: 'Liora',
    title: 'Hotel & Resort',
    route: '/pages/liora',
    images: [
      'works-liora-1.jpg',
      'works-liora-2.jpg',
      'works-liora-3.jpg',
      'works-liora-4.jpg',
    ],
    tags: ['HTML', 'Shopify'],
    metadata: ['Landing page', 'Shopify'],
  },
  nastasia: {
    category: 'Hotel',
    client: 'Nastasia Village',
    title: 'Boutique hotel, Naxos',
    route: '/nastasia',
    images: [
      'works-nastasia-1.jpg',
      'works-nastasia-2.jpg',
      'works-nastasia-3.jpg',
      'works-nastasia-4.jpg',
    ],
    tags: ['HTML', 'Shopify'],
    metadata: ['Landing page', 'Shopify'],
  },
  papumba: {
    category: 'Education',
    client: 'Papumba',
    title: 'Learning app for kids',
    route: '/papumba',
    images: [
      'works-papumba-1.jpg',
      'works-papumba-2.jpg',
      'works-papumba-3.jpg',
      'works-papumba-4.jpg',
    ],
    tags: ['HTML', 'Shopify'],
    metadata: ['Landing page', 'Shopify'],
  },
  umbra: {
    category: 'Furniture',
    client: 'Umbra',
    title: 'Furniture store',
    route: '/umbra',
    images: [
      'works-umbra-1.jpg',
      'works-umbra-2.jpg',
      'works-umbra-3.jpg',
      'works-umbra-4.jpg',
    ],
    tags: ['HTML', 'Shopify'],
    metadata: ['Landing page', 'Shopify'],
  },
  solea: {
    category: 'Hotel',
    client: 'Solea Hotel',
    title: 'Island resort',
    route: '/solea',
    images: [
      'works-solea-1.jpg',
      'works-solea-2.jpg',
      'works-solea-3.jpg',
      'works-solea-4.jpg',
    ],
    tags: ['HTML', 'Shopify', 'plainthing'],
    metadata: ['Landing page', 'Shopify'],
  },
  horizon: {
    category: 'Hotel',
    client: 'Horizon Bay',
    title: 'Coastal resort',
    route: '/horizon',
    images: [
      'works-horizon-1.jpg',
      'works-horizon-2.jpg',
      'works-horizon-3.jpg',
      'works-horizon-4.jpg',
    ],
    tags: ['HTML', 'Shopify', 'plainthing'],
    metadata: ['Landing page', 'Shopify'],
  },
  vestora: {
    category: 'Finance',
    client: 'Vestora',
    title: 'Real estate deal platform',
    route: '/vestora',
    images: [
      'works-vestora-1.jpg',
      'works-vestora-2.jpg',
      'works-vestora-3.jpg',
      'works-vestora-4.jpg',
    ],
    tags: ['HTML', 'Shopify', 'plainthing'],
    metadata: ['Landing page', 'Shopify'],
  },
  astana_maya: {
    category: 'Real estate',
    client: 'Astana Maya',
    title: 'Property discovery platform',
    route: '/astana-maya',
    images: [
      'works-astana-maya-1.jpg',
      'works-astana-maya-2.jpg',
      'works-astana-maya-3.jpg',
      'works-astana-maya-4.jpg',
    ],
    tags: ['HTML', 'Shopify', 'plainthing'],
    metadata: ['Landing page', 'Shopify'],
  },
  vitaloka: {
    category: 'Hotel',
    client: 'Vitaloka',
    title: 'Seaside resort',
    route: '/vitaloka',
    images: [
      'works-vitaloka-1.jpg',
      'works-vitaloka-2.jpg',
      'works-vitaloka-3.jpg',
      'works-vitaloka-4.jpg',
    ],
    tags: ['HTML', 'Shopify', 'plainthing'],
    metadata: ['Landing page', 'Shopify'],
  },
  svarga: {
    category: 'Hotel',
    client: 'SVARGA',
    title: 'Hotel & Resort, Bali',
    route: '/svarga',
    images: [
      'works-svarga-1.jpg',
      'works-svarga-2.jpg',
      'works-svarga-3.jpg',
      'works-svarga-4.jpg',
    ],
    tags: ['HTML', 'Shopify'],
    metadata: ['Landing page', 'Shopify'],
    featured: true,
  },
  poliform: {
    category: 'Furniture',
    client: 'Poliform',
    title: 'Furniture store',
    route: '/poliform',
    images: [
      'works-poliform-1.jpg',
      'works-poliform-2.jpg',
      'works-poliform-3.jpg',
      'works-poliform-4.jpg',
    ],
    tags: ['HTML', 'Shopify'],
    metadata: ['Landing page', 'Shopify'],
  },
  janji_jiwa: {
    category: 'Food & Beverage',
    client: 'Janji Jiwa',
    title: 'Coffee & food brand',
    route: '/janji-jiwa',
    images: [
      'works-janji-jiwa-1.jpg',
      'works-janji-jiwa-2.jpg',
      'works-janji-jiwa-3.jpg',
      'works-janji-jiwa-4.jpg',
    ],
    tags: ['HTML', 'Shopify'],
    metadata: ['Landing page', 'Shopify'],
  },
  forma: {
    category: 'Furniture',
    client: 'Forma',
    title: 'Furniture store',
    route: '/forma',
    images: [
      'works-furnix-1.jpg',
      'works-furnix-2.jpg',
      'works-furnix-3.jpg',
      'works-furnix-4.jpg',
    ],
    tags: ['HTML', 'Shopify'],
    metadata: ['Landing page', 'Shopify'],
  },
} satisfies Record<string, Work>;

export const archiveWorks: Work[] = [
  works.forma,
  works.umbra,
  works.liora,
  works.nastasia,
  works.papumba,
];
export const homepageWorks: Work[] = [
  works.astana_maya,
  works.svarga,
  works.vitaloka,
  works.horizon,
  works.solea,
  works.vestora,
  works.umbra,
  works.forma,
  works.nastasia,
  works.poliform,
  works.janji_jiwa,
];
