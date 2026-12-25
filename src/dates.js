// Every date on the site is Toronto time, wherever the build runs
const zone = 'America/Toronto';
const parts = new Intl.DateTimeFormat('en-US', { timeZone: zone, timeZoneName: 'longOffset' });
const offset = date => parts.formatToParts(date).find(p => p.type === 'timeZoneName').value.slice(3); // "-05:00"
const minutes = date => { const [h, m] = offset(date).split(':').map(Number); return h * 60 - m; };
const local = date => new Date(date.getTime() + minutes(date) * 60000);

// a plain day such as 2026-11-07 is read as midnight in London. Make it midnight in Toronto
export const fromToronto = date => date.getTime() % 86400000 ? date : new Date(date.getTime() - minutes(date) * 60000);

export const isoDate = date => local(date).toISOString().slice(0, 19) + offset(date); // 2026-11-07T00:00:00-05:00
export const feedDate = date => local(date).toUTCString().replace('GMT', offset(date).replace(':', '')); // Sat, 07 Nov 2026 00:00:00 -0500
export const longDate = date => date.toLocaleDateString('en-US', { timeZone: zone, year: 'numeric', month: 'long', day: 'numeric' });
export const shortDate = (date, year) => date.toLocaleDateString('en-US', { timeZone: zone, month: 'short', day: 'numeric', year: year ? 'numeric' : undefined });
export const yearOf = date => local(date).getUTCFullYear();
