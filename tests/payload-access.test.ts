import assert from 'node:assert/strict';
import test from 'node:test';
import { canBootstrapAdmin, projectReadAccess, canUploadMedia } from '../src/lib/payload-access.ts';

test('anonymous project reads are limited to published records', () => {
  assert.deepEqual(projectReadAccess(null), { _status: { equals: 'published' } });
  assert.equal(projectReadAccess({ id: 1 }), true);
});

test('initial administrator creation is local development only', () => {
  assert.equal(canBootstrapAdmin({ nodeEnv: 'development', allow: 'true' }), true);
  assert.equal(canBootstrapAdmin({ nodeEnv: 'production', allow: 'true' }), false);
  assert.equal(canBootstrapAdmin({ nodeEnv: 'development', allow: 'true', vercel: '1' }), false);
  assert.equal(canBootstrapAdmin({ nodeEnv: 'development' }), false);
});

test('media writes require both an administrator and configured durable storage', () => {
  assert.equal(canUploadMedia(null, true), false);
  assert.equal(canUploadMedia({ id: 1 }, false), false);
  assert.equal(canUploadMedia({ id: 1 }, true), true);
});
