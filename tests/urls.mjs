// The addresses in URLS.md, by table number: rows(1) gives [address, answer, the third column]
import fs from 'node:fs';

const notes = fs.readFileSync('URLS.md', 'utf8').split(/^## /m), section = n => notes.find(s => s.startsWith(`${n}. `));
export const rows = n => [...section(n).matchAll(/^\| `((?:\/|https?:)[^`]*)` \| ([^|]+) \| ?([^|\n]*)/gm)].map(m => [m[1], m[2].trim(), m[3].trim()]);
