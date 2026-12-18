import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeRevealProgress,
  computeKioskMorphStage,
  computeSqueezeState,
  getActiveHarvestHemisphere,
  validatePartnerInquiry,
  computeRitualStageStates,
  computeJuiceSurfaceY,
  computeNodeConnectorPath,
  resolveComparisonRival,
} from './scrollytelling';
import { COMPARISON_RIVALS } from '../data/citraahaData';

test('computeRevealProgress transitions smoothly from 0 to 1 over 2.2s', () => {
  assert.equal(computeRevealProgress(0), 0);
  const mid = computeRevealProgress(1.1, 2.2);
  assert.ok(mid > 0.5 && mid < 1, `expected easeOut mid value, got ${mid}`);
  assert.equal(computeRevealProgress(2.2, 2.2), 1);
  assert.equal(computeRevealProgress(4.5, 2.2), 1);
});

test('computeKioskMorphStage progresses through logo, outer-drop wireframe, sharp design, and reality', () => {
  const s0 = computeKioskMorphStage(0.08);
  assert.equal(s0.stage, 'logo');
  assert.equal(s0.stageIndex, 0);
  assert.equal(s0.logoOpacity, 1);
  assert.equal(s0.designOpacity, 0);
  assert.equal(s0.realityOpacity, 0);

  const s1 = computeKioskMorphStage(0.38);
  assert.equal(s1.stage, 'wireframe');
  assert.equal(s1.stageIndex, 1);
  assert.equal(s1.wireframeOpacity, 1);
  assert.equal(s1.wireframeDrawProgress, 1);

  const s2 = computeKioskMorphStage(0.62);
  assert.equal(s2.stage, 'design');
  assert.equal(s2.stageIndex, 2);
  assert.equal(s2.designOpacity, 1);

  const s3 = computeKioskMorphStage(0.95);
  assert.equal(s3.stage, 'reality');
  assert.equal(s3.stageIndex, 3);
  assert.equal(s3.realityOpacity, 1);
  assert.equal(s3.designOpacity, 0);
});

test('computeSqueezeState maps scroll progress into whole, slicing, pressing, and circular phases', () => {
  assert.equal(computeSqueezeState(0.05).phase, 'whole');
  assert.equal(computeSqueezeState(0.25).phase, 'slicing');

  const pressing = computeSqueezeState(0.55);
  assert.equal(pressing.phase, 'pressing');
  assert.ok(pressing.juiceStreamOpacity > 0.5);
  assert.ok(pressing.glassFillPercent > 50);

  const circular = computeSqueezeState(0.95);
  assert.equal(circular.phase, 'circular');
  assert.equal(circular.glassFillPercent, 100);
  assert.ok(circular.peelSplitDistance > 0.8);
});

test('getActiveHarvestHemisphere covers all 12 months with Egypt and South Africa', () => {
  const egyptMonths = [10, 11, 0, 1, 2, 3];
  const saMonths = [4, 5, 6, 7, 8, 9];

  for (const m of egyptMonths) {
    assert.equal(getActiveHarvestHemisphere(m), 'egypt');
  }
  for (const m of saMonths) {
    assert.equal(getActiveHarvestHemisphere(m), 'south-africa');
  }
});

test('validatePartnerInquiry rejects empty fields and accepts complete valid submissions', () => {
  const invalid = validatePartnerInquiry({
    intent: 'mall-airport',
    fullName: '',
    email: 'not-an-email',
    phone: '123',
    venueName: '',
    city: 'Hyderabad',
    notes: '',
  });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.fullName);
  assert.ok(invalid.errors.email);
  assert.ok(invalid.errors.phone);
  assert.ok(invalid.errors.venueName);

  const valid = validatePartnerInquiry({
    intent: 'corporate-events',
    fullName: 'Ananya Reddy',
    email: 'ananya@hyderabadestates.in',
    phone: '+91 98490 12345',
    venueName: 'Jubilee Courtyard Pavilion',
    city: 'Hyderabad',
    notes: 'Evening gathering for 250 guests.',
  });
  assert.equal(valid.valid, true);
  assert.deepEqual(valid.errors, {});
});

test('computeRitualStageStates progresses smoothly across all 5 ritual stages', () => {
  const s0 = computeRitualStageStates(0, 5);
  assert.equal(s0.conduitPercent, 0);
  assert.deepEqual(s0.stages, ['active', 'upcoming', 'upcoming', 'upcoming', 'upcoming']);

  const s2 = computeRitualStageStates(2, 5);
  assert.equal(s2.conduitPercent, 50);
  assert.deepEqual(s2.stages, ['completed', 'completed', 'active', 'upcoming', 'upcoming']);

  const s4 = computeRitualStageStates(4, 5);
  assert.equal(s4.conduitPercent, 100);
  assert.deepEqual(s4.stages, ['completed', 'completed', 'completed', 'completed', 'active']);
});

test('computeJuiceSurfaceY clamps fill percentage cleanly inside crystal glass cavity', () => {
  assert.equal(computeJuiceSurfaceY(0, 88, 236), 236);
  assert.equal(computeJuiceSurfaceY(50, 88, 236), 162);
  assert.equal(computeJuiceSurfaceY(100, 88, 236), 88);
  assert.equal(computeJuiceSurfaceY(140, 88, 236), 88);
  assert.equal(computeJuiceSurfaceY(-10, 88, 236), 236);
});

test('computeNodeConnectorPath connects left and right circular nodes to center box borders', () => {
  const centerBox = { left: 320, top: 100, width: 480, height: 360 };
  const leftNode = { left: 40, top: 120, width: 184, height: 184 };
  const rightNode = { left: 880, top: 260, width: 184, height: 184 };

  const leftConn = computeNodeConnectorPath(leftNode, centerBox, 'left', 0.3);
  assert.equal(leftConn.startX, 224);
  assert.equal(leftConn.startY, 212);
  assert.equal(leftConn.endX, 320);
  assert.equal(leftConn.endY, 208);
  assert.ok(leftConn.path.startsWith('M 224 212 C 272 212, 272 208, 320 208'));

  const rightConn = computeNodeConnectorPath(rightNode, centerBox, 'right', 0.8);
  assert.equal(rightConn.startX, 880);
  assert.equal(rightConn.startY, 352);
  assert.equal(rightConn.endX, 800);
  assert.equal(rightConn.endY, 388);
  assert.ok(rightConn.path.startsWith('M 880 352 C 840 352, 840 388, 800 388'));
});

test('COMPARISON_RIVALS excludes coffee/tea and resolveComparisonRival handles fallback cleanly', () => {
  assert.deepEqual(
    COMPARISON_RIVALS.map((r) => r.id),
    ['sodas', 'ice-cream'],
  );
  for (const rival of COMPARISON_RIVALS) {
    assert.equal(rival.citraahaHighlights.length, rival.rivalDrawbacks.length);
  }
  assert.equal(resolveComparisonRival(COMPARISON_RIVALS, 'ice-cream').id, 'ice-cream');
  assert.equal(resolveComparisonRival(COMPARISON_RIVALS, 'coffee-tea').id, 'sodas');
});


