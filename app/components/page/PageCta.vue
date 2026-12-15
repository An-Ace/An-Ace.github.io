<script setup lang="ts">
import { ArrowUpRight, Mail, MessageCircle } from '@lucide/vue'
import { Motion } from 'motion-v'
import { profile } from '~~/config/profile'
import PressSpring from '~/components/motion/PressSpring.vue'
import { IN_VIEW, SPRING_SOFT } from '~/utils/motion'

withDefaults(
  defineProps<{
    title?: string
    desc?: string
  }>(),
  {
    title: 'Have a product to build or keep running?',
    desc: "I'm open to full-time, remote and freelance work. Tell me what you're building and I'll reply within a day."
  }
)
</script>

<template>
  <section class="max-w-6xl mx-auto px-5 sm:px-8 pb-16 sm:pb-24">
    <!-- The dark card grows into place on a spring as it scrolls into view -->
    <Motion
      class="relative overflow-hidden rounded-[28px] bg-[#141414] px-6 py-10 sm:px-12 sm:py-14 text-white"
      :initial="{ opacity: 0, scale: 0.94, y: 40 }"
      :while-in-view="{ opacity: 1, scale: 1, y: 0 }"
      :in-view-options="IN_VIEW"
      :transition="{ ...SPRING_SOFT, opacity: { duration: 0.5 } }"
    >
      <div aria-hidden="true" class="pointer-events-none absolute -bottom-24 -right-16 h-72 w-72 rounded-full bg-[#C8102E]/40 blur-3xl" />
      <div class="relative flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8">
        <div class="max-w-xl">
          <p class="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.18em] text-white/60">
            <span class="relative flex h-2 w-2" aria-hidden="true">
              <span class="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
              <span class="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            Available for work
          </p>
          <h2 class="mt-3 font-display font-black text-3xl sm:text-4xl leading-tight tracking-tight">{{ title }}</h2>
          <p class="mt-3 text-white/70 leading-relaxed">{{ desc }}</p>
        </div>
        <div class="flex flex-col sm:flex-row gap-3 shrink-0">
          <PressSpring lift>
            <a
              :href="profile.contact.whatsappUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center justify-center gap-2 rounded-full bg-[#C8102E] hover:bg-white hover:text-[#141414] px-6 py-3.5 font-bold transition-colors"
            >
              <MessageCircle class="w-4 h-4" aria-hidden="true" />
              WhatsApp
              <ArrowUpRight class="w-4 h-4" aria-hidden="true" />
            </a>
          </PressSpring>
          <PressSpring lift>
            <a
              :href="`mailto:${profile.contact.email}`"
              class="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 hover:bg-white hover:text-[#141414] px-6 py-3.5 font-bold transition-colors"
            >
              <Mail class="w-4 h-4" aria-hidden="true" />
              Email me
            </a>
          </PressSpring>
        </div>
      </div>
    </Motion>
  </section>
</template>
