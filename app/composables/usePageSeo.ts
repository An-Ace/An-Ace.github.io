import { useThemeConfig } from '~/composables/useThemeConfig'

/** Title, description, canonical, Open Graph and breadcrumb for a regular content page. */
export function usePageSeo(options: { title: string; description: string; path: string }) {
  const { themeConfig } = useThemeConfig()
  const siteUrl = (themeConfig.seo.url || 'https://example.com').replace(/\/+$/, '')
  const pageUrl = `${siteUrl}${options.path}`
  const fullTitle = `${options.title} · ${themeConfig.seo.author}`

  useHead({
    titleTemplate: '%s',
    link: [{ rel: 'canonical', href: pageUrl }]
  })

  useSeoMeta({
    title: fullTitle,
    description: options.description,
    ogTitle: fullTitle,
    ogDescription: options.description,
    ogUrl: pageUrl,
    ogType: 'profile',
    ogSiteName: themeConfig.seo.siteName,
    ogImage: themeConfig.seo.ogImage,
    twitterCard: 'summary_large_image',
    twitterTitle: fullTitle,
    twitterDescription: options.description,
    twitterImage: themeConfig.seo.ogImage
  })

  useSchemaOrg([
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${siteUrl}/` },
        { '@type': 'ListItem', position: 2, name: options.title, item: pageUrl }
      ]
    }
  ])
}
