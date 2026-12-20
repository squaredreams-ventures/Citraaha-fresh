import {
  BOOTH_QUESTIONS,
  getStickerThemeById,
  type StickerThemeId,
} from '../data/feedbackConfig';

export type AppRoute = 'home' | 'feedback' | 'qr-standee';

export type BoothStepId =
  | 'welcome'
  | 'q1'
  | 'q2'
  | 'q3'
  | 'q3b'
  | 'q4'
  | 'q5'
  | 'q6'
  | 'details'
  | 'sticker'
  | 'reward';

export interface BoothFeedbackAnswers {
  firstImpressionRating: number;
  firstImpressionLabel: string;
  airportDrinkHabit: string;
  wouldBuyAtAirport: string;
  noBuyReason: string;
  reasonToChoose: string;
  maxPriceTier: string;
  oneChangeBeforeLaunch: string;
  guestName: string;
  guestProfession: string;
  guestContact: string;
  internalUseConsent: boolean;
  stickerThemeId: StickerThemeId | '';
}

export interface BoothDetailsValidation {
  valid: boolean;
  errors: {
    guestName?: string;
    internalUseConsent?: string;
  };
}

export interface FeedbackRecord {
  claimCode: string;
  submittedAt: string;
  submittedAtLocal: string;
  firstImpressionRating: number;
  firstImpressionLabel: string;
  airportDrinkHabit: string;
  wouldBuyAtAirport: string;
  noBuyReason: string;
  reasonToChoose: string;
  maxPriceTier: string;
  oneChangeBeforeLaunch: string;
  guestName: string;
  guestProfession: string;
  guestContact: string;
  internalUseConsent: boolean;
  stickerThemeId: StickerThemeId;
  stickerThemeName: string;
  guestType?: 'New Taster' | 'Returning Customer';
  sourceUrl: string;
  sheetSyncStatus: 'synced' | 'local-only' | 'sync-error';
}

export const FEEDBACK_STORAGE_KEY = 'citraaha-feedback-records-v2';
export const COMPLETED_CLAIM_STORAGE_KEY = 'citraaha-completed-claim-v1';
export const WEBHOOK_STORAGE_KEY = 'citraaha-sheets-webhook-v1';
/** 2-hour cooling period before the same device can claim another free sticker pass. */
export const CLAIM_COOLDOWN_MS = 2 * 60 * 60 * 1000;

/**
 * Resolves hash routes safely for GitHub Pages and local dev while keeping
 * existing in-page section anchors (#origin, #ritual, #purity, #kiosk) on Home.
 */
