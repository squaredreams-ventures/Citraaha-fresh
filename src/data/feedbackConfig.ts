export type StickerThemeId =
  | 'be-kind'
  | 'think-big'
  | 'sharing-is-caring'
  | 'friendship'
  | 'be-brave';

export interface StickerTheme {
  id: StickerThemeId;
  name: string;
  shortStandeeLabel: string;
  baristaCode: string;
  shortTagline: string;
  accentHex: string;
  pastelBg: string;
  pastelBorder: string;
  textOnAccent: string;
}

export interface RatingOption {
  value: 1 | 2 | 3 | 4 | 5;
  label: string;
  shortLabel: string;
  mood: 'ecstatic' | 'happy' | 'okay' | 'unsure' | 'sleepy';
  icon: VisualChoiceIconId;
  badgeBg: string;
  badgeBorder: string;
  iconColor: string;
  accentColor?: string;
}

export interface ChoiceOption {
  value: string;
  icon: string;
}

export type VisualChoiceIconId =
  | 'q1-ecstatic'
  | 'q1-happy'
  | 'q1-okay'
  | 'q1-unsure'
  | 'q1-sleepy'
  | 'q2-water'
  | 'q2-plane'
  | 'q2-coffee'
  | 'q2-carton'
  | 'q2-fresh-glass'
  | 'q3-definitely-yes'
  | 'q3-probably-yes'
  | 'q3-probably-not'
  | 'q3-definitely-not'
  | 'q3b-usual-drink'
  | 'q3b-price'
  | 'q3b-taste'
  | 'q3b-spill'
  | 'q3b-no-nuts'
  | 'q4-pure-orange'
  | 'q4-combo'
  | 'q4-breeze'
  | 'q4-quick'
  | 'q4-sun'
  | 'q4-usual'
  | 'q5-tier-1'
  | 'q5-tier-2'
  | 'q5-tier-3'
  | 'q5-tier-4'
  | 'q6-great'
  | 'q6-cold'
  | 'q6-bottle'
  | 'q6-less-pulp'
  | 'q6-nutbox'
  | 'q6-hygiene';

export interface VisualChoiceOption {
  value: string;
  shortLabel: string;
  icon: VisualChoiceIconId;
  badgeBg: string;
  badgeBorder: string;
  iconColor: string;
  accentColor?: string;
  cornerTag?: string;
}

export interface PriceTierVisualStyle {
  icon: VisualChoiceIconId;
  badgeBg: string;
  badgeBorder: string;
  iconColor: string;
}

export const PRICE_TIER_VISUAL_STYLES: readonly PriceTierVisualStyle[] = [
  {
    icon: 'q5-tier-4',
    badgeBg: '#FFEDD5',
    badgeBorder: '#FED7AA',
    iconColor: '#EA580C',
  },
  {
    icon: 'q5-tier-3',
    badgeBg: '#FEF3C7',
    badgeBorder: '#FDE68A',
    iconColor: '#B45309',
  },
  {
    icon: 'q5-tier-1',
    badgeBg: '#DCFCE7',
    badgeBorder: '#BBF7D0',
    iconColor: '#15803D',
  },
  {
    icon: 'q5-tier-2',
    badgeBg: '#E0F2FE',
    badgeBorder: '#BAE6FD',
    iconColor: '#0284C7',
  },
] as const;

/**
 * Editable Taste-Test Booth Questions & Encouraging Micro-Copy
 */
