import test from 'node:test';
import assert from 'node:assert/strict';
import {
  parseAppRoute,
  shouldShowQ3FollowUp,
  getVisibleBoothSteps,
  getNextBoothStep,
  getPreviousBoothStep,
  getBoothProgressMeta,
  resolveBoothStepTransition,
  parseCompletedClaimRecord,
  getClaimCooldownState,
  CLAIM_COOLDOWN_MS,
  validateBoothDetails,
  extractSheetParamFromHash,
  validateAppsScriptWebhookUrl,
  buildFeedbackShareUrl,
  generateClaimCode,
  escapeCsvCell,
  formatFeedbackCsv,
  type FeedbackRecord,
} from './feedbackLogic';

test('parseAppRoute routes #/feedback and #/qr-standee while preserving home section anchors', () => {
  assert.equal(parseAppRoute(''), 'home');
  assert.equal(parseAppRoute('#origin'), 'home');
  assert.equal(parseAppRoute('#kiosk'), 'home');
  assert.equal(parseAppRoute('#/feedback'), 'feedback');
  assert.equal(parseAppRoute('#/feedback?sheet=https%3A%2F%2Fscript.google.com%2Fmacros%2Fs%2Fabc%2Fexec'), 'feedback');
  assert.equal(parseAppRoute('#/qr-standee'), 'qr-standee');
});

test('Q3 conditional branching skips Screen 3b on yes answers and includes Screen 3b on no answers', () => {
  assert.equal(shouldShowQ3FollowUp('Definitely yes'), false);
  assert.equal(shouldShowQ3FollowUp('Probably yes'), false);
  assert.equal(shouldShowQ3FollowUp('Probably not'), true);
  assert.equal(shouldShowQ3FollowUp('Definitely not'), true);

  assert.equal(getNextBoothStep('q3', 'Definitely yes'), 'q4');
  assert.equal(getPreviousBoothStep('q4', 'Definitely yes'), 'q3');
  assert.equal(getVisibleBoothSteps('Definitely yes').includes('q3b'), false);

  assert.equal(getNextBoothStep('q3', 'Probably not'), 'q3b');
  assert.equal(getNextBoothStep('q3b', 'Probably not'), 'q4');
  assert.equal(getPreviousBoothStep('q4', 'Probably not'), 'q3b');
  assert.equal(getVisibleBoothSteps('Probably not').includes('q3b'), true);
});

test('getBoothProgressMeta fills orange juice glass monotonically from welcome to reward', () => {
  const steps = getVisibleBoothSteps('Probably not');
  let prevFill = 0;
  for (const step of steps) {
    const meta = getBoothProgressMeta(step, 'Probably not');
    assert.ok(meta.fillRatio >= prevFill, `Expected fillRatio at ${step} >= ${prevFill}`);
    assert.ok(meta.stepPill.length > 0);
    prevFill = meta.fillRatio;
  }
  assert.equal(getBoothProgressMeta('reward', 'Definitely yes').fillRatio, 1);
  assert.equal(getBoothProgressMeta('q2', 'Definitely yes').stepPill, '2 of 6');
  assert.equal(getBoothProgressMeta('q3b', 'Probably not').stepPill, '3b of 6');
});

test('validateBoothDetails requires name and internal-use consent', () => {
  const empty = validateBoothDetails('   ', false);
  assert.equal(empty.valid, false);
  assert.ok(empty.errors.guestName);
  assert.ok(empty.errors.internalUseConsent);

  const noConsent = validateBoothDetails('Riya', false);
  assert.equal(noConsent.valid, false);
  assert.equal(noConsent.errors.guestName, undefined);
  assert.ok(noConsent.errors.internalUseConsent);

  const ok = validateBoothDetails('Riya', true);
  assert.equal(ok.valid, true);
  assert.deepEqual(ok.errors, {});
});

test('validateAppsScriptWebhookUrl accepts only HTTPS Google Apps Script macros URLs', () => {
  assert.equal(validateAppsScriptWebhookUrl('').valid, true);
  assert.equal(
    validateAppsScriptWebhookUrl('https://script.google.com/macros/s/AKfycbx123/exec').valid,
    true,
  );
  assert.equal(validateAppsScriptWebhookUrl('https://evil.example/macros/s/a/exec').valid, false);
  assert.equal(validateAppsScriptWebhookUrl('http://script.google.com/macros/s/a/exec').valid, false);
});

