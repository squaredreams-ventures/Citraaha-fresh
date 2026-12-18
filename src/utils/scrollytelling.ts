export type KioskMorphStage = 'logo' | 'wireframe' | 'design' | 'reality';

export interface KioskMorphState {
  stage: KioskMorphStage;
  stageIndex: number;
  logoOpacity: number;
  wireframeOpacity: number;
  wireframeDrawProgress: number;
  designOpacity: number;
  realityOpacity: number;
}

export interface SqueezeChoreographyState {
  phase: 'whole' | 'slicing' | 'pressing' | 'circular';
  orangeSplitOffset: number;
  pressDropProgress: number;
  juiceStreamOpacity: number;
  glassFillPercent: number;
  peelSplitDistance: number;
}

export interface PartnerInquiryInput {
  intent: 'mall-airport' | 'corporate-events' | 'general';
  fullName: string;
  email: string;
  phone: string;
  venueName: string;
  city: string;
  notes: string;
}

export interface PartnerInquiryValidation {
  valid: boolean;
  errors: Partial<Record<keyof PartnerInquiryInput, string>>;
}

export function clamp01(value: number): number {
  if (Number.isNaN(value)) return 0;
  return Math.max(0, Math.min(1, value));
}

export function easeOutCubic(t: number): number {
  const x = clamp01(t);
  return 1 - Math.pow(1 - x, 3);
}

/**
 * Computes the 2.2-second hero wireframe-to-solid unfold progress.
 */
export function computeRevealProgress(elapsedSec: number, durationSec = 2.2): number {
  if (durationSec <= 0) return 1;
  return easeOutCubic(clamp01(elapsedSec / durationSec));
}

/**
 * Maps Fold 5 progress [0..1] across the 4 authentic Citraaha kiosk creation steps:
 * 01 Official Icon Logo -> 02 Extracted Outer-Drop Wireframe -> 03 Sharp Concept Design -> 04 Built Reality Photo.
 */
export function computeKioskMorphStage(rawProgress: number): KioskMorphState {
  const p = clamp01(rawProgress);

  let stage: KioskMorphStage = 'logo';
  let stageIndex = 0;
  if (p >= 0.75) {
    stage = 'reality';
    stageIndex = 3;
  } else if (p >= 0.5) {
    stage = 'design';
    stageIndex = 2;
  } else if (p >= 0.25) {
    stage = 'wireframe';
    stageIndex = 1;
  }

  const logoOpacity = p < 0.2 ? 1 : clamp01(1 - (p - 0.2) / 0.16);
  const wireframeIn = clamp01((p - 0.16) / 0.14);
  const wireframeOut = p < 0.46 ? 1 : clamp01(1 - (p - 0.46) / 0.16);
  const wireframeOpacity = wireframeIn * wireframeOut;
  const wireframeDrawProgress = easeOutCubic(clamp01((p - 0.14) / 0.24));

  const designIn = clamp01((p - 0.44) / 0.14);
  const designOut = p < 0.72 ? 1 : clamp01(1 - (p - 0.72) / 0.14);
  const designOpacity = designIn * designOut;

  const realityOpacity = clamp01((p - 0.72) / 0.14);

  return {
    stage,
    stageIndex,
    logoOpacity: Number(logoOpacity.toFixed(3)),
    wireframeOpacity: Number(wireframeOpacity.toFixed(3)),
    wireframeDrawProgress: Number(wireframeDrawProgress.toFixed(3)),
    designOpacity: Number(designOpacity.toFixed(3)),
    realityOpacity: Number(realityOpacity.toFixed(3)),
  };
}

/**
 * Maps Fold 3 progress [0..1] into whole oranges -> slice -> press/pour -> zero-waste peel split.
 */
export function computeSqueezeState(rawProgress: number): SqueezeChoreographyState {
  const p = clamp01(rawProgress);

  let phase: SqueezeChoreographyState['phase'] = 'whole';
  if (p >= 0.74) phase = 'circular';
  else if (p >= 0.42) phase = 'pressing';
  else if (p >= 0.16) phase = 'slicing';

  const orangeSplitOffset = clamp01((p - 0.12) / 0.24);
  const pressDropProgress = clamp01((p - 0.34) / 0.34);
  const juiceStreamOpacity =
    p < 0.38 ? 0 : p < 0.76 ? clamp01((p - 0.38) / 0.12) : clamp01(1 - (p - 0.76) / 0.16);
  const glassFillPercent = Math.round(18 + 82 * easeOutCubic(clamp01((p - 0.32) / 0.46)));
  const peelSplitDistance = easeOutCubic(clamp01((p - 0.66) / 0.32));

  return {
    phase,
    orangeSplitOffset: Number(orangeSplitOffset.toFixed(3)),
    pressDropProgress: Number(pressDropProgress.toFixed(3)),
    juiceStreamOpacity: Number(juiceStreamOpacity.toFixed(3)),
    glassFillPercent,
    peelSplitDistance: Number(peelSplitDistance.toFixed(3)),
  };
}

