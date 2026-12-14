// Genera el sitio en dist/ a partir de src/ y public/.
// Uso: node build.mjs   (no necesita instalar nada: solo Node 20 o más)
//
// Escribe una página HTML completa por idioma (es, en, pt) para que los
// buscadores lean el contenido sin ejecutar JavaScript. El diseño y los
// textos salen de src/: style.css, copy.js, subpages.js, art.js.

import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

const SITE = 'https://elenamiranda.com.ar';
const LINKEDIN = 'https://www.linkedin.com/in/miranda-maria-elena/';
const GITHUB = 'https://github.com/lenumiranda';
const LANGS = ['es', 'en', 'pt'];
const HREFLANG = { es: 'es', en: 'en', pt: 'pt-BR' };
const OG_LOCALE = { es: 'es_AR', en: 'en_US', pt: 'pt_BR' };

const root = path.dirname(new URL(import.meta.url).pathname);
const src = (f) => path.join(root, 'src', f);
const out = path.join(root, 'dist');

// El email de contacto vive en src/contacto.txt (una sola línea).
// Si falta, los botones de contacto llevan a LinkedIn.
const contactFile = src('contacto.txt');
const EMAIL = fs.existsSync(contactFile) ? fs.readFileSync(contactFile, 'utf8').trim() : '';
if (!EMAIL) console.warn('Aviso: falta src/contacto.txt; los botones de contacto llevan a LinkedIn.');
const mail = (subject) => (EMAIL ? `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}` : LINKEDIN);

// Lee los archivos de datos como lo haría el navegador.
const load = (files, names) =>
  vm.runInNewContext(files.map((f) => fs.readFileSync(src(f), 'utf8')).join('\n') + `;({${names}})`);
const { COPY, SUITE, MORE_CASES, CARD_ORDER, MORE_ORDER, ROUTES, META, art } = load(
  ['copy.js', 'art.js'],
  'COPY,SUITE,MORE_CASES,CARD_ORDER,MORE_ORDER,ROUTES,META,art',
);
const { DATA } = load(['subpages.js'], 'DATA');

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// Cambia cada vez que se compila, para que el navegador no use CSS o JS viejos.
const version = Date.now().toString(36);
const asset = (f) => `/${f}?v=${version}`;

// ---------- piezas comunes ----------

function head(lang, page, extra = '') {
  const [title, description] = META[lang][page];
  const url = SITE + ROUTES[lang][page];
  const alternates = LANGS.map((l) => `<link rel="alternate" hreflang="${HREFLANG[l]}" href="${SITE}${ROUTES[l][page]}">`).join('');
  const og = `${SITE}/og/${lang}.png`;
  return `<!doctype html>
<html lang="${COPY[lang].locale}" data-lang="${lang}" data-theme="light">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${url}">
${alternates}<link rel="alternate" hreflang="x-default" href="${SITE}${ROUTES.es[page]}">
<meta property="og:type" content="${page === 'home' ? 'profile' : 'website'}"><meta property="og:site_name" content="Elena Miranda">
<meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${url}"><meta property="og:locale" content="${OG_LOCALE[lang]}">
<meta property="og:image" content="${og}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta property="og:image:alt" content="Elena Miranda · ${esc(META[lang].og)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#f6f2e9" media="(prefers-color-scheme: light)"><meta name="theme-color" content="#16121a" media="(prefers-color-scheme: dark)">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<script>try{var t=localStorage.getItem('em-theme-v3');document.documentElement.dataset.theme=t==='dark'||t==='light'?t:(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light')}catch(e){}</script>
${extra}</head>`;
}

const themeButton = (lang, id) => `<button id="${id}" class="theme" type="button" aria-label="${esc(COPY[lang].dark)}" aria-pressed="false"><svg class="moon" aria-hidden="true" viewBox="0 0 24 24"><path d="M20 15a8.5 8.5 0 1 1-11-11A8.5 8.5 0 0 0 20 15Z"/></svg><svg class="sun" aria-hidden="true" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2m0-14-2 2M7 17l-2 2"/></svg></button>`;

