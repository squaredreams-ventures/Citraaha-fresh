import React, { useEffect, useMemo, useState } from 'react';
import QRCode from 'qrcode';
import {
  ArrowLeft,
  Check,
  Copy,
  Download,
  ExternalLink,
  FileSpreadsheet,
  Moon,
  Printer,
  RotateCcw,
  Send,
  Sun,
} from 'lucide-react';
import { CitraahaIconSvg, CitraahaWordmark } from './CitraahaBrand';
import { StickerThemeArtwork } from './StickerThemeArtwork';
import {
  GOOGLE_APPS_SCRIPT_TEMPLATE,
  STICKER_THEMES,
} from '../data/feedbackConfig';
import {
  buildFeedbackShareUrl,
  clearCompletedClaimRecord,
  formatFeedbackCsv,
  generateClaimCode,
  readActiveCompletedClaimRecord,
  readSavedWebhookUrl,
  readStoredFeedbackRecords,
  saveWebhookUrl,
  submitFeedbackToGoogleSheet,
  validateAppsScriptWebhookUrl,
  type AppRoute,
  type FeedbackRecord,
} from '../utils/feedbackLogic';

interface QrStandeePageProps {
  isDark: boolean;
  onToggleTheme: () => void;
  onNavigate: (route: AppRoute) => void;
}

function getDefaultBaseUrl(): string {
  if (typeof window === 'undefined') {
    return 'https://squaredreams-ventures.github.io/citraaha-fresh/';
  }
  const cleanPath = window.location.pathname || '/';
  return `${window.location.origin}${cleanPath}`;
}

