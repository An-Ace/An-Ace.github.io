import { RuntimeConfig as UserRuntimeConfig } from 'nuxt/schema'
interface SharedRuntimeConfig {
  appSecret: string,
  app: {
    buildId: string,
    baseURL: string,
    buildAssetsDir: string,
    cdnURL: string,
  },
  sitemap: {
    cacheMaxAgeSeconds: number,
    debug: boolean,
  },
  "nuxt-schema-org": {
    reactive: boolean,
    minify: boolean,
    scriptAttributes: {
      "data-nuxt-schema-org": boolean,
    },
    tagPosition: string,
    identity?: any,
    excludeWorkTranslationLocales: Array<any>,
    version: string,
  },
  "seo-utils-head": {
    link: Array<{
      rel?: string,
      type?: string,
      href?: string,
      sizes?: string,
      media?: any,
    } | {
      rel?: string,
      href?: string,
      type?: string,
      sizes?: string,
      media?: any,
    }>,
    meta: Array<{
      property?: string,
      content?: string,
    } | {
      property?: string,
      content?: number,
    } | {
      name?: string,
      content?: string,
      key?: string,
    } | {
      name?: string,
      content?: number,
      key?: string,
    }>,
  },
  "nuxt-robots": {
    version: string,
    debug: boolean,
    credits: boolean,
    sitemap: Array<string>,
    header: boolean,
    contentSignalHeader?: any,
    robotsEnabledValue: string,
    robotsDisabledValue: string,
    cacheControl: string,
    botDetection: boolean,
    groups: Array<{
      userAgent?: Array<string>,
      disallow?: Array<string>,
      allow?: Array<any>,
      comment?: Array<any>,
      contentUsage?: Array<any>,
      contentSignal?: Array<any>,
      _indexable?: boolean,
      _rules?: Array<any>,
      _normalized?: boolean,
    } | {
      userAgent?: Array<string>,
      allow?: Array<string>,
      comment?: Array<any>,
      disallow?: Array<any>,
      contentUsage?: Array<any>,
      contentSignal?: Array<any>,
      _indexable?: boolean,
      _rules?: Array<{
        pattern?: string,
        allow?: boolean,
      }>,
      _normalized?: boolean,
    }>,
  },
  "nuxt-site-config": {
    stack: Array<{
      _context?: string,
      _priority?: number,
      env?: string,
    } | {
      _priority?: number,
      _context?: string,
      url?: string,
      name?: string,
      description?: string,
      defaultLocale?: string,
    }>,
    version: string,
    debug: boolean,
    multiTenancy: Array<any>,
  },
}
interface SharedPublicRuntimeConfig {
  "nuxt-schema-org": {
    reactive: boolean,
    minify: boolean,
    scriptAttributes: {
      "data-nuxt-schema-org": boolean,
    },
    tagPosition: string,
    identity?: any,
    excludeWorkTranslationLocales: Array<any>,
    version: string,
  },
  "nuxt-seo-utils-version": string,
  "seo-utils": {
    canonicalQueryWhitelist: Array<string>,
    canonicalLowercase: boolean,
    automaticTwitterTags: boolean,
    tagPriority: string,
    separator?: any,
    titleSeparator?: any,
  },
  skewProtection: {
    basePath: string,
    assetRecovery: {
      _tag: string,
    },
    cookie: boolean,
    debug: boolean,
    enabled: boolean,
    connectionTracking?: any,
    routeTracking?: any,
    ipTracking?: any,
    reloadStrategy: string,
    multiTab: boolean,
    version: string,
  },
  "nuxt-robots": {
    version: string,
    debug: boolean,
    credits: boolean,
    sitemap: Array<string>,
    header: boolean,
    contentSignalHeader?: any,
    robotsEnabledValue: string,
    robotsDisabledValue: string,
    cacheControl: string,
    botDetection: boolean,
  },
}
declare module 'nuxt/schema' {
  interface RuntimeConfig extends SharedRuntimeConfig {}
  interface PublicRuntimeConfig extends SharedPublicRuntimeConfig {}
}
declare module '@nuxt/schema' {
  interface RuntimeConfig extends SharedRuntimeConfig {}
  interface PublicRuntimeConfig extends SharedPublicRuntimeConfig {}
}
declare module 'vue' {
        interface ComponentCustomProperties {
          $config: UserRuntimeConfig
        }
      }