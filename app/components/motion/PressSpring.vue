<script setup lang="ts">
/**
 * Adds spring press (and optional hover) feedback to a single child element
 * such as a <NuxtLink> or <a> button, without adding a wrapper element.
 */
import { Motion } from 'motion-v'
import { PRESS, SPRING_SNAPPY } from '~/utils/motion'

withDefaults(defineProps<{ lift?: boolean }>(), { lift: false })
</script>

<template>
  <Motion as-child :while-press="PRESS" :while-hover="lift ? { y: -2, transition: SPRING_SNAPPY } : undefined">
    <slot />
  </Motion>
</template>
