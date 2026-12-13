// /api/report : a note from someone who tried a tool, sent from /report/.
//   POST { what, where?, worked?, didnt?, reach? } as JSON or an ordinary form.   GET says how it works.
// Every note is HELD for the steward to read (lib/hold.js). Nothing sent here is shown on the site.
import { reply, notConnected, foreignPage, readFields, clean, tooMany, wantsPage, pageReply } from '../../lib/hold.js';

const KEEP_DAYS = 365;      // notes are kept one year, then deleted (the report page says so)
let tableReady = false;     // the table and its index are made once per running copy, not on every request

export const onRequestGet = () => reply({
  ok: true,
  what: 'Tell Sovereign Steward how a tool worked for you. The form is at /report/',
  how: 'POST JSON {"what": "which tool", "where": "model or home", "worked": "...", "didnt": "...", "reach": "optional way to reach you"}.',
  kept: 'What you send and the time. No IP address, no browser details.',
});

export async function onRequestPost(context) {
  const r = await handle(context);
  if (!wantsPage(context.request)) { return r; }
  let j = {};
  try { j = await r.clone().json(); } catch (e) { /* not JSON */ }
  const text = j.ok ? 'Sent. Thank you.' : (j.message || 'Not sent. Please go back and try again.');
  // a failed send has no Back link: it would open an empty form, and the browser's own Back keeps the words
  return pageReply(text, r.status, j.ok ? '/report/' : '', j.ok ? '' : "Use your browser's Back button to get your words back. Or write to hello@grantwilliams.ai.");
}

async function handle(context) {
  const { request, env } = context;
  if (foreignPage(request)) { return reply({ ok: false, reason: 'bad-request' }, 400); }
  // 32,000 for a JSON body. An ordinary form (JavaScript off) arrives percent-encoded: the longest valid note
  // (8,600 characters in the five fields) is at most 9 characters each as Chinese, Japanese or Korean text, about 78,000,
  // so a form body may be up to 100,000 as sent. The limits on the words themselves are enforced below, field by field.
  const f = await readFields(request, 32000, 100000);
  if (!f) { return reply({ ok: false, reason: 'bad-request', message: 'That was too long or could not be read.' }, 400); }
  if (f.website) { return reply({ ok: true }); }
  const what = clean(f.what, 200), where = clean(f.where, 200), worked = clean(f.worked, 4000);
  const didnt = clean(f.didnt, 4000), reach = clean(f.reach, 200);
  if ([what, where, worked, didnt, reach].includes(null) || (!worked && !didnt)) {
    return reply({ ok: false, reason: 'bad-request', message: 'Write something in "What worked?" or "What did not work, or felt wrong?", up to 4,000 characters each.' }, 400);
  }
  if (!env.DB) { return notConnected(); }
  try {
  if (!tableReady) {
    await env.DB.prepare('CREATE TABLE IF NOT EXISTS reports (id INTEGER PRIMARY KEY AUTOINCREMENT, what TEXT NOT NULL, place TEXT NOT NULL, ' +
      'worked TEXT NOT NULL, didnt TEXT NOT NULL, reach TEXT NOT NULL, created TEXT NOT NULL)').run();
    await env.DB.prepare('CREATE INDEX IF NOT EXISTS reports_created ON reports (created)').run();
    tableReady = true;
  }
  // Notes older than a year are deleted here, on every request that reaches the database with a valid note (even one
  // turned away as too many). This is only housekeeping: if it fails, the failure is swallowed and never changes the reply.
  try {
    const cutoff = new Date(Date.now() - KEEP_DAYS * 24 * 3600 * 1000).toISOString();
    await env.DB.prepare('DELETE FROM reports WHERE created < ?').bind(cutoff).run();
  } catch (e) { /* a failed clean-up must not turn a stored note into an error */ }
  if (await tooMany(env.DB, 'reports', 30)) {
    return reply({ ok: false, reason: 'busy', message: 'Many notes arrived this hour. Please try again in an hour.' }, 429);
  }
  await env.DB.prepare('INSERT INTO reports (what, place, worked, didnt, reach, created) VALUES (?, ?, ?, ?, ?, ?)')
    .bind(what, where, worked, didnt, reach, new Date().toISOString()).run();
  } catch (e) {
    return reply({ ok: false, reason: 'unavailable', message: 'The notes store did not answer. Please try again later.' }, 503);
  }
  return reply({ ok: true, message: 'Sent. Thank you.' });
}
