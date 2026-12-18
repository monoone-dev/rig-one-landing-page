import { guidePaths } from './app/data/guides'
import { docsPageIds } from './modules/markdown'

// Copy lives in i18n/content/<code>.ts (loaded by app/plugins/content.ts), so vue-i18n gets one
// empty bundle per language and only handles routing, detection and hreflang.
const localeFile = { path: 'bundled.ts', cache: false }

const locales = [
  { code: 'en', language: 'en-US', name: 'English', file: localeFile },
  { code: 'pl', language: 'pl-PL', name: 'Polski', file: localeFile },
  { code: 'es', language: 'es-ES', name: 'Español', file: localeFile },
  { code: 'it', language: 'it-IT', name: 'Italiano', file: localeFile },
  { code: 'fr', language: 'fr-FR', name: 'Français', file: localeFile },
  { code: 'pt', language: 'pt-BR', name: 'Português', file: localeFile },
  { code: 'de', language: 'de-DE', name: 'Deutsch', file: localeFile },
  { code: 'zh', language: 'zh-CN', name: '简体中文', file: localeFile },
  { code: 'ja', language: 'ja-JP', name: '日本語', file: localeFile },
]

// Every "##" section of docs/user-guide.md is its own page under /docs/
const docsPages = docsPageIds('docs/user-guide.md').map(id => `/docs/${id}/`)
// The translated docs pages (app/data/guides.ts) share /docs/ with it, so no slug may be used twice
const takenTwice = guidePaths.filter(path => docsPages.includes(path))
if (takenTwice.length) throw new Error(`app/data/guides.ts: ${takenTwice.join(', ')} is already a page of docs/user-guide.md`)
// /extension-privacy/ is the Chrome extension's privacy policy, linked from its Chrome Web Store listing
const pages = ['/', '/download/', '/features/', '/docs/', ...guidePaths, ...docsPages, '/compare/', '/pricing/', '/plugins/', '/changelog/', '/extension-privacy/', '/eula/', '/terms/', '/privacy/', '/dpa/', '/billing/return/']

const localizedRoutes = locales.flatMap(({ code }) =>
  pages.map(page => (code === 'en' ? page : `/${code}${page}`)),
)

const siteBase = (process.env.NUXT_APP_BASE_URL || '/').replace(/\/?$/, '/')
const localeTable = locales.map(({ code, language }) => [code, language])
const rootLanguageRedirect = `(function(){var b=${JSON.stringify(siteBase)};if(location.pathname!==b)return;var t=${JSON.stringify(localeTable)};var has=function(x){return t.some(function(r){return r[0]===x})};var m=document.cookie.match(/(?:^|; )rig-one-locale=([^;]*)/);var c=m?decodeURIComponent(m[1]):'';if(!has(c)){c='';var n=navigator.languages&&navigator.languages.length?navigator.languages:[navigator.language||''];var s=-1;for(var i=0;i<n.length;i++){var e=t.find(function(r){return r[1].toLowerCase()===String(n[i]).toLowerCase()});if(e){s=1-i/n.length;c=e[0];break}}for(var j=0;j<n.length;j++){var p=String(n[j]).split('-')[0].toLowerCase();var f=t.find(function(r){return r[1].split('-')[0].toLowerCase()===p});if(f){if(0.999-j/n.length>s)c=f[0];break}}}if(c&&c!=='en')location.replace(b+c+'/'+location.search+location.hash)})()`

export default defineNuxtConfig({
  compatibilityDate: '2026-10-01',
  modules: ['@nuxt/ui', '@nuxtjs/i18n'],
  css: ['~/assets/css/main.css', '~/assets/scss/main.scss'],
  devtools: { enabled: false },
  telemetry: false,

  ui: {
    // Fonts are self-hosted from public/assets/fonts: no third-party requests
    fonts: false,
    theme: { colors: ['primary', 'neutral'] },
    experimental: { componentDetection: true },
  },

  // English is the default (no prefix); other languages live under /pl/, /es/, ...
  // The first visit follows the browser language, then the choice is kept in a cookie.
  i18n: {
    // Origin only; the site lives at the Pages custom domain rig-one.io.
    // The deploy sets NUXT_PUBLIC_I18N_BASE_URL to the Pages origin.
    baseUrl: 'https://rig-one.io',
    defaultLocale: 'en',
    strategy: 'prefix_except_default',
    trailingSlash: true,
    locales,
    detectBrowserLanguage: {
      useCookie: true,
      cookieKey: 'rig-one-locale',
      cookieCrossOrigin: false,
      redirectOn: 'root',
      alwaysRedirect: false,
      fallbackLocale: 'en',
    },
  },

  colorMode: {
    preference: 'system',
    fallback: 'dark',
    storageKey: 'rig-one-theme',
  },

  icon: {
    mode: 'svg',
    provider: 'none',
    fallbackToApi: false,
    serverBundle: 'local',
    clientBundle: {
      scan: { globInclude: ['app/**/*.{vue,ts}'] },
      sizeLimitKb: 0,
    },
  },

  app: {
    head: {
      charset: 'utf-8',
      viewport: 'width=device-width, initial-scale=1',
      meta: [
        { name: 'color-scheme', content: 'light dark' },
        { name: 'format-detection', content: 'telephone=no' },
      ],
      script: [{ innerHTML: rootLanguageRedirect, tagPosition: 'head' }],
    },
  },

  experimental: {
    appManifest: false,
    payloadExtraction: false,
  },

  features: {
    inlineStyles: true,
  },

  // `pnpm generate` (GitHub Pages) prerenders every page in every language
  nitro: {
    prerender: {
      routes: [...localizedRoutes, '/sitemap.xml', '/robots.txt'],
      crawlLinks: false,
      failOnError: true,
    },
  },

  vite: {
    build: { assetsInlineLimit: 0 },
  },

  typescript: { strict: true },
})