const langSwitch = (lang, page, id) =>
  `<div class="languages" id="${id}" role="group" aria-label="${esc(COPY[lang].lang)}">${LANGS.map(
    (l) => `<a href="${ROUTES[l][page]}" hreflang="${HREFLANG[l]}" lang="${HREFLANG[l]}" ${l === lang ? 'aria-current="page"' : ''}>${l.toUpperCase()}</a>`,
  ).join('')}</div>`;

// ---------- inicio ----------

const cases = new Map([...SUITE, ...MORE_CASES].map((p) => [p.id, p]));

function picture(project, lang, where) {
  const d = project[lang];
  if (project.art) return art(project.art, d[5], where);
  return `<img src="/${project.src}" alt="${esc(d[5])}" decoding="async" ${where === 'scene' ? 'fetchpriority="high"' : 'loading="lazy"'}>`;
}

const card = (id, lang) => {
  const p = cases.get(id), d = p[lang];
  return `<button type="button" class="card" aria-haspopup="dialog"><span class="thumb" style="background:${p.color}">${picture(p, lang, 'card-' + id)}</span><span class="stamp">${esc(d[1])}</span><span class="name">${esc(d[0])}</span></button>`;
};

function personJson(lang) {
  return JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Elena Miranda',
    url: SITE + ROUTES[lang].home,
    image: SITE + '/assets/elena.webp',
    jobTitle: META[lang].og.split(' / ')[0],
    address: { '@type': 'PostalAddress', addressLocality: 'Buenos Aires', addressCountry: 'AR' },
    sameAs: [LINKEDIN, GITHUB],
  });
}

