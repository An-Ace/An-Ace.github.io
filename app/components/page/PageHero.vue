<script setup lang="ts">
import Reveal from '~/components/motion/Reveal.vue'
import RevealItem from '~/components/motion/RevealItem.vue'

defineProps<{
  eyebrow: string
  title: string
  lead?: string
}>()
</script>

<template>
  <section class="relative overflow-hidden border-b border-black/[0.06] bg-white">
    <!-- Soft grid + accent glow -->
    <div
      aria-hidden="true"
      class="pointer-events-none absolute inset-0 opacity-[0.5] [background-image:linear-gradient(to_right,rgba(20,20,20,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(20,20,20,0.05)_1px,transparent_1px)] [background-size:44px_44px] [mask-image:radial-gradient(ellipse_at_top_left,black_30%,transparent_75%)]"
    />
    <div
      aria-hidden="true"
      class="pointer-events-none absolute -top-32 -right-24 h-80 w-80 rounded-full bg-[#C8102E]/10 blur-3xl"
    />

    <div class="relative max-w-6xl mx-auto px-5 sm:px-8 pt-14 pb-12 sm:pt-20 sm:pb-16">
      <!-- Eyebrow and title are shared elements: they morph between pages (View Transitions).
           They are not motion-animated on load, so the title (LCP) paints right away. -->
      <p
        class="inline-flex items-center gap-2 text-xs sm:text-sm font-extrabold uppercase tracking-[0.18em] text-[#C8102E] [view-transition-name:hero-eyebrow]"
      >
        <span class="h-1.5 w-1.5 rounded-full bg-[#C8102E]" aria-hidden="true" />
        {{ eyebrow }}
      </p>
      <h1
        class="mt-4 w-fit max-w-3xl font-display font-black text-4xl sm:text-6xl leading-[0.98] tracking-tight text-[#141414] [view-transition-name:hero-title]"
      >
        {{ title }}
      </h1>
      <Reveal immediate stagger :delay="0.12">
        <RevealItem v-if="lead" as="p" class="mt-5 max-w-2xl text-base sm:text-lg leading-relaxed text-[#141414]/70">
          {{ lead }}
        </RevealItem>
        <RevealItem v-if="$slots.default" class="mt-7">
          <slot />
        </RevealItem>
      </Reveal>
    </div>
  </section>
</template>