export const BOOTH_QUESTIONS = {
  welcome: {
    headline: 'Tried Citraaha: Grab a free sticker pack!',
    subtext:
      'Tap through 6 quick picks (about 30 seconds) and show your reward pass at the counter.',
    cta: "Let's Squeeze In →",
  },
  q1: {
    prompt: 'How was your first impression of this combo?',
    options: [
      {
        value: 4,
        label: '4 — Really liked it',
        shortLabel: 'Really liked it',
        mood: 'happy',
        icon: 'q1-happy',
        badgeBg: '#DCFCE7',
        badgeBorder: '#BBF7D0',
        iconColor: '#15803D',
      },
      {
        value: 5,
        label: '5 — Loved it',
        shortLabel: 'Loved it!',
        mood: 'ecstatic',
        icon: 'q1-ecstatic',
        badgeBg: '#FFF1D6',
        badgeBorder: '#FFD48A',
        iconColor: '#FF7A00',
        accentColor: '#E11D48',
      },
      {
        value: 2,
        label: '2 — Not quite for me',
        shortLabel: 'Not quite for me',
        mood: 'unsure',
        icon: 'q1-unsure',
        badgeBg: '#F1F5F9',
        badgeBorder: '#CBD5E1',
        iconColor: '#475569',
      },
      {
        value: 3,
        label: '3 — Decent / okay',
        shortLabel: 'Decent / okay',
        mood: 'okay',
        icon: 'q1-okay',
        badgeBg: '#FEF9C3',
        badgeBorder: '#FEF08A',
        iconColor: '#CA8A04',
      },
      {
        value: 1,
        label: "1 — Didn't enjoy it",
        shortLabel: "Didn't enjoy it",
        mood: 'sleepy',
        icon: 'q1-sleepy',
        badgeBg: '#FFE4E6',
        badgeBorder: '#FECDD3',
        iconColor: '#E11D48',
      },
    ] as readonly RatingOption[],
  },
  q2: {
    prompt: 'What do you usually drink before a flight?',
    options: [
      {
        value: 'Just buy plain bottled water',
        shortLabel: 'Water',
        icon: 'q2-water',
        badgeBg: '#E0F2FE',
        badgeBorder: '#BAE6FD',
        iconColor: '#0284C7',
      },
      {
        value: 'Skip buying a drink and wait for the flight',
        shortLabel: 'Nothing — I wait for the flight',
        icon: 'q2-plane',
        badgeBg: '#F1F5F9',
        badgeBorder: '#CBD5E1',
        iconColor: '#475569',
      },
      {
        value: 'Settle for coffee, tea, or a fizzy soda',
        shortLabel: 'Coffee, tea, or soda',
        icon: 'q2-coffee',
        badgeBg: '#FEF3C7',
        badgeBorder: '#FDE68A',
        iconColor: '#92400E',
        accentColor: '#D97706',
      },
      {
        value: "Grab packaged juice, even though I'd prefer fresher",
        shortLabel: 'Packaged juice',
        icon: 'q2-carton',
        badgeBg: '#FFEDD5',
        badgeBorder: '#FED7AA',
        iconColor: '#EA580C',
      },
      {
        value: "Buy fresh juice or a smoothie if one's available",
        shortLabel: 'Fresh juice / smoothie',
        icon: 'q2-fresh-glass',
        badgeBg: '#FFF4E0',
        badgeBorder: '#FED7AA',
        iconColor: '#FF7A00',
      },
    ] as readonly VisualChoiceOption[],
  },
  q3: {
    prompt: 'Spotted Citraaha right after security — would you buy it?',
    options: [
      {
        value: 'Probably not',
        shortLabel: 'Probably not',
        icon: 'q3-probably-not',
        badgeBg: '#FEF3C7',
        badgeBorder: '#FDE68A',
        iconColor: '#B45309',
      },
      {
        value: 'Definitely yes',
        shortLabel: 'Definitely yes',
        icon: 'q3-definitely-yes',
        badgeBg: '#FFF1D6',
        badgeBorder: '#FFD48A',
        iconColor: '#FF7A00',
        accentColor: '#16A34A',
      },
      {
        value: 'Definitely not',
        shortLabel: 'Definitely not',
        icon: 'q3-definitely-not',
        badgeBg: '#FFE4E6',
        badgeBorder: '#FECDD3',
        iconColor: '#BE123C',
      },
      {
        value: 'Probably yes',
        shortLabel: 'Probably yes',
        icon: 'q3-probably-yes',
        badgeBg: '#DCFCE7',
        badgeBorder: '#BBF7D0',
        iconColor: '#15803D',
      },
    ] as readonly VisualChoiceOption[],
    negativeBranchValues: ['Probably not', 'Definitely not'] as readonly string[],
  },
  q3b: {
    prompt: "What's the biggest reason?",
    options: [
      {
        value: 'Usually stick to water, coffee, or tea when flying',
        shortLabel: 'Stick to water, coffee, or tea',
        icon: 'q3b-usual-drink',
        badgeBg: '#FEF3C7',
        badgeBorder: '#FDE68A',
        iconColor: '#92400E',
        accentColor: '#0284C7',
      },
      {
        value: 'Prefer not to spend extra at airport prices',
        shortLabel: 'Airport prices feel steep',
        icon: 'q3b-price',
        badgeBg: '#ECFDF5',
        badgeBorder: '#A7F3D0',
        iconColor: '#047857',
      },
      {
        value: "Taste or tartness wasn't my style",
        shortLabel: 'Taste / tartness not my style',
        icon: 'q3b-taste',
        badgeBg: '#FFEDD5',
        badgeBorder: '#FED7AA',
        iconColor: '#EA580C',
      },
      {
        value: 'Harder to carry a cup and nut box / worried about spills',
        shortLabel: 'Worried about spills / carrying',
        icon: 'q3b-spill',
        badgeBg: '#E0F2FE',
        badgeBorder: '#BAE6FD',
        iconColor: '#0284C7',
      },
      {
        value: "Prefer skipping the nut box (allergy or don't want snacks)",
        shortLabel: 'Prefer skipping the nut box',
        icon: 'q3b-no-nuts',
        badgeBg: '#FDECE2',
        badgeBorder: '#FBCFB8',
        iconColor: '#9A3412',
      },
    ] as readonly VisualChoiceOption[],
  },
  q4: {
    prompt: 'Why pick Citraaha over your usual drink?',
    options: [
      {
        value: 'Fresh juice + healthy almond/nut fiber box in one stop',
        shortLabel: 'Juice + nut box combo',
        icon: 'q4-combo',
        badgeBg: '#FEF3C7',
        badgeBorder: '#FDE68A',
        iconColor: '#D97706',
      },
      {
        value: 'Freshly squeezed Valencia oranges with no added sugar or preservatives',
        shortLabel: 'Pure juice, zero added sugar',
        icon: 'q4-pure-orange',
        badgeBg: '#ECFDF5',
        badgeBorder: '#A7F3D0',
        iconColor: '#FF7A00',
        accentColor: '#16A34A',
      },
      {
        value: 'Natural energy lift without heavy caffeine',
        shortLabel: 'Natural energy boost',
        icon: 'q4-sun',
        badgeBg: '#FEF9C3',
        badgeBorder: '#FEF08A',
        iconColor: '#CA8A04',
      },
      {
        value: 'Light and refreshing before a flight',
        shortLabel: 'Light & refreshing',
        icon: 'q4-breeze',
        badgeBg: '#ECFEFF',
        badgeBorder: '#A5F3FC',
        iconColor: '#0891B2',
        accentColor: '#FF7A00',
      },
      {
        value: "Honestly, I'd still stick with my usual drink",
        shortLabel: "I'd stick to my usual",
        icon: 'q4-usual',
        badgeBg: '#F3F4F6',
        badgeBorder: '#E5E7EB',
        iconColor: '#6B7280',
      },
      {
        value: 'Fast grab-and-go convenience near the gate',
        shortLabel: 'Quick grab-and-go',
        icon: 'q4-quick',
        badgeBg: '#FFF7ED',
        badgeBorder: '#FED7AA',
        iconColor: '#EA580C',
      },
    ] as readonly VisualChoiceOption[],
  },
  q5: {
    prompt:
      "For a 300 ml cup/bottle of Citraaha plus the fiber nut box at the airport, what's the most you'd comfortably pay?",
  },
  q6: {
    prompt: 'One thing to tweak before airports?',
    options: [
      {
        value: 'Serve the juice colder',
        shortLabel: 'Serve it colder',
        icon: 'q6-cold',
        badgeBg: '#E0F2FE',
        badgeBorder: '#BAE6FD',
        iconColor: '#0284C7',
      },
      {
        value: 'Spill-proof bottle or sealed grab-and-go cup',
        shortLabel: 'Spill-proof cup / bottle',
        icon: 'q6-bottle',
        badgeBg: '#CCFBF1',
        badgeBorder: '#99F6E4',
        iconColor: '#0F766E',
      },
      {
        value: 'Less pulp',
        shortLabel: 'Less pulp',
        icon: 'q6-less-pulp',
        badgeBg: '#FEF3C7',
        badgeBorder: '#FDE68A',
        iconColor: '#B45309',
      },
      {
        value: 'Adjust the nut box (portion, mix, or easier to eat on the move)',
        shortLabel: 'Improve the nut box',
        icon: 'q6-nutbox',
        badgeBg: '#FDECE2',
        badgeBorder: '#FBCFB8',
        iconColor: '#9A3412',
      },
      {
        value: 'Clearer info on freshness, hygiene, and no added sugar',
        shortLabel: 'Clearer hygiene & label info',
        icon: 'q6-hygiene',
        badgeBg: '#EEF2FF',
        badgeBorder: '#C7D2FE',
        iconColor: '#4F46E5',
      },
      {
        value: 'Nothing — keep the combo as it is!',
        shortLabel: "Nothing — it's great!",
        icon: 'q6-great',
        badgeBg: '#DCFCE7',
        badgeBorder: '#BBF7D0',
        iconColor: '#15803D',
      },
    ] as readonly VisualChoiceOption[],
  },
  details: {
    helperPill: 'Almost unlocked your sticker!',
    nameLabel: 'Your Name',
    namePlaceholder: 'First name or full name',
    professionLabel: 'What best describes you?',
    professionOptions: [
      'Student',
      'Working Professional',
      'Business Owner',
      'Freelancer / Creator',
      'Homemaker',
      'Other',
    ] as readonly string[],
    contactLabel: 'Phone / WhatsApp or Email',
    contactHelper:
      'Optional — share whichever you prefer for occasional launch updates or early-bird perks.',
    consentLabel:
      'I agree to let Citraaha use my details and feedback strictly for internal research and improvement.',
    consentPromise:
      'Our promise: Your name, contact info, and individual responses stay strictly inside the Citraaha team. We will never sell, share, or publish your personal information externally, and we promise not to misuse your details or spam you. Only combined, anonymous percentages—with no personal details attached—may be used in presentations.',
    cta: 'Pick My Sticker Theme →',
  },
  sticker: {
    prompt: 'Pick your free sticker theme!',
    subtext: 'Tap the vibe you want to take home.',
    cta: 'Claim My Free Sticker! ✨',
  },
  encouragingPills: [
    'Juicy!',
    'Super helpful!',
    'Sweet pick!',
    'Zesty choice!',
    'Almost there!',
    'One last tap!',
  ] as const,
} as const;