function home(lang) {
  const t = COPY[lang];
  const featured = CARD_ORDER.map((id) => cases.get(id));
  const first = featured[0], fd = first[lang];
  const scripts = `<link rel="stylesheet" href="${asset('style.css')}">
<link rel="preload" as="image" href="/${first.src}" fetchpriority="high">
<script src="${asset('copy.js')}" defer></script><script src="${asset('art.js')}" defer></script><script src="${asset('site.js')}" defer></script>
<script type="application/ld+json">${personJson(lang)}</script>
`;
  return `${head(lang, 'home', scripts)}
<body>
<a id="skip" class="skip" href="#main">${esc(t.skip)}</a>
<header class="header wrap">
  <a href="${ROUTES[lang].home}" class="signature" aria-label="Elena Miranda"><svg aria-hidden="true" viewBox="0 0 40 40"><path d="M4 6h14v4H8v8h8v4H8v8h11v4H4zM22 6h4l5 12 5-12h4v28h-4V16l-5 11-5-11v18h-4z" fill="currentColor"/></svg><span>Elena<br>Miranda</span></a>
  <nav aria-label="${esc(t.nav)}" id="nav"><a href="#obra">${esc(t.work)}</a><a href="#servicios">${esc(t.services)}</a><a href="#perfil">${esc(t.about)}</a></nav>
  <div class="prefs">${langSwitch(lang, 'home', 'languages')}${themeButton(lang, 'theme')}</div>
</header>
<main id="main">
  <section class="intro wrap" aria-labelledby="hero">
    <p class="eyebrow"><i></i><span>${esc(t.kicker)}</span></p>
    <div class="hero-grid"><h1 id="hero"><span>${esc(t.heroOne)}</span><em>${esc(t.heroTwo)}</em></h1>
    <div class="introp"><p class="intro-lead"><strong><em>${esc(t.introLead)}</em></strong></p><p class="intro-body"><em>${esc(t.intro)}</em></p></div></div>
  </section>
  <section id="obra" class="wrap work" aria-labelledby="work-title">
    <div class="sectionbar"><h2 id="work-title" class="eyebrow">${esc(t.showcase)}</h2><span class="eyebrow">${esc(t.reelLabel)}</span></div>
    <div class="reel" id="reel" data-project="${first.id}">
      <div class="reel-folio"><span id="folio">01 / ${String(featured.length).padStart(2, '0')}</span><span id="reel-kind">${esc(fd[1])}</span></div>
      <div id="scene" class="scene"><figure class="artwork"><img src="/${first.src}" alt="${esc(fd[5])}" width="1520" height="711" fetchpriority="high"></figure><div class="echo" aria-hidden="true">${first.mark}</div></div>
      <div class="reel-footer"><div><h3 id="reel-name">${esc(fd[0])}</h3><p id="reel-desc">${esc(fd[2])}</p></div><div class="reel-actions"><button id="reel-case" class="pill" type="button">${esc(t.case)}</button><div class="arrows"><button id="prev" type="button" aria-label="${esc(t.prev)}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m14 5-7 7 7 7"/></svg></button><button id="next" type="button" aria-label="${esc(t.next)}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m10 5 7 7-7 7"/></svg></button></div></div></div>
    </div>
    <div id="reel-index" class="reel-index" role="group" aria-label="${esc(t.choose)}">${featured.map((p, i) => `<button type="button" aria-pressed="${i === 0}">${esc(p[lang][0])}</button>`).join('')}</div>
    <p class="sr" aria-live="polite" id="announce"></p>
    <div class="collection"><div class="collection-head"><p class="eyebrow">${esc(t.archiveLabel)}</p><h2>${esc(t.archive)}</h2><p>${esc(t.archiveIntro)}</p></div><div id="cards" class="cards">${CARD_ORDER.map((id) => card(id, lang)).join('')}</div><details id="more-cases" class="more-cases"><summary>${esc(t.moreCases)}</summary><div id="more-cards" class="cards">${MORE_ORDER.map((id) => card(id, lang)).join('')}</div></details></div>
  </section>
  <section id="servicios" class="services wrap">
    <div class="sectionbar"><p id="services-label" class="eyebrow">${esc(t.services)}</p><p class="eyebrow">${esc(t.independent)}</p></div>
    <div class="service-tabs" id="service-tabs" role="tablist" aria-labelledby="services-label">
      <button id="tab-tailored" type="button" role="tab" aria-selected="true" aria-controls="service-tailored">${esc(t.tailoredTab)}</button>
      <button id="tab-lead" type="button" role="tab" aria-selected="false" aria-controls="service-lead" tabindex="-1">${esc(t.leadTab)}</button>
    </div>
    <div class="services-grid service-view" id="service-tailored" role="tabpanel" aria-labelledby="tab-tailored" tabindex="0">
      <div class="services-hero"><h2>${esc(t.tailoredTitle)}</h2><p>${esc(t.tailoredIntro)}</p></div>
      <div><article class="offer"><h3>${esc(t.tailoredWeb)}</h3><p>${esc(t.tailoredWebText)}</p><a class="line" href="${mail(t.mailWeb)}">${esc(t.tailoredWebLink)}</a></article><article class="offer"><h3>${esc(t.tailoredAuto)}</h3><p>${esc(t.tailoredAutoText)}</p><a class="line" href="${mail(t.mailAuto)}">${esc(t.tailoredAutoLink)}</a></article></div>
    </div>
    <div class="services-grid service-view" id="service-lead" role="tabpanel" aria-labelledby="tab-lead" tabindex="0" hidden><div class="services-hero"><h2>${esc(t.offerTitle)}</h2><p>${esc(t.offerIntro)}</p></div><div><article class="offer"><h3>${esc(t.offer1)}</h3><p>${esc(t.offer1Text)}</p><a class="line" href="${mail(t.mail1)}">${esc(t.offer1Link)}</a></article><article class="offer"><h3>${esc(t.offer2)}</h3><p>${esc(t.offer2Text)}</p><a class="line" href="${mail(t.mail2)}">${esc(t.offer2Link)}</a></article></div></div>
  </section>
  <section id="perfil" class="profile wrap"><div class="sectionbar"><p class="eyebrow">${esc(t.about)}</p><p class="eyebrow">Buenos Aires, Argentina</p></div><div class="profile-grid"><div class="portrait"><img src="/assets/elena.webp" width="900" height="1350" alt="${esc(t.portrait)}" loading="lazy" decoding="async" id="portrait"></div><div class="profile-copy"><p class="eyebrow">${esc(t.kicker)}</p><h2>${esc(t.profileTitle)}</h2><p>${esc(t.profileText)}</p><div class="about-proof"><div><strong>10+</strong><span>${esc(t.proofBanks)}</span></div><div><strong>5</strong><span>${esc(t.proofAccounts)}</span></div></div><a class="line" id="trajectory" href="${ROUTES[lang].career}">${esc(t.trajectory)}</a></div></div></section>
</main>
<footer class="footer"><div class="wrap footer-inner"><p class="eyebrow">${esc(t.contact)}</p><h2>${esc(t.footerTitle)}</h2><div class="footer-links"><a class="pill" href="${mail(t.mail3)}">${esc(t.email)}</a><a class="line" href="${LINKEDIN}" rel="me">LinkedIn</a><a class="line" href="${GITHUB}" rel="me">GitHub</a></div><p class="closing">Elena Miranda <span>${esc(t.edition)}</span></p></div></footer>
<dialog id="case-dialog" aria-labelledby="dialog-title"><article id="dialog-content"></article></dialog>
</body></html>
`;
}

