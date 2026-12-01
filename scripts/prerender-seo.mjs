import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { pathToFileURL } from 'node:url';

const require = createRequire(import.meta.url);
const ts = require('typescript');

const ROOT_DIR = path.resolve(import.meta.dirname, '..');
const DIST_DIR = path.join(ROOT_DIR, 'dist');
const TEMPLATE_PATH = path.join(DIST_DIR, 'index.html');
const AREAS_TS_PATH = path.join(ROOT_DIR, 'src', 'data', 'areasData.ts');

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

async function loadLocalSeoAreas() {
  const source = fs.readFileSync(AREAS_TS_PATH, 'utf8');
  const transpiled = ts.transpileModule(source, {
    compilerOptions: {
      module: ts.ModuleKind.ESNext,
      target: ts.ScriptTarget.ES2020,
    },
  });

  const tmpFile = path.join(ROOT_DIR, '.tmp-areas-prerender.mjs');
  fs.writeFileSync(tmpFile, transpiled.outputText, 'utf8');
  try {
    const mod = await import(`${pathToFileURL(tmpFile).href}?t=${Date.now()}`);
    return mod.localSeoAreas;
  } finally {
    fs.rmSync(tmpFile, { force: true });
  }
}

function replaceMeta(html, { title, description, canonicalUrl, jsonLd, fallbackBody }) {
  let out = html;

  out = out.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeHtml(title)}</title>`);
  out = out.replace(
    /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="description" content="${escapeHtml(description)}" />`
  );
  out = out.replace(
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i,
    `<link rel="canonical" href="${escapeHtml(canonicalUrl)}" />`
  );
  out = out.replace(
    /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:url" content="${escapeHtml(canonicalUrl)}" />`
  );
  out = out.replace(
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:title" content="${escapeHtml(title)}" />`
  );
  out = out.replace(
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:description" content="${escapeHtml(description)}" />`
  );
  out = out.replace(
    /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:title" content="${escapeHtml(title)}" />`
  );
  out = out.replace(
    /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:description" content="${escapeHtml(description)}" />`
  );

  if (jsonLd) {
    const ldTag = `  <script id="local-seo-jsonld" type="application/ld+json">\n  ${JSON.stringify(jsonLd)}\n  </script>\n</head>`;
    out = out.replace('</head>', ldTag);
  }

  if (fallbackBody) {
    out = out.replace(
      '<div id="root"></div>',
      `<div id="root">${fallbackBody}</div>`
    );
  }

  return out;
}

async function main() {
  if (!fs.existsSync(TEMPLATE_PATH)) {
    throw new Error('dist/index.html not found. Run vite build first.');
  }

  const template = fs.readFileSync(TEMPLATE_PATH, 'utf8');
  const localSeoAreas = await loadLocalSeoAreas();
  const areas = Object.values(localSeoAreas);

  // 1. Prerender /area-layanan/index.html
  const areaIndexDir = path.join(DIST_DIR, 'area-layanan');
  fs.mkdirSync(areaIndexDir, { recursive: true });
  const areaLinksHtml = areas
    .map(
      (a) =>
        `<li><a href="/area-layanan/${escapeHtml(a.slug)}">Pengeboran &amp; Service Pompa ${escapeHtml(a.name)}</a></li>`
    )
    .join('');

  const areaIndexHtml = replaceMeta(template, {
    title: 'Area Layanan Sumur Bor & Service Pompa Bogor, Gunung Putri, Cikeas - DEDI BOR',
    description:
      'Daftar lengkap cakupan area layanan pengeboran air tanah, sumur bor, service pompa air, dan grounding system DEDI BOR di Gunung Putri, Cikeas, Cileungsi, Citeureup, Cibinong, Jonggol, dan Jabodetabek.',
    canonicalUrl: 'https://dedibor.com/area-layanan',
    fallbackBody: `<main style="font-family:sans-serif;max-width:960px;margin:0 auto;padding:24px"><h1>Daftar Wilayah &amp; Area Layanan DEDI BOR</h1><p>Workshop di Kp. Pabuaran, Cikeas Udik, Gunung Putri, Kab. Bogor.</p><ul>${areaLinksHtml}</ul></main>`,
  });
  fs.writeFileSync(path.join(areaIndexDir, 'index.html'), areaIndexHtml, 'utf8');

  // 2. Prerender each /area-layanan/:slug/index.html
  for (const area of areas) {
    const canonicalUrl = `https://dedibor.com/area-layanan/${area.slug}`;
    const slugDir = path.join(areaIndexDir, area.slug);
    fs.mkdirSync(slugDir, { recursive: true });

    const villagesHtml = area.coveredDistrictsOrVillages
      .map((v) => `<li>${escapeHtml(v)}</li>`)
      .join('');
    const highlightsHtml = area.keyHighlights
      .map((h) => `<li>${escapeHtml(h)}</li>`)
      .join('');

    const fallbackBody = `<main style="font-family:sans-serif;max-width:960px;margin:0 auto;padding:24px"><h1>${escapeHtml(area.h1)}</h1><p>${escapeHtml(area.leadText)}</p><h2>Karakteristik Tanah &amp; Estimasi Kedalaman di ${escapeHtml(area.name)}</h2><p>${escapeHtml(area.soilCharacteristics)}</p><p>Estimasi Kedalaman: ${escapeHtml(area.typicalDepth)} | Rekomendasi Pompa: ${escapeHtml(area.recommendedPump)}</p><h2>Keunggulan Layanan di ${escapeHtml(area.name)}</h2><ul>${highlightsHtml}</ul><h2>Cakupan Desa &amp; Wilayah ${escapeHtml(area.name)}</h2><ul>${villagesHtml}</ul></main>`;

    const jsonLd = {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: area.h1,
      description: area.metaDescription,
      url: canonicalUrl,
      areaServed: [area.name, ...area.coveredDistrictsOrVillages],
      provider: {
        '@type': 'GeneralContractor',
        name: 'DEDI BOR',
        telephone: '+6281383112047',
        url: 'https://dedibor.com/',
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'Kp. Pabuaran, RT.02 / RW.12 No. 103, Cikeas Udik',
          addressLocality: 'Kec. Gunung Putri, Kabupaten Bogor',
          addressRegion: 'Jawa Barat',
          postalCode: '16456',
          addressCountry: 'ID',
        },
      },
    };

    const html = replaceMeta(template, {
      title: area.title,
      description: area.metaDescription,
      canonicalUrl,
      jsonLd,
      fallbackBody,
    });

    fs.writeFileSync(path.join(slugDir, 'index.html'), html, 'utf8');
  }

  console.log(`Prerendered ${areas.length + 1} static SEO HTML pages into dist/area-layanan/`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
