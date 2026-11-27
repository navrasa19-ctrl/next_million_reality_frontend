import test from 'node:test';
import assert from 'node:assert/strict';
import { apiFetch } from '../lib/api/client.ts';

test('preserves a successful OTP challenge response', async (t) => {
  t.mock.method(globalThis, 'fetch', async () => Response.json({ challenge_id: 'challenge', expires_in_seconds: 300 }, { status: 202 }));
  const result = await apiFetch('/auth/otp/request', { method: 'POST', body: '{}' });
  assert.equal(result.status, 202);
  assert.equal(result.data.challenge_id, 'challenge');
  assert.equal(result.error, undefined);
});

test('preserves backend rejection rather than reporting success', async (t) => {
  t.mock.method(globalThis, 'fetch', async () => Response.json({ error: { code: 'OTP_INCORRECT', message: 'Incorrect verification code.' } }, { status: 400 }));
  const result = await apiFetch('/auth/otp/verify', { method: 'POST', body: '{}' });
  assert.equal(result.status, 400);
  assert.equal(result.error.code, 'OTP_INCORRECT');
  assert.equal(result.data, undefined);
});

test('handles an empty successful logout response', async (t) => {
  t.mock.method(globalThis, 'fetch', async () => new Response(null, { status: 204 }));
  const result = await apiFetch('/account/logout', { method: 'POST' });
  assert.equal(result.status, 204);
  assert.equal(result.error, undefined);
});

test('returns a timeout instead of a success for a stalled request', async (t) => {
  t.mock.method(globalThis, 'fetch', async (_url, { signal }) => new Promise((_, reject) => {
    signal.addEventListener('abort', () => reject(signal.reason), { once: true });
  }));
  const result = await apiFetch('/auth/otp/request', { method: 'POST' }, 5);
  assert.equal(result.status, 408);
  assert.equal(result.error.code, 'TIMEOUT');
});
