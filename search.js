// Search logic only. No page code here, so it is easy to read and test.
const SUFFIXES = ['private', 'pvt', 'limited', 'ltd', 'llp'];
const words = s => s.toLowerCase().replace(/&/g, ' and ').split(/[^a-z0-9]+/).filter(Boolean);

// Edit distance where swapping two neighbouring letters counts as one mistake.
function distance(a, b) {
  const d = [...Array(a.length + 1)].map((_, i) => [i, ...Array(b.length).fill(0)]);
  for (let j = 0; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++)
    for (let j = 1; j <= b.length; j++) {
      d[i][j] = Math.min(d[i-1][j] + 1, d[i][j-1] + 1, d[i-1][j-1] + (a[i-1] === b[j-1] ? 0 : 1));
      if (i > 1 && j > 1 && a[i-1] === b[j-2] && a[i-2] === b[j-1]) d[i][j] = Math.min(d[i][j], d[i-2][j-2] + 1);
    }
  return d[a.length][b.length];
}

// How well one typed word matches one word of a name (0 to 1).
function wordScore(q, w, extra) {
  if (q === w) return 1;
  if (w.startsWith(q)) return q.length > 1 ? 0.92 : 0.6;
  const allowed = (q.length < 4 ? 0 : q.length < 8 ? 1 : 2) + (q.length > 3 ? extra : 0);
  const d = distance(q, w);
  if (d <= allowed) return 0.85 - 0.1 * d;
  if (q.length >= 5 && distance(q, w.slice(0, q.length)) <= 1) return 0.65; // half-typed with a typo
  return 0;
}

function parseQuery(raw) {
  const all = words(raw.slice(0, 120));
  const core = all.filter(t => !SUFFIXES.some(s => t === s || (t.length > 4 && distance(t, s) === 1)));
  const main = core.filter(t => t !== 'india');
  return { core, main: main.length ? main : core, squashed: core.join(''),
           number: raw.replace(/[^a-z0-9]/gi, '').toUpperCase() };
}

function nameScore(q, name, extra) {
  const nw = words(name).filter(t => !SUFFIXES.includes(t));
  const scores = q.main.map(t => Math.max(0, ...nw.map(w => wordScore(t, w, extra))));
  const hit = scores.filter(Boolean).length;
  // Normally every typed word must match. In "did you mean" mode, one is enough.
  let score = (extra ? hit > 0 : hit === scores.length) ? scores.reduce((a, b) => a + b, 0) / scores.length : 0;

  // Handles missing or extra spaces: "bluepeakinfra", "blue peak".
  const joined = nw.join('');
  if (q.squashed.length >= 6) {
    const d = distance(q.squashed, joined.slice(0, q.squashed.length));
    if (d <= 2) score = Math.max(score, 0.86 - 0.1 * d);
  }
  if (!score) return 0;
  if (q.squashed === joined) score += 0.2;                          // exact name
  if (q.core.includes('india') !== nw.includes('india')) score -= 0.03; // "X" vs "X India"
  return score - Math.max(0, nw.length - q.core.length) * 0.005;
}

// Returns { score, via } or null. via is 'name', 'old' or 'number'.
function match(company, q, extra = 0) {
  const n = q.number, cin = company.company_number;
  if (/\d{4}/.test(n)) {
    if (cin.includes(n)) return { score: 2, via: 'number' };
    if (n.length >= 18) {
      const d = distance(n, cin);
      if (d <= 2) return { score: 1.5 - 0.1 * d, via: 'number' };
    }
    if (n.length >= 10) return null;
  }
  if (!q.core.length) return null;
  const now = nameScore(q, company.name, extra);
  const old = company.old_name ? nameScore(q, company.old_name, extra) - 0.02 : 0;
  if (now <= 0 && old <= 0) return null;
  return now >= old ? { score: now, via: 'name' } : { score: old, via: 'old' };
}