test('buildFeedbackShareUrl and extractSheetParamFromHash round-trip webhook URL cleanly', () => {
  const webhook = 'https://script.google.com/macros/s/AKfycbxDemo/exec';
  const url = buildFeedbackShareUrl(
    'https://squaredreams-ventures.github.io/citraaha-fresh/',
    webhook,
  );
  const hashPart = url.slice(url.indexOf('#'));
  assert.equal(extractSheetParamFromHash(hashPart), webhook);
});

test('generateClaimCode and formatFeedbackCsv export all booth fields safely', () => {
  assert.equal(generateClaimCode(3821), 'CIT-4821');
  assert.equal(escapeCsvCell('=SUM(A1:A5)'), "'=SUM(A1:A5)");
  assert.equal(escapeCsvCell('=SUM(A1,B1)'), `"'=SUM(A1,B1)"`);

  const sample: FeedbackRecord[] = [
    {
      claimCode: 'CIT-4821',
      submittedAt: '2026-12-20T10:00:00.000Z',
      submittedAtLocal: '20 Dec 2026, 3:30 PM',
      firstImpressionRating: 5,
      firstImpressionLabel: '5 — Loved it',
      airportDrinkHabit: 'Just buy plain bottled water',
      wouldBuyAtAirport: 'Definitely yes',
      noBuyReason: '',
      reasonToChoose: 'Freshly squeezed Valencia oranges with no added sugar or preservatives',
      maxPriceTier: '₹150 – ₹220',
      oneChangeBeforeLaunch: 'Nothing — keep the combo as it is!',
      guestName: 'Ananya',
      guestProfession: 'Working Professional',
      guestContact: '+91 98490 12345',
      internalUseConsent: true,
      stickerThemeId: 'be-kind',
      stickerThemeName: 'Be Kind',
      sourceUrl: 'https://squaredreams-ventures.github.io/citraaha-fresh/#/feedback',
      sheetSyncStatus: 'synced',
    },
  ];

  const csv = formatFeedbackCsv(sample);
  const lines = csv.split('\n');
  assert.equal(lines.length, 2);
  assert.ok(lines[0].includes('Q5 Max Airport Price Tier'));
  assert.ok(lines[0].includes('Profession'));
  assert.ok(lines[1].includes('CIT-4821'));
  assert.ok(lines[1].includes('Working Professional'));
  assert.ok(lines[1].includes('Be Kind'));
});

test('completed claim lock prevents navigating back or restarting and parses stored pass safely', () => {
  assert.equal(resolveBoothStepTransition('reward', 'welcome', true), 'reward');
  assert.equal(resolveBoothStepTransition('reward', 'q1', true), 'reward');
  assert.equal(resolveBoothStepTransition('q2', 'q1', false), 'q1');

  assert.equal(parseCompletedClaimRecord(null), null);
  assert.equal(parseCompletedClaimRecord('{invalid'), null);
  assert.equal(
    parseCompletedClaimRecord(JSON.stringify({ claimCode: 'CIT-1234', stickerThemeId: 'invalid', guestName: 'Sam' })),
    null,
  );
  const valid = parseCompletedClaimRecord(
    JSON.stringify({
      claimCode: 'CIT-4821',
      stickerThemeId: 'be-kind',
      guestName: 'Ananya',
      submittedAt: '2026-12-20T10:00:00.000Z',
    }),
  );
  assert.equal(valid?.claimCode, 'CIT-4821');

  // 2-hour cooling period checks
  const claimTime = Date.parse('2026-12-20T10:00:00.000Z');
  const activeCooldown = getClaimCooldownState(valid, claimTime + 30 * 60 * 1000);
  assert.equal(activeCooldown.isLocked, true);
  assert.equal(activeCooldown.remainingLabel, '1 hr 30 min');

  const expiredCooldown = getClaimCooldownState(valid, claimTime + CLAIM_COOLDOWN_MS);
  assert.equal(expiredCooldown.isLocked, false);
  assert.equal(expiredCooldown.remainingMs, 0);
});
