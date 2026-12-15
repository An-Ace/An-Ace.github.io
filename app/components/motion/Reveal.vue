<script setup lang="ts">
/**
 * Reveals content with a spring when it scrolls into view (once).
 * - default: this element fades in and rises
 * - `stagger`: this element stays still and staggers its <RevealItem> children
 * - `immediate`: play on mount instead of on scroll (content above the fold)
 */
import { computed } from 'vue'
import { Motion } from 'motion-v'
import type { Variants } from 'motion-v'
import { IN_VIEW, riseItem, staggerGroup } from '~/utils/motion'

const props = withDefaults(
  defineProps<{
    as?: string
    stagger?: number | boolean
    delay?: number
    variants?: Variants
    immediate?: boolean
  }>(),
  { as: 'div', stagger: false, delay: 0.05, variants: undefined, immediate: false }
)

const resolvedVariants = computed<Variants>(() => {
  if (props.variants) return props.variants
  if (props.stagger === false) return riseItem
  return staggerGroup(props.stagger === true ? 0.07 : props.stagger, props.delay)
})
</script>

<template>
  <Motion
    :as="as"
    :variants="resolvedVariants"
    initial="hidden"
    :animate="immediate ? 'visible' : undefined"
    :while-in-view="immediate ? undefined : 'visible'"
    :in-view-options="IN_VIEW"
  >
    <slot />
  </Motion>
</template>