export const STICKER_THEMES: readonly StickerTheme[] = [
  {
    id: 'be-kind',
    name: 'Be Kind',
    shortStandeeLabel: 'Be Kind',
    baristaCode: 'PACK 01',
    shortTagline: 'Soft peach glow & warm heart vibes',
    accentHex: '#EE6B52',
    pastelBg: '#FFF1EC',
    pastelBorder: '#FFC8B9',
    textOnAccent: '#FFFFFF',
  },
  {
    id: 'think-big',
    name: 'Think Big',
    shortStandeeLabel: 'Think Big',
    baristaCode: 'PACK 02',
    shortTagline: 'Sunny gold stars & sky-high dreams',
    accentHex: '#E89200',
    pastelBg: '#FFF8E2',
    pastelBorder: '#FFE08A',
    textOnAccent: '#FFFFFF',
  },
  {
    id: 'sharing-is-caring',
    name: 'Sharing is Caring',
    shortStandeeLabel: 'Sharing',
    baristaCode: 'PACK 03',
    shortTagline: 'Fresh leaf green & sweet citrus halves',
    accentHex: '#2E9B4B',
    pastelBg: '#EEF9F1',
    pastelBorder: '#B7E7C4',
    textOnAccent: '#FFFFFF',
  },
  {
    id: 'friendship',
    name: 'Friendship',
    shortStandeeLabel: 'Friendship',
    baristaCode: 'PACK 04',
    shortTagline: 'Sky blue sparks & smiling orange duo',
    accentHex: '#1F87B5',
    pastelBg: '#ECF8FD',
    pastelBorder: '#B2E1F4',
    textOnAccent: '#FFFFFF',
  },
  {
    id: 'be-brave',
    name: 'Be Brave',
    shortStandeeLabel: 'Be Brave',
    baristaCode: 'PACK 05',
    shortTagline: 'Bold tangerine lightning & fearless crown',
    accentHex: '#D94B6A',
    pastelBg: '#FFF0F3',
    pastelBorder: '#F9C0CE',
    textOnAccent: '#FFFFFF',
  },
] as const;

