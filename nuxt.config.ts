import tailwindcss from '@tailwindcss/vite'
import themeConfig from './config/themeConfig.json'

const siteUrl = (themeConfig.seo.url || 'https://example.com').replace(/\/+$/, '')

/**
 * Nuxt 4 Jamstack Configuration
 * Preconfigured for static export (`bun run generate`) or SSR (`bun run build`),
 * with automatic sitemap, robots.txt, llms.txt, Open Graph, and Schema.org
 * driven directly from `config/themeConfig.json`.
 */
export default defineNuxtConfig({
  compatibilityDate: '2024-11-01',
  devtools: { enabled: false },
  sourcemap: false,

  modules: ['@nuxtjs/seo', '@nuxt/icon'],

  // Page-to-page View Transitions (shared hero title morph). The home page opts out
  // in its definePageMeta; styles live in assets/scss/main.scss.
  experimental: {
    viewTransition: true
  },

  // Iconify icons, rendered as inline SVG and bundled at build time from the
  // locally installed @iconify-json/* collections (no runtime API calls on static hosting)
  icon: {
    mode: 'svg',
    serverBundle: 'local',
    clientBundle: {
      // config/profile.ts holds icon names used dynamically (SKILL_ICONS), so scan it too
      scan: { globInclude: ['app/**/*.vue', 'config/**/*.ts'] }
    }
  },

  site: {
    url: siteUrl,
    name: themeConfig.seo.siteName,
    description: themeConfig.seo.description,
    defaultLocale: 'en'
  },

  robots: {
    groups: [
      {
        userAgent: [
          '*',
          'Twitterbot',
          'LinkedInBot',
          'facebookexternalhit',
          'WhatsApp',
          'GPTBot',
          'OAI-SearchBot',
          'PerplexityBot',
          'ClaudeBot'
        ],
        allow: ['/', '/og-image.png', '/llms.txt']
      }
    ],
    sitemap: [`${siteUrl}/sitemap.xml`]
  },

  // OG image is a static file (see app/pages/index.vue), so dynamic generation is not needed
  ogImage: { enabled: false },

  // llms.txt is served by server/routes/llms.txt.get.ts; keep @nuxtjs/seo from replacing it
  aiReady: { enabled: false },

  // Static Jamstack export: no service worker for deploy skew protection
  skewProtection: { enabled: false },

  sitemap: {
    strictNuxtContentPaths: false,
    urls: [
      { loc: '/', changefreq: 'weekly', priority: 1.0 },
      { loc: '/about', changefreq: 'monthly', priority: 0.8 },
      { loc: '/career', changefreq: 'monthly', priority: 0.8 },
      { loc: '/projects', changefreq: 'monthly', priority: 0.8 },
      { loc: '/contact', changefreq: 'yearly', priority: 0.6 }
    ]
  },

  nitro: {
    prerender: {
      routes: ['/', '/about', '/career', '/projects', '/contact', '/llms.txt']
    }
  },

  vite: {
    plugins: [tailwindcss()]
  },

  css: ['~/assets/css/main.css'],

  app: {
    head: {
      htmlAttrs: { lang: 'en' },
      title: themeConfig.seo.title,
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'theme-color', content: themeConfig.colors.accentPrimary }
      ],
      link: [
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' },
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
        { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,400..800&display=swap'
        }
      ]
    }
  }
})
