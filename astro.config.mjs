import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import tailwind from '@astrojs/tailwind';
import sitemap from '@astrojs/sitemap';

// Seiten, die NICHT in die Sitemap gehoeren: Conversion-Funnels, interne Seiten
// und die auf noindex stehenden Google-Ads-Landingpages.
const SITEMAP_EXCLUDE = [
  '/quiz',
  '/pflegekraefte-v2',
  '/prop-ed-med',
  '/links',
  // noindex (datenschutz.astro:8) — eine noindex-Seite in der Sitemap ist ein Widerspruch.
  '/datenschutz',
  '/bewerbung_gesendet',
  '/pflege-jobs-berlin',
  '/zeitarbeit-pflege-berlin',
  '/pflegeleasing-berlin',
  '/krankenschwester-berlin',
  '/krankenpfleger-berlin',
  // /pflegekraefte/pflegefachkraft/berlin ist seit Bens Freigabe (09.10.2026) indexierbar
  // und gehoert in die Sitemap (Flaggschiff-Pruefer, scripts/gate-seo.mjs Punkt 4).
  // NUR VORSCHAU Lohn-Buehne (09.10.2026), wird mit src/pages/vorschau/ vor dem Livegang entfernt.
  '/vorschau',
];

export default defineConfig({
  site: 'https://www.persos-personal.de',
  integrations: [
    react(),
    tailwind({ applyBaseStyles: false }),
    sitemap({
      filter: (page) => {
        const path = new URL(page).pathname.replace(/\/$/, '');
        return !SITEMAP_EXCLUDE.some((ex) => path === ex || path.startsWith(ex + '/'));
      },
    }),
  ],
  output: 'static',
  vite: {
    resolve: {
      alias: {
        '@': '/src',
      },
    },
    build: {
      assetsInlineLimit: 8192,
    },
  },
});
