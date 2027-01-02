import fs from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const SITE_ORIGIN = 'https://chothuexemay.quangdev.id.vn';
const rootDir = path.resolve(import.meta.dirname, '..');
const distDir = path.join(rootDir, 'dist');
const ssrDir = path.join(rootDir, 'dist-ssr');
const templatePath = path.join(distDir, 'index.html');
const serverEntryPath = path.join(ssrDir, 'entry-server.js');

function escapeHtmlAttr(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
}

function buildGuideSchema(spec) {
  const pageUrl = `${SITE_ORIGIN}${spec.path}`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${SITE_ORIGIN}/#website`,
        url: `${SITE_ORIGIN}/`,
        name: 'Cho Thuê Xe Máy Tấn Đạt',
        inLanguage: 'vi-VN',
        publisher: { '@id': `${SITE_ORIGIN}/#business` },
      },
      {
        '@type': ['LocalBusiness', 'AutoRental'],
        '@id': `${SITE_ORIGIN}/#business`,
        name: 'Cho Thuê Xe Máy Tấn Đạt',
        url: `${SITE_ORIGIN}/`,
        telephone: '+84931981789',
        priceRange: '100.000đ - 180.000đ/ngày',
        image: `${SITE_ORIGIN}/images/vehicles/optimized/xe-02.jpg`,
        logo: `${SITE_ORIGIN}/images/brand/tan-dat-logo-512.png`,
        openingHours: 'Mo-Su 05:00-20:30',
        sameAs: [
          'https://zalo.me/0931981789',
          'https://maps.app.goo.gl/VbPs7cTwT4Exm4SP9',
        ],
        hasMap:
          'https://www.google.com/maps/place/Cho+thu%C3%AA+xe+m%C3%A1y+T%E1%BA%A5n+%C4%90%E1%BA%A1t/@16.0569425,108.172269,17z/data=!3m1!4b1!4m6!3m5!1s0x314219413ec74911:0xa41c45eedbae6d48!8m2!3d16.0569425!4d108.172269!16s%2Fg%2F11_1jdb0sp?hl=vi',
        geo: {
          '@type': 'GeoCoordinates',
          latitude: 16.0569425,
          longitude: 108.172269,
        },
        address: {
          '@type': 'PostalAddress',
          streetAddress:
            '199-201 Tôn Đức Thắng, Hòa Minh (đối diện cổng chính Bến xe Trung tâm Đà Nẵng)',
          addressLocality: 'Liên Chiểu',
          addressRegion: 'Đà Nẵng',
          postalCode: '550000',
          addressCountry: 'VN',
        },
      },
      {
        '@type': 'WebPage',
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        name: spec.title,
        description: spec.metaDescription,
        inLanguage: 'vi-VN',
        datePublished: spec.publishedDate,
        dateModified: spec.modifiedDate,
        isPartOf: { '@id': `${SITE_ORIGIN}/#website` },
        about: { '@id': `${SITE_ORIGIN}/#business` },
        breadcrumb: { '@id': `${pageUrl}#breadcrumb` },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${pageUrl}#breadcrumb`,
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Trang chủ',
            item: `${SITE_ORIGIN}/`,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Cẩm nang cung đường',
            item: `${SITE_ORIGIN}/#cam-nang-cung-duong`,
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: spec.shortTitle,
            item: pageUrl,
          },
        ],
      },
      {
        '@type': 'Article',
        '@id': `${pageUrl}#article`,
        headline: spec.h1,
        description: spec.metaDescription,
        inLanguage: 'vi-VN',
        datePublished: spec.publishedDate,
        dateModified: spec.modifiedDate,
        image: [spec.imageUrl],
        author: { '@id': `${SITE_ORIGIN}/#business` },
        publisher: { '@id': `${SITE_ORIGIN}/#business` },
        about: { '@id': `${SITE_ORIGIN}/#business` },
        mainEntityOfPage: { '@id': `${pageUrl}#webpage` },
      },
    ],
  };
}

function applyGuideHead(template, spec) {
  const pageUrl = `${SITE_ORIGIN}${spec.path}`;
  const titleEsc = escapeHtmlAttr(spec.title);
  const descEsc = escapeHtmlAttr(spec.metaDescription);
  const urlEsc = escapeHtmlAttr(pageUrl);
  const imgEsc = escapeHtmlAttr(spec.imageUrl);
  const imgAltEsc = escapeHtmlAttr(spec.imageAlt);

  let html = template;
  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${titleEsc}</title>`);
  html = html.replace(
    /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/,
    `<meta name="description" content="${descEsc}" />`,
  );
  html = html.replace(
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/,
    `<link rel="canonical" href="${urlEsc}" />`,
  );
  html = html.replace(
    /<meta\s+property="og:type"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:type" content="article" />`,
  );
  html = html.replace(
    /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:url" content="${urlEsc}" />`,
  );
  html = html.replace(
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:title" content="${titleEsc}" />`,
  );
  html = html.replace(
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:description" content="${descEsc}" />`,
  );
  html = html.replace(
    /<meta\s+property="og:image"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:image" content="${imgEsc}" />`,
  );
  html = html.replace(
    /<meta\s+property="og:image:width"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:image:width" content="${spec.imageWidth}" />`,
  );
  html = html.replace(
    /<meta\s+property="og:image:height"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:image:height" content="${spec.imageHeight}" />`,
  );
  html = html.replace(
    /<meta\s+property="og:image:alt"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:image:alt" content="${imgAltEsc}" />`,
  );
  html = html.replace(
    /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/,
    `<meta name="twitter:title" content="${titleEsc}" />`,
  );
  html = html.replace(
    /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/,
    `<meta name="twitter:description" content="${descEsc}" />`,
  );
  html = html.replace(
    /<meta\s+name="twitter:image"\s+content="[^"]*"\s*\/?>/,
    `<meta name="twitter:image" content="${imgEsc}" />`,
  );
  html = html.replace(
    /<script\s+type="application\/ld\+json">[\s\S]*?<\/script>/,
    `<script type="application/ld+json">\n${JSON.stringify(buildGuideSchema(spec), null, 2)}\n    </script>`,
  );

  return html;
}

async function prerender() {
  const template = await fs.readFile(templatePath, 'utf-8');
  const { render, GUIDE_ROUTE_SPECS = [] } = await import(pathToFileURL(serverEntryPath).href);

  const marker = '<div id="root"><!--ssr-outlet--></div>';
  if (!template.includes(marker)) {
    throw new Error(`Missing SSR marker "${marker}" in ${templatePath}`);
  }

  const homeHtml = template.replace(marker, `<div id="root">${render('/')}</div>`);
  await fs.writeFile(templatePath, homeHtml, 'utf-8');

  for (const spec of GUIDE_ROUTE_SPECS) {
    const subDir = path.join(distDir, spec.path.replace(/^\/+|\/+$/g, ''));
    await fs.mkdir(subDir, { recursive: true });
    const subHeadHtml = applyGuideHead(template, spec);
    const subFinalHtml = subHeadHtml.replace(marker, `<div id="root">${render(spec.path)}</div>`);
    await fs.writeFile(path.join(subDir, 'index.html'), subFinalHtml, 'utf-8');
  }

  await fs.rm(ssrDir, { recursive: true, force: true });
  console.log(
    `Prerendered dist/index.html and ${GUIDE_ROUTE_SPECS.length} guide pages successfully.`,
  );
}

prerender().catch((err) => {
  console.error(err);
  process.exit(1);
});
