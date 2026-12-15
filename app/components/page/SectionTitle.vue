<script setup lang="ts">
import Reveal from '~/components/motion/Reveal.vue'
import RevealItem from '~/components/motion/RevealItem.vue'

defineProps<{
  eyebrow?: string
  title: string
  desc?: string
}>()
</script>

<template>
  <Reveal stagger class="mb-8 sm:mb-10">
    <RevealItem v-if="eyebrow" as="p" class="text-xs font-extrabold uppercase tracking-[0.18em] text-[#C8102E]">
      {{ eyebrow }}
    </RevealItem>
    <RevealItem as="h2" class="mt-2 font-display font-black text-2xl sm:text-4xl tracking-tight text-[#141414]">
      {{ title }}
    </RevealItem>
    <RevealItem v-if="desc" as="p" class="mt-3 max-w-2xl text-[15px] sm:text-base leading-relaxed text-[#141414]/65">
      {{ desc }}
    </RevealItem>
  </Reveal>
</template>