/**
 * Returns which hemisphere supplies peak Valencia oranges for a given month (0 = Jan .. 11 = Dec).
 * Egypt: Nov (10), Dec (11), Jan (0), Feb (1), Mar (2), Apr (3)
 * South Africa: May (4) .. Oct (9)
 */
export function getActiveHarvestHemisphere(monthIndex: number): 'egypt' | 'south-africa' {
  const normalized = ((Math.floor(monthIndex) % 12) + 12) % 12;
  if (normalized >= 4 && normalized <= 9) {
    return 'south-africa';
  }
  return 'egypt';
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_PATTERN = /^[+\d\s()-]{8,20}$/;

/**
 * Validates partner / event inquiry form fields strictly.
 */
export function validatePartnerInquiry(input: PartnerInquiryInput): PartnerInquiryValidation {
  const errors: Partial<Record<keyof PartnerInquiryInput, string>> = {};

  if (!input.fullName.trim() || input.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name.';
  }

  if (!input.email.trim() || !EMAIL_PATTERN.test(input.email.trim())) {
    errors.email = 'Please enter a valid work or personal email address.';
  }

  if (!input.phone.trim() || !PHONE_PATTERN.test(input.phone.trim())) {
    errors.phone = 'Please enter a valid contact phone number (at least 8 digits).';
  }

  if (!input.venueName.trim() || input.venueName.trim().length < 2) {
    errors.venueName = 'Please share the mall, airport, company, or event venue name.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export type RitualStageStatus = 'completed' | 'active' | 'upcoming';

export interface RitualFlowProgress {
  activeIndex: number;
  conduitPercent: number;
  stages: RitualStageStatus[];
}

/**
 * Computes progressive stage states and continuous conduit fill percentage [0..100]
 * for the 5-stage transparent ritual flow (Procure -> Sanitize -> Load -> Extract -> Serve).
 */
export function computeRitualStageStates(
  activeIndex: number,
  totalStages = 5,
): RitualFlowProgress {
  const safeTotal = Math.max(1, Math.floor(totalStages));
  const clamped = Math.max(0, Math.min(safeTotal - 1, Math.floor(activeIndex)));
  const conduitPercent = safeTotal === 1 ? 100 : Math.round((clamped / (safeTotal - 1)) * 100);
  const stages: RitualStageStatus[] = Array.from({ length: safeTotal }, (_, i) => {
    if (i < clamped) return 'completed';
    if (i === clamped) return 'active';
    return 'upcoming';
  });

  return {
    activeIndex: clamped,
    conduitPercent,
    stages,
  };
}

/**
 * Maps a glass fill percentage [0..100] to the SVG Y coordinate of the liquid surface
 * inside a crystal glass cavity bounded by [topY (full), bottomY (empty)].
 */
export function computeJuiceSurfaceY(
  fillPercent: number,
  topY = 88,
  bottomY = 236,
): number {
  const ratio = clamp01(fillPercent / 100);
  return Number((bottomY - ratio * (bottomY - topY)).toFixed(1));
}

export interface RectBox {
  left: number;
  top: number;
  width: number;
  height: number;
}

export interface NodeConnectorGeometry {
  startX: number;
  startY: number;
  endX: number;
  endY: number;
  path: string;
}

/**
 * Computes a clean horizontal-tangent cubic Bezier connector from the outer rim
 * of a circular nutrition node to an anchor point on the center box border.
 */
export function computeNodeConnectorPath(
  nodeBox: RectBox,
  centerBox: RectBox,
  side: 'left' | 'right',
  anchorRatio = 0.5,
): NodeConnectorGeometry {
  const clampedAnchor = clamp01(anchorRatio);
  const startX = Number(
    (side === 'left' ? nodeBox.left + nodeBox.width : nodeBox.left).toFixed(1),
  );
  const startY = Number((nodeBox.top + nodeBox.height / 2).toFixed(1));
  const endX = Number(
    (side === 'left' ? centerBox.left : centerBox.left + centerBox.width).toFixed(1),
  );
  const endY = Number((centerBox.top + centerBox.height * clampedAnchor).toFixed(1));
  const midX = Number(((startX + endX) / 2).toFixed(1));

  return {
    startX,
    startY,
    endX,
    endY,
    path: `M ${startX} ${startY} C ${midX} ${startY}, ${midX} ${endY}, ${endX} ${endY}`,
  };
}

/**
 * Resolves the active comparison rival by ID, safely falling back to the first
 * available packaged rival (Carbonated Sodas) if an unknown ID is supplied.
 */
export function resolveComparisonRival<T extends { id: string }>(
  rivals: readonly T[],
  requestedId: string,
): T {
  const match = rivals.find((item) => item.id === requestedId);
  if (match) return match;
  return rivals[0];
}




