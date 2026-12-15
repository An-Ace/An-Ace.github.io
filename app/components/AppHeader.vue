<script setup lang="ts">
import { computed, nextTick, ref, watch, onMounted, onUnmounted } from 'vue'
import type { ComponentPublicInstance } from 'vue'
import { Menu, X, ExternalLink } from '@lucide/vue'
import { Motion, MotionConfig } from 'motion-v'
import { SPRING_POP, SPRING_SNAPPY } from '~/utils/motion'
import { useThemeConfig } from '~/composables/useThemeConfig'
import { useWorldExperience } from '~/composables/useWorldExperience'
import { PAGE_NAV } from '~~/config/profile'

const route = useRoute()
const { themeConfig } = useThemeConfig()
const { scrollProgress } = useWorldExperience()
const isHome = computed(() => route.path === '/')
// On the interactive world the header grows at the finish line; on content pages it stays compact
const isAtEnd = computed(() => isHome.value && scrollProgress.value >= 0.88)
const isScrolled = ref(false)
const isMobileMenuOpen = ref(false)

const brandLabel = computed(() => themeConfig.identity.brandText || themeConfig.identity.name)
const ctaHref = computed(() => themeConfig.cta.url || themeConfig.contacts.upwork || '#')
const ctaText = computed(() => themeConfig.cta.label || 'Hire Me')

const navLinks = PAGE_NAV
const isActive = (to: string) => route.path === to || route.path.startsWith(`${to}/`)

// Active-link underline: one indicator that slides between nav links on a spring.
// Positions are measured from the links themselves, so it follows label widths and fonts.
const INDICATOR_W = 16
const linkEls = new Map<string, HTMLElement>()
const setLinkEl = (to: string, el: Element | ComponentPublicInstance | null) => {
  const node = el && '$el' in el ? (el.$el as HTMLElement) : (el as HTMLElement | null)
  if (node) linkEls.set(to, node)
  else linkEls.delete(to)
}
const indicator = ref({ x: 0, y: 0, visible: false, slide: false })
// Bumped on every slide: re-keys the inner bar so its stretch animation replays
const slideCount = ref(0)
// Client-only: the indicator mounts after the first measurement, so Motion starts from
// its initial state instead of missing an update made during hydration
const indicatorReady = ref(false)

/** `instant`: re-measure without sliding (resize, font load). */
const measureIndicator = (instant = false) => {
  const active = navLinks.find((l) => isActive(l.to))
  const el = active ? linkEls.get(active.to) : undefined
  if (!el || !el.offsetWidth) {
    indicator.value = { ...indicator.value, visible: false, slide: false }
    return
  }
  const x = el.offsetLeft + (el.offsetWidth - INDICATOR_W) / 2
  const y = el.offsetTop + el.offsetHeight + 4
  const prev = indicator.value
  // Nothing moved: keep the current state, so a slide in progress isn't cut short
  // (page changes toggle the scrollbar, which fires a resize mid-slide)
  if (prev.visible && Math.abs(prev.x - x) <= 1 && Math.abs(prev.y - y) <= 1) return
  // Slide only from one visible link to another; otherwise appear in place
  const slide = !instant && prev.visible
  indicator.value = { x, y, visible: true, slide }
  if (slide) slideCount.value++
}
const remeasureInstant = () => measureIndicator(true)

// Outer element: position only (x/y share one transition; mixing transitions across
// transform values on one element drops some of them)
const indicatorMove = computed(() => {
  const { x, y, visible, slide } = indicator.value
  const move = slide ? SPRING_SNAPPY : { duration: 0 }
  return {
    x,
    y,
    opacity: visible ? 1 : 0,
    transition: { x: move, y: move, opacity: { duration: 0.2 } }
  }
})

// Inner bar: scale only. Pops in when it appears, stretches mid-slide for an elastic feel.
const indicatorScale = computed(() => {
  if (!indicator.value.visible) return { scaleX: 0.3, transition: { duration: 0 } }
  if (indicator.value.slide) {
    return { scaleX: [1, 2.2, 1], transition: { duration: 0.42, times: [0, 0.35, 1], ease: 'easeInOut' } }
  }
  return { scaleX: 1, transition: SPRING_POP }
})

watch(
  () => route.path,
  () => nextTick(() => measureIndicator())
)

const onScroll = () => {
  isScrolled.value = window.scrollY > 24
}

const onKeyDown = (e: KeyboardEvent) => {
  if (e.key === 'Escape' && isMobileMenuOpen.value) {
    isMobileMenuOpen.value = false
  }
}

onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('keydown', onKeyDown)
  window.addEventListener('resize', remeasureInstant, { passive: true })
  measureIndicator()
  indicatorReady.value = true
  // Label widths change once the web font has loaded
  document.fonts?.ready.then(remeasureInstant)
})

onUnmounted(() => {
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('keydown', onKeyDown)
  window.removeEventListener('resize', remeasureInstant)
})
</script>

