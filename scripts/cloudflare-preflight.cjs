// Verify the Direct Upload destination, creating the first static-only project if absent.
// Tokens stay in environment variables and are never logged.
const fs = require('node:fs');

async function preflight(env = process.env, fetcher = fetch) {
  const token = env.CLOUDFLARE_API_TOKEN;
  const account = env.CLOUDFLARE_ACCOUNT_ID;
  const name = env.CLOUDFLARE_PAGES_PROJECT;
  if (!token || !account || !name) throw new Error('Save both Cloudflare repository secrets and the CLOUDFLARE_PAGES_PROJECT variable before deployment.');
  if (!/^[a-f0-9]{32}$/i.test(account)) throw new Error('CLOUDFLARE_ACCOUNT_ID must be the 32-character account ID, not a zone ID or email.');
  if (!/^[a-z0-9](?:[a-z0-9-]{0,56}[a-z0-9])?$/.test(name)) throw new Error('Invalid Pages project name. Use the name shown in the Cloudflare dashboard.');
  const endpoint = `https://api.cloudflare.com/client/v4/accounts/${account}/pages/projects`;
  const headers = { Authorization: `Bearer ${token}`, Accept: 'application/json' };
  let response = await fetcher(`${endpoint}/${name}`, {
    headers,
    signal: AbortSignal.timeout(20000)
  });
  if (response.status === 404) {
    response = await fetcher(endpoint, {
      method: 'POST', headers: { ...headers, 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, production_branch: 'main' }),
      signal: AbortSignal.timeout(20000)
    });
    if (!response.ok) throw new Error(`Cloudflare project creation returned HTTP ${response.status}. Check Pages Edit permission and account project limits.`);
  }
  if (!response.ok) throw new Error(`Cloudflare project check returned HTTP ${response.status}. Check the account ID, project name and Pages Edit token permission.`);
  const body = await response.json();
  const project = body.result;
  if (!body.success || !project || project.name !== name) throw new Error('Cloudflare did not return the expected Pages project.');
  if (project.source != null) throw new Error('This is a Git-connected Pages project. Create a Direct Upload project to avoid Cloudflare Git builds; no files were uploaded.');
  if (!/^[a-z0-9][a-z0-9._/-]{0,99}$/i.test(project.production_branch || '')) throw new Error('Cloudflare returned an unexpected production branch; no files were uploaded.');
  const url = new URL(`https://${project.subdomain}`);
  if (!url.hostname.endsWith('.pages.dev') || url.pathname !== '/' || url.username || url.password || url.port || url.search || url.hash) throw new Error('Cloudflare returned an unexpected production subdomain.');
  return { url: url.origin, branch: project.production_branch };
}

if (require.main === module) {
  preflight().then(({ url, branch }) => {
    if (process.env.GITHUB_OUTPUT) fs.appendFileSync(process.env.GITHUB_OUTPUT, `production_url=${url}\nproduction_branch=${branch}\n`);
    if (process.env.GITHUB_STEP_SUMMARY) fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, `## iPhone Safari 測試網址\n\n[開啟正式站台](${url})\n\n本次流程僅檢查並直接上傳 site/，不執行 Cloudflare Git 建置。\n`);
    console.log(`Direct Upload project confirmed. Production URL: ${url}`);
  }).catch(error => { console.error(error.message); process.exitCode = 1; });
}
module.exports = { preflight };