export function getStickerThemeById(id: string): StickerTheme | undefined {
  return STICKER_THEMES.find((t) => t.id === id);
}

/**
 * Copy-paste-ready Google Apps Script (Code.gs) for the Citraaha Booth Taste-Test Sheet.
 * Deploy as Web App -> Execute as: Me -> Who has access: Anyone.
 */
export const GOOGLE_APPS_SCRIPT_TEMPLATE = `function doPost(e) {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  var headers = [
    'Submitted At',
    'Claim Code',
    'Guest Type',
    'Q1 First Impression (1-5)',
    'Q1 Label',
    'Q2 Airport Drink Habit',
    'Q3 Would Buy at Airport',
    'Q3b Reason If Not Buying',
    'Q4 Reason to Choose Citraaha',
    'Q5 Max Airport Price Tier',
    'Q6 One Change Before Launch',
    'Sticker Theme',
    'Internal-Use Consent',
    'Name',
    'Profession',
    'Phone / WhatsApp / Email',
    'Page Source'
  ];

  if (sheet.getLastRow() === 0) {
    sheet.appendRow(headers);
    sheet.getRange(1, 1, 1, headers.length).setFontWeight('bold');
  }

  var data = JSON.parse(e.postData.contents || '{}');
  sheet.appendRow([
    data.submittedAtLocal || data.submittedAt || new Date().toISOString(),
    data.claimCode || '',
    data.guestType || 'New Taster',
    data.firstImpressionRating || '',
    data.firstImpressionLabel || '',
    data.airportDrinkHabit || '',
    data.wouldBuyAtAirport || '',
    data.noBuyReason || '',
    data.reasonToChoose || '',
    data.maxPriceTier || '',
    data.oneChangeBeforeLaunch || '',
    data.stickerThemeName || '',
    data.internalUseConsent ? 'Yes (Internal Only)' : 'No',
    data.guestName || '',
    data.guestProfession || '',
    data.guestContact || '',
    data.sourceUrl || ''
  ]);

  return ContentService
    .createTextOutput(JSON.stringify({ status: 'ok', claimCode: data.claimCode || '' }))
    .setMimeType(ContentService.MimeType.JSON);
}`;
