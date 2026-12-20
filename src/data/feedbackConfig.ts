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
  mood: 'ecstatic' | 'happy' | 'okay' | 'unsure' | 'sleepy';
}

export interface ChoiceOption {
  value: string;
  icon: string;
}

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
      { value: 5, label: '5 — Loved it', mood: 'ecstatic' },
      { value: 4, label: '4 — Really liked it', mood: 'happy' },
      { value: 3, label: '3 — Decent / okay', mood: 'okay' },
      { value: 2, label: '2 — Not quite for me', mood: 'unsure' },
      { value: 1, label: "1 — Didn't enjoy it", mood: 'sleepy' },
    ] as readonly RatingOption[],
  },
  q2: {
    prompt:
      'Before a flight, when you want a cold, refreshing drink at the airport, what do you usually end up doing?',
    options: [
      { value: 'Just buy plain bottled water', icon: 'water' },
      { value: 'Skip buying a drink and wait for the flight', icon: 'plane' },
      { value: 'Settle for coffee, tea, or a fizzy soda', icon: 'coffee' },
      { value: "Grab packaged juice, even though I'd prefer fresher", icon: 'carton' },
      { value: "Buy fresh juice or a smoothie if one's available", icon: 'citrus' },
    ] as readonly ChoiceOption[],
  },
  q3: {
    prompt:
      'If you spotted Citraaha right after security before your flight, would you buy it?',
    options: [
      { value: 'Definitely yes', icon: 'spark' },
      { value: 'Probably yes', icon: 'thumb-up' },
      { value: 'Probably not', icon: 'pause' },
      { value: 'Definitely not', icon: 'skip' },
    ] as readonly ChoiceOption[],
    negativeBranchValues: ['Probably not', 'Definitely not'] as readonly string[],
  },
  q3b: {
    prompt: "What's the biggest reason?",
    options: [
      { value: 'Usually stick to water, coffee, or tea when flying', icon: 'coffee' },
      { value: 'Prefer not to spend extra at airport prices', icon: 'wallet' },
      { value: "Taste or tartness wasn't my style", icon: 'citrus' },
      { value: 'Harder to carry a cup and nut box / worried about spills', icon: 'spill' },
      { value: "Prefer skipping the nut box (allergy or don't want snacks)", icon: 'nut' },
    ] as readonly ChoiceOption[],
  },
  q4: {
    prompt: 'What would make you choose Citraaha over your usual airport drink?',
    options: [
      { value: 'Freshly squeezed Valencia oranges with no added sugar or preservatives', icon: 'citrus' },
      { value: 'Fresh juice + healthy almond/nut fiber box in one stop', icon: 'combo' },
      { value: 'Light and refreshing before a flight', icon: 'breeze' },
      { value: 'Fast grab-and-go convenience near the gate', icon: 'bolt' },
      { value: 'Natural energy lift without heavy caffeine', icon: 'sun' },
      { value: "Honestly, I'd still stick with my usual drink", icon: 'cup' },
    ] as readonly ChoiceOption[],
  },
  q5: {
    prompt:
      "For a 300 ml cup/bottle of Citraaha plus the fiber nut box at the airport, what's the most you'd comfortably pay?",
  },
  q6: {
    prompt: 'If we changed one thing before launching at airports, what should it be?',
    options: [
      { value: 'Nothing — keep the combo as it is!', icon: 'spark' },
      { value: 'Serve the juice colder', icon: 'chill' },
      { value: 'Spill-proof bottle or sealed grab-and-go cup', icon: 'lid' },
      { value: 'Offer more fresh fruit juice flavors or variants', icon: 'citrus' },
      { value: 'Adjust the nut box (portion, mix, or easier to eat on the move)', icon: 'box' },
      { value: 'Clearer info on freshness, hygiene, and no added sugar', icon: 'shield' },
    ] as readonly ChoiceOption[],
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
