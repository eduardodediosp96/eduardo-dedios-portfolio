import test from 'node:test';
import assert from 'node:assert/strict';
import { contact } from './contact.mjs';
const origin = 'https://example.org';
const body = {
  id: '76364421-7763-4112-8822-171573982112',
  topic: 'role',
  message: 'Hello',
  reply: 'test@example.org',
  token: 'test',
};
const env = {
  PORTFOLIO_ORIGIN: origin,
  CONTACT_TO: 'owner@example.org',
  CONTACT_LIMIT: { limit: () => ({ success: true }) },
};
function run(changes = {}, options = {}) {
  const calls = [];
  return contact(
    new Request(origin + '/contact', {
      method: 'POST',
      headers: {
        Origin: options.origin ?? origin,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ ...body, ...changes }),
    }),
    options.env ?? env,
    async (url, init) => {
      calls.push({ url, init });
      return Response.json(
        calls.length === 1
          ? {
              success: true,
              hostname: 'example.org',
              action: 'portfolio',
              ...options.check,
            }
          : (options.result ?? { id: 'ok' }),
      );
    },
  ).then(async (res) => [
    res.status,
    res.status === 403 ? false : (await res.json()).accepted,
    calls,
  ]);
}
test('accepts only after provider confirmation', async () => {
  const [status, accepted, calls] = await run();
  assert.equal(status, 202);
  assert.ok(accepted);
  const mail = JSON.parse(calls[1].init.body);
  assert.deepEqual(mail.to, [env.CONTACT_TO]);
  assert.equal(mail.reply_to, body.reply);
  assert.equal(calls[1].init.headers['Idempotency-Key'], body.id);
});
for (const [name, changes, options, status, count] of [
  ['origin', {}, { origin: 'https://other.example' }, 403, 0],
  [
    'rate',
    {},
    { env: { ...env, CONTACT_LIMIT: { limit: () => ({ success: false }) } } },
    429,
    0,
  ],
  ['topic', { topic: 'unknown' }, {}, 400, 0],
  ['address', { reply: 'a@b.com\nCc: a@b.com' }, {}, 400, 0],
  ['size', { message: 'a'.repeat(13000) }, {}, 413, 0],
  ['challenge', {}, { check: { success: false } }, 403, 1],
  ['host', {}, { check: { hostname: 'other.example' } }, 403, 1],
  ['action', {}, { check: { action: 'other' } }, 403, 1],
  ['provider', {}, { result: {} }, 502, 2],
])
  test(name, async () => {
    const [code, accepted, calls] = await run(changes, options);
    assert.deepEqual([code, accepted, calls.length], [status, false, count]);
  });
