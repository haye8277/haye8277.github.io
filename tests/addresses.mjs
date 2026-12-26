// Checks the finished build in dist/ against URLS.md, the way GitHub Pages will answer. Run it after a build: npm test
import fs from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';

const root = path.resolve('dist'), problems = [], bad = text => problems.push(text);
const isFile = file => fs.existsSync(file) && fs.statSync(file).isFile();
// exact spelling matters on GitHub, but Windows doesn't care, so compare with the real names on disk
const files = new Set(fs.readdirSync(root, { recursive: true, withFileTypes: true }).filter(f => f.isFile()).map(f => '/' + path.relative(root, path.join(f.parentPath, f.name)).replaceAll('\\', '/')));

// GitHub Pages rules: a folder shows its index.html, a folder without its slash is redirected, and .html (or .xml) can be left off
function ask(address) {
  const url = decodeURIComponent(address);
  if (url.endsWith('/')) return files.has(url + 'index.html') ? { status: 200, file: url + 'index.html' } : { status: 404 };
  if (files.has(url)) return { status: 200, file: url };
  if (files.has(url + '/index.html')) return { status: 301, to: url + '/' };
  const longer = ['.html', '.xml'].map(end => url + end).find(f => files.has(f));
  return longer ? { status: 200, file: longer } : { status: 404 };
}

// 1. every row in URLS.md
const notes = fs.readFileSync('URLS.md', 'utf8').split(/^## /m), section = n => notes.find(s => s.startsWith(`${n}. `));
const rows = n => [...section(n).matchAll(/^\| `(\/[^`]*)` \| ([^|]+) \| ?([^|\n]*)/gm)].map(m => [m[1], m[2].trim(), m[3].trim()]);
let count = 0;
for (const n of [1, 2, 3, 5]) for (const [address, answer, extra] of rows(n)) {
  const wanted = n === 5 ? 404 : Number(answer), got = ask(address); count++;
  if (got.status !== wanted) bad(`${address} should answer ${wanted}, it answers ${got.status}`);
  if (wanted === 301 && '`' + got.to + '`' !== extra) bad(`${address} should go to ${extra}, it goes to ${got.to}`);
}

// 2. the sitemap lists exactly the pages in table 1, and the feed the newest 10 posts, with addresses that never change
const read = file => fs.readFileSync(path.join(root, file), 'utf8'), site = 'https://www.kneejar.com';
const same = (name, got, wanted) => { for (const a of wanted) if (!got.includes(a)) bad(`${name} is missing ${a}`); for (const a of got) if (!wanted.includes(a)) bad(`${name} has ${a}, which isn't in URLS.md`); };
const pick = (text, tag) => [...text.matchAll(new RegExp(`<${tag}[^>]*>${site}([^<]*)</${tag}>`, 'g'))].map(m => m[1]);
same('sitemap.xml', pick(read('sitemap.xml'), 'loc'), rows(1).map(r => r[0]));
same('feed.xml', pick(read('feed.xml'), 'guid'), rows(1).filter(r => r[2] === 'yes').map(r => r[0]));

// 3. every page: a content policy that allows its own scripts and styles, one h1, a title, a description, a true canonical
// address, and no dead links inside the site
let links = 0;
for (const file of [...files].filter(f => f.endsWith('.html'))) {
  const whole = read(file), policy = whole.match(/<meta http-equiv="content-security-policy" content="([^"]+)"/)?.[1] ?? '';
  if (!policy.startsWith("default-src 'none'")) bad(`${file} has no content policy`);
  for (const [, tag, about, text] of whole.matchAll(/<(script|style)([^>]*)>([\s\S]*?)<\/\1>/g)) if (text && !about.includes('ld+json') && !policy.includes(createHash('sha256').update(text).digest('base64'))) bad(`${file} has a ${tag} its content policy blocks: ${text.trim().slice(0, 60)}`);
  if (/<[^>]*\s(style|on\w+)="/.test(whole)) bad(`${file} has a style or on... attribute, which its content policy blocks`);
  try { JSON.parse(whole.match(/ld\+json">([\s\S]*?)<\/script>/)[1]); } catch { bad(`${file} has no structured data that can be read`); }
  const html = whole.replace(/<script[\s\S]*?<\/script>/g, ''), own = file.replace(/index\.html$/, ''), first = re => html.match(re)?.[1];
  if ((html.match(/<h1[\s>]/g) ?? []).length !== 1) bad(`${own} doesn't have exactly one h1`);
  if (!first(/<title>([^<]+)<\/title>/)) bad(`${own} has no title`);
  if (!first(/<meta name="description" content="([^"]+)"/)) bad(`${own} has no description`);
  if (first(/<link rel="canonical" href="([^"]+)"/) !== site + own) bad(`${own} says its address is ${first(/<link rel="canonical" href="([^"]+)"/)}`);
  const targets = [...html.matchAll(/\s(?:href|src|poster)="([^"]*)"/g)].map(m => m[1]).concat([...html.matchAll(/\ssrcset="([^"]*)"/g)].flatMap(m => m[1].split(',').map(s => s.trim().split(' ')[0])), [...html.matchAll(/content="(https:\/\/www\.kneejar\.com\/[^"]*)"/g)].map(m => m[1]));
  for (const raw of targets) {
    const target = raw.replaceAll('&amp;', '&').replaceAll('&#38;', '&').replace(/^https?:\/\/(www\.)?kneejar\.com(?=\/|$)/, '');
    if (/^(https?:|mailto:|data:)/.test(target)) continue;
    links++; const [where, hash] = target.split('#'), page = where.split('?')[0];
    const hit = page ? ask(page) : { status: 200, file };
    if (hit.status !== 200) bad(`${own} links to ${raw}, which answers ${hit.status}`);
    else if (hash && !new RegExp(`\\sid="${hash}"`).test(read(hit.file))) bad(`${own} links to ${raw}, but nothing there is called #${hash}`);
  }
}

// 4. nothing private or unfinished is published. The list of private files is .gitignore itself
const hidden = fs.readFileSync('.gitignore', 'utf8').split(/\r?\n/).filter(l => /\.\w+$/.test(l)).map(l => path.basename(l));
for (const f of files) if (hidden.includes(path.basename(f)) || /\.(md|map|scss|astro|mjs|yml|psd)$/i.test(f) || /\/\.(?!nojekyll)/.test(f)) bad(`${f} must not be published`);

console.log(problems.length ? `${problems.length} PROBLEMS\n- ${problems.join('\n- ')}` : `All good: ${count} addresses, ${links} links and files, ${files.size} files published.`);
process.exit(problems.length ? 1 : 0);