export const QrStandeePage: React.FC<QrStandeePageProps> = ({
  isDark,
  onToggleTheme,
  onNavigate,
}) => {
  const [baseUrl, setBaseUrl] = useState<string>(getDefaultBaseUrl);
  const [webhookInput, setWebhookInput] = useState<string>(() => readSavedWebhookUrl());
  const [savedWebhook, setSavedWebhook] = useState<string>(() => readSavedWebhookUrl());
  const [embedWebhookInQr, setEmbedWebhookInQr] = useState<boolean>(true);
  const [webhookError, setWebhookError] = useState<string>('');
  const [webhookNotice, setWebhookNotice] = useState<string>('');
  const [qrDataUrl, setQrDataUrl] = useState<string>('');
  const [copiedLink, setCopiedLink] = useState(false);
  const [copiedScript, setCopiedScript] = useState(false);
  const [showScript, setShowScript] = useState(false);
  const [testingSheet, setTestingSheet] = useState(false);
  const [localRecords, setLocalRecords] = useState<FeedbackRecord[]>(() =>
    readStoredFeedbackRecords(),
  );
  const [lockedClaim, setLockedClaim] = useState<FeedbackRecord | null>(() =>
    readActiveCompletedClaimRecord(),
  );
  const [testLockNotice, setTestLockNotice] = useState<string>('');

  const feedbackTargetUrl = useMemo(
    () =>
      buildFeedbackShareUrl(
        baseUrl,
        embedWebhookInQr && savedWebhook ? savedWebhook : undefined,
      ),
    [baseUrl, embedWebhookInQr, savedWebhook],
  );

  useEffect(() => {
    let active = true;
    QRCode.toDataURL(feedbackTargetUrl, {
      width: 640,
      margin: 2,
      errorCorrectionLevel: 'H',
      color: {
        dark: '#0D253F',
        light: '#FFFFFF',
      },
    })
      .then((url) => {
        if (active) setQrDataUrl(url);
      })
      .catch(() => {
        if (active) setQrDataUrl('');
      });

    return () => {
      active = false;
    };
  }, [feedbackTargetUrl]);

  const handleSaveWebhook = (e: React.FormEvent) => {
    e.preventDefault();
    const check = validateAppsScriptWebhookUrl(webhookInput);
    if (!check.valid) {
      setWebhookError(check.error ?? 'Invalid Google Apps Script URL.');
      setWebhookNotice('');
      return;
    }

    setWebhookError('');
    saveWebhookUrl(check.normalized);
    setSavedWebhook(check.normalized);
    setWebhookInput(check.normalized);
    setWebhookNotice(
      check.normalized
        ? 'Google Sheets webhook saved and linked to your QR code.'
        : 'Webhook cleared. Submissions will save locally until reconnected.',
    );
  };

  const handleSendTestRow = async () => {
    const check = validateAppsScriptWebhookUrl(webhookInput || savedWebhook);
    if (!check.valid || !check.normalized) {
      setWebhookError(
        check.error ?? 'Paste and save your Google Apps Script Web App URL first.',
      );
      return;
    }

    setTestingSheet(true);
    setWebhookError('');
    setWebhookNotice('');

    const now = new Date();
    const status = await submitFeedbackToGoogleSheet(
      {
        claimCode: generateClaimCode(9999),
        submittedAt: now.toISOString(),
        submittedAtLocal: now.toLocaleString(),
        firstImpressionRating: 5,
        firstImpressionLabel: '5 — Loved it',
        airportDrinkHabit: 'Just buy plain bottled water',
        wouldBuyAtAirport: 'Definitely yes',
        noBuyReason: '',
        reasonToChoose:
          'Freshly squeezed Valencia oranges with no added sugar or preservatives',
        maxPriceTier: '₹350 – ₹400',
        oneChangeBeforeLaunch: 'Nothing — keep the combo as it is!',
        guestName: 'Citraaha Test',
        guestProfession: 'Business Owner',
        guestContact: '',
        internalUseConsent: true,
        stickerThemeId: 'think-big',
        stickerThemeName: 'Think Big',
        sourceUrl: feedbackTargetUrl,
      },
      check.normalized,
    );

    setTestingSheet(false);
    setWebhookNotice(
      status === 'synced'
        ? 'Test row sent! Check your Google Sheet to confirm the new row appeared.'
        : 'Could not reach the webhook. Confirm your Apps Script deployment allows "Anyone".',
    );
  };

  const handleCopyText = async (text: string, which: 'link' | 'script') => {
    try {
      await navigator.clipboard.writeText(text);
      if (which === 'link') {
        setCopiedLink(true);
        setTimeout(() => setCopiedLink(false), 1800);
      } else {
        setCopiedScript(true);
        setTimeout(() => setCopiedScript(false), 1800);
      }
    } catch {
      // Clipboard blocked in restricted iframe
    }
  };

  const handleDownloadQrPng = () => {
    if (!qrDataUrl) return;
    const link = document.createElement('a');
    link.href = qrDataUrl;
    link.download = 'citraaha-feedback-qr.png';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleDownloadCsv = () => {
    const records = readStoredFeedbackRecords();
    setLocalRecords(records);
    if (records.length === 0) return;
    const csv = formatFeedbackCsv(records);
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `citraaha-feedback-${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleResetTestLock = () => {
    clearCompletedClaimRecord();
    setLockedClaim(null);
    setTestLockNotice('Test lock cleared for this device. You can now test the feedback form again.');
  };

  return (
    <div className="min-h-screen mesh-gradient-hero transition-colors duration-300 pb-20">
      {/* Top Bar (hidden when printing standee) */}
      <header className="sticky top-0 z-40 px-4 sm:px-6 pt-3 pb-2 print:hidden">
        <div className="max-w-6xl mx-auto h-14 px-3.5 sm:px-5 rounded-2xl liquid-glass flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5 min-w-0">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              aria-label="Back to Citraaha showcase"
              className="min-w-[44px] min-h-[44px] -ml-1.5 rounded-xl flex items-center justify-center text-[#0D253F] dark:text-[#F8FAFC] hover:bg-[#0D253F]/6 dark:hover:bg-white/10 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#F47B16]"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <a
              href="#/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('home');
              }}
              className="inline-flex items-center gap-2 whitespace-nowrap shrink-0"
              aria-label="Citraaha home"
            >
              <CitraahaIconSvg size={22} />
              <CitraahaWordmark size="sm" />
            </a>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('feedback')}
              className="min-h-[44px] px-3 sm:px-4 rounded-xl text-xs sm:text-sm font-semibold text-[#0D253F] dark:text-[#B8D0EB] hover:text-[#F47B16] dark:hover:text-white hover:bg-[#0D253F]/5 dark:hover:bg-white/10 transition-colors inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <ExternalLink className="w-4 h-4 shrink-0 text-[#F47B16] dark:text-[#FF861F]" />
              <span>Preview Feedback Form</span>
            </button>

            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
              className="min-w-[44px] min-h-[44px] rounded-xl flex items-center justify-center border border-[#0D253F]/10 dark:border-white/15 bg-white/70 dark:bg-[#0D2036]/80 text-[#0D253F] dark:text-[#FFD89B] hover:border-[#F47B16]/50 transition-colors cursor-pointer"
            >
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 pt-6 sm:pt-10">
        {/* Intro Heading (hidden when printing) */}
        <div className="max-w-2xl mb-8 print:hidden">
          <p className="font-mono-tech text-xs text-[#1E5AA8] dark:text-[#4D94FF] mb-2">
            Kiosk Counter Kit · Printable Standee & Google Sheets Sync
          </p>
          <h1 className="font-display font-extrabold text-[clamp(2rem,3.6vw,3rem)] leading-[1.06] text-[#0D253F] dark:text-white">
            Print Your Counter QR Card.{' '}
            <span className="text-[#F47B16] dark:text-[#FF861F]">
              Collect Reviews Live.
            </span>
          </h1>
          <p className="mt-2.5 text-sm sm:text-base text-[#3B536E] dark:text-[#B8D0EB] leading-relaxed">
            Place this card on your Citraaha kiosk dash. Guests scan, answer 5 quick questions, pick a surprise sticker sheet, and every response flows into your Google Sheet.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* LEFT: Printable Tabletop Counter QR Standee */}
          <section
            aria-label="Printable kiosk QR counter standee"
            className="lg:col-span-5 space-y-4"
          >
            {/* Print-isolated crisp white tabletop card */}
            <div
              data-testid="printable-qr-standee"
              className="print-standee-card rounded-3xl bg-white text-[#0D253F] border border-[#0D253F]/14 shadow-2xl overflow-hidden"
            >
              {/* Warm Valencia Top Strip */}
              <div className="bg-[#0D253F] px-6 py-5 flex items-center justify-between">
                <div className="inline-flex items-center gap-2.5">
                  <CitraahaIconSvg size={26} />
                  <CitraahaWordmark size="sm" inverted />
                </div>
                <span className="font-mono-tech text-[11px] text-[#FFD89B]">
                  COUNTER FEEDBACK
                </span>
              </div>

              <div className="px-6 sm:px-8 py-7 text-center space-y-5">
                <div>
                  <h2 className="font-display font-extrabold text-2xl sm:text-[1.75rem] leading-[1.08] text-[#0D253F]">
                    Scan &amp; Claim a Free Sticker Sheet
                  </h2>
                  <p className="mt-1.5 text-sm text-[#3B536E] leading-relaxed">
                    Tell us what surprised you in 30 seconds, pick your theme, and show your pass at the counter.
                  </p>
                </div>

                {/* High-Contrast Scannable QR Frame */}
                <div className="inline-flex flex-col items-center p-4 rounded-3xl bg-[#FAF8F5] border-2 border-[#F47B16]/40">
                  {qrDataUrl ? (
                    <img
                      src={qrDataUrl}
                      alt="Scannable QR code opening the Citraaha customer feedback and sticker claim form"
                      className="w-52 h-52 sm:w-56 sm:h-56 block rounded-xl"
                      referrerPolicy="no-referrer"
                    />
                  ) : (
                    <div className="w-52 h-52 sm:w-56 sm:h-56 rounded-xl bg-white flex items-center justify-center text-xs text-[#3B536E]">
                      Generating QR...
                    </div>
                  )}
                  <span className="mt-2.5 font-mono-tech text-[11px] font-bold text-[#F47B16]">
                    POINT CAMERA TO SCAN
                  </span>
                </div>

                {/* 5 Sticker Themes Strip */}
                <div className="pt-2 border-t border-[#0D253F]/10">
                  <p className="text-[11px] font-mono-tech text-[#3B536E] mb-3">
                    5 SURPRISE STICKER THEMES TO PICK FROM
                  </p>
                  <div className="grid grid-cols-5 gap-1.5">
                    {STICKER_THEMES.map((theme) => (
                      <div key={theme.id} className="flex flex-col items-center gap-1">
                        <StickerThemeArtwork themeId={theme.id} size={36} />
                        <span className="text-[10px] font-semibold text-[#0D253F] leading-tight">
                          {theme.shortStandeeLabel}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Print & Download Controls (hidden on print) */}
            <div className="grid grid-cols-2 gap-3 print:hidden">
              <button
                type="button"
                onClick={() => window.print()}
                className="min-h-[48px] px-4 py-3 rounded-2xl bg-[#F47B16] dark:bg-[#FF861F] hover:bg-[#D96200] text-white font-semibold text-sm inline-flex items-center justify-center gap-2 transition-colors cursor-pointer whitespace-nowrap"
              >
                <Printer className="w-4 h-4 shrink-0" />
                <span>Print Standee</span>
              </button>
              <button
                type="button"
                onClick={handleDownloadQrPng}
                disabled={!qrDataUrl}
                className="min-h-[48px] px-4 py-3 rounded-2xl bg-[#0D253F] dark:bg-[#0D2036] hover:bg-[#1E5AA8] dark:hover:bg-[#163152] border border-transparent dark:border-white/15 text-white font-semibold text-sm inline-flex items-center justify-center gap-2 transition-colors cursor-pointer whitespace-nowrap disabled:opacity-50"
              >
                <Download className="w-4 h-4 shrink-0" />
                <span>Download QR PNG</span>
              </button>
            </div>
          </section>

          {/* RIGHT: Live QR Target URL + Google Sheets Apps Script Setup (hidden on print) */}
          <section
            aria-label="QR URL and Google Sheets setup"
            className="lg:col-span-7 space-y-6 print:hidden"
          >
            {/* Panel 1: QR Destination URL */}
            <div className="rounded-3xl p-5 sm:p-7 bg-white/92 dark:bg-[#0D2036]/90 border border-[#0D253F]/10 dark:border-white/12 shadow-xl space-y-4">
              <div>
                <h2 className="font-display font-bold text-xl text-[#0D253F] dark:text-white">
                  1. Counter QR Destination Link
                </h2>
                <p className="mt-1 text-xs sm:text-sm text-[#3B536E] dark:text-[#B8D0EB]">
                  Set your live website base URL (for example, your GitHub Pages URL) before printing the QR card.
                </p>
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="standee-base-url"
                  className="block text-xs font-semibold text-[#3B536E] dark:text-[#B8D0EB]"
                >
                  Published Website URL
                </label>
                <input
                  id="standee-base-url"
                  type="url"
                  value={baseUrl}
                  onChange={(e) => setBaseUrl(e.target.value)}
                  placeholder="https://squaredreams-ventures.github.io/citraaha-fresh/"
                  className="w-full min-h-[46px] px-4 py-2.5 rounded-2xl bg-[#FAF8F5] dark:bg-[#071321] border border-[#0D253F]/14 dark:border-white/14 font-mono-tech text-xs sm:text-sm text-[#0D253F] dark:text-white focus:outline-2 focus:outline-[#F47B16]"
                />
              </div>

              <div className="rounded-2xl p-3.5 bg-[#FAF8F5] dark:bg-[#071321] border border-[#0D253F]/10 dark:border-white/10 flex items-center justify-between gap-3">
                <span className="font-mono-tech text-xs text-[#3B536E] dark:text-[#B8D0EB] truncate">
                  {feedbackTargetUrl}
                </span>
                <button
                  type="button"
                  onClick={() => handleCopyText(feedbackTargetUrl, 'link')}
                  className="min-h-[38px] px-3 rounded-xl bg-white dark:bg-[#0D2036] border border-[#0D253F]/12 dark:border-white/15 text-xs font-semibold text-[#0D253F] dark:text-white inline-flex items-center gap-1.5 shrink-0 cursor-pointer hover:border-[#F47B16]/50"
                >
                  {copiedLink ? <Check className="w-3.5 h-3.5 text-[#1F7A52]" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedLink ? 'Copied' : 'Copy Link'}</span>
                </button>
              </div>
            </div>

            {/* Panel 2: Direct Google Sheets Apps Script Webhook */}
            <div className="rounded-3xl p-5 sm:p-7 bg-white/92 dark:bg-[#0D2036]/90 border border-[#0D253F]/10 dark:border-white/12 shadow-xl space-y-5">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h2 className="font-display font-bold text-xl text-[#0D253F] dark:text-white flex items-center gap-2">
                    <FileSpreadsheet className="w-5 h-5 text-[#1F7A52] dark:text-[#34B87E] shrink-0" />
                    <span>2. Connect Your Google Sheet</span>
                  </h2>
                  <p className="mt-1 text-xs sm:text-sm text-[#3B536E] dark:text-[#B8D0EB]">
                    Paste your Google Apps Script Web App URL once so every QR scan saves straight into your spreadsheet—no customer login needed.
                  </p>
                </div>
              </div>

              {/* 3-Step Setup Instructions */}
              <ol className="space-y-2 text-xs sm:text-sm text-[#3B536E] dark:text-[#B8D0EB] list-decimal list-inside">
                <li>
                  Open a blank Google Sheet and click <strong className="text-[#0D253F] dark:text-white">Extensions → Apps Script</strong>.
                </li>
                <li>
                  Paste the Citraaha script below, then click <strong className="text-[#0D253F] dark:text-white">Deploy → New deployment → Web app</strong> (<strong className="text-[#0D253F] dark:text-white">Execute as: Me</strong>, <strong className="text-[#0D253F] dark:text-white">Who has access: Anyone</strong>).
                </li>
                <li>
                  Copy the generated <span className="font-mono-tech">https://script.google.com/macros/s/.../exec</span> URL and paste it below.
                </li>
              </ol>

              {/* Copy Script Controls */}
              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => handleCopyText(GOOGLE_APPS_SCRIPT_TEMPLATE, 'script')}
                  className="min-h-[44px] px-4 py-2 rounded-xl bg-[#0D253F] dark:bg-[#1E5AA8] hover:bg-[#1E5AA8] dark:hover:bg-[#4D94FF] text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer"
                >
                  {copiedScript ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                  <span>{copiedScript ? 'Apps Script Copied' : 'Copy Google Apps Script'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setShowScript((prev) => !prev)}
                  className="min-h-[44px] px-4 py-2 rounded-xl border border-[#0D253F]/14 dark:border-white/15 text-xs sm:text-sm font-semibold text-[#0D253F] dark:text-[#B8D0EB] hover:bg-[#0D253F]/5 dark:hover:bg-white/10 transition-colors cursor-pointer"
                >
                  {showScript ? 'Hide Script Code' : 'View Script Code'}
                </button>
              </div>

              {showScript && (
                <pre className="p-4 rounded-2xl bg-[#071321] text-[#B8D0EB] text-xs font-mono-tech overflow-x-auto max-h-64 border border-white/10">
                  <code>{GOOGLE_APPS_SCRIPT_TEMPLATE}</code>
                </pre>
              )}

              {/* Webhook Input Form */}
              <form onSubmit={handleSaveWebhook} noValidate className="space-y-3 pt-1">
                <div>
                  <label
                    htmlFor="sheets-webhook-url"
                    className="block text-xs font-semibold text-[#3B536E] dark:text-[#B8D0EB] mb-1.5"
                  >
                    Google Apps Script Web App URL
                  </label>
                  <input
                    id="sheets-webhook-url"
                    type="url"
                    value={webhookInput}
                    onChange={(e) => {
                      setWebhookInput(e.target.value);
                      setWebhookError('');
                    }}
                    placeholder="https://script.google.com/macros/s/AKfycb.../exec"
                    className="w-full min-h-[46px] px-4 py-2.5 rounded-2xl bg-[#FAF8F5] dark:bg-[#071321] border border-[#0D253F]/14 dark:border-white/14 font-mono-tech text-xs sm:text-sm text-[#0D253F] dark:text-white focus:outline-2 focus:outline-[#F47B16]"
                  />
                </div>

                <label className="flex items-center gap-2.5 text-xs sm:text-sm text-[#3B536E] dark:text-[#B8D0EB] cursor-pointer min-h-[36px]">
                  <input
                    type="checkbox"
                    checked={embedWebhookInQr}
                    onChange={(e) => setEmbedWebhookInQr(e.target.checked)}
                    className="w-4 h-4 rounded accent-[#F47B16] cursor-pointer"
                  />
                  <span>
                    Embed this Sheet link inside the printed QR code so every guest phone syncs automatically
                  </span>
                </label>

                {webhookError && (
                  <p role="alert" className="text-xs font-semibold text-[#C62828] dark:text-[#FCA5A5]">
                    {webhookError}
                  </p>
                )}
                {webhookNotice && (
                  <p role="status" className="text-xs font-semibold text-[#1F7A52] dark:text-[#34B87E]">
                    {webhookNotice}
                  </p>
                )}

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <button
                    type="submit"
                    className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[#F47B16] dark:bg-[#FF861F] hover:bg-[#D96200] text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
                  >
                    Save Sheet Webhook
                  </button>
                  <button
                    type="button"
                    onClick={handleSendTestRow}
                    disabled={testingSheet}
                    className="min-h-[44px] px-4 py-2.5 rounded-xl border border-[#0D253F]/15 dark:border-white/18 text-xs sm:text-sm font-semibold text-[#0D253F] dark:text-white hover:bg-[#0D253F]/5 dark:hover:bg-white/10 transition-colors inline-flex items-center gap-2 cursor-pointer disabled:opacity-50"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>{testingSheet ? 'Sending Test...' : 'Send Test Row'}</span>
                  </button>
                </div>
              </form>
            </div>

            {/* Panel 3: Local CSV Backup Fallback */}
            <div className="rounded-3xl p-5 sm:p-6 bg-white/92 dark:bg-[#0D2036]/90 border border-[#0D253F]/10 dark:border-white/12 shadow-lg flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="font-display font-bold text-base text-[#0D253F] dark:text-white">
                  Local Device Backup ({localRecords.length}{' '}
                  {localRecords.length === 1 ? 'submission' : 'submissions'})
                </h3>
                <p className="mt-0.5 text-xs text-[#3B536E] dark:text-[#B8D0EB]">
                  Every submission on this device is also backed up locally for one-click CSV import into Google Sheets.
                </p>
              </div>
              <button
                type="button"
                onClick={handleDownloadCsv}
                disabled={localRecords.length === 0}
                className="min-h-[44px] px-4 py-2.5 rounded-xl border border-[#0D253F]/15 dark:border-white/18 text-xs sm:text-sm font-semibold text-[#0D253F] dark:text-white hover:bg-[#0D253F]/5 dark:hover:bg-white/10 transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-45"
              >
                <Download className="w-4 h-4 shrink-0" />
                <span>Export CSV</span>
              </button>
            </div>

            {/* Panel 4: Staff-Only Test Lock Reset */}
            <div className="rounded-3xl p-5 sm:p-6 bg-white/92 dark:bg-[#0D2036]/90 border border-[#0D253F]/10 dark:border-white/12 shadow-lg space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h3 className="font-display font-bold text-base text-[#0D253F] dark:text-white">
                    Staff Testing Lock ({lockedClaim ? `2-Hr Cooldown · ${lockedClaim.claimCode}` : 'Unlocked'})
                  </h3>
                  <p className="mt-0.5 text-xs text-[#3B536E] dark:text-[#B8D0EB]">
                    Guests have a 2-hour cooling period per phone before claiming another sticker pass. Use this button to unlock your own device immediately for repeat testing.
                  </p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={handleResetTestLock}
                    disabled={!lockedClaim}
                    className="min-h-[44px] px-4 py-2.5 rounded-xl bg-[#F47B16] dark:bg-[#FF861F] hover:bg-[#D96200] text-white text-xs sm:text-sm font-semibold transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer disabled:opacity-45"
                  >
                    <RotateCcw className="w-4 h-4 shrink-0" />
                    <span>Reset Test Lock</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('feedback')}
                    className="min-h-[44px] px-4 py-2.5 rounded-xl border border-[#0D253F]/15 dark:border-white/18 text-xs sm:text-sm font-semibold text-[#0D253F] dark:text-white hover:bg-[#0D253F]/5 dark:hover:bg-white/10 transition-colors inline-flex items-center justify-center gap-1.5 whitespace-nowrap cursor-pointer"
                  >
                    <ExternalLink className="w-3.5 h-3.5 shrink-0 text-[#F47B16] dark:text-[#FF861F]" />
                    <span>Test Form</span>
                  </button>
                </div>
              </div>
              {testLockNotice && (
                <p role="status" className="text-xs font-semibold text-[#1F7A52] dark:text-[#34B87E]">
                  {testLockNotice}
                </p>
              )}
            </div>
          </section>
        </div>
      </main>
    </div>
  );
};