export function parseAppRoute(rawHash: string): AppRoute {
  const cleaned = rawHash.replace(/^#/, '').split('?')[0].replace(/\/+$/, '').toLowerCase();
  if (cleaned === '/feedback' || cleaned === 'feedback') {
    return 'feedback';
  }
  if (
    cleaned === '/qr-standee' ||
    cleaned === 'qr-standee' ||
    cleaned === '/qr' ||
    cleaned === 'qr'
  ) {
    return 'qr-standee';
  }
  return 'home';
}

/**
 * Conditional branching for Screen 3b:
 * Show Screen 3b ONLY if user selected "Probably not" or "Definitely not" on Q3.
 */
export function shouldShowQ3FollowUp(wouldBuyAtAirport: string): boolean {
  return BOOTH_QUESTIONS.q3.negativeBranchValues.includes(wouldBuyAtAirport);
}

/**
 * Returns the ordered sequence of active booth steps for the current Q3 answer.
 */
export function getVisibleBoothSteps(wouldBuyAtAirport: string): BoothStepId[] {
  const includeQ3b = shouldShowQ3FollowUp(wouldBuyAtAirport);
  return includeQ3b
    ? ['welcome', 'q1', 'q2', 'q3', 'q3b', 'q4', 'q5', 'q6', 'details', 'sticker', 'reward']
    : ['welcome', 'q1', 'q2', 'q3', 'q4', 'q5', 'q6', 'details', 'sticker', 'reward'];
}

export function getNextBoothStep(
  current: BoothStepId,
  wouldBuyAtAirport: string,
): BoothStepId {
  const steps = getVisibleBoothSteps(wouldBuyAtAirport);
  const idx = steps.indexOf(current);
  if (idx === -1 || idx >= steps.length - 1) return steps[steps.length - 1];
  return steps[idx + 1];
}

export function getPreviousBoothStep(
  current: BoothStepId,
  wouldBuyAtAirport: string,
): BoothStepId {
  const steps = getVisibleBoothSteps(wouldBuyAtAirport);
  const idx = steps.indexOf(current);
  if (idx <= 0) return 'welcome';
  return steps[idx - 1];
}

/**
 * Prevents moving backward or restarting once a guest has already unlocked
 * their sticker reward pass on this device.
 */
export function resolveBoothStepTransition(
  _current: BoothStepId,
  target: BoothStepId,
  hasCompletedClaim: boolean,
): BoothStepId {
  if (hasCompletedClaim) {
    return 'reward';
  }
  return target;
}

/**
 * Computes juice glass fill level (0..1) and friendly step badge label (e.g. "2 of 6").
 */
export function getBoothProgressMeta(
  current: BoothStepId,
  wouldBuyAtAirport: string,
): {
  fillRatio: number;
  stepPill: string;
} {
  const steps = getVisibleBoothSteps(wouldBuyAtAirport);
  const idx = Math.max(0, steps.indexOf(current));
  const maxInteractiveIndex = steps.length - 1; // reward = 1.0
  const fillRatio =
    current === 'welcome'
      ? 0.08
      : current === 'reward'
        ? 1
        : Math.min(0.95, Math.max(0.14, idx / maxInteractiveIndex));

  const pillMap: Record<BoothStepId, string> = {
    welcome: 'Start',
    q1: '1 of 6',
    q2: '2 of 6',
    q3: '3 of 6',
    q3b: '3b of 6',
    q4: '4 of 6',
    q5: '5 of 6',
    q6: '6 of 6',
    details: 'Details',
    sticker: 'Sticker',
    reward: 'Unlocked!',
  };

  return {
    fillRatio,
    stepPill: pillMap[current],
  };
}

/**
 * Validates Screen 7 (Required Name + Required Internal-Use Consent).
 */
export function validateBoothDetails(
  guestName: string,
  internalUseConsent: boolean,
): BoothDetailsValidation {
  const errors: BoothDetailsValidation['errors'] = {};
  if (guestName.trim().length < 1) {
    errors.guestName = 'Please enter your name so we can personalize your claim pass.';
  }
  if (!internalUseConsent) {
    errors.internalUseConsent =
      'Please check the internal-use consent box to unlock your free sticker.';
  }
  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

/**
 * Extracts an optional `?sheet=` webhook URL embedded inside a hash route.
 */
export function extractSheetParamFromHash(rawHash: string): string | null {
  const queryIndex = rawHash.indexOf('?');
  if (queryIndex === -1) return null;
  const params = new URLSearchParams(rawHash.slice(queryIndex + 1));
  return params.get('sheet');
}

/**
 * Validates that a configured webhook URL points strictly to HTTPS Google Apps Script.
 */
export function validateAppsScriptWebhookUrl(rawUrl: string): {
  valid: boolean;
  normalized: string;
  error?: string;
} {
  const trimmed = rawUrl.trim();
  if (!trimmed) {
    return { valid: true, normalized: '' };
  }

  let parsed: URL;
  try {
    parsed = new URL(trimmed);
  } catch {
    return {
      valid: false,
      normalized: trimmed,
      error: 'Enter a valid HTTPS Google Apps Script Web App URL.',
    };
  }

  if (parsed.protocol !== 'https:') {
    return {
      valid: false,
      normalized: trimmed,
      error: 'Webhook URL must start with https://',
    };
  }

  const allowedHost =
    parsed.hostname === 'script.google.com' ||
    parsed.hostname === 'script.googleusercontent.com';
  if (!allowedHost || !parsed.pathname.includes('/macros/')) {
    return {
      valid: false,
      normalized: trimmed,
      error: 'Use your Google Apps Script Web App URL (https://script.google.com/macros/s/.../exec).',
    };
  }

  return { valid: true, normalized: parsed.toString() };
}

/**
 * Builds the canonical feedback URL encoded in the counter QR standee.
 */
export function buildFeedbackShareUrl(
  basePageUrl: string,
  webhookUrl?: string,
): string {
  const cleanBase = basePageUrl.split('#')[0].split('?')[0];
  const validated = webhookUrl ? validateAppsScriptWebhookUrl(webhookUrl) : null;
  if (validated?.valid && validated.normalized) {
    return `${cleanBase}#/feedback?sheet=${encodeURIComponent(validated.normalized)}`;
  }
  return `${cleanBase}#/feedback`;
}

/**
 * Generates a short counter claim ID (e.g. CIT-4821) for quick booth handoff.
 */
export function generateClaimCode(randomNumber?: number): string {
  const value =
    typeof randomNumber === 'number'
      ? Math.floor(Math.abs(randomNumber) % 9000) + 1000
      : Math.floor(1000 + Math.random() * 9000);
  return `CIT-${value}`;
}

/**
 * Neutralizes spreadsheet formula injection and applies RFC-4180 CSV escaping.
 */
export function escapeCsvCell(value: string | number | boolean): string {
  const raw = String(value ?? '');
  const safe = /^[=+\-@\t\r]/.test(raw) ? `'${raw}` : raw;
  if (/[",\n\r]/.test(safe)) {
    return `"${safe.replace(/"/g, '""')}"`;
  }
  return safe;
}

export function formatFeedbackCsv(records: FeedbackRecord[]): string {
  const headers = [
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
    'Sheet Sync Status',
  ];

  const rows = records.map((r) =>
    [
      r.submittedAtLocal,
      r.claimCode,
      r.guestType ?? 'New Taster',
      r.firstImpressionRating,
      r.firstImpressionLabel,
      r.airportDrinkHabit,
      r.wouldBuyAtAirport,
      r.noBuyReason,
      r.reasonToChoose,
      r.maxPriceTier,
      r.oneChangeBeforeLaunch,
      r.stickerThemeName,
      r.internalUseConsent ? 'Yes (Internal Only)' : 'No',
      r.guestName,
      r.guestProfession ?? '',
      r.guestContact,
      r.sheetSyncStatus,
    ]
      .map(escapeCsvCell)
      .join(','),
  );

  return [headers.map(escapeCsvCell).join(','), ...rows].join('\n');
}

/**
 * Resolves the active Google Apps Script webhook URL with precedence:
 * 1) URL hash `?sheet=` param (embedded in printed QR code)
 * 2) Local kiosk setup saved on `#/qr-standee`
 * 3) Editable CONFIG.webhookUrl fallback
 * 4) Build-time `VITE_FEEDBACK_SHEET_WEBHOOK_URL` env var
 */
export function resolveActiveWebhookUrl(rawHash = '', configWebhookUrl = ''): string {
  const fromHash = extractSheetParamFromHash(rawHash);
  if (fromHash) {
    const check = validateAppsScriptWebhookUrl(fromHash);
    if (check.valid && check.normalized) return check.normalized;
  }

  const fromStorage = readSavedWebhookUrl();
  if (fromStorage) {
    const check = validateAppsScriptWebhookUrl(fromStorage);
    if (check.valid && check.normalized) return check.normalized;
  }

  if (configWebhookUrl) {
    const check = validateAppsScriptWebhookUrl(configWebhookUrl);
    if (check.valid && check.normalized) return check.normalized;
  }

  const envUrl =
    ((import.meta as unknown as { env?: Record<string, string | undefined> }).env
      ?.VITE_FEEDBACK_SHEET_WEBHOOK_URL ?? '');
  if (envUrl) {
    const check = validateAppsScriptWebhookUrl(envUrl);
    if (check.valid && check.normalized) return check.normalized;
  }

  return '';
}

export function readSavedWebhookUrl(): string {
  if (typeof window === 'undefined') return '';
  try {
    return window.localStorage.getItem(WEBHOOK_STORAGE_KEY) ?? '';
  } catch {
    return '';
  }
}

export function saveWebhookUrl(url: string): void {
  if (typeof window === 'undefined') return;
  try {
    const trimmed = url.trim();
    if (!trimmed) {
      window.localStorage.removeItem(WEBHOOK_STORAGE_KEY);
    } else {
      window.localStorage.setItem(WEBHOOK_STORAGE_KEY, trimmed);
    }
  } catch {
    // Ignore storage quota / privacy restrictions
  }
}

export function readStoredFeedbackRecords(): FeedbackRecord[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(FEEDBACK_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as FeedbackRecord[]) : [];
  } catch {
    return [];
  }
}

export function saveStoredFeedbackRecord(record: FeedbackRecord): void {
  if (typeof window === 'undefined') return;
  try {
    const existing = readStoredFeedbackRecords();
    const updated = [record, ...existing].slice(0, 200);
    window.localStorage.setItem(FEEDBACK_STORAGE_KEY, JSON.stringify(updated));
  } catch {
    // Ignore storage quota / privacy restrictions
  }
}

export function parseCompletedClaimRecord(raw: string | null): FeedbackRecord | null {
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw) as Partial<FeedbackRecord>;
    if (
      parsed &&
      typeof parsed.claimCode === 'string' &&
      parsed.claimCode.length > 0 &&
      typeof parsed.stickerThemeId === 'string' &&
      isValidStickerTheme(parsed.stickerThemeId) &&
      typeof parsed.guestName === 'string'
    ) {
      return parsed as FeedbackRecord;
    }
    return null;
  } catch {
    return null;
  }
}

