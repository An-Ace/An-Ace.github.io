<script setup lang="ts">
import { useWorldExperience } from '~/composables/useWorldExperience'

const { scrollProgress } = useWorldExperience()
</script>

<template>
  <!-- Bottom-Pinned Full-Width Progress Bar -->
  <div
    role="progressbar"
    aria-label="Level progress"
    aria-valuemin="0"
    aria-valuemax="100"
    :aria-valuenow="Math.round(scrollProgress * 100)"
    class="fixed bottom-0 inset-x-0 z-50 h-1.5 bg-[#141414]/12 pointer-events-none"
  >
    <div
      class="h-full bg-gradient-to-r from-[#141414] via-[#C8102E] to-[#C8102E] transition-all duration-150"
      :style="{ width: `${Math.round(scrollProgress * 100)}%` }"
    />
  </div>
</template>
