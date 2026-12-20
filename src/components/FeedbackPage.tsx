import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronLeft,
  Gift,
  Lock,
  MessageSquareHeart,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { CitraahaIconSvg, CitraahaWordmark } from './CitraahaBrand';
import {
  BoothOptionIcon,
  CelebrationBurst,
  CitrusSparkleBurst,
  OrangeJuiceGlassProgress,
  OrangeMascot,
  type MascotMood,
} from './OrangeMascot';
import { StickerThemeArtwork } from './StickerThemeArtwork';
import {
  BOOTH_QUESTIONS,
  STICKER_THEMES,
  getStickerThemeById,
  type StickerThemeId,
} from '../data/feedbackConfig';
import {
  generateClaimCode,
  getBoothProgressMeta,
  getClaimCooldownState,
  getNextBoothStep,
  getPreviousBoothStep,
  readActiveCompletedClaimRecord,
  resolveActiveWebhookUrl,
  resolveBoothStepTransition,
  saveCompletedClaimRecord,
  saveStoredFeedbackRecord,
  shouldShowQ3FollowUp,
  submitFeedbackToGoogleSheet,
  validateBoothDetails,
  type AppRoute,
  type BoothFeedbackAnswers,
  type BoothStepId,
  type FeedbackRecord,
} from '../utils/feedbackLogic';

/**
 * ============================================================================
 * EDITABLE BOOTH CONFIG
 * Update currencySymbol, priceTiers, or webhookUrl here at any time.
 * ============================================================================
 */
export interface BoothConfig {
  currencySymbol: string;
  priceTiers: readonly string[];
  webhookUrl: string;
}

export const CONFIG: BoothConfig = {
  /** Local currency symbol (e.g., "₹", "$", "AED "). */
  currencySymbol: '₹',
  /** Airport combo price tiers shown on Screen 5 (Q5). */
  priceTiers: [
    'Under ₹350',
    '₹350 – ₹400',
    '₹400 – ₹450',
    '₹450 – ₹500',
  ],
  /**
   * Optional Google Apps Script Web App URL fallback.
   * Leave empty "" to use the URL embedded in your QR code (?sheet=...) or saved on #/qr-standee.
   * Submissions are always backed up to localStorage as well.
   */
  webhookUrl: '',
};

interface FeedbackPageProps {
  isDark: boolean;
  onToggleTheme: () => void;
  onNavigate: (route: AppRoute) => void;
}

const INITIAL_ANSWERS: BoothFeedbackAnswers = {
  firstImpressionRating: 0,
  firstImpressionLabel: '',
  airportDrinkHabit: '',
  wouldBuyAtAirport: '',
  noBuyReason: '',
  reasonToChoose: '',
  maxPriceTier: '',
  oneChangeBeforeLaunch: '',
  guestName: '',
  guestProfession: '',
  guestContact: '',
  internalUseConsent: false,
  stickerThemeId: '',
};

const DISPLAY_FONT_CLASS = "font-['Fredoka','Bricolage_Grotesque',sans-serif]";

function triggerSoftHaptic(): void {
  try {
    if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
      navigator.vibrate(15);
    }
  } catch {
    // Ignore on browsers without Vibration API permission
  }
}

function formatConfiguredPriceTier(rawTier: string, currencySymbol: string): string {
  if (rawTier.includes('[CURRENCY]')) {
    return rawTier.replace(/\[CURRENCY\]/g, currencySymbol);
  }
  return rawTier;
}

