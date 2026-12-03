// ─────────────────────────────────────────────────────────────────────────────
// ADD to the END of the existing  backend/http-functions.js  on the TalkToLorenzo site
// (do not replace the file – only append these lines, and add the import at the top)
// ─────────────────────────────────────────────────────────────────────────────
import { ok as okResp, response as rawResp } from 'wix-http-functions';
import { borChat, ALLOWED_ORIGINS } from 'backend/borChat';

function borCors(request) {
  const o = (request.headers && (request.headers.origin || request.headers.Origin)) || '';
  return {
    'Access-Control-Allow-Origin': ALLOWED_ORIGINS.includes(o) ? o : ALLOWED_ORIGINS[0],
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Content-Type': 'application/json'
  };
}

export function options_borChat(request) {
  return rawResp({ status: 204, headers: borCors(request) });
}

export async function post_borChat(request) {
  const headers = borCors(request);
  let body = {};
  try { body = JSON.parse(await request.body.text()); } catch (e) { /* empty */ }
  const ip = String((request.headers && request.headers['x-forwarded-for']) || '').split(',')[0].trim();
  try {
    const out = await borChat(body, ip);
    return okResp({ headers, body: JSON.stringify(out) });
  } catch (e) {
    return okResp({ headers, body: JSON.stringify({ ok: false, code: 'server' }) });
  }
}
