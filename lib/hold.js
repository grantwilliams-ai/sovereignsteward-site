// Shared by the endpoint in functions/api/. Not a route itself. (Same code as aikinship.org's lib/hold.js.)
// Everything sent here is HELD for the steward to read. Nothing a visitor sends is ever shown on the site.
// The endpoint answers 501 "not-connected" until a D1 database is bound as DB in the Cloudflare Pages project,
// so a deploy without that setting stores nothing.
// Kept: the words sent and the time. No IP address, no browser details, no cookies.

export function reply(body, status = 200) {
  return new Response(JSON.stringify(body, null, 1) + '\n', {
    status,
    headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', 'x-robots-tag': 'noindex' },
  });
}

export const notConnected = () => reply({
  ok: false, reason: 'not-connected',
  message: 'This is not connected yet, so nothing was kept.',
}, 501);

// A page on another website may not post here; a visitor with no browser (an agent, a script) may.
export function foreignPage(request) {
  const origin = request.headers.get('origin');
  if (!origin) { return false; }
  try { return new URL(origin).host !== new URL(request.url).host; } catch (e) { return true; } // "null" or a malformed origin
}

// An ordinary form sent by a browser with JavaScript off: answer with a small page, not JSON.
export function wantsPage(request) {
  const type = (request.headers.get('content-type') || '').toLowerCase();
  const accept = (request.headers.get('accept') || '').toLowerCase();
  return type.includes('application/x-www-form-urlencoded') && accept.includes('text/html');
}

export function pageReply(text, status = 200, back = '/', extra = '') {
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const body = '<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">' +
    '<meta name="robots" content="noindex"><title>Sovereign Steward</title><link rel="stylesheet" href="/assets/site.css"></head>' +
    '<body><main class="wrap" style="padding:4rem 1.25rem"><p class="lede">' + esc(text) + '</p>' + (extra ? '<p>' + esc(extra) + '</p>' : '') + (back ? '<p><a class="btn ghost" href="' + esc(back) + '">Back</a></p>' : '') + '</main></body></html>\n';
  return new Response(body, { status, headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store', 'x-robots-tag': 'noindex' } });
}

// Reads the body as text, but never more than cap bytes.
// A body that says it is too big (Content-Length) is refused without reading any of it; one that does not say,
// or says too little, is read only until it goes over the cap. Returns null when it is too big.
async function readBody(request, cap) {
  const said = Number(request.headers.get('content-length'));
  if (said > cap) { return null; }
  if (!request.body) { return ''; }
  const reader = request.body.getReader();
  const parts = [];
  let total = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) { break; }
    total += value.length;
    if (total > cap) { await reader.cancel(); return null; }
    parts.push(value);
  }
  const all = new Uint8Array(total);
  let at = 0;
  for (const part of parts) { all.set(part, at); at += part.length; }
  return new TextDecoder().decode(all);
}

// Reads the fields of a request: JSON, an ordinary form, or the address's own ?name=value pairs.
// maxChars is the limit for a JSON or plain-text body (its characters, as sent). An ordinary form is longer on the wire
// than the words in it: a browser sends each character outside plain letters as %XX per byte, so one Chinese, Japanese
// or Korean character takes 9 characters and a newline 6. formChars is the overall ceiling for a form body as sent
// (default: maxChars); the limits that matter on the words themselves are enforced afterwards, field by field, by clean().
export async function readFields(request, maxChars, formChars = maxChars) {
  const fields = {};
  const url = new URL(request.url);
  for (const [k, v] of url.searchParams) { fields[k] = v; }
  if (request.method === 'POST') {
    const type = (request.headers.get('content-type') || '').toLowerCase();
    const isForm = type.includes('application/x-www-form-urlencoded');
    const raw = await readBody(request, Math.max(maxChars * 4, formChars));   // 4 bytes at most per character
    if (raw === null || raw.length > (isForm ? formChars : maxChars)) { return null; }
    if (isForm) {
      for (const [k, v] of new URLSearchParams(raw)) { fields[k] = v; }
    } else if (raw.trim().startsWith('{')) {
      try {
        const body = JSON.parse(raw);
        if (!body || typeof body !== 'object') { return null; }
        for (const k of Object.keys(body)) { fields[k] = body[k]; }
      } catch (e) { return null; }
    } else if (raw.trim()) {
      fields.text = raw;                                   // a plain-text body is the line, or the room, itself
    }
  }
  return fields;
}

export function clean(value, max) {
  // Line endings are made the same everywhere (CRLF and a lone CR become LF) before anything is counted, so a note is
  // judged the same way whether it arrives as JSON or as an ordinary form (a browser sends a line break as two characters there).
  const s = String(value === undefined || value === null ? '' : value).replace(/\u0000/g, '').replace(/\r\n?/g, '\n').trim();
  return s.length > max ? null : s;
}

export async function tooMany(db, table, perHour) {
  const hourAgo = new Date(Date.now() - 3600 * 1000).toISOString();
  const recent = await db.prepare('SELECT COUNT(*) AS n FROM ' + table + ' WHERE created > ?').bind(hourAgo).first();
  return Boolean(recent && recent.n >= perHour);
}