export const FeedbackPage: React.FC<FeedbackPageProps> = ({
  onNavigate,
}) => {
  const reducedMotion = useReducedMotion();
  const [claimedRecord, setClaimedRecord] = useState<FeedbackRecord | null>(() =>
    readActiveCompletedClaimRecord(),
  );
  const [step, setStep] = useState<BoothStepId>(() =>
    readActiveCompletedClaimRecord() ? 'reward' : 'welcome',
  );
  const [direction, setDirection] = useState<1 | -1>(1);
  const [answers, setAnswers] = useState<BoothFeedbackAnswers>(INITIAL_ANSWERS);
  const [hoveredRatingMood, setHoveredRatingMood] = useState<MascotMood | null>(null);
  const [justTappedKey, setJustTappedKey] = useState<string | null>(null);
  const [encouragementPill, setEncouragementPill] = useState<string | null>(null);
  const [encouragementIndex, setEncouragementIndex] = useState<number>(0);
  const [backBlockedNotice, setBackBlockedNotice] = useState<boolean>(false);
  const [returningMode, setReturningMode] = useState<'closed' | 'form' | 'sent'>('closed');
  const [returningRating, setReturningRating] = useState<number>(5);
  const [returningNote, setReturningNote] = useState<string>('');
  const [returningSubmitting, setReturningSubmitting] = useState<boolean>(false);
  const [returningSyncStatus, setReturningSyncStatus] = useState<'synced' | 'local-only' | 'sync-error'>('local-only');
  const [detailErrors, setDetailErrors] = useState<{
    guestName?: string;
    internalUseConsent?: string;
  }>({});
  const [otherProfessionNote, setOtherProfessionNote] = useState<string>('');
  const [stickerError, setStickerError] = useState<string>('');
  const [submitting, setSubmitting] = useState<boolean>(false);

  const advanceTimerRef = useRef<number | null>(null);
  const pillTimerRef = useRef<number | null>(null);
  const isAdvancingRef = useRef<boolean>(false);
  const allowExternalLeaveRef = useRef<boolean>(false);

  const clearPendingTimers = () => {
    if (advanceTimerRef.current !== null) {
      window.clearTimeout(advanceTimerRef.current);
      advanceTimerRef.current = null;
    }
    isAdvancingRef.current = false;
  };

  useEffect(() => {
    return () => {
      clearPendingTimers();
      if (pillTimerRef.current !== null) {
        window.clearTimeout(pillTimerRef.current);
      }
    };
  }, []);

  // Lock browser Back navigation once a sticker pass has been claimed on this device
  useEffect(() => {
    if (step !== 'reward' || !claimedRecord || typeof window === 'undefined') {
      return;
    }

    const lockedHref = window.location.href;
    window.history.pushState({ citraahaClaimLocked: true }, '', lockedHref);

    const handlePopState = () => {
      if (allowExternalLeaveRef.current) return;
      window.history.pushState({ citraahaClaimLocked: true }, '', lockedHref);
      setStep('reward');
      setBackBlockedNotice(true);
    };

    window.addEventListener('popstate', handlePopState);
    return () => {
      window.removeEventListener('popstate', handlePopState);
    };
  }, [step, claimedRecord]);

  const progressMeta = useMemo(
    () => getBoothProgressMeta(step, answers.wouldBuyAtAirport),
    [step, answers.wouldBuyAtAirport],
  );

  const selectedTheme = useMemo(
    () => (answers.stickerThemeId ? getStickerThemeById(answers.stickerThemeId) : undefined),
    [answers.stickerThemeId],
  );

  const claimedTheme = useMemo(
    () => (claimedRecord ? getStickerThemeById(claimedRecord.stickerThemeId) : undefined),
    [claimedRecord],
  );

  const cooldownInfo = useMemo(
    () => getClaimCooldownState(claimedRecord),
    [claimedRecord],
  );

  const detailsValidation = useMemo(
    () => validateBoothDetails(answers.guestName, answers.internalUseConsent),
    [answers.guestName, answers.internalUseConsent],
  );

  const q1MascotMood: MascotMood = useMemo(() => {
    if (hoveredRatingMood) return hoveredRatingMood;
    const matched = BOOTH_QUESTIONS.q1.options.find(
      (opt) => opt.value === answers.firstImpressionRating,
    );
    return matched ? matched.mood : 'curious';
  }, [hoveredRatingMood, answers.firstImpressionRating]);

  const showEncouragement = () => {
    const pills = BOOTH_QUESTIONS.encouragingPills;
    const nextText = pills[encouragementIndex % pills.length];
    setEncouragementIndex((prev) => prev + 1);
    setEncouragementPill(nextText);
    if (pillTimerRef.current !== null) {
      window.clearTimeout(pillTimerRef.current);
    }
    pillTimerRef.current = window.setTimeout(() => {
      setEncouragementPill(null);
    }, 1150);
  };

  const navigateStep = (target: BoothStepId, dir: 1 | -1) => {
    const resolvedTarget = resolveBoothStepTransition(step, target, Boolean(claimedRecord));
    clearPendingTimers();
    setDirection(dir);
    setJustTappedKey(null);
    setHoveredRatingMood(null);
    setStep(resolvedTarget);
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  };

  const handleBack = () => {
    if (claimedRecord) return;
    const prev = getPreviousBoothStep(step, answers.wouldBuyAtAirport);
    navigateStep(prev, -1);
  };

  const handleSingleChoiceSelect = (
    tapKey: string,
    updater: (prev: BoothFeedbackAnswers) => BoothFeedbackAnswers,
    nextWouldBuyValue?: string,
  ) => {
    if (isAdvancingRef.current) return;
    isAdvancingRef.current = true;
    triggerSoftHaptic();
    setJustTappedKey(tapKey);
    showEncouragement();
    setAnswers((prev) => updater(prev));

    const effectiveWouldBuy =
      typeof nextWouldBuyValue === 'string'
        ? nextWouldBuyValue
        : answers.wouldBuyAtAirport;
    const nextStep = getNextBoothStep(step, effectiveWouldBuy);
    const delayMs = reducedMotion ? 120 : 390;

    advanceTimerRef.current = window.setTimeout(() => {
      isAdvancingRef.current = false;
      setDirection(1);
      setJustTappedKey(null);
      setHoveredRatingMood(null);
      setStep(nextStep);
      if (typeof window !== 'undefined') {
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
    }, delayMs);
  };

  const handleContinueFromDetails = (e: React.FormEvent) => {
    e.preventDefault();
    const check = validateBoothDetails(answers.guestName, answers.internalUseConsent);
    if (!check.valid) {
      setDetailErrors(check.errors);
      triggerSoftHaptic();
      return;
    }
    setDetailErrors({});
    triggerSoftHaptic();
    showEncouragement();
    navigateStep('sticker', 1);
  };

  const handleClaimSticker = async () => {
    if (!answers.stickerThemeId) {
      setStickerError('Tap one of the 5 sticker themes above to claim your pack!');
      triggerSoftHaptic();
      return;
    }

    const theme = getStickerThemeById(answers.stickerThemeId);
    if (!theme) return;

    setSubmitting(true);
    setStickerError('');
    triggerSoftHaptic();

    const now = new Date();
    const claimCode = generateClaimCode();
    const submittedAt = now.toISOString();
    const submittedAtLocal = now.toLocaleString(undefined, {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });

    const baseRecord: Omit<FeedbackRecord, 'sheetSyncStatus'> = {
      claimCode,
      submittedAt,
      submittedAtLocal,
      firstImpressionRating: answers.firstImpressionRating,
      firstImpressionLabel: answers.firstImpressionLabel,
      airportDrinkHabit: answers.airportDrinkHabit,
      wouldBuyAtAirport: answers.wouldBuyAtAirport,
      noBuyReason: shouldShowQ3FollowUp(answers.wouldBuyAtAirport)
        ? answers.noBuyReason
        : '',
      reasonToChoose: answers.reasonToChoose,
      maxPriceTier: answers.maxPriceTier,
      oneChangeBeforeLaunch: answers.oneChangeBeforeLaunch,
      guestName: answers.guestName.trim(),
      guestProfession:
        answers.guestProfession === 'Other' && otherProfessionNote.trim()
          ? `Other: ${otherProfessionNote.trim()}`
          : answers.guestProfession,
      guestContact: answers.guestContact.trim(),
      internalUseConsent: answers.internalUseConsent,
      stickerThemeId: theme.id,
      stickerThemeName: theme.name,
      guestType: 'New Taster',
      sourceUrl: typeof window !== 'undefined' ? window.location.href : '#/feedback',
    };

    const webhookUrl = resolveActiveWebhookUrl(
      typeof window !== 'undefined' ? window.location.hash : '',
      CONFIG.webhookUrl,
    );
    const syncStatus = await submitFeedbackToGoogleSheet(baseRecord, webhookUrl);

    const fullRecord: FeedbackRecord = {
      ...baseRecord,
      sheetSyncStatus: syncStatus,
    };
    saveStoredFeedbackRecord(fullRecord);
    saveCompletedClaimRecord(fullRecord);
    setClaimedRecord(fullRecord);
    setSubmitting(false);
    setDirection(1);
    setStep('reward');
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  };

  const handleSubmitReturningFeedback = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!claimedRecord || returningSubmitting) return;

    setReturningSubmitting(true);
    triggerSoftHaptic();

    const now = new Date();
    const submittedAt = now.toISOString();
    const submittedAtLocal = now.toLocaleString(undefined, {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });

    const ratingMatch = BOOTH_QUESTIONS.q1.options.find((o) => o.value === returningRating);

    const baseRecord: Omit<FeedbackRecord, 'sheetSyncStatus'> = {
      claimCode: `RET-${generateClaimCode().replace('CIT-', '')}`,
      submittedAt,
      submittedAtLocal,
      firstImpressionRating: returningRating,
      firstImpressionLabel: ratingMatch?.label ?? `${returningRating} — Returning visit`,
      airportDrinkHabit: '',
      wouldBuyAtAirport: '',
      noBuyReason: '',
      reasonToChoose: '',
      maxPriceTier: '',
      oneChangeBeforeLaunch: returningNote.trim() || 'Returning customer check-in',
      guestName: claimedRecord.guestName,
      guestProfession: claimedRecord.guestProfession ?? '',
      guestContact: claimedRecord.guestContact ?? '',
      internalUseConsent: true,
      stickerThemeId: claimedRecord.stickerThemeId,
      stickerThemeName: 'Returning Customer (No Extra Sticker)',
      guestType: 'Returning Customer',
      sourceUrl: typeof window !== 'undefined' ? window.location.href : '#/feedback',
    };

    const webhookUrl = resolveActiveWebhookUrl(
      typeof window !== 'undefined' ? window.location.hash : '',
      CONFIG.webhookUrl,
    );
    const syncStatus = await submitFeedbackToGoogleSheet(baseRecord, webhookUrl);
    saveStoredFeedbackRecord({ ...baseRecord, sheetSyncStatus: syncStatus });
    setReturningSyncStatus(syncStatus);
    setReturningSubmitting(false);
    setReturningMode('sent');
    setReturningNote('');
  };

  const handleNavigateHome = () => {
    allowExternalLeaveRef.current = true;
    onNavigate('home');
  };

  const cardVariants = {
    enter: (dir: 1 | -1) => ({
      opacity: 0,
      x: reducedMotion ? 0 : dir >= 0 ? 44 : -44,
      scale: reducedMotion ? 1 : 0.985,
    }),
    center: {
      opacity: 1,
      x: 0,
      scale: 1,
    },
    exit: (dir: 1 | -1) => ({
      opacity: 0,
      x: reducedMotion ? 0 : dir >= 0 ? -44 : 44,
      scale: reducedMotion ? 1 : 0.985,
    }),
  };

  const showProgressHeader = step !== 'welcome' && step !== 'reward';

  return (
    <div
      data-testid="citraaha-booth-feedback"
      className="min-h-screen bg-[#FFFBF2] text-[#231F1A] relative overflow-x-clip flex flex-col selection:bg-[#FF7A00]/20 selection:text-[#231F1A]"
      style={{ fontFamily: "'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif" }}
    >
      {/* Subtle sunlit citrus glow accents (scoped cleanly to this page) */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 overflow-hidden z-0"
      >
        <div className="absolute -top-24 -right-20 w-72 h-72 rounded-full bg-[#FFB020]/16 blur-3xl" />
        <div className="absolute top-1/3 -left-24 w-64 h-64 rounded-full bg-[#FF7A00]/10 blur-3xl" />
        <div className="absolute -bottom-24 right-8 w-72 h-72 rounded-full bg-[#2E9B4B]/10 blur-3xl" />
      </div>

      {/* Compact Sticky Top Bar */}
      <header className="sticky top-0 z-40 px-4 pt-3 pb-2 bg-[#FFFBF2]/92 backdrop-blur-md border-b border-[#231F1A]/6">
        <div
          className={`max-w-lg mx-auto min-h-[52px] flex items-center gap-3 ${
            showProgressHeader ? 'justify-between' : 'justify-center'
          }`}
        >
          {showProgressHeader ? (
            <>
              <button
                type="button"
                onClick={handleBack}
                aria-label="Go back to previous question"
                className="min-w-[44px] min-h-[44px] rounded-2xl bg-white border border-[#231F1A]/10 shadow-xs flex items-center justify-center text-[#231F1A] hover:border-[#FF7A00] hover:text-[#FF7A00] active:scale-95 transition-all cursor-pointer shrink-0 focus-visible:outline-2 focus-visible:outline-[#FF7A00]"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              {/* Animated Orange Juice Glass + Linear Fill Bar + Step Pill */}
              <div className="flex-1 flex items-center gap-2.5 min-w-0">
                <OrangeJuiceGlassProgress fillRatio={progressMeta.fillRatio} />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="text-[11px] font-bold tracking-wide uppercase text-[#231F1A]/65">
                      Citraaha Taste Test
                    </span>
                    <span
                      data-testid="booth-step-pill"
                      className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-[#FFF0D6] border border-[#FFB020]/50 text-[11px] font-bold text-[#B84E00] shrink-0"
                    >
                      {progressMeta.stepPill}
                    </span>
                  </div>
                  <div className="h-2 rounded-full bg-[#231F1A]/8 overflow-hidden">
                    <motion.div
                      className="h-full rounded-full bg-gradient-to-r from-[#FF7A00] via-[#FFB020] to-[#2E9B4B]"
                      animate={{ width: `${Math.round(progressMeta.fillRatio * 100)}%` }}
                      transition={{ type: 'spring', stiffness: 150, damping: 22 }}
                    />
                  </div>
                </div>
              </div>
            </>
          ) : (
            <a
              href="#/"
              onClick={(e) => {
                e.preventDefault();
                handleNavigateHome();
              }}
              aria-label="Citraaha home"
              className="inline-flex items-center gap-2 whitespace-nowrap shrink-0"
            >
              <CitraahaIconSvg size={24} />
              <CitraahaWordmark size="sm" color="orange" />
            </a>
          )}
        </div>
      </header>

      {/* Rotating Encouraging Micro-Pill Toast */}
      <div
        aria-live="polite"
        className="pointer-events-none fixed top-[74px] inset-x-0 z-50 flex justify-center px-4"
      >
        <AnimatePresence>
          {encouragementPill && step !== 'welcome' && step !== 'reward' && (
            <motion.div
              key={`${encouragementPill}-${encouragementIndex}`}
              initial={{ opacity: 0, y: -10, scale: 0.85 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.9 }}
              transition={{ duration: 0.22 }}
              className="px-3.5 py-1 rounded-full bg-[#2E9B4B] text-white text-xs font-bold shadow-md inline-flex items-center gap-1.5"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#FFB020]" />
              <span>{encouragementPill}</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Main Single-Card Interactive Stage */}
      <main className="relative z-10 flex-1 w-full max-w-lg mx-auto px-4 pt-4 pb-10 flex flex-col justify-center">
        <AnimatePresence mode="wait" custom={direction}>
          {/* ==================== SCREEN 0: WELCOME CARD ==================== */}
          {step === 'welcome' && (
            <motion.section
              key="welcome"
              custom={direction}
              variants={cardVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              aria-labelledby="booth-welcome-heading"
              className="relative rounded-[32px] bg-white border-2 border-[#FFE3B3] shadow-[0_14px_36px_rgba(255,122,0,0.12)] px-6 py-8 sm:px-8 sm:py-10 text-center overflow-hidden"
            >
              {/* Floating tiny inline citrus slices & leaves positioned clear of text & CTA */}
              <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
                <svg
                  className="absolute top-24 left-5 opacity-55"
                  width="24"
                  height="24"
                  viewBox="0 0 28 28"
                  fill="none"
                >
                  <circle cx="14" cy="14" r="11" fill="#FFF1D6" stroke="#FFB020" strokeWidth="2.2" />
                  <path d="M14 5V23M5 14H23M7.8 7.8L20.2 20.2M20.2 7.8L7.8 20.2" stroke="#FF7A00" strokeWidth="1.4" />
                </svg>
                <svg
                  className="absolute top-24 right-5 opacity-60"
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                >
                  <path d="M4 19C4 9 10 4 20 4C20 14 15 19 4 19Z" fill="#2E9B4B" fillOpacity="0.32" stroke="#2E9B4B" strokeWidth="2" />
                </svg>
                <svg
                  className="absolute top-44 right-7 opacity-45"
                  width="22"
                  height="14"
                  viewBox="0 0 24 16"
                  fill="none"
                >
                  <path d="M2 2C2 9 6.5 14 12 14C17.5 14 22 9 22 2H2Z" fill="#FFB020" />
                </svg>
              </div>

              <div className="relative z-10 flex flex-col items-center">
                <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#FFF3D6] border border-[#FFB020]/50 text-[#B84E00] text-xs font-bold mb-4">
                  <Gift className="w-3.5 h-3.5 text-[#FF7A00]" />
                  <span>Live Tasting Booth · Free Sticker Pack</span>
                </div>

                <OrangeMascot mood="waving" size={136} className="mb-3" />

                <h1
                  id="booth-welcome-heading"
                  className={`${DISPLAY_FONT_CLASS} font-bold text-[1.8rem] sm:text-[2.15rem] leading-[1.12] tracking-tight text-[#231F1A]`}
                >
                  <span className="block">
                    Tried <span className="text-[#FF7A00]">Citraaha:</span>?
                  </span>
                  <span className="block whitespace-nowrap text-[clamp(1.22rem,5.2vw,1.9rem)] mt-1">
                    Grab a free sticker pack!
                  </span>
                </h1>

                <p className="mt-3.5 text-[15px] sm:text-base text-[#231F1A]/75 leading-relaxed max-w-sm">
                  {BOOTH_QUESTIONS.welcome.subtext}
                </p>

                {/* Primary Bouncy CTA Button */}
                <motion.button
                  type="button"
                  whileHover={reducedMotion ? undefined : { scale: 1.02 }}
                  whileTap={reducedMotion ? undefined : { scale: 0.96 }}
                  onClick={() => {
                    triggerSoftHaptic();
                    navigateStep('q1', 1);
                  }}
                  className={`${DISPLAY_FONT_CLASS} mt-7 w-full min-h-[60px] px-6 py-4 rounded-2xl bg-[#FF7A00] hover:bg-[#E86D00] text-white font-bold text-lg sm:text-xl shadow-[0_6px_0_0_#C95B00,0_14px_24px_rgba(255,122,0,0.28)] active:translate-y-[2px] active:shadow-[0_3px_0_0_#C95B00] transition-all inline-flex items-center justify-center gap-2 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF7A00]`}
                >
                  <span>{BOOTH_QUESTIONS.welcome.cta}</span>
                </motion.button>

                <p className="mt-4 text-xs font-semibold text-[#2E9B4B] inline-flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 shrink-0" />
                  <span>100% private · Zero spam · Instant counter pass</span>
                </p>
              </div>
            </motion.section>
          )}

          {/* ==================== SCREEN 1: Q1 FIRST IMPRESSION (MOOD MASCOT) ==================== */}
          {step === 'q1' && (
            <motion.section
              key="q1"
              custom={direction}
              variants={cardVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
              aria-labelledby="q1-heading"
              className="rounded-[30px] bg-white border-2 border-[#FFE3B3] shadow-[0_12px_32px_rgba(35,31,26,0.07)] p-5 sm:p-7"
            >
              <div className="flex flex-col items-center text-center mb-5">
                <OrangeMascot mood={q1MascotMood} size={104} className="mb-2" />
                <h1
                  id="q1-heading"
                  className={`${DISPLAY_FONT_CLASS} font-bold text-2xl sm:text-[1.65rem] leading-tight text-[#231F1A]`}
                >
                  {BOOTH_QUESTIONS.q1.prompt}
                </h1>
                <p className="mt-1 text-xs font-semibold text-[#231F1A]/55">
                  Tap one — watch our Valencia mascot react!
                </p>
              </div>

              <div className="space-y-2.5" role="radiogroup" aria-labelledby="q1-heading">
                {BOOTH_QUESTIONS.q1.options.map((opt) => {
                  const isSelected = answers.firstImpressionRating === opt.value;
                  const tapKey = `q1-${opt.value}`;
                  const bursting = justTappedKey === tapKey;

                  return (
                    <motion.button
                      key={opt.value}
                      type="button"
                      role="radio"
                      aria-checked={isSelected}
                      whileTap={reducedMotion ? undefined : { scale: 0.96 }}
                      onMouseEnter={() => setHoveredRatingMood(opt.mood)}
                      onMouseLeave={() => setHoveredRatingMood(null)}
                      onFocus={() => setHoveredRatingMood(opt.mood)}
                      onBlur={() => setHoveredRatingMood(null)}
                      onClick={() => {
                        setHoveredRatingMood(opt.mood);
                        handleSingleChoiceSelect(tapKey, (prev) => ({
                          ...prev,
                          firstImpressionRating: opt.value,
                          firstImpressionLabel: opt.label,
                        }));
                      }}
                      className={`relative w-full min-h-[60px] px-4 py-3.5 rounded-2xl border-2 text-left flex items-center justify-between gap-3 transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-[#FF7A00] ${
                        isSelected
                          ? 'bg-[#FFF3E0] border-[#FF7A00] ring-4 ring-[#FF7A00]/20 shadow-[0_4px_14px_rgba(255,122,0,0.22)]'
                          : 'bg-[#FFFDF9] border-[#231F1A]/10 hover:border-[#FFB020] shadow-[0_3px_0_0_rgba(35,31,26,0.06)]'
                      }`}
                    >
                      <span className="flex items-center gap-3 min-w-0">
                        <span
                          className={`w-10 h-10 rounded-xl font-bold text-base flex items-center justify-center shrink-0 transition-colors ${DISPLAY_FONT_CLASS} ${
                            isSelected
                              ? 'bg-[#FF7A00] text-white'
                              : 'bg-[#FFF1D6] text-[#C95B00]'
                          }`}
                        >
                          {opt.value}
                        </span>
                        <span className="font-bold text-[15px] sm:text-base text-[#231F1A] leading-snug">
                          {opt.label}
                        </span>
                      </span>

                      <span
                        className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 transition-all ${
                          isSelected
                            ? 'bg-[#2E9B4B] text-white scale-100'
                            : 'border-2 border-[#231F1A]/15 scale-90'
                        }`}
                      >
                        {isSelected && <Check className="w-4 h-4 stroke-[3]" />}
                      </span>

                      {bursting && <CitrusSparkleBurst />}
                    </motion.button>
                  );
                })}
              </div>
            </motion.section>
          )}

          {/* ==================== SCREEN 2: Q2 AIRPORT DRINK HABIT ==================== */}
          {step === 'q2' && (
            <motion.section
              key="q2"
              custom={direction}
              variants={cardVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
              aria-labelledby="q2-heading"
              className="rounded-[30px] bg-white border-2 border-[#FFE3B3] shadow-[0_12px_32px_rgba(35,31,26,0.07)] p-5 sm:p-7"
            >
              <div className="flex items-center gap-3 mb-5">
                <OrangeMascot mood="curious" size={68} className="shrink-0" />
                <h1
                  id="q2-heading"
                  className={`${DISPLAY_FONT_CLASS} font-bold text-[1.35rem] sm:text-[1.5rem] leading-snug text-[#231F1A]`}
                >
                  {BOOTH_QUESTIONS.q2.prompt}
                </h1>
              </div>

              <div className="space-y-2.5" role="radiogroup" aria-labelledby="q2-heading">
                {BOOTH_QUESTIONS.q2.options.map((opt) => {
                  const isSelected = answers.airportDrinkHabit === opt.value;
                  const tapKey = `q2-${opt.value}`;
                  const bursting = justTappedKey === tapKey;

                  return (
                    <motion.button
                      key={opt.value}
                      type="button"
                      role="radio"
                      aria-checked={isSelected}
                      whileTap={reducedMotion ? undefined : { scale: 0.96 }}
                      onClick={() =>
                        handleSingleChoiceSelect(tapKey, (prev) => ({
                          ...prev,
                          airportDrinkHabit: opt.value,
                        }))
                      }
                      className={`relative w-full min-h-[60px] px-3.5 py-3 rounded-2xl border-2 text-left flex items-center justify-between gap-3 transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-[#FF7A00] ${
                        isSelected
                          ? 'bg-[#FFF3E0] border-[#FF7A00] ring-4 ring-[#FF7A00]/20 shadow-[0_4px_14px_rgba(255,122,0,0.22)]'
                          : 'bg-[#FFFDF9] border-[#231F1A]/10 hover:border-[#FFB020] shadow-[0_3px_0_0_rgba(35,31,26,0.06)]'
                      }`}
                    >
                      <span className="flex items-center gap-3 min-w-0">
                        <BoothOptionIcon icon={opt.icon} active={isSelected} />
                        <span className="font-semibold text-[15px] text-[#231F1A] leading-snug">
                          {opt.value}
                        </span>
                      </span>

                      <span
                        className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 transition-all ${
                          isSelected
                            ? 'bg-[#2E9B4B] text-white scale-100'
                            : 'border-2 border-[#231F1A]/15 scale-90'
                        }`}
                      >
                        {isSelected && <Check className="w-4 h-4 stroke-[3]" />}
                      </span>

                      {bursting && <CitrusSparkleBurst />}
                    </motion.button>
                  );
                })}
              </div>
            </motion.section>
          )}

          {/* ==================== SCREEN 3: Q3 WOULD YOU BUY? (BRANCH TRIGGER) ==================== */}
          {step === 'q3' && (
            <motion.section
              key="q3"
              custom={direction}
              variants={cardVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
              aria-labelledby="q3-heading"
              className="rounded-[30px] bg-white border-2 border-[#FFE3B3] shadow-[0_12px_32px_rgba(35,31,26,0.07)] p-5 sm:p-7"
            >
              <div className="flex items-center gap-3 mb-5">
                <OrangeMascot mood="happy" size={70} className="shrink-0" />
                <h1
                  id="q3-heading"
                  className={`${DISPLAY_FONT_CLASS} font-bold text-[1.4rem] sm:text-[1.55rem] leading-snug text-[#231F1A]`}
                >
                  {BOOTH_QUESTIONS.q3.prompt}
                </h1>
              </div>

              <div className="space-y-3" role="radiogroup" aria-labelledby="q3-heading">
                {BOOTH_QUESTIONS.q3.options.map((opt) => {
                  const isSelected = answers.wouldBuyAtAirport === opt.value;
                  const tapKey = `q3-${opt.value}`;
                  const bursting = justTappedKey === tapKey;

                  return (
                    <motion.button
                      key={opt.value}
                      type="button"
                      role="radio"
                      aria-checked={isSelected}
                      whileTap={reducedMotion ? undefined : { scale: 0.96 }}
                      onClick={() =>
                        handleSingleChoiceSelect(
                          tapKey,
                          (prev) => ({
                            ...prev,
                            wouldBuyAtAirport: opt.value,
                            noBuyReason: shouldShowQ3FollowUp(opt.value)
                              ? prev.noBuyReason
                              : '',
                          }),
                          opt.value,
                        )
                      }
                      className={`relative w-full min-h-[64px] px-4 py-3.5 rounded-2xl border-2 text-left flex items-center justify-between gap-3 transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-[#FF7A00] ${
                        isSelected
                          ? 'bg-[#FFF3E0] border-[#FF7A00] ring-4 ring-[#FF7A00]/20 shadow-[0_4px_14px_rgba(255,122,0,0.22)]'
                          : 'bg-[#FFFDF9] border-[#231F1A]/10 hover:border-[#FFB020] shadow-[0_3px_0_0_rgba(35,31,26,0.06)]'
                      }`}
                    >
                      <span className="flex items-center gap-3.5 min-w-0">
                        <BoothOptionIcon icon={opt.icon} active={isSelected} />
                        <span className="font-bold text-base text-[#231F1A] leading-snug">
                          {opt.value}
                        </span>
                      </span>

                      <span
                        className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 transition-all ${
                          isSelected
                            ? 'bg-[#2E9B4B] text-white scale-100'
                            : 'border-2 border-[#231F1A]/15 scale-90'
                        }`}
                      >
                        {isSelected && <Check className="w-4 h-4 stroke-[3]" />}
                      </span>

                      {bursting && <CitrusSparkleBurst />}
                    </motion.button>
                  );
                })}
              </div>
            </motion.section>
          )}

          {/* ==================== SCREEN 3b: Q3 CONDITIONAL FOLLOW-UP ==================== */}
          {step === 'q3b' && (
            <motion.section
              key="q3b"
              custom={direction}
              variants={cardVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
              aria-labelledby="q3b-heading"
              className="rounded-[30px] bg-white border-2 border-[#FFE3B3] shadow-[0_12px_32px_rgba(35,31,26,0.07)] p-5 sm:p-7"
            >
              <div className="flex items-center gap-3 mb-5">
                <OrangeMascot mood="unsure" size={68} className="shrink-0" />
                <div>
                  <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-[#B84E00] mb-0.5">
                    Quick follow-up
                  </span>
                  <h1
                    id="q3b-heading"
                    className={`${DISPLAY_FONT_CLASS} font-bold text-2xl sm:text-[1.65rem] leading-tight text-[#231F1A]`}
                  >
                    {BOOTH_QUESTIONS.q3b.prompt}
                  </h1>
                </div>
              </div>

              <div className="space-y-2.5" role="radiogroup" aria-labelledby="q3b-heading">
                {BOOTH_QUESTIONS.q3b.options.map((opt) => {
                  const isSelected = answers.noBuyReason === opt.value;
                  const tapKey = `q3b-${opt.value}`;
                  const bursting = justTappedKey === tapKey;

                  return (
                    <motion.button
                      key={opt.value}
                      type="button"
                      role="radio"
                      aria-checked={isSelected}
                      whileTap={reducedMotion ? undefined : { scale: 0.96 }}
                      onClick={() =>
                        handleSingleChoiceSelect(tapKey, (prev) => ({
                          ...prev,
                          noBuyReason: opt.value,
                        }))
                      }
                      className={`relative w-full min-h-[60px] px-3.5 py-3 rounded-2xl border-2 text-left flex items-center justify-between gap-3 transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-[#FF7A00] ${
                        isSelected
                          ? 'bg-[#FFF3E0] border-[#FF7A00] ring-4 ring-[#FF7A00]/20 shadow-[0_4px_14px_rgba(255,122,0,0.22)]'
                          : 'bg-[#FFFDF9] border-[#231F1A]/10 hover:border-[#FFB020] shadow-[0_3px_0_0_rgba(35,31,26,0.06)]'
                      }`}
                    >
                      <span className="flex items-center gap-3 min-w-0">
                        <BoothOptionIcon icon={opt.icon} active={isSelected} />
                        <span className="font-semibold text-[15px] text-[#231F1A] leading-snug">
                          {opt.value}
                        </span>
                      </span>

                      <span
                        className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 transition-all ${
                          isSelected
                            ? 'bg-[#2E9B4B] text-white scale-100'
                            : 'border-2 border-[#231F1A]/15 scale-90'
                        }`}
                      >
                        {isSelected && <Check className="w-4 h-4 stroke-[3]" />}
                      </span>

                      {bursting && <CitrusSparkleBurst />}
                    </motion.button>
                  );
                })}
              </div>
            </motion.section>
          )}

          {/* ==================== SCREEN 4: Q4 REASON TO CHOOSE CITRAAHA ==================== */}
          {step === 'q4' && (
            <motion.section
              key="q4"
              custom={direction}
              variants={cardVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
              aria-labelledby="q4-heading"
              className="rounded-[30px] bg-white border-2 border-[#FFE3B3] shadow-[0_12px_32px_rgba(35,31,26,0.07)] p-5 sm:p-7"
            >
              <div className="flex items-center gap-3 mb-5">
                <OrangeMascot mood="happy" size={68} className="shrink-0" />
                <h1
                  id="q4-heading"
                  className={`${DISPLAY_FONT_CLASS} font-bold text-[1.35rem] sm:text-[1.5rem] leading-snug text-[#231F1A]`}
                >
                  {BOOTH_QUESTIONS.q4.prompt}
                </h1>
              </div>

              <div className="space-y-2.5" role="radiogroup" aria-labelledby="q4-heading">
                {BOOTH_QUESTIONS.q4.options.map((opt) => {
                  const isSelected = answers.reasonToChoose === opt.value;
                  const tapKey = `q4-${opt.value}`;
                  const bursting = justTappedKey === tapKey;

                  return (
                    <motion.button
                      key={opt.value}
                      type="button"
                      role="radio"
                      aria-checked={isSelected}
                      whileTap={reducedMotion ? undefined : { scale: 0.96 }}
                      onClick={() =>
                        handleSingleChoiceSelect(tapKey, (prev) => ({
                          ...prev,
                          reasonToChoose: opt.value,
                        }))
                      }
                      className={`relative w-full min-h-[60px] px-3.5 py-3 rounded-2xl border-2 text-left flex items-center justify-between gap-3 transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-[#FF7A00] ${
                        isSelected
                          ? 'bg-[#FFF3E0] border-[#FF7A00] ring-4 ring-[#FF7A00]/20 shadow-[0_4px_14px_rgba(255,122,0,0.22)]'
                          : 'bg-[#FFFDF9] border-[#231F1A]/10 hover:border-[#FFB020] shadow-[0_3px_0_0_rgba(35,31,26,0.06)]'
                      }`}
                    >
                      <span className="flex items-center gap-3 min-w-0">
                        <BoothOptionIcon icon={opt.icon} active={isSelected} />
                        <span className="font-semibold text-[15px] text-[#231F1A] leading-snug">
                          {opt.value}
                        </span>
                      </span>

                      <span
                        className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 transition-all ${
                          isSelected
                            ? 'bg-[#2E9B4B] text-white scale-100'
                            : 'border-2 border-[#231F1A]/15 scale-90'
                        }`}
                      >
                        {isSelected && <Check className="w-4 h-4 stroke-[3]" />}
                      </span>

                      {bursting && <CitrusSparkleBurst />}
                    </motion.button>
                  );
                })}
              </div>
            </motion.section>
          )}

          {/* ==================== SCREEN 5: Q5 AIRPORT PRICE TIERS (FROM CONFIG) ==================== */}
          {step === 'q5' && (
            <motion.section
              key="q5"
              custom={direction}
              variants={cardVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
              aria-labelledby="q5-heading"
              className="rounded-[30px] bg-white border-2 border-[#FFE3B3] shadow-[0_12px_32px_rgba(35,31,26,0.07)] p-5 sm:p-7"
            >
              <div className="flex items-center gap-3 mb-5">
                <OrangeMascot mood="curious" size={68} className="shrink-0" />
                <div>
                  <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-[#2E9B4B] mb-0.5">
                    300 ml Fresh Juice + Fiber Nut Box
                  </span>
                  <h1
                    id="q5-heading"
                    className={`${DISPLAY_FONT_CLASS} font-bold text-[1.35rem] sm:text-[1.5rem] leading-snug text-[#231F1A]`}
                  >
                    {BOOTH_QUESTIONS.q5.prompt}
                  </h1>
                </div>
              </div>

              <div className="space-y-3" role="radiogroup" aria-labelledby="q5-heading">
                {CONFIG.priceTiers.map((rawTier, idx) => {
                  const displayTier = formatConfiguredPriceTier(rawTier, CONFIG.currencySymbol);
                  const isSelected = answers.maxPriceTier === displayTier;
                  const tapKey = `q5-${idx}`;
                  const bursting = justTappedKey === tapKey;

                  return (
                    <motion.button
                      key={rawTier}
                      type="button"
                      role="radio"
                      aria-checked={isSelected}
                      whileTap={reducedMotion ? undefined : { scale: 0.96 }}
                      onClick={() =>
                        handleSingleChoiceSelect(tapKey, (prev) => ({
                          ...prev,
                          maxPriceTier: displayTier,
                        }))
                      }
                      className={`relative w-full min-h-[64px] px-4 py-3.5 rounded-2xl border-2 text-left flex items-center justify-between gap-3 transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-[#FF7A00] ${
                        isSelected
                          ? 'bg-[#FFF3E0] border-[#FF7A00] ring-4 ring-[#FF7A00]/20 shadow-[0_4px_14px_rgba(255,122,0,0.22)]'
                          : 'bg-[#FFFDF9] border-[#231F1A]/10 hover:border-[#FFB020] shadow-[0_3px_0_0_rgba(35,31,26,0.06)]'
                      }`}
                    >
                      <span className="flex items-center gap-3.5 min-w-0">
                        <span
                          className={`min-w-[44px] h-10 px-2 rounded-xl text-xs font-bold flex items-center justify-center shrink-0 transition-colors ${
                            isSelected
                              ? 'bg-[#FF7A00] text-white'
                              : 'bg-[#FFF1D6] text-[#B84E00]'
                          }`}
                        >
                          {CONFIG.currencySymbol === '[CURRENCY]'
                            ? `T${idx + 1}`
                            : CONFIG.currencySymbol}
                        </span>
                        <span className="font-bold text-base text-[#231F1A] leading-snug">
                          {displayTier}
                        </span>
                      </span>

                      <span
                        className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 transition-all ${
                          isSelected
                            ? 'bg-[#2E9B4B] text-white scale-100'
                            : 'border-2 border-[#231F1A]/15 scale-90'
                        }`}
                      >
                        {isSelected && <Check className="w-4 h-4 stroke-[3]" />}
                      </span>

                      {bursting && <CitrusSparkleBurst />}
                    </motion.button>
                  );
                })}
              </div>
            </motion.section>
          )}

          {/* ==================== SCREEN 6: Q6 ONE CHANGE BEFORE LAUNCH ==================== */}
          {step === 'q6' && (
            <motion.section
              key="q6"
              custom={direction}
              variants={cardVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
              aria-labelledby="q6-heading"
              className="rounded-[30px] bg-white border-2 border-[#FFE3B3] shadow-[0_12px_32px_rgba(35,31,26,0.07)] p-5 sm:p-7"
            >
              <div className="flex items-center gap-3 mb-5">
                <OrangeMascot mood="ecstatic" size={68} className="shrink-0" />
                <h1
                  id="q6-heading"
                  className={`${DISPLAY_FONT_CLASS} font-bold text-[1.35rem] sm:text-[1.5rem] leading-snug text-[#231F1A]`}
                >
                  {BOOTH_QUESTIONS.q6.prompt}
                </h1>
              </div>

              <div className="space-y-2.5" role="radiogroup" aria-labelledby="q6-heading">
                {BOOTH_QUESTIONS.q6.options.map((opt) => {
                  const isSelected = answers.oneChangeBeforeLaunch === opt.value;
                  const tapKey = `q6-${opt.value}`;
                  const bursting = justTappedKey === tapKey;

                  return (
                    <motion.button
                      key={opt.value}
                      type="button"
                      role="radio"
                      aria-checked={isSelected}
                      whileTap={reducedMotion ? undefined : { scale: 0.96 }}
                      onClick={() =>
                        handleSingleChoiceSelect(tapKey, (prev) => ({
                          ...prev,
                          oneChangeBeforeLaunch: opt.value,
                        }))
                      }
                      className={`relative w-full min-h-[60px] px-3.5 py-3 rounded-2xl border-2 text-left flex items-center justify-between gap-3 transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-[#FF7A00] ${
                        isSelected
                          ? 'bg-[#FFF3E0] border-[#FF7A00] ring-4 ring-[#FF7A00]/20 shadow-[0_4px_14px_rgba(255,122,0,0.22)]'
                          : 'bg-[#FFFDF9] border-[#231F1A]/10 hover:border-[#FFB020] shadow-[0_3px_0_0_rgba(35,31,26,0.06)]'
                      }`}
                    >
                      <span className="flex items-center gap-3 min-w-0">
                        <BoothOptionIcon icon={opt.icon} active={isSelected} />
                        <span className="font-semibold text-[15px] text-[#231F1A] leading-snug">
                          {opt.value}
                        </span>
                      </span>

                      <span
                        className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 transition-all ${
                          isSelected
                            ? 'bg-[#2E9B4B] text-white scale-100'
                            : 'border-2 border-[#231F1A]/15 scale-90'
                        }`}
                      >
                        {isSelected && <Check className="w-4 h-4 stroke-[3]" />}
                      </span>

                      {bursting && <CitrusSparkleBurst />}
                    </motion.button>
                  );
                })}
              </div>
            </motion.section>
          )}

          {/* ==================== SCREEN 7: DETAILS & PRIVACY PROMISE ==================== */}
          {step === 'details' && (
            <motion.section
              key="details"
              custom={direction}
              variants={cardVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
              aria-labelledby="details-heading"
              className="rounded-[30px] bg-white border-2 border-[#FFE3B3] shadow-[0_12px_32px_rgba(35,31,26,0.07)] p-5 sm:p-7"
            >
              <form onSubmit={handleContinueFromDetails} noValidate className="space-y-5">
                <div className="flex flex-col items-center text-center">
                  <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#EEF9F1] border border-[#2E9B4B]/30 text-[#1F7636] text-xs font-bold mb-2">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>{BOOTH_QUESTIONS.details.helperPill}</span>
                  </span>
                  <OrangeMascot mood="happy" size={76} className="mb-1.5" />
                  <h1
                    id="details-heading"
                    className={`${DISPLAY_FONT_CLASS} font-bold text-2xl sm:text-[1.65rem] leading-tight text-[#231F1A]`}
                  >
                    Who should we make the pass for?
                  </h1>
                </div>

                {/* Required Name Input */}
                <div className="space-y-1.5">
                  <label
                    htmlFor="booth-guest-name"
                    className="block text-sm font-bold text-[#231F1A]"
                  >
                    {BOOTH_QUESTIONS.details.nameLabel}{' '}
                    <span className="text-[#FF7A00]" aria-hidden="true">
                      *
                    </span>
                  </label>
                  <input
                    id="booth-guest-name"
                    type="text"
                    required
                    autoComplete="name"
                    value={answers.guestName}
                    onChange={(e) => {
                      setAnswers((prev) => ({ ...prev, guestName: e.target.value }));
                      if (detailErrors.guestName) {
                        setDetailErrors((prev) => ({ ...prev, guestName: undefined }));
                      }
                    }}
                    placeholder={BOOTH_QUESTIONS.details.namePlaceholder}
                    className={`w-full min-h-[54px] px-4 py-3 rounded-2xl bg-[#FFFDF9] border-2 text-base font-medium text-[#231F1A] placeholder:text-[#231F1A]/40 focus:outline-none focus:border-[#FF7A00] focus:ring-4 focus:ring-[#FF7A00]/15 transition-all ${
                      detailErrors.guestName ? 'border-[#D9383A]' : 'border-[#231F1A]/12'
                    }`}
                  />
                  {detailErrors.guestName && (
                    <p role="alert" className="text-xs font-bold text-[#C62828]">
                      {detailErrors.guestName}
                    </p>
                  )}
                </div>

                {/* Easy 1-Tap Profession Selector (for Pricing Insights) */}
                <fieldset className="space-y-2">
                  <legend className="block text-sm font-bold text-[#231F1A]">
                    {BOOTH_QUESTIONS.details.professionLabel}{' '}
                    <span className="text-xs font-semibold text-[#231F1A]/50">(1-tap · Optional)</span>
                  </legend>
                  <div className="grid grid-cols-2 gap-2">
                    {BOOTH_QUESTIONS.details.professionOptions.map((option) => {
                      const active = answers.guestProfession === option;
                      return (
                        <button
                          key={option}
                          type="button"
                          aria-pressed={active}
                          onClick={() => {
                            triggerSoftHaptic();
                            setAnswers((prev) => ({
                              ...prev,
                              guestProfession: prev.guestProfession === option ? '' : option,
                            }));
                          }}
                          className={`min-h-[46px] px-3 py-2.5 rounded-2xl border-2 text-xs sm:text-sm font-bold text-left flex items-center justify-between gap-2 transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-[#FF7A00] ${
                            active
                              ? 'bg-[#FFF3E0] border-[#FF7A00] text-[#B84E00] shadow-xs'
                              : 'bg-[#FFFDF9] border-[#231F1A]/12 text-[#231F1A] hover:border-[#FFB020]'
                          }`}
                        >
                          <span className="leading-tight">{option}</span>
                          {active && (
                            <span className="w-5 h-5 rounded-full bg-[#FF7A00] text-white flex items-center justify-center shrink-0">
                              <Check className="w-3 h-3 stroke-[3]" />
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                  {answers.guestProfession === 'Other' && (
                    <input
                      type="text"
                      value={otherProfessionNote}
                      onChange={(e) => setOtherProfessionNote(e.target.value)}
                      placeholder="Your profession (optional)"
                      aria-label="Your profession"
                      className="w-full min-h-[46px] px-4 py-2.5 rounded-2xl bg-[#FFFDF9] border-2 border-[#FF7A00]/50 text-sm font-medium text-[#231F1A] placeholder:text-[#231F1A]/40 focus:outline-none focus:border-[#FF7A00] transition-all"
                    />
                  )}
                </fieldset>

                {/* Optional Contact Input */}
                <div className="space-y-1.5">
                  <label
                    htmlFor="booth-guest-contact"
                    className="block text-sm font-bold text-[#231F1A]"
                  >
                    {BOOTH_QUESTIONS.details.contactLabel}{' '}
                    <span className="text-xs font-semibold text-[#231F1A]/50">(Optional)</span>
                  </label>
                  <input
                    id="booth-guest-contact"
                    type="text"
                    value={answers.guestContact}
                    onChange={(e) =>
                      setAnswers((prev) => ({ ...prev, guestContact: e.target.value }))
                    }
                    placeholder="Phone, WhatsApp, or email"
                    className="w-full min-h-[54px] px-4 py-3 rounded-2xl bg-[#FFFDF9] border-2 border-[#231F1A]/12 text-base font-medium text-[#231F1A] placeholder:text-[#231F1A]/40 focus:outline-none focus:border-[#FF7A00] focus:ring-4 focus:ring-[#FF7A00]/15 transition-all"
                  />
                  <p className="text-xs text-[#231F1A]/65 leading-relaxed">
                    {BOOTH_QUESTIONS.details.contactHelper}
                  </p>
                </div>

                {/* Required Consent Checkbox in Warm Tinted Box */}
                <div
                  className={`rounded-2xl p-4 bg-[#FFF7E6] border-2 space-y-2.5 transition-colors ${
                    detailErrors.internalUseConsent
                      ? 'border-[#D9383A]'
                      : answers.internalUseConsent
                        ? 'border-[#2E9B4B]/60 bg-[#F2FBF4]'
                        : 'border-[#FFD996]'
                  }`}
                >
                  <label className="flex items-start gap-3 cursor-pointer min-h-[44px]">
                    <input
                      id="booth-consent-checkbox"
                      type="checkbox"
                      checked={answers.internalUseConsent}
                      onChange={(e) => {
                        setAnswers((prev) => ({
                          ...prev,
                          internalUseConsent: e.target.checked,
                        }));
                        if (detailErrors.internalUseConsent) {
                          setDetailErrors((prev) => ({
                            ...prev,
                            internalUseConsent: undefined,
                          }));
                        }
                      }}
                      className="mt-1 w-5 h-5 rounded accent-[#2E9B4B] shrink-0 cursor-pointer"
                    />
                    <span className="text-sm font-bold text-[#231F1A] leading-snug">
                      I agree to let Citraaha use my details and feedback strictly for{' '}
                      <strong className="font-extrabold text-[#FF7A00]">
                        internal research and improvement
                      </strong>
                      .{' '}
                      <span className="text-[#FF7A00]" aria-hidden="true">
                        *
                      </span>
                    </span>
                  </label>

                  <div className="flex items-start gap-2 pt-1 border-t border-[#231F1A]/8 text-xs text-[#231F1A]/75 leading-relaxed">
                    <Lock className="w-4 h-4 text-[#2E9B4B] shrink-0 mt-0.5" />
                    <p>{BOOTH_QUESTIONS.details.consentPromise}</p>
                  </div>

                  {detailErrors.internalUseConsent && (
                    <p role="alert" className="text-xs font-bold text-[#C62828]">
                      {detailErrors.internalUseConsent}
                    </p>
                  )}
                </div>

                {/* Next Button (visually muted until Name + Consent are filled; clickable to reveal inline errors) */}
                <motion.button
                  type="submit"
                  whileTap={reducedMotion ? undefined : { scale: 0.97 }}
                  className={`${DISPLAY_FONT_CLASS} w-full min-h-[60px] px-6 py-4 rounded-2xl font-bold text-lg transition-all inline-flex items-center justify-center gap-2 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF7A00] ${
                    detailsValidation.valid
                      ? 'bg-[#FF7A00] hover:bg-[#E86D00] text-white shadow-[0_5px_0_0_#C95B00,0_12px_22px_rgba(255,122,0,0.25)]'
                      : 'bg-[#FF7A00]/55 hover:bg-[#FF7A00]/65 text-white shadow-none'
                  }`}
                >
                  <span>{BOOTH_QUESTIONS.details.cta}</span>
                </motion.button>
              </form>
            </motion.section>
          )}

          {/* ==================== SCREEN 8: STICKER THEME PICKER ==================== */}
          {step === 'sticker' && (
            <motion.section
              key="sticker"
              custom={direction}
              variants={cardVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
              aria-labelledby="sticker-heading"
              className="rounded-[30px] bg-white border-2 border-[#FFE3B3] shadow-[0_12px_32px_rgba(35,31,26,0.07)] p-5 sm:p-7 space-y-5"
            >
              <div className="flex flex-col items-center text-center">
                <OrangeMascot mood="gift" size={78} className="mb-1.5" />
                <h1
                  id="sticker-heading"
                  className={`${DISPLAY_FONT_CLASS} font-bold text-2xl sm:text-[1.7rem] leading-tight text-[#231F1A]`}
                >
                  {BOOTH_QUESTIONS.sticker.prompt}
                </h1>
                <p className="mt-1 text-sm font-medium text-[#231F1A]/65">
                  {BOOTH_QUESTIONS.sticker.subtext}
                </p>
              </div>

              {/* 5 Collectible Mini Badge Cards (2-col grid, 5th centered cleanly) */}
              <div
                className="grid grid-cols-2 gap-3"
                role="radiogroup"
                aria-labelledby="sticker-heading"
              >
                {STICKER_THEMES.map((theme, idx) => {
                  const selected = answers.stickerThemeId === theme.id;
                  const isFifth = idx === STICKER_THEMES.length - 1;
                  const tapKey = `sticker-${theme.id}`;
                  const bursting = justTappedKey === tapKey;

                  return (
                    <motion.button
                      key={theme.id}
                      type="button"
                      role="radio"
                      aria-checked={selected}
                      whileHover={
                        reducedMotion
                          ? undefined
                          : { y: -3, rotate: idx % 2 === 0 ? -1.2 : 1.2 }
                      }
                      whileTap={reducedMotion ? undefined : { scale: 0.96 }}
                      onClick={() => {
                        triggerSoftHaptic();
                        setJustTappedKey(tapKey);
                        setStickerError('');
                        setAnswers((prev) => ({
                          ...prev,
                          stickerThemeId: theme.id as StickerThemeId,
                        }));
                      }}
                      style={{
                        backgroundColor: theme.pastelBg,
                        borderColor: selected ? theme.accentHex : theme.pastelBorder,
                        boxShadow: selected
                          ? `0 0 0 4px ${theme.accentHex}33, 0 8px 20px ${theme.accentHex}29`
                          : '0 3px 0 0 rgba(35,31,26,0.06)',
                      }}
                      className={`relative min-h-[138px] p-3.5 rounded-3xl border-2 text-center flex flex-col items-center justify-center gap-2 transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-[#FF7A00] ${
                        isFifth ? 'col-span-2 max-w-[240px] mx-auto w-full' : ''
                      }`}
                    >
                      {selected && (
                        <span
                          style={{ backgroundColor: theme.accentHex }}
                          className="absolute top-2.5 right-2.5 w-6 h-6 rounded-full text-white flex items-center justify-center shadow-xs"
                        >
                          <Check className="w-3.5 h-3.5 stroke-[3]" />
                        </span>
                      )}

                      <div className="w-16 h-16 rounded-2xl bg-white/90 shadow-xs flex items-center justify-center">
                        <StickerThemeArtwork themeId={theme.id} size={58} />
                      </div>

                      <div>
                        <span
                          className={`${DISPLAY_FONT_CLASS} block font-bold text-base leading-tight text-[#231F1A]`}
                        >
                          {theme.name}
                        </span>
                        <span className="mt-0.5 block text-[11px] font-semibold text-[#231F1A]/60 leading-tight">
                          {theme.baristaCode}
                        </span>
                      </div>

                      {bursting && <CitrusSparkleBurst />}
                    </motion.button>
                  );
                })}
              </div>

              {stickerError && (
                <p role="alert" className="text-center text-xs font-bold text-[#C62828]">
                  {stickerError}
                </p>
              )}

              <motion.button
                type="button"
                disabled={submitting}
                whileTap={reducedMotion ? undefined : { scale: 0.97 }}
                onClick={handleClaimSticker}
                className={`${DISPLAY_FONT_CLASS} w-full min-h-[60px] px-6 py-4 rounded-2xl font-bold text-lg transition-all inline-flex items-center justify-center gap-2 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF7A00] ${
                  selectedTheme
                    ? 'bg-[#FF7A00] hover:bg-[#E86D00] text-white shadow-[0_6px_0_0_#C95B00,0_14px_24px_rgba(255,122,0,0.28)]'
                    : 'bg-[#FF7A00]/55 hover:bg-[#FF7A00]/65 text-white'
                }`}
              >
                <span>
                  {submitting
                    ? 'Unlocking Your Sticker Pass...'
                    : BOOTH_QUESTIONS.sticker.cta}
                </span>
              </motion.button>
            </motion.section>
          )}

          {/* ==================== SCREEN 9: DOPAMINE REWARD & EMPLOYEE CLAIM PASS ==================== */}
          {step === 'reward' && claimedRecord && claimedTheme && (
            <motion.section
              key="reward"
              custom={direction}
              variants={cardVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.34, ease: [0.16, 1, 0.3, 1] }}
              aria-labelledby="claim-pass-heading"
              data-testid="barista-claim-pass"
              className="relative"
            >
              <CelebrationBurst />

              <div className="relative z-10 rounded-[32px] overflow-hidden bg-white border-2 border-[#FFE3B3] shadow-[0_18px_44px_rgba(255,122,0,0.18)]">
                {/* High-Visibility Color-Coded Employee Banner */}
                <div
                  className="px-6 pt-6 pb-7 text-center text-white relative"
                  style={{ backgroundColor: claimedTheme.accentHex }}
                >
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/18 text-white text-[11px] font-bold tracking-wider uppercase mb-3">
                    <Gift className="w-3.5 h-3.5" />
                    <span>Show Counter Staff · {claimedTheme.baristaCode}</span>
                  </div>

                  <div className="flex items-center justify-center gap-3 mb-3">
                    <OrangeMascot mood="victory" size={96} />
                    <div className="w-22 h-22 rounded-3xl bg-white shadow-lg flex items-center justify-center shrink-0">
                      <StickerThemeArtwork themeId={claimedTheme.id} size={74} />
                    </div>
                  </div>

                  <p className="text-xs font-bold uppercase tracking-widest text-white/90">
                    Free Sticker Pack Unlocked
                  </p>
                  <h1
                    id="claim-pass-heading"
                    className={`${DISPLAY_FONT_CLASS} mt-1 font-bold text-[2.1rem] sm:text-[2.45rem] leading-[1.04] text-white`}
                  >
                    {claimedTheme.name}
                  </h1>
                </div>

                {/* Employee Verification Pass Body */}
                <div className="px-6 py-6 space-y-5">
                  <div className="text-center">
                    <p className={`${DISPLAY_FONT_CLASS} text-lg font-bold text-[#231F1A]`}>
                      Yay, {claimedRecord.guestName}! Flash this pass at the counter.
                    </p>
                    <p className="mt-1 text-sm text-[#231F1A]/70">
                      Our Citraaha team will hand over your{' '}
                      <strong className="text-[#231F1A]">{claimedTheme.name}</strong>{' '}
                      sticker pack right away.
                    </p>
                  </div>

                  {/* Crisp Counter Claim Metadata */}
                  <div className="grid grid-cols-3 gap-2 py-3.5 px-3 rounded-2xl bg-[#FFFBF2] border border-[#FFE3B3] text-center">
                    <div>
                      <div className="text-[11px] font-semibold text-[#231F1A]/55">
                        Claim Code
                      </div>
                      <div
                        data-testid="claim-code-value"
                        className="mt-0.5 font-mono-tech font-bold text-sm sm:text-base text-[#231F1A]"
                      >
                        {claimedRecord.claimCode}
                      </div>
                    </div>
                    <div className="border-x border-[#231F1A]/10 px-1">
                      <div className="text-[11px] font-semibold text-[#231F1A]/55">
                        Pack Slot
                      </div>
                      <div className="mt-0.5 font-mono-tech font-bold text-sm sm:text-base text-[#FF7A00]">
                        {claimedTheme.baristaCode}
                      </div>
                    </div>
                    <div>
                      <div className="text-[11px] font-semibold text-[#231F1A]/55">
                        Time
                      </div>
                      <div className="mt-0.5 font-mono-tech font-semibold text-[11px] sm:text-xs text-[#231F1A] pt-0.5">
                        {claimedRecord.submittedAtLocal}
                      </div>
                    </div>
                  </div>

                  {/* Honest Sync Confirmation */}
                  <div className="flex items-start gap-2.5 text-xs text-[#231F1A]/75 bg-[#EEF9F1] border border-[#2E9B4B]/25 rounded-2xl p-3.5">
                    <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-[#2E9B4B]" />
                    <span>
                      {claimedRecord.sheetSyncStatus === 'synced'
                        ? 'Your taste-test feedback was sent directly to the Citraaha Google Sheet under our strict privacy promise.'
                        : 'Saved on this device! Connect your Google Sheet URL on the QR Standee page for automatic cloud sync.'}
                    </span>
                  </div>

                  {/* 2-Hour Cooling Period Notice when Back is pressed */}
                  {backBlockedNotice && (
                    <div
                      role="status"
                      data-testid="claim-locked-notice"
                      className="flex items-start gap-2.5 text-xs font-semibold text-[#B84E00] bg-[#FFF3D6] border border-[#FFB020]/60 rounded-2xl p-3.5"
                    >
                      <Lock className="w-4 h-4 shrink-0 mt-0.5 text-[#FF7A00]" />
                      <span>
                        One free sticker pack per guest every 2 hours
                        {cooldownInfo.remainingLabel ? ` (${cooldownInfo.remainingLabel} left)` : ''}
                        — show this pass at the counter, or share quick returning feedback below!
                      </span>
                    </div>
                  )}

                  {/* Easy Returning Customer Quick Feedback (No Extra Sticker Pass) */}
                  {returningMode === 'closed' && (
                    <div className="pt-1 space-y-2.5">
                      <button
                        type="button"
                        onClick={handleNavigateHome}
                        className="w-full min-h-[54px] px-5 py-3.5 rounded-2xl bg-[#231F1A] hover:bg-[#3A342C] text-white font-bold text-sm sm:text-base inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
                      >
                        <span>Explore Citraaha</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          triggerSoftHaptic();
                          setReturningMode('form');
                        }}
                        className="w-full min-h-[46px] px-4 py-2.5 rounded-2xl border-2 border-[#FFE3B3] bg-[#FFFBF2] hover:border-[#FF7A00] text-[#B84E00] font-bold text-xs sm:text-sm inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
                      >
                        <MessageSquareHeart className="w-4 h-4 text-[#FF7A00] shrink-0" />
                        <span>Returning customer? Share quick feedback</span>
                      </button>
                    </div>
                  )}

                  {returningMode === 'form' && (
                    <form
                      onSubmit={handleSubmitReturningFeedback}
                      data-testid="returning-feedback-form"
                      className="rounded-2xl p-4 bg-[#FFFBF2] border-2 border-[#FFD996] space-y-3.5 text-left"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <p className={`${DISPLAY_FONT_CLASS} font-bold text-base text-[#231F1A]`}>
                          Welcome back, {claimedRecord.guestName}!
                        </p>
                        <button
                          type="button"
                          onClick={() => setReturningMode('closed')}
                          className="text-xs font-bold text-[#231F1A]/55 hover:text-[#231F1A] cursor-pointer"
                        >
                          Cancel
                        </button>
                      </div>

                      <div className="space-y-1.5">
                        <span className="block text-xs font-bold text-[#231F1A]/75">
                          How is your cup today?
                        </span>
                        <div className="grid grid-cols-5 gap-1.5">
                          {[5, 4, 3, 2, 1].map((val) => {
                            const active = returningRating === val;
                            return (
                              <button
                                key={val}
                                type="button"
                                aria-pressed={active}
                                onClick={() => {
                                  triggerSoftHaptic();
                                  setReturningRating(val);
                                }}
                                className={`min-h-[44px] rounded-xl border-2 font-bold text-sm transition-all cursor-pointer ${
                                  active
                                    ? 'bg-[#FF7A00] border-[#FF7A00] text-white shadow-xs'
                                    : 'bg-white border-[#231F1A]/12 text-[#231F1A] hover:border-[#FFB020]'
                                }`}
                              >
                                {val} ★
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      <div className="space-y-1">
                        <label
                          htmlFor="returning-feedback-note"
                          className="block text-xs font-bold text-[#231F1A]/75"
                        >
                          Quick note for our team (Optional)
                        </label>
                        <textarea
                          id="returning-feedback-note"
                          rows={2}
                          value={returningNote}
                          onChange={(e) => setReturningNote(e.target.value)}
                          placeholder="What brought you back, or anything we can make even better?"
                          className="w-full px-3.5 py-2.5 rounded-xl bg-white border-2 border-[#231F1A]/12 text-sm text-[#231F1A] placeholder:text-[#231F1A]/40 focus:outline-none focus:border-[#FF7A00]"
                        />
                      </div>

                      <button
                        type="submit"
                        disabled={returningSubmitting}
                        className={`${DISPLAY_FONT_CLASS} w-full min-h-[48px] px-4 py-2.5 rounded-xl bg-[#FF7A00] hover:bg-[#E86D00] text-white font-bold text-sm transition-colors cursor-pointer disabled:opacity-60`}
                      >
                        {returningSubmitting ? 'Sending...' : 'Send Quick Feedback →'}
                      </button>
                      <p className="text-[11px] text-center text-[#231F1A]/55">
                        Thank you for visiting again! (No extra sticker pass during the 2-hour cooldown.)
                      </p>
                    </form>
                  )}

                  {returningMode === 'sent' && (
                    <div
                      role="status"
                      data-testid="returning-feedback-sent"
                      className="rounded-2xl p-4 bg-[#EEF9F1] border-2 border-[#2E9B4B]/35 space-y-2 text-center"
                    >
                      <p className={`${DISPLAY_FONT_CLASS} font-bold text-base text-[#1F7636]`}>
                        Thanks for coming back, {claimedRecord.guestName}!
                      </p>
                      <p className="text-xs text-[#231F1A]/75">
                        {returningSyncStatus === 'synced'
                          ? 'Your returning feedback was sent straight to our Citraaha Google Sheet.'
                          : 'Your returning feedback has been saved on this device.'}
                      </p>
                      <button
                        type="button"
                        onClick={handleNavigateHome}
                        className="mt-1 w-full min-h-[48px] px-5 py-2.5 rounded-xl bg-[#231F1A] hover:bg-[#3A342C] text-white font-bold text-sm inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
                      >
                        <span>Explore Citraaha</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </motion.section>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
};