export function getClaimCooldownState(
  record: FeedbackRecord | null,
  nowMs: number = Date.now(),
): {
  isLocked: boolean;
  remainingMs: number;
  remainingLabel: string;
} {
  if (!record || !record.submittedAt) {
    return { isLocked: false, remainingMs: 0, remainingLabel: '' };
  }
  const claimedAt = Date.parse(record.submittedAt);
  if (!Number.isFinite(claimedAt)) {
    return { isLocked: false, remainingMs: 0, remainingLabel: '' };
  }
  const elapsed = Math.max(0, nowMs - claimedAt);
  if (elapsed >= CLAIM_COOLDOWN_MS) {
    return { isLocked: false, remainingMs: 0, remainingLabel: '' };
  }
  const remainingMs = CLAIM_COOLDOWN_MS - elapsed;
  const totalMinutes = Math.max(1, Math.ceil(remainingMs / 60000));
  const hours = Math.floor(totalMinutes / 60);
  const mins = totalMinutes % 60;
  const remainingLabel =
    hours > 0
      ? mins > 0
        ? `${hours} hr ${mins} min`
        : `${hours} hr`
      : `${mins} min`;

  return { isLocked: true, remainingMs, remainingLabel };
}

export function readCompletedClaimRecord(): FeedbackRecord | null {
  if (typeof window === 'undefined') return null;
  try {
    return parseCompletedClaimRecord(
      window.localStorage.getItem(COMPLETED_CLAIM_STORAGE_KEY),
    );
  } catch {
    return null;
  }
}

