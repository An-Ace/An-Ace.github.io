<script setup lang="ts">
import { computed } from 'vue'
import { themeConfig } from '~~/config/themeConfig'

const props = defineProps<{
  title?: string
  description?: string
}>()

const brandLabel = computed(() => themeConfig.identity.brandText || themeConfig.identity.name)
const siteHost = computed(() => {
  try {
    return new URL(themeConfig.seo.url).host
  } catch {
    return themeConfig.seo.siteName
  }
})
const resolvedTitle = computed(() => props.title || themeConfig.seo.title)
const resolvedDescription = computed(() => props.description || themeConfig.seo.description)
</script>

<template>
  <div class="w-full h-full bg-[#f5f5f7] text-[#141414] flex flex-row items-center justify-between p-24 relative font-sans" style="border-top: 8px solid #C8102E;">
    <!-- Left Side: Content & Branding -->
    <div class="flex-1 flex flex-col justify-between h-full max-w-[700px]">
      <!-- Branding -->
      <div class="flex flex-row items-center">
        <div class="flex items-center justify-center relative w-8 h-8 mr-3">
          <div class="absolute w-8 h-8 rounded-full bg-[#C8102E] opacity-20"></div>
          <div class="w-4.5 h-4.5 rounded-full bg-[#C8102E]"></div>
        </div>
        <span class="font-bold text-4xl tracking-tight text-[#141414]">
          {{ brandLabel }}
        </span>
      </div>

      <!-- Title & Description -->
      <div class="flex flex-col gap-6 my-auto">
        <h1 class="text-6xl font-bold leading-tight tracking-tight text-[#141414]" style="font-family: 'Space Grotesk', 'Outfit', sans-serif; margin-bottom: 8px;">
          {{ resolvedTitle }}
        </h1>
        <p class="text-3xl font-light text-[#141414]/70 leading-relaxed" style="font-family: 'Outfit', sans-serif;">
          {{ resolvedDescription }}
        </p>
      </div>

      <!-- Footer Info -->
      <div class="flex flex-row items-center text-[#141414]/40 text-lg font-semibold tracking-wider">
        <span>{{ siteHost }}</span>
        <span class="mx-3">•</span>
        <span class="text-[#C8102E]">{{ themeConfig.identity.role }}</span>
      </div>
    </div>

    <!-- Right Side: Crimson Signal Visualization -->
    <div class="flex items-center justify-center w-[360px] h-[360px] ml-8 shrink-0">
      <div class="w-80 h-80 rounded-full bg-[#C8102E]/5 flex items-center justify-center">
        <div class="w-64 h-64 rounded-full bg-[#C8102E]/10 flex items-center justify-center">
          <div class="w-48 h-48 rounded-full bg-[#C8102E]/15 flex items-center justify-center">
            <div class="w-32 h-32 rounded-full bg-[#C8102E]/20 flex items-center justify-center">
              <div class="w-16 h-16 rounded-full bg-[#C8102E]"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
