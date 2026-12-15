// astro.config.mjs
import { defineConfig, fontProviders } from "astro/config";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import mermaid from 'astro-mermaid';
import browserslist from "browserslist";
import { browserslistToTargets } from "lightningcss";

// Cible « vieux navigateurs » : Safari 9 / iOS 9 (iPad iOS 9.x).
// Lightning CSS s'en sert pour abaisser la syntaxe moderne (oklch -> hex,
// :is() -> :-webkit-any(), nesting, clamp(), préfixes -webkit-, ...).
// NOTE : @layer, CSS Grid et var() ne peuvent pas être transpilés ; le site
// reste rendu lisible sur iOS 9 grâce à public/legacy.css (feuille de secours).
const legacyTargets = browserslistToTargets(
  // ios 9 (et pas 9.3) pour couvrir aussi iOS 9.0-9.2, sans variables CSS.
  browserslist(["ios_saf 9", "safari 9.1"]),
);

export default defineConfig({
  site: "https://epitexam.github.io",
  base: "/",

  build: {
    format: "directory",
    assets: "_assets",
    inlineStylesheets: "auto",
  },

  fonts: [
    {
      name: "Geist",
      cssVariable: "--font-body",
      provider: fontProviders.bunny(),
      weights: ["400", "500"],
      styles: ["normal"],
      subsets: ["latin"],
      // WOFF en secours : iOS 9 ne sait pas lire le WOFF2.
      formats: ["woff2", "woff"],
      fallbacks: ["Helvetica Neue", "Arial", "sans-serif"],
      // Pas de fallback "size-adjust"/"ascent-override" : ignorés sur iOS 9.
      optimizedFallbacks: false
    },
    {
      name: "Geist",
      cssVariable: "--font-title",
      provider: fontProviders.bunny(),
      weights: ["500", "600", "700"],
      styles: ["normal"],
      subsets: ["latin"],
      formats: ["woff2", "woff"],
      fallbacks: ["Helvetica Neue", "Arial", "sans-serif"],
      // Pas de fallback "size-adjust"/"ascent-override" : ignorés sur iOS 9.
      optimizedFallbacks: false
    },
    {
      name: "Geist Mono",
      cssVariable: "--font-code",
      provider: fontProviders.bunny(),
      weights: ["400"],
      styles: ["normal"],
      subsets: ["latin"],
      formats: ["woff2", "woff"],
      fallbacks: ["Helvetica Neue", "Arial", "sans-serif"],
      // Pas de fallback "size-adjust"/"ascent-override" : ignorés sur iOS 9.
      optimizedFallbacks: false
    }
  ],
  integrations: [
    mermaid({
      theme: 'dark',
      autoTheme: false,
      enableLog: false,
      mermaidConfig: {
        themeVariables: {
          fontFamily: 'sans-serif',
          background: 'transparent',
          primaryColor: 'transparent',
          primaryTextColor: 'rgb(232, 232, 234)',
          primaryBorderColor: 'rgba(232, 232, 234, 0.11)',
          lineColor: 'rgba(232, 232, 234, 0.30)',
        },
        flowchart: {
          htmlLabels: false,
          useMaxWidth: true,
          nodeSpacing: 60,
          rankSpacing: 80,
          padding: 20,
        },
      },
    }),
    mdx({
      optimize: true,
    }),
    sitemap({
      changefreq: "weekly",
      priority: 0.7,
      filter: (page) =>
        !page.includes("/muffin") && !page.includes("/contact/success"),
    }),
  ],

  image: {
    service: {
      entrypoint: "astro/assets/services/sharp",
    },
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**.steamstatic.com",
      },
    ],
  },

  vite: {
    css: {
      transformer: "lightningcss",
      lightningcss: { targets: legacyTargets },
    },
    build: {
      cssMinify: "lightningcss",
      // Vite 8 : cssTarget est prioritaire sur css.lightningcss.targets
      // lors de la minification — il faut le garder aligné pour ne pas
      // supprimer les fallbacks générés pour les vieux navigateurs.
      cssTarget: ["ios9", "safari9.1"],
      chunkSizeWarningLimit: 700,
    }
  },

  prefetch: {
    prefetchAll: false,
    defaultStrategy: "hover",
  },

  compressHTML: true,

  markdown: {
    shikiConfig: {
      // Deux thèmes plutôt que "css-variables" : ce dernier exige de
      // définir soi-même la palette --astro-code-*, absente du projet.
      themes: { light: "github-light", dark: "github-dark" },
      wrap: false,
    },
  },

  // NOTE: pas de `server.headers` ici — ils ne s'appliquent qu'au serveur de dev
  // et GitHub Pages (hébergeur statique) ne supporte aucun header custom.
  // Les vrais headers de sécurité (nosniff, frame-ancestors, ...) doivent être
  // définis au niveau du CDN/front (ex. Cloudflare) devant GitHub Pages.
});
