<script setup lang="ts">
import { computed, ref, onMounted, onUnmounted } from 'vue'
import { Menu, X, ExternalLink } from '@lucide/vue'
import { useThemeConfig } from '~/composables/useThemeConfig'
import { useWorldExperience } from '~/composables/useWorldExperience'

const route = useRoute()
const { themeConfig } = useThemeConfig()
const { scrollProgress } = useWorldExperience()
const isAtEnd = computed(() => scrollProgress.value >= 0.88)
const showHeader = computed(() => route.path !== '/' || isAtEnd.value)
const isScrolled = ref(false)
const isMobileMenuOpen = ref(false)

const brandLabel = computed(() => themeConfig.identity.brandText || themeConfig.identity.name)
const ctaHref = computed(() => themeConfig.cta.url || themeConfig.contacts.upwork || '#')
const ctaText = computed(() => themeConfig.cta.label || 'Hire Me')

const navLinks = [
  { label: 'About', href: '/#scene-about' },
  { label: 'Expertise', href: '/#scene-expertise' },
  { label: 'Projects', href: '/#scene-projects' },
  { label: 'Contacts', href: '/#scene-contacts' }
]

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
})

onUnmounted(() => {
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('keydown', onKeyDown)
})
</script>

<template>
  <header
    class="fixed top-0 left-0 w-full z-50 transition-all duration-300"
    :class="showHeader ? 'translate-y-0 opacity-100 pointer-events-auto' : '-translate-y-full opacity-0 pointer-events-none'"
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
          : isScrolled
            ? 'py-1.5 bg-white/70 backdrop-blur-md shadow-xs'
            : 'py-2 bg-gradient-to-b from-white/55 to-transparent'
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
        <nav aria-label="Primary Portfolio Navigation" class="hidden md:flex items-center gap-6">
          <a
            v-for="item in navLinks"
            :key="item.href"
            :href="item.href"
            class="text-base font-bold text-[#141414]/85 hover:text-[#C8102E] transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C8102E] rounded-md"
          >
            {{ item.label }}
          </a>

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
        <a
          v-for="item in navLinks"
          :key="item.href"
          :href="item.href"
          @click="isMobileMenuOpen = false"
          class="text-lg font-display font-bold text-[#141414] hover:text-[#C8102E] py-1"
        >
          {{ item.label }}
        </a>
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