<template>
  <!-- Own view-transition-name: the header stays put during page View Transitions
       (see main.scss) while the nav underline slides -->
  <header
    class="fixed top-0 left-0 w-full z-50 transition-all duration-300 [view-transition-name:site-header]"
  >
    <!-- Accessible Skip Link -->
    <a
      href="#main-content"
      class="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-full focus:bg-[#141414] focus:text-white focus:font-bold focus:text-base"
    >
      Skip to main content
    </a>

    <div
      class="px-4 sm:px-6 lg:px-8 transition-all duration-300"
      :class="
        isAtEnd
          ? 'py-4 bg-white/95 backdrop-blur-xl shadow-md border-b border-[#141414]/10'
          : isScrolled || !isHome
            ? 'py-2.5 bg-white/85 backdrop-blur-md shadow-xs border-b border-black/[0.04]'
            : 'py-2.5 bg-gradient-to-b from-white/55 to-transparent'
      "
    >
      <div class="max-w-7xl mx-auto flex justify-between items-center gap-4">
        <!-- Brand Logo -->
        <NuxtLink
          to="/"
          class="group flex items-center cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C8102E] rounded-lg"
          :aria-label="`${brandLabel} Home`"
          @click="isMobileMenuOpen = false"
        >
          <div class="relative flex h-4 w-4 items-center justify-center" aria-hidden="true">
            <span
              class="animate-ping absolute inline-flex h-full w-full rounded-full opacity-45"
              :style="{ backgroundColor: themeConfig.colors.accentPrimary, animationDuration: '3s' }"
            ></span>
            <span
              class="relative inline-flex rounded-full h-2.5 w-2.5"
              :style="{ backgroundColor: themeConfig.colors.accentPrimary }"
            ></span>
          </div>
          <span
            class="ml-2 font-display font-black text-[#141414] leading-none tracking-tight transition-all duration-300"
            :class="isAtEnd ? 'text-xl sm:text-2xl' : 'text-lg sm:text-xl'"
          >
            {{ brandLabel }}
          </span>
        </NuxtLink>

        <!-- Desktop Portfolio Navigation -->
        <nav aria-label="Primary Portfolio Navigation" class="relative hidden md:flex items-center gap-6">
          <MotionConfig v-if="indicatorReady" reduced-motion="user">
            <!-- Outer span slides (x) on a spring; inner bar pops in / stretches mid-slide.
                 The inner bar is re-keyed per slide so the stretch replays. -->
            <Motion
              as="span"
              aria-hidden="true"
              class="pointer-events-none absolute left-0 top-0 flex h-0.5"
              :style="{ width: `${INDICATOR_W}px` }"
              :initial="{ opacity: 0 }"
              :animate="indicatorMove"
            >
              <Motion
                :key="slideCount"
                as="span"
                class="h-full w-full rounded-full bg-[#C8102E]"
                :initial="{ scaleX: slideCount ? 1 : 0.3 }"
                :animate="indicatorScale"
              />
            </Motion>
          </MotionConfig>
          <NuxtLink
            v-for="item in navLinks"
            :key="item.to"
            :ref="(el) => setLinkEl(item.to, el)"
            :to="item.to"
            :aria-current="isActive(item.to) ? 'page' : undefined"
            class="relative text-base font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C8102E] rounded-md"
            :class="isActive(item.to) ? 'text-[#C8102E]' : 'text-[#141414]/85 hover:text-[#C8102E]'"
          >
            {{ item.label }}
          </NuxtLink>

          <a
            :href="ctaHref"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-2 rounded-full bg-[#141414] hover:bg-[#C8102E] text-white text-base font-bold transition-all shadow-xs"
            :class="isAtEnd ? 'px-6 py-2.5' : 'px-4 py-1.5'"
          >
            <span>{{ ctaText }}</span>
            <ExternalLink class="w-4 h-4" aria-hidden="true" />
          </a>
        </nav>

        <!-- Mobile Menu Toggle -->
        <button
          type="button"
          @click="isMobileMenuOpen = !isMobileMenuOpen"
          :aria-expanded="isMobileMenuOpen"
          aria-controls="mobile-portfolio-nav"
          aria-label="Toggle navigation menu"
          class="md:hidden inline-flex items-center justify-center p-2.5 rounded-full bg-white/85 text-[#141414] hover:text-[#C8102E] shadow-xs cursor-pointer"
        >
          <X v-if="isMobileMenuOpen" class="w-5 h-5" aria-hidden="true" />
          <Menu v-else class="w-5 h-5" aria-hidden="true" />
        </button>
      </div>
    </div>

    <!-- Mobile Navigation Drawer -->
    <Transition name="fade">
      <nav
        v-if="isMobileMenuOpen"
        id="mobile-portfolio-nav"
        aria-label="Mobile Portfolio Navigation"
        class="md:hidden bg-white/95 backdrop-blur-xl px-6 py-6 shadow-xl flex flex-col gap-4 border-t border-black/5"
      >
        <NuxtLink
          v-for="item in navLinks"
          :key="item.to"
          :to="item.to"
          :aria-current="isActive(item.to) ? 'page' : undefined"
          @click="isMobileMenuOpen = false"
          class="text-lg font-display font-bold hover:text-[#C8102E] py-1"
          :class="isActive(item.to) ? 'text-[#C8102E]' : 'text-[#141414]'"
        >
          {{ item.label }}
        </NuxtLink>
        <a
          :href="ctaHref"
          target="_blank"
          rel="noopener noreferrer"
          @click="isMobileMenuOpen = false"
          class="mt-2 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#C8102E] text-white text-base font-bold"
        >
          <span>{{ ctaText }}</span>
          <ExternalLink class="w-4 h-4" aria-hidden="true" />
        </a>
      </nav>
    </Transition>
  </header>
</template>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease, transform 0.2s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
  transform: translateY(-6px);
}
</style>