/**
 * Returns the completed claim record ONLY if it is still within the 2-hour cooling period.
 */
export function readActiveCompletedClaimRecord(nowMs: number = Date.now()): FeedbackRecord | null {
  const record = readCompletedClaimRecord();
  if (!record) return null;
  return getClaimCooldownState(record, nowMs).isLocked ? record : null;
}

export function saveCompletedClaimRecord(record: FeedbackRecord): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(COMPLETED_CLAIM_STORAGE_KEY, JSON.stringify(record));
  } catch {
    // Ignore storage quota / privacy restrictions
  }
}

export function clearCompletedClaimRecord(): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.removeItem(COMPLETED_CLAIM_STORAGE_KEY);
  } catch {
    // Ignore storage restrictions
  }
}

export function isValidStickerTheme(id: string): id is StickerThemeId {
  return Boolean(getStickerThemeById(id));
}

/**
 * Posts a feedback record to a Google Apps Script Web App webhook.
 * Uses `text/plain` + `no-cors` so cross-origin mobile submissions from GitHub Pages
 * succeed reliably without browser CORS preflight rejections.
 */
export async function submitFeedbackToGoogleSheet(
  record: Omit<FeedbackRecord, 'sheetSyncStatus'>,
  webhookUrl: string,
): Promise<'synced' | 'local-only' | 'sync-error'> {
  const check = validateAppsScriptWebhookUrl(webhookUrl);
  if (!check.valid || !check.normalized) {
    return 'local-only';
  }

  try {
    await fetch(check.normalized, {
      method: 'POST',
      mode: 'no-cors',
      headers: {
        'Content-Type': 'text/plain;charset=utf-8',
      },
      body: JSON.stringify(record),
    });
    return 'synced';
  } catch {
    return 'sync-error';
  }
}
