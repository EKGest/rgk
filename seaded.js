// API on Google'i skripti aadress (lõpeb /exec). Võtmeid ega andmeid siia ei panda, see fail on avalik.
const API = 'https://script.google.com/macros/s/AKfycbwJcstjLtdrXFu0VRrggF32_-ftYKVY0sLBWXsfrDHQJF2lyZYGYp8ADDJFHyPtZRkcOQ/exec';
const RGK = {
  TEL: '37254740446', TEL_KIRJAS: '+372 5474 0446',
  loe() { try { return JSON.parse(localStorage.getItem('rgk')) || {}; } catch { return {}; } },
  hoia(o) { try { localStorage.setItem('rgk', JSON.stringify(o)); return true; } catch { return false; } },
  // Riigipühad, et neid ei loetaks puuduolevaks tööpäevaks.
  vaba(p) {
    const [a, k, d] = p.split('-').map(Number), n = new Date(a, k - 1, d).getDay();
    if (n % 6 === 0 || ['01-01', '02-24', '05-01', '06-23', '06-24', '08-20', '12-24', '12-25', '12-26'].includes(p.slice(5))) return true;
    const g = a % 19, c = a / 100 | 0, h = (c - (c >> 2) - ((8 * c + 13) / 25 | 0) + 19 * g + 15) % 30, i = h - (h / 28 | 0) * (1 - (29 / (h + 1) | 0) * ((21 - g) / 11 | 0));
    const j = (a + (a >> 2) + i + 2 - c + (c >> 2)) % 7, l = i - j, m = 3 + ((l + 40) / 44 | 0), r = new Date(a, m - 1, l + 28 - 31 * (m >> 2) - 2);
    return r.getMonth() === k - 1 && r.getDate() === d; // suur reede
  },
  async kysi(o) {
    const k = new AbortController(), t = setTimeout(() => k.abort(), 40000);
    try {
      const r = await fetch(API, {method: 'POST', body: JSON.stringify(o), credentials: 'omit', signal: k.signal});
      const v = await r.json();
      if (!v.ok) { const e = new Error(v.viga); e.vastus = true; throw e; }
      return v;
    } finally { clearTimeout(t); }
  },
};
if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js');
