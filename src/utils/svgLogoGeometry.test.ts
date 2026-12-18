import test from 'node:test';
import assert from 'node:assert/strict';
import { CITRAAHA_ICON_SVG, CITRAAHA_WORDMARK_SVG } from '../data/citraahaLogoSvg';
import {
  parseSvgViewBox,
  computeSvgNormalizationTransform,
  classifyLogoShapes,
  extractSvgElementsFor2D,
  isWordmarkColonPath,
} from './svgLogoGeometry';

test('parseSvgViewBox extracts exact official Citraaha viewBox dimensions', () => {
  const vb = parseSvgViewBox(CITRAAHA_ICON_SVG);
  assert.equal(vb.width, 63.82);
  assert.equal(vb.height, 91.07);
  assert.equal(vb.raw, '0 0 63.82 91.07');

  const custom = parseSvgViewBox('<svg viewBox="10 20 512 600"><path d="M0 0"/></svg>');
  assert.equal(custom.minX, 10);
  assert.equal(custom.minY, 20);
  assert.equal(custom.width, 512);
  assert.equal(custom.height, 600);
});

test('computeSvgNormalizationTransform scales arbitrary bounds to target world height', () => {
  const t = computeSvgNormalizationTransform(
    { minX: 0, maxX: 63.82, minY: 0, maxY: 91.07 },
    3.24,
  );
  assert.equal(t.centerX, 31.91);
  assert.equal(t.centerY, 45.535);
  assert.ok(Math.abs(t.scale - 3.24 / 91.07) < 1e-6);
});

test('classifyLogoShapes separates official Top A, Bottom C, and two colon dots', () => {
  // Approximate normalized world coordinates for the official 63.82x91.07 Citraaha SVG
  const classified = classifyLogoShapes([
    { id: 0, minX: -0.86, maxX: 0.86, minY: -0.02, maxY: 1.62, area: 0.82 }, // Top A chevron
    { id: 1, minX: -1.14, maxX: 1.14, minY: -1.62, maxY: 0.22, area: 1.85 }, // Bottom C cradle
    { id: 2, minX: -0.14, maxX: 0.14, minY: -0.34, maxY: -0.08, area: 0.05 }, // Top colon dot
    { id: 3, minX: -0.14, maxX: 0.14, minY: -0.72, maxY: -0.47, area: 0.05 }, // Bottom colon dot
  ]);

  const byId = new Map(classified.map((c) => [c.id, c]));
  assert.equal(byId.get(0)?.role, 'top-shell');
  assert.equal(byId.get(1)?.role, 'bottom-shell');
  assert.equal(byId.get(2)?.role, 'top-dot');
  assert.equal(byId.get(2)?.isCircularDot, true);
  assert.equal(byId.get(3)?.role, 'bottom-dot');
  assert.equal(byId.get(3)?.isCircularDot, true);
});

test('extractSvgElementsFor2D extracts all 4 official paths from canonical Citraaha SVG', () => {
  const parsed = extractSvgElementsFor2D(CITRAAHA_ICON_SVG);
  assert.equal(parsed.viewBox.raw, '0 0 63.82 91.07');
  assert.equal(parsed.elements.length, 4);
  assert.equal(parsed.elements.filter((e) => e.tag === 'path').length, 4);
});

test('extractSvgElementsFor2D extracts all 11 official paths from canonical Citraaha wordmark SVG', () => {
  const parsed = extractSvgElementsFor2D(CITRAAHA_WORDMARK_SVG);
  assert.equal(parsed.viewBox.raw, '0 0 245.05 49.99');
  assert.equal(parsed.elements.length, 11);
  assert.equal(parsed.elements.filter((e) => e.tag === 'path').length, 11);
});

test('isWordmarkColonPath isolates the 2 trailing colon dots from the 9 Citraaha letter paths', () => {
  const parsed = extractSvgElementsFor2D(CITRAAHA_WORDMARK_SVG);
  const paths = parsed.elements.filter((e) => e.tag === 'path' && e.attrs.d);
  const colonPaths = paths.filter((e) => isWordmarkColonPath(e.attrs.d, parsed.viewBox));
  const letterPaths = paths.filter((e) => !isWordmarkColonPath(e.attrs.d, parsed.viewBox));

  assert.equal(colonPaths.length, 2);
  assert.equal(letterPaths.length, 9);
  assert.ok(colonPaths.every((p) => p.attrs.d.startsWith('M240.') || p.attrs.d.startsWith('M241.')));
});
