// Copied here by game/deploy.mjs in the combat-latin project. Change it there.
// The part of the site that runs on Netlify: the first page, the counting and the private numbers page.
// Uses Netlify Blobs over plain fetch, so it needs no packages. Each event is one empty blob, and its key holds the data.
import crypto from 'node:crypto';
import zlib from 'node:zlib';
import { EXPERIMENTS, EVENTS } from './experiments.mjs';
import { numbers, page } from './numbers.mjs';
import html from './page.mjs'; // made by deploy.mjs
import settings from './settings.mjs'; // made by deploy.mjs

const YEAR = 365 * 86400;
const BOT = /bot|crawl|spider|slurp|preview|facebookexternalhit|lighthouse|headless/i;
const sha = (s) => crypto.createHash('sha256').update(s);
const { names, keyHash } = settings;
const hashes = [...html.matchAll(/<script(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/g)].map((m) => `'sha256-${sha(m[1]).digest('base64')}'`).join(' ');
const CSP = `default-src 'self'; script-src 'self' ${hashes}; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self' data:; connect-src 'self'; object-src 'none'; base-uri 'none'; form-action 'self'; frame-ancestors 'self'`;
const SAFE = { 'X-Content-Type-Options': 'nosniff', 'Referrer-Policy': 'strict-origin-when-cross-origin', 'Permissions-Policy': 'camera=(), microphone=(), geolocation=()', 'Strict-Transport-Security': 'max-age=31536000' };

/** The store of events. Netlify hands over the address and a short-lived key with every request. */
export function store(event) {
  const { url, token } = JSON.parse(Buffer.from(event.blobs, 'base64').toString());
  const root = `${url.replace(/\/$/, '')}/${event.headers['x-nf-site-id']}/site:events`, headers = { authorization: `Bearer ${token}` };
  return {
    async put(key) {
      const r = await fetch(`${root}/${key.split('/').map(encodeURIComponent).join('/')}`, { method: 'PUT', headers: { ...headers, 'cache-control': 'max-age=0, stale-while-revalidate=60' }, body: '1' });
      if (!r.ok) throw new Error('store said ' + r.status);
    },
    async keys(prefix) {
      const out = [];
      let cursor = '';
      do {
        const r = await fetch(`${root}?prefix=${encodeURIComponent(prefix)}${cursor && `&cursor=${encodeURIComponent(cursor)}`}`, { headers });
        if (r.status === 404) break; // nothing has been written yet
        if (!r.ok) throw new Error('store said ' + r.status);
        const j = await r.json();
        out.push(...(j.blobs || []).map((b) => b.key));
        cursor = j.next_cursor || '';
      } while (cursor);
      return out;
    },
  };
}
const pack = (o) => Buffer.from(JSON.stringify(o)).toString('base64url');
const unpack = (s) => JSON.parse(Buffer.from(s, 'base64url').toString());

const front = new Map();
function frontPage(attrs) {
  if (!front.has(attrs)) {
    const body = Buffer.from(html.replace('<html lang="en">', `<html lang="en"${attrs}>`));
    front.set(attrs, { plain: body.toString(), gz: zlib.gzipSync(body, { level: 9 }).toString('base64'), tag: `"${sha(body).digest('hex').slice(0, 16)}"` });
  }
  return front.get(attrs);
}
const buckets = new Map(); // internet address and how many messages it has left, in memory only
function allowed(who) {
  const t = Date.now(), b = buckets.get(who) || { n: 60, t };
  b.n = Math.min(60, b.n + (t - b.t) / 1000);
  b.t = t;
  if (buckets.size > 5000) buckets.clear();
  buckets.set(who, b);
  if (b.n < 1) return false;
  b.n--;
  return true;
}
const country = (h) => {
  if (/^[A-Z]{2}$/.test(h['x-country'] || '')) return h['x-country'];
  try { return JSON.parse(Buffer.from(h['x-nf-geo'], 'base64').toString()).country.code || ''; } catch { return ''; }
};
const device = (ua) => (/iPad|Tablet/i.test(ua) ? 'tablet' : /Mobi|Android|iPhone/i.test(ua) ? 'phone' : 'computer');

export async function handler(event) {
  const h = Object.fromEntries(Object.entries(event.headers || {}).map(([k, v]) => [k.toLowerCase(), v]));
  event = { ...event, headers: h };
  const cookies = Object.fromEntries((h.cookie || '').split(';').map((c) => c.trim().split('=')).filter((c) => c.length === 2));
  const id = /^[0-9a-f]{32}$/.test(cookies.t_id) ? cookies.t_id : '', ua = h['user-agent'] || 'bot';
  const quiet = cookies.t_no === '1' || h['sec-gpc'] === '1' || BOT.test(ua);
  // the game lives at /tessera/ on the main site, and at / on its own address
  const home = (h.host || '').startsWith('tessera.') ? '/' : '/tessera/';
  const cookie = (n, v, age = YEAR) => `${n}=${v}; Path=${home}; Max-Age=${age}; SameSite=Lax; HttpOnly; Secure`;
  const say = (statusCode, body = '', more = {}, multiValueHeaders) => ({ statusCode, body, headers: { ...SAFE, 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store', ...more }, ...(multiValueHeaders && { multiValueHeaders }) });
  const full = event.rawUrl ? new URL(event.rawUrl).pathname : event.path || '/', url = full.replace(/^\/\.netlify\/functions\/tessera|^\/tessera(?=\/|$)/, '') || '/', who = h['x-nf-client-connection-ip'] || '';

  if (event.httpMethod === 'POST') {
    if (h.origin && URL.parse(h.origin)?.host !== h.host) return say(403);
    if (!allowed(who)) return say(429, 'Too many messages. Try again in a minute.', { 'Retry-After': '60' });
    const body = event.isBase64Encoded ? Buffer.from(event.body || '', 'base64').toString() : event.body || '';
    if (url === '/stop') return say(204, '', {}, { 'Set-Cookie': [cookie('t_no', 1), cookie('t_id', '', 0)] });
    if (url === '/stats') {
      const key = new URLSearchParams(body).get('key') || '';
      if (sha(key).digest('hex') !== keyHash) return say(403, page(null, 'That is not the right key.'), { 'Content-Type': 'text/html; charset=utf-8' });
      return say(303, '', { Location: home + 'stats', 'Set-Cookie': `s_key=${key}; Path=${home}stats; Max-Age=${YEAR}; SameSite=Lax; HttpOnly; Secure` });
    }
    if (url !== '/e') return say(404);
    if (body.length > 2000) return say(413);
    if (!id || quiet) return say(204);
    let e;
    try { e = JSON.parse(body); } catch { return say(400); }
    if (!EVENTS.includes(e?.name)) return say(400);
    const data = {};
    for (const [k, v] of Object.entries(e.data || {}).slice(0, 8)) if (/^[a-z]{1,16}$/.test(k) && ['string', 'number', 'boolean'].includes(typeof v)) data[k] = typeof v === 'string' ? v.slice(0, 80) : v;
    if (e.name === 'open') Object.assign(data, { country: country(h), device: device(ua) });
    const packed = pack(data);
    if (packed.length > 400) return say(413);
    try { await store(event).put(`e/${Date.now()}/${id}/${e.name}/${packed}`); } catch (x) { console.error('event not saved:', x.message); return say(503); }
    return say(204);
  }
  if (event.httpMethod !== 'GET' && event.httpMethod !== 'HEAD') return say(405, '', { Allow: 'GET, HEAD, POST' });
  if (url === '/stats') {
    const more = { 'Content-Type': 'text/html; charset=utf-8', 'X-Robots-Tag': 'noindex', 'Content-Security-Policy': "default-src 'none'; style-src 'self' 'unsafe-inline'; font-src 'self'; form-action 'self'; img-src 'self'" };
    if (sha(cookies.s_key || '').digest('hex') !== keyHash) return say(200, page(null), more);
    try {
      const s = store(event), [ev, ex] = await Promise.all([s.keys('e/'), s.keys('x/')]);
      const events = ev.map((k) => { const [, at, who2, name, d] = k.split('/'); return { at: +at, id: who2, name, data: unpack(d) }; });
      const arms = ex.map((k) => { const [, key, who2, arm] = k.split('/'); return { key, id: who2, arm }; });
      return say(200, page(numbers(events, arms, names)), more);
    } catch (x) { console.error('numbers failed:', x.message); return say(500, page(null, 'The numbers could not be loaded. Please try again.'), more); }
  }

  // the first page. Its links only work when the address ends in a slash
  if (full === '/tessera') return say(301, '', { Location: '/tessera/', 'Cache-Control': 'public, max-age=3600' });
  if (!['/', '/index.html'].includes(url)) return say(404, 'Not found');
  let attrs = '', set;
  if (!quiet && allowed(who)) {
    const me = id || crypto.randomBytes(16).toString('hex');
    attrs = ' data-track="on"';
    for (const e of EXPERIMENTS) if (e.on) {
      const arm = e.arms[sha(e.key + me).digest().readUInt32BE(0) % e.arms.length];
      if (e.key === 'first_screen') attrs += ` data-arm="${arm}"`;
      if (!id) await store(event).put(`x/${e.key}/${me}/${arm}/${Date.now()}`).catch((x) => console.error('version not saved:', x.message));
    }
    if (!id) set = cookie('t_id', me);
  }
  const f = frontPage(attrs), more = { ...SAFE, 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'private, no-cache', 'Content-Security-Policy': CSP, ETag: f.tag, Vary: 'Cookie, Accept-Encoding', ...(set && { 'Set-Cookie': set }) };
  if ([f.tag, f.tag.replace(/"$/, '-gz"')].includes(h['if-none-match'])) return { statusCode: 304, headers: more, body: '' };
  const gzip = /\bgzip\b(?!\s*;\s*q=0(\.0*)?\s*(,|$))/.test(h['accept-encoding'] || ''), head = event.httpMethod === 'HEAD'; // some link previews cannot unpack gzip
  return { statusCode: 200, headers: { ...more, ...(gzip && { 'Content-Encoding': 'gzip', ETag: f.tag.replace(/"$/, '-gz"') }) }, body: head ? '' : gzip ? f.gz : f.plain, isBase64Encoded: gzip && !head };
}
