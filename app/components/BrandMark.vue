<script setup lang="ts">
/**
 * "a_" brand mark: the letter a with a terminal cursor, the same drawing as public/favicon.svg.
 * The cursor takes the theme accent and blinks unless `static` is set or the user prefers reduced motion.
 */
import { useThemeConfig } from '~/composables/useThemeConfig'

withDefaults(defineProps<{ static?: boolean }>(), { static: false })

const { themeConfig } = useThemeConfig()

// The a glyph from Bricolage Grotesque ExtraBold, outlined so it never depends on the web font loading
const A_PATH =
  'M175 -14Q135 -14 99.0 0.0Q63 14 40.0 45.5Q17 77 17 130Q17 179 36.0 209.5Q55 240 87.0 258.5Q119 277 157.0 286.5Q195 296 232 303Q284 313 310.0 319.0Q336 325 345.5 333.0Q355 341 355 355Q355 384 333.5 399.0Q312 414 277 414Q255 414 233.0 406.0Q211 398 197.0 377.5Q183 357 184 319L40 329Q38 392 59.0 433.5Q80 475 116.5 498.5Q153 522 196.5 532.0Q240 542 283 542Q362 542 413.0 512.5Q464 483 488.5 427.5Q513 372 513 293V199Q513 166 513.0 132.5Q513 99 513.0 66.0Q513 33 513 0H373Q373 36 373.0 73.0Q373 110 373 151H367Q363 106 337.5 68.5Q312 31 270.5 8.5Q229 -14 175 -14ZM242 104Q259 104 278.5 110.5Q298 117 315.5 132.0Q333 147 344.0 173.5Q355 200 355 239V245Q337 237 314.0 232.5Q291 228 267.5 223.5Q244 219 224.0 211.5Q204 204 191.5 191.5Q179 179 179 157Q179 131 197.5 117.5Q216 104 242 104Z'
</script>

<template>
  <svg viewBox="0 0 512 512" aria-hidden="true" focusable="false" class="shrink-0">
    <rect width="512" height="512" rx="112" fill="#141414" />
    <path transform="translate(58.5 388) scale(0.5 -0.5)" fill="#fff" :d="A_PATH" />
    <rect
      x="335"
      y="351"
      width="110"
      height="44"
      rx="8"
      :fill="themeConfig.colors.accentPrimary"
      :class="{ 'brand-caret': !static }"
    />
  </svg>
</template>

<style scoped>
@media (prefers-reduced-motion: no-preference) {
  .brand-caret {
    animation: brand-caret-blink 1.1s steps(1, end) infinite;
  }
}

@keyframes brand-caret-blink {
  0%,
  100% {
    opacity: 1;
  }
  50% {
    opacity: 0;
  }
}
</style>
