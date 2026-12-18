import test from 'node:test';
import assert from 'node:assert/strict';
import { resolveAssetUrl } from './assetUrl';

test('resolveAssetUrl works with root, relative, and GitHub Pages subpath bases', () => {
  assert.equal(
    resolveAssetUrl('/assets/aistudio/kiosk.jpg', '/'),
    '/assets/aistudio/kiosk.jpg',
  );
  assert.equal(
    resolveAssetUrl('/src/assets/images/mall.jpg', './'),
    './src/assets/images/mall.jpg',
  );
  assert.equal(
    resolveAssetUrl('assets/aistudio/kiosk.jpg', '/Citraaha-portal/'),
    '/Citraaha-portal/assets/aistudio/kiosk.jpg',
  );
  assert.equal(
    resolveAssetUrl('/assets/aistudio/kiosk.jpg', '/Citraaha-portal'),
    '/Citraaha-portal/assets/aistudio/kiosk.jpg',
  );
});
