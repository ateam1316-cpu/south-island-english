const { test } = require('node:test');
const assert = require('node:assert/strict');
const { preflight } = require('./cloudflare-preflight.cjs');
const env = { CLOUDFLARE_API_TOKEN: 'test-placeholder-only', CLOUDFLARE_ACCOUNT_ID: '0'.repeat(32), CLOUDFLARE_PAGES_PROJECT: 'south-island-english' };
const project = { name: env.CLOUDFLARE_PAGES_PROJECT, source: null, production_branch: 'production', subdomain: 'south-island-english.pages.dev' };
const result = p => ({ ok: true, status: 200, json: async () => ({ success: true, result: p }) });

test('uses the actual production branch of an existing Direct Upload project', async () => {
  let count = 0;
  const output = await preflight(env, async () => { count++; return result(project); });
  assert.deepEqual(output, { url: 'https://south-island-english.pages.dev', branch: 'production' });
  assert.equal(count, 1);
});
test('creates a missing Direct Upload project without connecting Git', async () => {
  const requests = [];
  const output = await preflight(env, async (url, init) => {
    requests.push({ url, init });
    return requests.length === 1 ? { ok: false, status: 404 } : result({ ...project, production_branch: 'main' });
  });
  assert.equal(requests.length, 2);
  assert.equal(requests[1].init.method, 'POST');
  assert.deepEqual(JSON.parse(requests[1].init.body), { name: env.CLOUDFLARE_PAGES_PROJECT, production_branch: 'main' });
  assert.equal(output.branch, 'main');
});
test('rejects Git-connected projects before uploading', async () => {
  await assert.rejects(preflight(env, async () => result({ ...project, source: { type: 'github' } })), /Git-connected/);
});
test('missing or malformed settings cannot trigger network requests', async () => {
  const unexpected = async () => { throw new Error('Network should not be called'); };
  await assert.rejects(preflight({}, unexpected), /Save both/);
  await assert.rejects(preflight({ ...env, CLOUDFLARE_ACCOUNT_ID: 'incorrect' }, unexpected), /account ID/);
  await assert.rejects(preflight({ ...env, CLOUDFLARE_PAGES_PROJECT: 'site --unsafe' }, unexpected), /Invalid Pages project name/);
});
test('permission errors, malformed results and untrusted URLs stop deployment', async () => {
  await assert.rejects(preflight(env, async () => ({ ok: false, status: 403 })), /HTTP 403/);
  await assert.rejects(preflight(env, async () => result({ ...project, name: 'different' })), /expected Pages project/);
  await assert.rejects(preflight(env, async () => result({ ...project, subdomain: 'untrusted.example' })), /unexpected production subdomain/);
  await assert.rejects(preflight(env, async () => result({ ...project, production_branch: 'main\nextra-output=wrong' })), /unexpected production branch/);
});
