// Checks what visitors really get, after a launch: npm run live
// It only reads pages. Give it another address to check that copy instead: npm run live http://localhost:4321
import { rows } from './urls.mjs';

const site = 'https://www.kneejar.com', base = (process.argv[2] ?? site).replace(/\/$/, ''), problems = [], bad = text => problems.push(text);
const files = new Set(), collect = text => { for (const [f] of text.matchAll(/\/_astro\/[\w.-]+\.\w+/g)) files.add(f); };

// one second try, so a hiccup on the line isn't reported as a broken page
async function get(url, options = {}) {
  const go = () => fetch(url, { redirect: 'manual', signal: AbortSignal.timeout(20000), ...options });
  try { return await go().catch(go); } catch (e) { bad(`${url} can't be reached: ${e.cause?.code ?? e.message}`); }
}
async function each(list, check) {
  const left = [...list];
  await Promise.all(Array.from({ length: 8 }, async () => { while (left.length) await check(left.shift()); }));
}

const wanted = [1, 2, 3, 5].flatMap(n => rows(n).map(([address, answer, extra]) => ({ n, address, extra, status: n === 5 ? 404 : Number(answer) })));
await each(wanted, async ({ n, address, extra, status }) => {
  const r = await get(base + address);
  if (!r) return;
  if (r.status !== status) return bad(`${address} should answer ${status}, it answers ${r.status}`);
  const to = r.headers.get('location'), type = r.headers.get('content-type') ?? '';
  if (status === 301 && '`' + new URL(to, base).pathname + '`' !== extra) bad(`${address} should go to ${extra}, it goes to ${to}`);
  if (n === 2 && !type.startsWith(extra)) bad(`${address} should be ${extra}, it is ${type}`);
  if (status !== 200 || !type.startsWith('text/html')) return;
  const html = await r.text();
  collect(html);
  if (!html.includes('http-equiv="content-security-policy"')) bad(`${address} is still the old site, or lost its content policy`);
  if (!html.includes('href="mailto:') || html.includes('/cdn-cgi/l/email-protection')) bad(`${address} has a scrambled email link`);
});
await each([...files].filter(f => f.endsWith('.css')), async f => { const r = await get(base + f); if (r?.ok) collect(await r.text()); });
await each(files, async f => { const r = await get(base + f, { method: 'HEAD' }); if (r && r.status !== 200) bad(`${f} answers ${r.status}`); });
if (!files.size) bad('no page uses any of the new files');

// every form of the domain has to end on the secure address
const forms = base === site ? rows(4).map(r => r[0]) : [];
await each(forms, async url => { const r = await get(url, { redirect: 'follow' }); if (r && (r.status !== 200 || r.url !== site + '/')) bad(`${url} ends on ${r.url} with ${r.status}`); });

console.log(problems.length ? `${problems.length} PROBLEMS at ${base}\n- ${problems.join('\n- ')}` : `All good at ${base}: ${wanted.length + forms.length} addresses and ${files.size} files.`);
process.exitCode = problems.length ? 1 : 0;
