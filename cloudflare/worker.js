/**
 * BestOfRobots — language URLs + server-side share cards (Cloudflare Worker)
 * -------------------------------------------------------------------------
 *   /                 → the page as is (browser language decides), English share card, x-default
 *   /hu /en /es /de /fr /pt /zh (and with a trailing /)
 *                     → the SAME page, with its own server-side <head>: title, description,
 *                       Open Graph / Twitter tags, hreflang, canonical, <html lang>, and
 *                       window.BOR_LANG='<lang>' before any script
 *   /og-<lang>.png    → the 1200×630 share image (from the repo's og/ folder)
 *   /sitemap.xml      → the 8 URLs with hreflang alternates
 *
 * Works two ways:
 *   - Pages advanced mode (_worker.js): env.ASSETS serves the static site.
 *   - A Worker on the route bestofrobots.io/*: the page is fetched from the origin.
 * env.ORIGIN (optional) overrides where the page is fetched from (e.g. for testing).
 */

const SITE = 'https://bestofrobots.io';
const LANGS = ['hu', 'en', 'es', 'de', 'fr', 'pt', 'zh'];
const OG_RAW = 'https://raw.githubusercontent.com/datamindly-collab/bestofrobots/main/og/';

const META = {
  en: { locale: 'en_US', title: 'BestOfRobots – the humanoid robot market, live',
        desc: 'Real-time intelligence on the humanoid robot market: makers, suppliers, investors, careers and news, in 7 languages.' },
  hu: { locale: 'hu_HU', title: 'BestOfRobots – a humanoid robotpiac élőben',
        desc: 'A humanoid robotpiac valós időben: gyártók, beszállítók, befektetők, állások és hírek, 7 nyelven.' },
  es: { locale: 'es_MX', title: 'BestOfRobots – el mercado de robots humanoides, en vivo',
        desc: 'Información en tiempo real sobre el mercado de robots humanoides: fabricantes, proveedores, inversionistas, empleos y noticias, en 7 idiomas.' },
  de: { locale: 'de_DE', title: 'BestOfRobots – der Markt für humanoide Roboter, live',
        desc: 'Echtzeit-Einblicke in den Markt für humanoide Roboter: Hersteller, Zulieferer, Investoren, Jobs und News, in 7 Sprachen.' },
  fr: { locale: 'fr_FR', title: 'BestOfRobots – le marché des robots humanoïdes, en direct',
        desc: 'Le marché des robots humanoïdes en temps réel : fabricants, fournisseurs, investisseurs, emplois et actualités, en 7 langues.' },
  pt: { locale: 'pt_BR', title: 'BestOfRobots – o mercado de robôs humanoides, ao vivo',
        desc: 'Informação em tempo real sobre o mercado de robôs humanoides: fabricantes, fornecedores, investidores, vagas e notícias, em 7 idiomas.' },
  zh: { locale: 'zh_CN', title: 'BestOfRobots – 人形机器人市场实时地图',
        desc: '人形机器人市场实时情报：制造商、供应商、投资方、招聘与新闻，支持7种语言。' },
};

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** the <head> block for one page. lang = 'hu'… for a language URL, null for "/" */
function headTags(lang) {
  const key = lang || 'en';
  const m = META[key];
  const url = lang ? `${SITE}/${lang}` : `${SITE}/`;
  const img = `${SITE}/og-${key}.png`;
  const t = ['<meta charset="utf-8">'];
  if (lang) t.push(`<script>window.BOR_LANG='${lang}';</script>`);
  t.push(`<title>${esc(m.title)}</title>`);
  t.push(`<meta name="description" content="${esc(m.desc)}">`);
  t.push(`<link rel="canonical" href="${url}">`);
  for (const l of LANGS) t.push(`<link rel="alternate" hreflang="${l}" href="${SITE}/${l}">`);
  t.push(`<link rel="alternate" hreflang="x-default" href="${SITE}/">`);
  t.push(`<meta property="og:type" content="website">`);
  t.push(`<meta property="og:site_name" content="BestOfRobots">`);
  t.push(`<meta property="og:url" content="${url}">`);
  t.push(`<meta property="og:title" content="${esc(m.title)}">`);
  t.push(`<meta property="og:description" content="${esc(m.desc)}">`);
  t.push(`<meta property="og:locale" content="${m.locale}">`);
  for (const l of LANGS) if (l !== key) t.push(`<meta property="og:locale:alternate" content="${META[l].locale}">`);
  t.push(`<meta property="og:image" content="${img}">`);
  t.push(`<meta property="og:image:width" content="1200">`);
  t.push(`<meta property="og:image:height" content="630">`);
  t.push(`<meta property="og:image:alt" content="${esc(m.title)}">`);
  t.push(`<meta name="twitter:card" content="summary_large_image">`);
  t.push(`<meta name="twitter:title" content="${esc(m.title)}">`);
  t.push(`<meta name="twitter:description" content="${esc(m.desc)}">`);
  t.push(`<meta name="twitter:image" content="${img}">`);
  return t.join('\n');
}

