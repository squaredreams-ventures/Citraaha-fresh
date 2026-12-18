import { resolveAssetUrl } from '../utils/assetUrl';

export interface HarvestOrigin {
  id: 'egypt' | 'south-africa';
  country: string;
  region: string;
  seasonLabel: string;
  months: string;
  brixRange: string;
  coordinates: string;
  mapX: number;
  mapY: number;
  summary: string;
}

export interface RitualStep {
  id: string;
  number: string;
  title: string;
  metric: string;
  description: string;
  hygieneNote: string;
}

export interface UpcycledCraftItem {
  id: 'coaster' | 'keepsake-box' | 'bookmark';
  label: string;
  title: string;
  detail: string;
  composition: string;
}

export interface NutritionMetric {
  id: string;
  value: string;
  label: string;
  note: string;
}

export interface ComparisonRival {
  id: 'sodas' | 'ice-cream';
  tabLabel: string;
  title: string;
  vesselKicker: string;
  citraahaKicker: string;
  citraahaHighlights: Array<{
    icon: 'citrus' | 'droplet' | 'shield' | 'spark' | 'check' | 'zero-sugar';
    label: string;
  }>;
  rivalDrawbacks: Array<{
    icon: 'sugar-cubes' | 'flask' | 'crash' | 'scoop' | 'battery' | 'package';
    label: string;
  }>;
}

export interface KioskVenue {
  id: 'malls' | 'airports' | 'villas' | 'lobbies' | 'plazas';
  label: string;
  headline: string;
  specLine: string;
  footprint: string;
  powerSpec: string;
  imageUrl: string;
  imageAlt: string;
}

export interface HyderabadLocation {
  id: string;
  name: string;
  district: string;
  hours: string;
  coordinates: string;
  accessNote: string;
}

export const GENERATED_ASSETS = {
  crystalGlass: resolveAssetUrl('src/assets/images/valencia_juice_crystal_glass_1797569749379.jpg'),
  kioskMall: resolveAssetUrl('src/assets/images/citraaha_kiosk_mall_1797611631369.jpg'),
  kioskAirport: resolveAssetUrl('src/assets/images/citraaha_kiosk_airport_1797611635629.jpg'),
  kioskVilla: resolveAssetUrl('src/assets/images/citraaha_kiosk_villa_1797611635953.jpg'),
  kioskLobby: resolveAssetUrl('src/assets/images/citraaha_kiosk_lobby_1797611640952.jpg'),
  kioskPlaza: resolveAssetUrl('src/assets/images/citraaha_kiosk_plaza_1797611638791.jpg'),
} as const;

export const HYDERABAD_HUB = {
  city: 'Hyderabad, India',
  coordinates: '17.3850° N · 78.4867° E',
  mapX: 696,
  mapY: 266,
};

export const HARVEST_ORIGINS: HarvestOrigin[] = [
  {
    id: 'egypt',
    country: 'Egypt',
    region: 'Nile Delta Orchards',
    seasonLabel: 'Northern Hemisphere Peak',
    months: 'November – April',
    brixRange: '12.4°–13.6° Brix',
    coordinates: '30.8025° N · 31.1656° E',
    mapX: 545,
    mapY: 222,
    summary:
      'Winter–Spring Valencia harvests ripened under crisp Mediterranean sun for vibrant acidity and natural honeyed balance.',
  },
  {
    id: 'south-africa',
    country: 'South Africa',
    region: 'Limpopo & Eastern Cape',
    seasonLabel: 'Southern Hemisphere Peak',
    months: 'May – October',
    brixRange: '12.8°–14.1° Brix',
    coordinates: '33.7452° S · 25.4021° E',
    mapX: 534,
    mapY: 406,
    summary:
      'Summer–Autumn counter-season Valencia groves delivering deep golden color and zero off-season flavor compromise.',
  },
];

export const RITUAL_STEPS: RitualStep[] = [
  {
    id: 'procure',
    number: '01',
    title: 'Procure',
    metric: '12.5°+ Brix Spec',
    description:
      'Hand-selected Grade-A Valencia oranges sourced directly from peak-season orchards in Egypt and South Africa.',
    hygieneNote: 'Cold-chain tracked at 4°C from orchard crate to Hyderabad vault.',
  },
  {
    id: 'sanitize',
    number: '02',
    title: 'Sanitize',
    metric: '3-Stage Ozone Wash',
    description:
      'Multi-stage food-grade washing, UV-sanitized rinsing, and climate-controlled cold storage before every service.',
    hygieneNote: 'Zero wax residue. Zero bare-hand transfer after final rinse.',
  },
  {
    id: 'load',
    number: '03',
    title: 'Load',
    metric: '360° Glass Front',
    description:
      'Whole fruit is loaded openly into our crystal-clear automated press — nothing happens behind closed doors.',
    hygieneNote: 'Guests inspect every single orange before the press engages.',
  },
  {
    id: 'extract',
    number: '04',
    title: 'Extract',
    metric: '14-Second Cold Press',
    description:
      'Cold-pressed live on demand in seconds — pure juice with zero bitter peel oil, zero water, zero ice, and zero sugar.',
    hygieneNote: 'Precision conical squeezing never crushes the bitter albedo rind.',
  },
  {
    id: 'serve',
    number: '05',
    title: 'The Signature Serve',
    metric: 'Sealed + Roasted Almonds',
    description:
      'Sealed in a crystal-clear lidded cup and paired with complimentary roasted almonds in our polygonal quarter-orange paper box.',
    hygieneNote: 'Imprinted with "Thank You" and the Citraaha mark — crafted for quiet delight.',
  },
];

