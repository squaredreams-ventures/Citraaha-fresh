/**
 * Pure, DOM-free SVG logo geometry utilities used by both the 2D vector component
 * and the 3D Three.js SVGLoader glass-and-juice extrusion pipeline.
 */

export interface SvgViewBox {
  minX: number;
  minY: number;
  width: number;
  height: number;
  raw: string;
}

export interface SvgShapeMetrics {
  id: number;
  minX: number;
  maxX: number;
  minY: number;
  maxY: number;
  area: number;
}

export type LogoPartRole = 'top-shell' | 'bottom-shell' | 'top-dot' | 'bottom-dot';

export interface ClassifiedLogoShape {
  id: number;
  role: LogoPartRole;
  isCircularDot: boolean;
  centerX: number;
  centerY: number;
  radius: number;
}

export interface ParsedSvg2DElement {
  tag: 'path' | 'circle' | 'ellipse' | 'rect' | 'polygon';
  attrs: Record<string, string>;
}

/**
 * Extracts normalized viewBox dimensions from raw SVG markup.
 */
export function parseSvgViewBox(svgMarkup: string): SvgViewBox {
  const vbMatch = svgMarkup.match(/viewBox\s*=\s*["']\s*([^"']+)\s*["']/i);
  if (vbMatch) {
    const nums = vbMatch[1]
      .trim()
      .split(/[\s,]+/)
      .map(Number)
      .filter((n) => Number.isFinite(n));
    if (nums.length === 4 && nums[2] > 0 && nums[3] > 0) {
      return {
        minX: nums[0],
        minY: nums[1],
        width: nums[2],
        height: nums[3],
        raw: `${nums[0]} ${nums[1]} ${nums[2]} ${nums[3]}`,
      };
    }
  }

  const wMatch = svgMarkup.match(/\bwidth\s*=\s*["']\s*([\d.]+)/i);
  const hMatch = svgMarkup.match(/\bheight\s*=\s*["']\s*([\d.]+)/i);
  const width = wMatch ? Number(wMatch[1]) : 100;
  const height = hMatch ? Number(hMatch[1]) : 118;
  const safeW = Number.isFinite(width) && width > 0 ? width : 100;
  const safeH = Number.isFinite(height) && height > 0 ? height : 118;

  return {
    minX: 0,
    minY: 0,
    width: safeW,
    height: safeH,
    raw: `0 0 ${safeW} ${safeH}`,
  };
}

/**
 * Computes uniform scale & origin offset to center any SVG bounding box at (0, 0)
 * with a consistent target height in Three.js world units.
 */
export function computeSvgNormalizationTransform(
  bounds: { minX: number; maxX: number; minY: number; maxY: number },
  targetHeight = 3.28,
): { scale: number; centerX: number; centerY: number } {
  const width = Math.max(bounds.maxX - bounds.minX, 1e-4);
  const height = Math.max(bounds.maxY - bounds.minY, 1e-4);
  const maxSpan = Math.max(height, width * 0.92);
  return {
    scale: targetHeight / maxSpan,
    centerX: (bounds.minX + bounds.maxX) * 0.5,
    centerY: (bounds.minY + bounds.maxY) * 0.5,
  };
}

/**
 * Classifies arbitrary parsed SVG shapes into upper/lower structural shells and
 * the two central colon ":" dots based on bounding area, aspect ratio, and centroid.
 * Expects world-space (+Y up) coordinates.
 */
export function classifyLogoShapes(shapes: SvgShapeMetrics[]): ClassifiedLogoShape[] {
  if (shapes.length === 0) return [];

  const maxArea = Math.max(...shapes.map((s) => Math.abs(s.area)), 1e-6);
  const overallMinY = Math.min(...shapes.map((s) => s.minY));
  const overallMaxY = Math.max(...shapes.map((s) => s.maxY));
  const overallMidY = (overallMinY + overallMaxY) * 0.5;
  const overallMinX = Math.min(...shapes.map((s) => s.minX));
  const overallMaxX = Math.max(...shapes.map((s) => s.maxX));
  const overallMidX = (overallMinX + overallMaxX) * 0.5;
  const overallSpanX = Math.max(overallMaxX - overallMinX, 1e-4);

  const dotCandidates: Array<SvgShapeMetrics & { cx: number; cy: number; w: number; h: number }> = [];
  const shellCandidates: Array<SvgShapeMetrics & { cx: number; cy: number; w: number; h: number }> = [];

  for (const s of shapes) {
    const w = Math.max(s.maxX - s.minX, 1e-4);
    const h = Math.max(s.maxY - s.minY, 1e-4);
    const cx = (s.minX + s.maxX) * 0.5;
    const cy = (s.minY + s.maxY) * 0.5;
    const aspect = Math.max(w, h) / Math.min(w, h);
    const areaRatio = Math.abs(s.area) / maxArea;
    const nearCenterX = Math.abs(cx - overallMidX) <= overallSpanX * 0.25;

    if (areaRatio < 0.24 && aspect < 1.45 && nearCenterX) {
      dotCandidates.push({ ...s, cx, cy, w, h });
    } else {
      shellCandidates.push({ ...s, cx, cy, w, h });
    }
  }

  // Sort dot candidates top-to-bottom (+Y descending)
  dotCandidates.sort((a, b) => b.cy - a.cy);

  const result: ClassifiedLogoShape[] = [];

  dotCandidates.forEach((d, index) => {
    const aspect = Math.max(d.w, d.h) / Math.min(d.w, d.h);
    result.push({
      id: d.id,
      role: index === 0 ? 'top-dot' : 'bottom-dot',
      isCircularDot: aspect < 1.15,
      centerX: d.cx,
      centerY: d.cy,
      radius: (d.w + d.h) * 0.25,
    });
  });

  // Sort structural shells top-to-bottom (+Y descending)
  shellCandidates.sort((a, b) => b.cy - a.cy);
  const splitY =
    shellCandidates.length === 2
      ? (shellCandidates[0].cy + shellCandidates[1].cy) * 0.5
      : overallMidY;

  shellCandidates.forEach((sh) => {
    result.push({
      id: sh.id,
      role: sh.cy >= splitY ? 'top-shell' : 'bottom-shell',
      isCircularDot: false,
      centerX: sh.cx,
      centerY: sh.cy,
      radius: (sh.w + sh.h) * 0.25,
    });
  });

  return result;
}

/**
 * Extracts primitive shape elements (<path>, <circle>, <ellipse>, <rect>, <polygon>)
 * from raw SVG markup so the 2D React brand component renders 1:1 from the exact same SVG string.
 */
export function extractSvgElementsFor2D(svgMarkup: string): {
  viewBox: SvgViewBox;
  elements: ParsedSvg2DElement[];
} {
  const viewBox = parseSvgViewBox(svgMarkup);
  const elements: ParsedSvg2DElement[] = [];

  const tagRegex = /<(path|circle|ellipse|rect|polygon)\b([^>]*?)\/?>(?:<\/\1>)?/gi;
  let match: RegExpExecArray | null;

  while ((match = tagRegex.exec(svgMarkup)) !== null) {
    const tag = match[1].toLowerCase() as ParsedSvg2DElement['tag'];
    const rawAttrs = match[2];
    const attrs: Record<string, string> = {};

    const attrRegex = /([a-zA-Z_:][\w:.-]*)\s*=\s*(?:"([^"]*)"|'([^']*)')/g;
    let attrMatch: RegExpExecArray | null;
    while ((attrMatch = attrRegex.exec(rawAttrs)) !== null) {
      const name = attrMatch[1];
      const value = attrMatch[2] ?? attrMatch[3] ?? '';
      attrs[name] = value;
    }

    elements.push({ tag, attrs });
  }

  return { viewBox, elements };
}

/**
 * Classifies whether a `<path d="...">` inside the official Citraaha: wordmark SVG
 * belongs to the trailing two-dot colon `:` mark (rather than the `Citraaha` letters).
 */
export function isWordmarkColonPath(d: string, viewBox: SvgViewBox): boolean {
  const moveMatch = d.trim().match(/^M\s*(-?\d*\.?\d+)/i);
  if (!moveMatch) return false;
  const startX = Number(moveMatch[1]);
  if (!Number.isFinite(startX)) return false;
  return startX >= viewBox.minX + viewBox.width * 0.96;
}