function sitemap() {
  const alts = LANGS.map((l) => `    <xhtml:link rel="alternate" hreflang="${l}" href="${SITE}/${l}"/>`)
    .concat([`    <xhtml:link rel="alternate" hreflang="x-default" href="${SITE}/"/>`]).join('\n');
  const urls = [`${SITE}/`].concat(LANGS.map((l) => `${SITE}/${l}`))
    .map((u) => `  <url>\n    <loc>${u}</loc>\n${alts}\n  </url>`).join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls}\n</urlset>\n`;
}

/** fetch "/" — from Pages assets, an explicit origin, or the zone's origin */
async function fetchHome(request, env) {
  const u = new URL(request.url);
  u.pathname = '/';
  if (env && env.ASSETS) return env.ASSETS.fetch(new Request(u.toString(), request));
  if (env && env.ORIGIN) { const o = new URL(env.ORIGIN); u.protocol = o.protocol; u.host = o.host; }
  return fetch(new Request(u.toString(), { method: 'GET', headers: request.headers, redirect: 'follow' }));
}

/** drop the page's own versions of the tags we set, then add ours */
function rewrite(res, lang) {
  const drop = { element(e) { e.remove(); } };
  const metaDrop = {
    element(e) {
      const n = (e.getAttribute('name') || '').toLowerCase();
      const p = (e.getAttribute('property') || '').toLowerCase();
      if (e.getAttribute('charset') || n === 'description' || n.startsWith('twitter:') || p.startsWith('og:')) e.remove();
    },
  };
  const linkDrop = {
    element(e) {
      const r = (e.getAttribute('rel') || '').toLowerCase();
      if (r === 'canonical' || (r === 'alternate' && e.getAttribute('hreflang'))) e.remove();
    },
  };
  const out = new HTMLRewriter()
    .on('html', { element(e) { e.setAttribute('lang', lang || 'en'); } })
    .on('head > title', drop)
    .on('head meta', metaDrop)
    .on('head link', linkDrop)
    .on('head', { element(e) { e.prepend(headTags(lang), { html: true }); } })
    .transform(res);
  const h = new Headers(out.headers);
  h.set('content-type', 'text/html; charset=utf-8');
  h.set('cache-control', 'public, max-age=300');
  h.set('content-language', lang || 'en');
  h.delete('content-length');
  return new Response(out.body, { status: 200, headers: h });
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const path = url.pathname;

    if (path === '/sitemap.xml') {
      return new Response(sitemap(), { headers: { 'content-type': 'application/xml; charset=utf-8', 'cache-control': 'public, max-age=3600' } });
    }

    const og = path.match(/^\/og-(hu|en|es|de|fr|pt|zh)\.png$/);
    if (og) {
      const r = await fetch(OG_RAW + `og-${og[1]}.png`, { cf: { cacheTtl: 86400, cacheEverything: true } });
      if (!r.ok) return new Response('Not found', { status: 404 });
      return new Response(r.body, { headers: { 'content-type': 'image/png', 'cache-control': 'public, max-age=86400' } });
    }

    const lm = path.match(/^\/(hu|en|es|de|fr|pt|zh)\/?$/);
    if ((lm || path === '/') && (request.method === 'GET' || request.method === 'HEAD')) {
      const res = await fetchHome(request, env);
      const ct = res.headers.get('content-type') || '';
      if (!res.ok || !ct.includes('text/html')) return res;
      return rewrite(res, lm ? lm[1] : null);
    }

    // everything else: unchanged
    if (env && env.ASSETS) return env.ASSETS.fetch(request);
    if (env && env.ORIGIN) { const o = new URL(env.ORIGIN); url.protocol = o.protocol; url.host = o.host; return fetch(new Request(url.toString(), request)); }
    return fetch(request);
  },
};
