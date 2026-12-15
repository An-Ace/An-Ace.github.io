<script setup lang="ts">
/**
 * Child of a staggered <Reveal>: plays its variant when the parent reveals.
 * Optional spring feedback: `hover` lifts the element, `press` squeezes it.
 * Don't put CSS transitions on transform/opacity of this element: they fight the spring.
 */
import { Motion } from 'motion-v'
import type { Variants } from 'motion-v'
import { HOVER_LIFT, PRESS, riseItem } from '~/utils/motion'

withDefaults(
  defineProps<{
    as?: string
    variants?: Variants
    hover?: boolean
    press?: boolean
  }>(),
  { as: 'div', variants: () => riseItem, hover: false, press: false }
)
</script>

<template>
  <Motion
    :as="as"
    :variants="variants"
    :while-hover="hover ? HOVER_LIFT : undefined"
    :while-press="press ? PRESS : undefined"
  >
    <slot />
  </Motion>
</template>
