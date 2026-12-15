<script setup lang="ts">
import { MotionConfig } from 'motion-v'
</script>

<template>
  <div class="flex flex-col min-h-screen bg-[#f5f5f7] text-[#141414]">
    <AppHeader />
    <main id="main-content" class="flex-grow pt-20">
      <!-- Respect the OS "reduce motion" setting for every page animation -->
      <MotionConfig reduced-motion="user">
        <slot />
      </MotionConfig>
    </main>
    <AppFooter />
  </div>
</template>