export const UPCYCLED_CRAFTS: UpcycledCraftItem[] = [
  {
    id: 'coaster',
    label: 'Coaster',
    title: 'Pressed Citrus-Fiber Coaster',
    detail: 'Dehydrated Valencia peel fibers bound with natural plant resin into a tactile, matte architectural coaster.',
    composition: '78% Valencia Rind · 22% Plant Binder',
  },
  {
    id: 'keepsake-box',
    label: 'Keepsake Box',
    title: 'Molded Peel Keepsake Box',
    detail: 'Sun-cured citrus pulp molded into a structured hexagonal desk vessel carrying a whisper of natural orange oil.',
    composition: '84% Dried Peel Pulp · Hand-Burnished Finish',
  },
  {
    id: 'bookmark',
    label: 'Bookmark',
    title: 'Botanical Citrus Bookmark',
    detail: 'Pressed translucent peel paper embossed with the Citraaha teardrop mark — turning fruit skins into lasting craft.',
    composition: '100% Upcycled Citrus Cellulose Sheet',
  },
];

export const NUTRITION_METRICS: NutritionMetric[] = [
  {
    id: 'pure-fruit',
    value: '100%',
    label: 'Pure Fruit',
    note: '3–4 whole Valencia oranges pressed per cup',
  },
  {
    id: 'added-sugar',
    value: '0g',
    label: 'Added Sugar',
    note: 'No syrups, concentrates, or sweeteners',
  },
  {
    id: 'preservatives',
    value: 'Zero',
    label: 'Preservatives',
    note: 'Unpasteurized, cold-pressed seconds before sipping',
  },
  {
    id: 'vitamin-c',
    value: '138%',
    label: 'Natural Vitamin C & Potassium',
    note: 'Bioavailable immunity and cellular electrolytes',
  },
  {
    id: 'antioxidants',
    value: 'Live',
    label: 'Antioxidants & Hydration',
    note: 'Active hesperidin flavonoids & natural hydration',
  },
];

export const COMPARISON_RIVALS: ComparisonRival[] = [
  {
    id: 'sodas',
    tabLabel: 'vs. Carbonated Sodas',
    title: 'Packaged Carbonated Sodas',
    vesselKicker: 'Factory-Bottled · Shelf-Stored · High Syrup',
    citraahaKicker: 'Fresh-Pressed Live · Clinical Hygiene · 0g Added Sugar',
    citraahaHighlights: [
      { icon: 'citrus', label: '100% cold-pressed whole Valencia oranges' },
      { icon: 'zero-sugar', label: '0g added sugar, syrups, or artificial dyes' },
      { icon: 'check', label: 'Pressed live before your eyes — spotless hygiene' },
      { icon: 'shield', label: 'Live Vitamin C & sustained natural hydration' },
    ],
    rivalDrawbacks: [
      { icon: 'sugar-cubes', label: '39g+ refined liquid sugar in every bottle' },
      { icon: 'flask', label: 'Artificial caramel coloring & phosphoric acid' },
      { icon: 'package', label: 'Factory-packaged & stored for months on shelves' },
      { icon: 'crash', label: 'Sharp glucose spike followed by a 45-min slump' },
    ],
  },
  {
    id: 'ice-cream',
    tabLabel: 'vs. Packaged Ice Cream',
    title: 'Packaged Ice Creams',
    vesselKicker: 'Factory-Frozen · Palm Fats · Synthetic Stabilizers',
    citraahaKicker: 'Fresh-Pressed Live · Single Ingredient · Light Vitality',
    citraahaHighlights: [
      { icon: 'citrus', label: 'Single whole ingredient: fresh Valencia fruit' },
      { icon: 'droplet', label: 'Crisp, hydrating refreshment with zero heaviness' },
      { icon: 'zero-sugar', label: 'Zero refined palm fats, gums, or preservatives' },
      { icon: 'spark', label: 'Clean natural energy & active bioflavonoids' },
    ],
    rivalDrawbacks: [
      { icon: 'scoop', label: 'Heavy refined palm oil & saturated fat fillers' },
      { icon: 'flask', label: 'Synthetic emulsifiers, gums & artificial flavors' },
      { icon: 'package', label: '28g+ refined sugar & months in frozen storage' },
      { icon: 'battery', label: 'Sluggish digestion, thirst & afternoon fatigue' },
    ],
  },
];

