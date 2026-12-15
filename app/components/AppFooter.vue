<script setup lang="ts">
import { computed } from 'vue'
import { Link2 } from '@lucide/vue'
import { useToast } from '~/composables/useToast'
import { useThemeConfig } from '~/composables/useThemeConfig'
import { PAGE_NAV } from '~~/config/profile'

const toast = useToast()
const { themeConfig } = useThemeConfig()
const currentYear = new Date().getFullYear()

const brandLabel = computed(() => themeConfig.identity.brandText || themeConfig.identity.name)
const copyrightOwner = computed(() => themeConfig.seo.author || themeConfig.identity.name)

function shareOnX() {
  if (import.meta.client) {
    const url = encodeURIComponent(window.location.href)
    const text = encodeURIComponent(themeConfig.seo.title)
    window.open(`https://x.com/intent/tweet?url=${url}&text=${text}`, '_blank', 'noopener,noreferrer')
  }
}

function shareOnLinkedIn() {
  if (import.meta.client) {
    const url = encodeURIComponent(window.location.href)
    window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${url}`, '_blank', 'noopener,noreferrer')
  }
}

function copyPageLink() {
  if (import.meta.client) {
    navigator.clipboard.writeText(window.location.href)
    toast.success('Portfolio link copied to clipboard!')
  }
}
</script>

<template>
  <footer class="mt-auto py-3.5 sm:py-4 border-t border-black/10 bg-[#f5f5f7] text-[#141414]">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row justify-between items-center gap-3 text-xs sm:text-sm text-[#141414]/70">
      <div class="flex items-center gap-3">
        <NuxtLink to="/" class="inline-flex items-center gap-1.5 cursor-pointer">
          <span
            class="inline-block w-2 h-2 rounded-full"
            :style="{ backgroundColor: themeConfig.colors.accentPrimary }"
            aria-hidden="true"
          ></span>
          <span class="font-display font-black text-base text-[#141414]">
            {{ brandLabel }}
          </span>
        </NuxtLink>
        <span aria-hidden="true">·</span>
        <p>&copy; {{ currentYear }} {{ copyrightOwner }}</p>
      </div>

      <nav aria-label="Footer pages" class="flex flex-wrap items-center justify-center gap-3 sm:gap-4 font-bold">
        <NuxtLink
          v-for="item in PAGE_NAV"
          :key="item.to"
          :to="item.to"
          class="hover:text-[#C8102E] transition-colors"
        >
          {{ item.label }}
        </NuxtLink>
      </nav>

      <div class="flex flex-wrap items-center justify-center gap-3 sm:gap-4 font-semibold">
        <template v-if="themeConfig.contacts.whatsapp">
          <a
            :href="themeConfig.contacts.whatsapp"
            target="_blank"
            rel="noopener noreferrer"
            class="text-[#C8102E] hover:underline"
          >
            WhatsApp
          </a>
          <span aria-hidden="true">·</span>
        </template>
        <template v-if="themeConfig.contacts.upwork">
          <a
            :href="themeConfig.contacts.upwork"
            target="_blank"
            rel="noopener noreferrer"
            class="text-[#C8102E] hover:underline"
          >
            Upwork
          </a>
          <span aria-hidden="true">·</span>
        </template>
        <template v-if="themeConfig.contacts.github">
          <a
            :href="themeConfig.contacts.github"
            target="_blank"
            rel="noopener noreferrer"
            class="hover:text-[#141414] transition-colors"
          >
            GitHub
          </a>
          <span aria-hidden="true">·</span>
        </template>
        <template v-if="themeConfig.contacts.linkedin">
          <a
            :href="themeConfig.contacts.linkedin"
            target="_blank"
            rel="noopener noreferrer"
            class="hover:text-[#141414] transition-colors"
          >
            LinkedIn
          </a>
          <span aria-hidden="true">·</span>
        </template>
        <button
          type="button"
          @click="shareOnX"
          class="hover:text-[#141414] transition-colors cursor-pointer"
          aria-label="Share portfolio on X"
        >
          X
        </button>
        <span aria-hidden="true">·</span>
        <button
          type="button"
          @click="shareOnLinkedIn"
          class="hover:text-[#141414] transition-colors cursor-pointer"
          aria-label="Share portfolio on LinkedIn"
        >
          Share
        </button>
        <button
          type="button"
          @click="copyPageLink"
          class="p-1.5 rounded-full bg-white border border-black/10 hover:text-[#C8102E] transition-colors cursor-pointer"
          aria-label="Copy portfolio link"
        >
          <Link2 class="w-3.5 h-3.5" aria-hidden="true" />
        </button>
      </div>
    </div>
  </footer>
</template>
