import formulaApi from './sheetformula/api-formula-worker.js';
import indexabilityApi from './indexability-api-worker.js';

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);

    if (url.pathname === '/api/_site/events') {
      return handleSiteEvents(request, env, ctx);
    }

    if (url.pathname === '/api/formula') {
      return formulaApi.fetch(request, env, ctx);
    }

    if (url.pathname === '/api/indexability-check') {
      return indexabilityApi.fetch(request, env, ctx);
    }

    if (url.pathname === '/formcopy' || url.pathname.startsWith('/formcopy/')) {
      return Response.redirect(new URL('/', url.origin).toString(), 301);
    }

    return env.ASSETS.fetch(request);
  }
};

const SERVER_ONLY_EVENTS = new Set([
  'purchase',
  'refund',
  'paid_task',
  'checkout_started',
  'checkout_completed',
  'checkout_expired',
  'payment_failed',
  'checkout_error'
]);

const rateBuckets = new Map();

function jsonResponse(body, status, extraHeaders) {
  return new Response(JSON.stringify(body), {
    status,
    headers: Object.assign({
      'content-type': 'application/json; charset=utf-8',
      'cache-control': 'no-store'
    }, extraHeaders || {})
  });
}

function getDb(env) {
  const binding = env && env.DB;
  if (binding && typeof binding.prepare === 'function') return binding;
  return null;
}

function randomEventId() {
  const bytes = new Uint8Array(8);
  globalThis.crypto.getRandomValues(bytes);
  let hex = '';
  for (const b of bytes) hex += b.toString(16).padStart(2, '0');
  return 'evt_' + hex;
}

function sanitizePath(value) {
  if (typeof value !== 'string' || value.length === 0) return '/';
  let path = value.trim();
  if (!path) return '/';
  if (/^https?:\/\//i.test(path)) {
    try {
      path = new URL(path).pathname;
    } catch {
      return '/';
    }
  }
  path = path.split('?')[0].split('#')[0];
  if (!path.startsWith('/')) path = '/' + path;
  path = path.replace(/[\u0000-\u001f\u007f]/g, '').slice(0, 300);
  return path || '/';
}

const SAFE_KEY = /^[a-z][a-z0-9_]{0,31}$/;
const SAFE_VALUE = /^[A-Za-z0-9][A-Za-z0-9._:+-]{0,79}$/;
const UTM_KEYS = new Set(['utm_source', 'utm_medium', 'utm_campaign', 'utm_content']);

function sanitizeProps(input, forceProbe) {
  const out = {};
  if (!input || typeof input !== 'object' || Array.isArray(input)) {
    if (forceProbe) out.probe = 1;
    return out;
  }
  let count = 0;
  for (const [rawKey, rawValue] of Object.entries(input)) {
    if (count >= 20) break;
    if (typeof rawKey !== 'string') continue;
    const key = rawKey.toLowerCase();
    if (!SAFE_KEY.test(key)) continue;
    if (key.startsWith('utm_') && !UTM_KEYS.has(key)) continue;
    if (key === 'sid' || key === 'session_id' || key === 'attempt_id') continue;
    if (rawValue === null || rawValue === undefined) continue;
    let value;
    if (typeof rawValue === 'number') {
      if (!Number.isFinite(rawValue)) continue;
      value = rawValue;
    } else if (typeof rawValue === 'boolean') {
      value = rawValue ? 1 : 0;
    } else if (typeof rawValue === 'string') {
      const trimmed = rawValue.trim();
      if (!trimmed) continue;
      if (key === 'referrer') {
        if (trimmed.length > 100 || !/^[A-Za-z0-9.-]+$/.test(trimmed)) continue;
        value = trimmed;
      } else {
        if (!SAFE_VALUE.test(trimmed)) continue;
        if (trimmed.includes('://') || trimmed.includes('?') || trimmed.includes('&') || trimmed.includes('=')) continue;
        value = trimmed;
      }
    } else {
      continue;
    }
    out[key] = value;
    count++;
  }
  if (forceProbe) out.probe = 1;
  return out;
}