// ---------- páginas internas ----------

function subpage(lang, page) {
  const d = DATA[lang];
  const back = ROUTES[lang].home + (page === 'apacheta' ? '#obra' : '#perfil');
  const body =
    page === 'career'
      ? `<div class="sub-hero"><p class="eyebrow">Elena Miranda · Buenos Aires</p><h1>${esc(d.career)}</h1><p class="lede">${esc(d.careerIntro)}</p></div><ol class="history">${d.entries
          .map(([period, company, role, points]) => `<li><p class="stamp">${esc(period)}</p><div><h2>${esc(company)}</h2><h3>${esc(role)}</h3><ul>${points.map((p) => `<li>${esc(p)}</li>`).join('')}</ul></div></li>`)
          .join('')}</ol><div class="sub-extra"><section><h2>${esc(d.education)}</h2>${d.studies.map((x) => `<p>${esc(x)}</p>`).join('')}</section><section><h2>${esc(d.tools)}</h2>${d.stack.map((x) => `<p>${esc(x)}</p>`).join('')}</section></div>`
      : `<div class="sub-hero"><p class="eyebrow">${esc(d.apachetaStatus)}</p><h1>Apacheta</h1><p class="lede">${esc(d.apachetaIntro)}</p><a class="pill sub-demo" href="https://claude.ai/artifact/9kSQgTw2kYC5SYNhYxG29e" target="_blank" rel="noopener">${esc(d.apachetaCta)}</a></div><figure class="sub-project-img"><img src="/assets/apacheta.webp" alt="" width="1520" height="711" decoding="async"><figcaption>${esc(d.apachetaImage)}</figcaption></figure><div class="sub-extra"><section><h2>${esc(d.apachetaProblemTitle)}</h2><p>${esc(d.apachetaProblem)}</p></section><section><h2>${esc(d.apachetaRoleTitle)}</h2><p>${esc(d.apachetaRole)}</p><h2>${esc(d.apachetaNextTitle)}</h2><p>${esc(d.apachetaNext)}</p></section></div>`;
  const styles = `<link rel="stylesheet" href="${asset('style.css')}"><link rel="stylesheet" href="${asset('subpage.css')}"><script src="${asset('subpage.js')}" defer></script>\n`;
  return `${head(lang, page, styles)}
<body class="subpage"><a class="skip" href="#sub-main">${esc(COPY[lang].skip)}</a><header class="header wrap"><a class="back-link" href="${back}">${esc(d.back)}</a><div class="prefs">${langSwitch(lang, page, 'sub-languages')}${themeButton(lang, 'sub-theme')}</div></header><main class="wrap sub-main" id="sub-main">${body}</main><footer class="wrap sub-bottom"><a class="line" href="${back}">${esc(d.back)}</a></footer></body></html>
`;
}

// ---------- redirecciones de las direcciones del sitio anterior ----------

