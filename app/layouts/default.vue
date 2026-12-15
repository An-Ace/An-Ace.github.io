<template>
  <div class="flex flex-col min-h-screen bg-[#f5f5f7] text-[#141414]">
    <AppHeader />
    <main id="main-content" class="flex-grow pt-20">
      <slot />
    </main>
    <AppFooter />
  </div>
</template>