function looksAutomated(request) {
  const ua = (request.headers.get('user-agent') || '').toLowerCase();
  return ua.includes('headless') || ua.includes('playwright') || ua.includes('puppeteer') || ua.includes('selenium') || ua.includes('webdriver') || ua.includes('bot');
}

function requestWantsProbe(request) {
  const probeHeader = request.headers.get('x-shipsite-probe');
  const qaVisit = request.headers.get('x-shipsite-qa-visit');
  return probeHeader === '1' || probeHeader === 'true' || qaVisit !== null || looksAutomated(request);
}

function privacyRefused(request) {
  const dnt = request.headers.get('dnt');
  const gpc = request.headers.get('sec-gpc');
  return dnt === '1' || gpc === '1';
}

function rateLimitKey(request) {
  const qaVisit = request.headers.get('x-shipsite-qa-visit');
  if (qaVisit) return 'qa:' + qaVisit.slice(0, 80);
  const ip = request.headers.get('cf-connecting-ip') || 'unknown';
  return 'ip:' + ip;
}

function underRateLimit(key) {
  const now = Date.now();
  const windowMs = 60 * 1000;
  const max = 120;
  let bucket = rateBuckets.get(key);
  if (!bucket || now - bucket.start >= windowMs) {
    bucket = { start: now, count: 0 };
    rateBuckets.set(key, bucket);
  }
  bucket.count += 1;
  if (rateBuckets.size > 1000) {
    for (const [k, v] of rateBuckets) {
      if (now - v.start > windowMs) rateBuckets.delete(k);
    }
  }
  return bucket.count <= max;
}

async function handleSiteEvents(request, env, ctx) {
  if (request.method !== 'POST') {
    return jsonResponse({ error: 'method_not_allowed' }, 405, { allow: 'POST' });
  }
  if (privacyRefused(request)) {
    return new Response(null, { status: 204, headers: { 'cache-control': 'no-store' } });
  }
  const key = rateLimitKey(request);
  if (!underRateLimit(key)) {
    return jsonResponse({ error: 'rate_limited' }, 429, { 'retry-after': '60' });
  }
  let text;
  try {
    text = await request.text();
  } catch {
    return jsonResponse({ error: 'invalid_body' }, 400);
  }
  if (!text || text.length > 8192) {
    return jsonResponse({ error: 'invalid_body' }, 400);
  }
  let payload;
  try {
    payload = JSON.parse(text);
  } catch {
    return jsonResponse({ error: 'invalid_json' }, 400);
  }
  if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
    return jsonResponse({ error: 'invalid_body' }, 400);
  }
  const name = payload.name;
  if (typeof name !== 'string' || !/^[a-z][a-z0-9_]{1,39}$/.test(name)) {
    return jsonResponse({ error: 'invalid_name' }, 400);
  }
  if (SERVER_ONLY_EVENTS.has(name)) {
    return jsonResponse({ error: 'server_only_event' }, 400);
  }
  const db = getDb(env);
  if (!db) {
    return jsonResponse({ error: 'event_storage_unavailable' }, 503);
  }
  const path = sanitizePath(payload.path);
  const probe = requestWantsProbe(request);
  const props = sanitizeProps(payload.props, probe);
  const occurredAt = new Date().toISOString();
  const id = randomEventId();
  const sid = '';
  try {
    await db.prepare(
      'INSERT INTO shipsite_events (id, name, path, props, occurred_at, sid) VALUES (?, ?, ?, ?, ?, ?)'
    ).bind(id, name, path, JSON.stringify(props), occurredAt, sid).run();
  } catch (error) {
    console.error('shipsite_events insert failed', error && error.message ? error.message : error);
    return jsonResponse({ error: 'event_storage_unavailable' }, 503);
  }
  return jsonResponse({ ok: true, id }, 201);
}