export const KIOSK_VENUES: KioskVenue[] = [
  {
    id: 'malls',
    label: 'Luxury Malls',
    headline: 'A warm sculptural landmark inside sunlit retail atriums.',
    specLine: 'Compact 2.4m × 2.4m plug-and-play footprint · Zero drainage mess · Instant architectural focal point',
    footprint: '5.8 m²',
    powerSpec: 'Single 16A Clean Line',
    imageUrl: GENERATED_ASSETS.kioskMall,
    imageAlt: 'Citraaha woven-jute teardrop kiosk illuminated inside a luxury marble mall atrium',
  },
  {
    id: 'airports',
    label: 'International Airports',
    headline: '14-second pure hydration between boarding calls.',
    specLine: 'Whisper-quiet cold extraction · High-throughput queue ergonomics · Zero wet-floor plumbing required',
    footprint: '6.2 m²',
    powerSpec: '230V Regulated · Low dB',
    imageUrl: GENERATED_ASSETS.kioskAirport,
    imageAlt: 'Citraaha teardrop kiosk glowing inside a sunlit international airport departure lounge',
  },
  {
    id: 'villas',
    label: 'Private Events & Villas',
    headline: 'Quiet hospitality theater for weddings, soirées, and private estates.',
    specLine: 'Modular 90-minute white-glove assembly · Warm architectural LED halo · Bespoke almond-box gifting',
    footprint: '4.5 m²',
    powerSpec: 'Portable Silent Inverter Ready',
    imageUrl: GENERATED_ASSETS.kioskVilla,
    imageAlt: 'Citraaha woven-jute teardrop kiosk glowing at dusk on a luxury private limestone villa terrace',
  },
  {
    id: 'lobbies',
    label: 'Indoor Lobbies',
    headline: 'Refined daily wellness for Grade-A corporate towers and five-star hotels.',
    specLine: 'Zero odor or sticky residue · Closed-loop peel containment · Complements travertine & glass interiors',
    footprint: '5.0 m²',
    powerSpec: 'Standard Building Outlet',
    imageUrl: GENERATED_ASSETS.kioskLobby,
    imageAlt: 'Citraaha teardrop kiosk positioned inside a serene travertine corporate and hotel lobby',
  },
  {
    id: 'plazas',
    label: 'Outdoor Plazas',
    headline: 'Weather-sealed organic weave designed for open-air courtyards.',
    specLine: 'UV-treated natural jute canopy · Integrated 4°C fruit chiller · Effortless Mediterranean presence',
    footprint: '6.0 m²',
    powerSpec: 'IP54 Weather-Protected Base',
    imageUrl: GENERATED_ASSETS.kioskPlaza,
    imageAlt: 'Citraaha woven-jute teardrop kiosk on a sunlit travertine outdoor architectural plaza',
  },
];

export const HYDERABAD_LOCATIONS: HyderabadLocation[] = [
  {
    id: 'jubilee-hills',
    name: 'Citraaha Flagship — Jubilee Hills',
    district: 'Road No. 45 Courtyard, Jubilee Hills',
    hours: '07:30 AM – 10:30 PM Daily',
    coordinates: '17.4319° N · 78.4073° E',
    accessNote: 'Valet courtyard access · Full zero-waste craft display',
  },
  {
    id: 'financial-district',
    name: 'Citraaha Atrium — Financial District',
    district: 'Nanakramguda Knowledge Plaza',
    hours: '08:00 AM – 09:00 PM Mon–Sat',
    coordinates: '17.4198° N · 78.3426° E',
    accessNote: 'North Lobby Travertine Atrium · Express cup & almond box',
  },
  {
    id: 'banjara-hills',
    name: 'Citraaha Pavilion — Banjara Hills',
    district: 'Road No. 12 Luxury Retail Promenade',
    hours: '09:00 AM – 10:30 PM Daily',
    coordinates: '17.4126° N · 78.4408° E',
    accessNote: 'Central Skylight Atrium · Live Valencia harvest tracker',
  },
  {
    id: 'rgia-lounge',
    name: 'Citraaha Airside — Shamshabad',
    district: 'Rajiv Gandhi International Departures Concourse',
    hours: 'Open 24 Hours',
    coordinates: '17.2403° N · 78.4294° E',
    accessNote: 'Near Gate 22 · Spill-proof travel seal for boarding',
  },
];
