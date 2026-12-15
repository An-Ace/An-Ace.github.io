<script setup lang="ts">
import { onMounted, onBeforeUnmount } from 'vue'
import { useWorldExperience } from '~/composables/useWorldExperience'
import WorldHudNav from '~/components/world/WorldHudNav.vue'
import InteractiveWorldStage from '~/components/world/InteractiveWorldStage.vue'
import ThemeCustomizerPanel from '~/components/world/ThemeCustomizerPanel.vue'
import { useThemeConfig } from '~/composables/useThemeConfig'

// The canvas world keeps its own motion: no View Transition into the home page, and an
// instant swap out of it (the 'from-home' type turns the crossfade off in main.scss)
definePageMeta({
  viewTransition: { enabled: false, fromTypes: ['from-home'] }
})

const { themeConfig } = useThemeConfig()

const SITE_URL = (themeConfig.seo.url || 'https://example.com').replace(/\/+$/, '')
const PAGE_URL = `${SITE_URL}/`
const PAGE_TITLE = themeConfig.seo.title
const PAGE_DESC = themeConfig.seo.description
const OG_IMAGE = themeConfig.seo.ogImage
const OG_IMAGE_ALT =
  themeConfig.seo.ogImageAlt || `${themeConfig.seo.author} · ${themeConfig.identity.role}`
const OG_LOCALE = themeConfig.seo.locale || 'en_US'
const SCHEMA_LANG = OG_LOCALE.replace('_', '-')

useHead({
  titleTemplate: '%s',
  link: [{ rel: 'canonical', href: PAGE_URL }]
})

useSeoMeta({
  title: PAGE_TITLE,
  description: PAGE_DESC,
  author: themeConfig.seo.author,
  keywords: themeConfig.seo.keywords,
  ogTitle: PAGE_TITLE,
  ogDescription: PAGE_DESC,
  ogUrl: PAGE_URL,
  ogType: 'website',
  ogSiteName: themeConfig.seo.siteName,
  ogLocale: OG_LOCALE,
  ogImage: OG_IMAGE,
  ogImageSecureUrl: OG_IMAGE,
  ogImageType: 'image/png',
  ogImageWidth: '1200',
  ogImageHeight: '630',
  ogImageAlt: OG_IMAGE_ALT,
  twitterCard: 'summary_large_image',
  twitterTitle: PAGE_TITLE,
  twitterDescription: PAGE_DESC,
  twitterImage: OG_IMAGE,
  twitterImageAlt: OG_IMAGE_ALT,
  twitterSite: themeConfig.seo.twitterHandle,
  twitterCreator: themeConfig.seo.twitterHandle,
  robots: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'
})

const sameAsLinks = Object.values(themeConfig.contacts).filter(
  (link): link is string => typeof link === 'string' && /^https?:\/\//.test(link)
)

const offeredServices =
  themeConfig.seo.services && themeConfig.seo.services.length > 0
    ? themeConfig.seo.services
    : themeConfig.skills.slice(0, 3).map((skill) => skill.name)

const schemaNodes: Record<string, unknown>[] = [
  {
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    url: PAGE_URL,
    name: themeConfig.seo.siteName,
    description: PAGE_DESC,
    inLanguage: SCHEMA_LANG,
    publisher: { '@id': `${SITE_URL}/#person` }
  },
  {
    '@type': 'ProfilePage',
    '@id': `${SITE_URL}/#profilepage`,
    url: PAGE_URL,
    name: PAGE_TITLE,
    description: PAGE_DESC,
    ...(themeConfig.seo.dateModified ? { dateModified: themeConfig.seo.dateModified } : {}),
    primaryImageOfPage: {
      '@type': 'ImageObject',
      url: OG_IMAGE,
      width: 1200,
      height: 630
    },
    mainEntity: { '@id': `${SITE_URL}/#person` }
  },
  {
    '@type': 'Person',
    '@id': `${SITE_URL}/#person`,
    name: themeConfig.seo.author,
    alternateName: [themeConfig.identity.name],
    url: PAGE_URL,
    image: OG_IMAGE,
    ...(themeConfig.contacts.email ? { email: `mailto:${themeConfig.contacts.email}` } : {}),
    jobTitle: themeConfig.identity.role,
    description: PAGE_DESC,
    knowsLanguage: themeConfig.identity.languages,
    sameAs: sameAsLinks,
    knowsAbout: themeConfig.skills.map((skill) => skill.name),
    ...(offeredServices.length > 0
      ? {
          hasOfferCatalog: {
            '@type': 'OfferCatalog',
            name: `${themeConfig.seo.author} Services`,
            itemListElement: offeredServices.map((serviceName) => ({
              '@type': 'Offer',
              itemOffered: {
                '@type': 'Service',
                name: serviceName
              }
            }))
          }
        }
      : {})
  },
  {
    '@type': 'BreadcrumbList',
    '@id': `${SITE_URL}/#breadcrumb`,
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: PAGE_URL
      }
    ]
  },
  {
    '@type': 'ItemList',
    '@id': `${SITE_URL}/#projects`,
    name: `Selected Projects by ${themeConfig.seo.author}`,
    itemListElement: themeConfig.projects.map((project, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      item: {
        '@type': 'CreativeWork',
        name: project.title,
        headline: project.subtitle,
        description: project.description,
        url: project.url,
        creator: { '@id': `${SITE_URL}/#person` }
      }
    }))
  }
]

if (Array.isArray(themeConfig.faqs) && themeConfig.faqs.length > 0) {
  schemaNodes.push({
    '@type': 'FAQPage',
    '@id': `${SITE_URL}/#faq`,
    mainEntity: themeConfig.faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer
      }
    }))
  })
}

useSchemaOrg(schemaNodes)

const { pointerNorm, initEnvironment, updateScroll } = useWorldExperience()

const onPointerMove = (e: PointerEvent) => {
  pointerNorm.value = {
    x: (e.clientX / Math.max(1, window.innerWidth)) * 2 - 1,
    y: (e.clientY / Math.max(1, window.innerHeight)) * 2 - 1
  }
}

onMounted(() => {
  initEnvironment()
  updateScroll()
  window.addEventListener('scroll', updateScroll, { passive: true })
  window.addEventListener('pointermove', onPointerMove, { passive: true })
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', updateScroll)
  window.removeEventListener('pointermove', onPointerMove)
})
</script>

<template>
  <div class="relative min-h-screen bg-[#e7eaef] text-[#141414] selection:bg-[#C8102E] selection:text-white">
    <!-- Floating Game HUD Navigation, Coin Counter & Sound Toggle -->
    <WorldHudNav />

    <!-- Scroll-Driven 2D Side-Scrolling Interactive Portfolio World -->
    <InteractiveWorldStage />

    <!-- Live Theme Customizer Drawer (active on ?preview=1 or themeConfig.demo.enabled) -->
    <ThemeCustomizerPanel />
  </div>
</template>