const OLD = {
  '/trabajos/': '/#obra', '/sobre-mi/': '/trayectoria/', '/notas/': '/', '/trabajos/apacheta/': '/apacheta/',
  '/en/work/': '/en/#obra', '/en/about/': '/en/career/', '/en/notes/': '/en/', '/en/work/apacheta/': '/en/apacheta/',
};
for (const s of ['automation-pm-dashboard', 'consultor-de-stacks', 'ejercicios-ux-ui', 'mobomo', 'taller-abrapampa', 'toltech-intranet', 'toltech-sitio']) OLD[`/trabajos/${s}/`] = '/#obra';
for (const s of ['automation-pm-dashboard', 'stack-advisor', 'ux-ui-exercises', 'mobomo', 'taller-abrapampa', 'toltech-intranet', 'toltech-website']) OLD[`/en/work/${s}/`] = '/en/#obra';

const redirect = (to) => `<!doctype html><html lang="es"><head><meta charset="utf-8"><title>Elena Miranda</title><meta name="robots" content="noindex"><link rel="canonical" href="${SITE}${to.split('#')[0]}"><meta http-equiv="refresh" content="0; url=${to}"></head><body><a href="${to}">${SITE}${to}</a></body></html>\n`;

// ---------- 404 ----------

const notFound = `${head('es', 'home', `<link rel="stylesheet" href="${asset('style.css')}"><link rel="stylesheet" href="${asset('subpage.css')}"><meta name="robots" content="noindex">\n`)
  .replace(/<title>.*?<\/title>/, '<title>404 · Elena Miranda</title>')
  .replace(/<link rel="canonical"[^>]*>\n?/, '')
  .replace(/<link rel="alternate"[^>]*>/g, '')}
<body class="subpage"><main class="wrap sub-main"><div class="sub-hero"><p class="eyebrow">Error 404</p><h1>Esta página no existe.</h1><p class="lede"><span lang="en">This page doesn’t exist.</span> · <span lang="pt-BR">Esta página não existe.</span></p></div><p><a class="pill" href="/">Ir al inicio</a> <a class="line" href="/en/" lang="en">Go to the homepage</a> · <a class="line" href="/pt/" lang="pt-BR">Ir para o início</a></p></main></body></html>
`;

// ---------- sitemap y robots ----------

const today = new Date().toISOString().slice(0, 10);
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${['home', 'career', 'apacheta']
  .flatMap((page) =>
    LANGS.map(
      (lang) => `<url><loc>${SITE}${ROUTES[lang][page]}</loc><lastmod>${today}</lastmod>${LANGS.map((l) => `<xhtml:link rel="alternate" hreflang="${HREFLANG[l]}" href="${SITE}${ROUTES[l][page]}"/>`).join('')}<xhtml:link rel="alternate" hreflang="x-default" href="${SITE}${ROUTES.es[page]}"/></url>`,
    ),
  )
  .join('\n')}
</urlset>
`;
const robots = `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`;

// ---------- escribir dist/ ----------

fs.rmSync(out, { recursive: true, force: true });
fs.cpSync(path.join(root, 'public'), out, { recursive: true });
fs.cpSync(src('assets'), path.join(out, 'assets'), { recursive: true });
for (const f of ['style.css', 'subpage.css', 'copy.js', 'art.js', 'site.js', 'subpage.js']) fs.copyFileSync(src(f), path.join(out, f));

const write = (url, html) => {
  const file = path.join(out, url, url.endsWith('/') ? 'index.html' : '');
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, html);
};
for (const lang of LANGS) {
  write(ROUTES[lang].home, home(lang));
  write(ROUTES[lang].career, subpage(lang, 'career'));
  write(ROUTES[lang].apacheta, subpage(lang, 'apacheta'));
}
for (const [from, to] of Object.entries(OLD)) write(from, redirect(to));
write('/404.html', notFound);
write('/sitemap.xml', sitemap);
write('/robots.txt', robots);

console.log(`Listo: ${LANGS.length * 3} páginas, ${Object.keys(OLD).length} redirecciones, sitemap y robots en dist/`);
