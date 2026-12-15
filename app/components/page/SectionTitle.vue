<script setup lang="ts">
defineProps<{
  eyebrow?: string
  title: string
  desc?: string
}>()
</script>

<template>
  <div class="mb-8 sm:mb-10">
    <p v-if="eyebrow" class="text-xs font-extrabold uppercase tracking-[0.18em] text-[#C8102E]">
      {{ eyebrow }}
    </p>
    <h2 class="mt-2 font-display font-black text-2xl sm:text-4xl tracking-tight text-[#141414]">
      {{ title }}
    </h2>
    <p v-if="desc" class="mt-3 max-w-2xl text-[15px] sm:text-base leading-relaxed text-[#141414]/65">
      {{ desc }}
    </p>
  </div>
</template>
