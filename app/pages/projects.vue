<script setup lang="ts">
import { ArrowRight, ArrowUpRight, CircleCheck } from '@lucide/vue'
import PageHero from '~/components/page/PageHero.vue'
import PageCta from '~/components/page/PageCta.vue'
import { profile } from '~~/config/profile'
import { usePageSeo } from '~/composables/usePageSeo'

usePageSeo({
  title: 'Projects',
  description:
    'Independent products founded and built by Muhammad Nasrulloh (Anas): NiagaCenter, pesen.app and NiagaChat.',
  path: '/projects'
})
</script>

<template>
  <div>
    <PageHero
      eyebrow="Personal projects"
      title="Products I build on my own"
      lead="These are my independent products: I own the idea, the code, the infrastructure and the users. Client and employer work is listed on the career page."
    >
      <NuxtLink
        to="/career"
        class="inline-flex items-center gap-2 font-bold text-[#C8102E] hover:gap-3 transition-all"
      >
        See client & employer work
        <ArrowRight class="w-4 h-4" aria-hidden="true" />
      </NuxtLink>
    </PageHero>

    <section class="max-w-6xl mx-auto px-5 sm:px-8 py-16 sm:py-24 space-y-8">
      <article
        v-for="(project, i) in profile.projects"
        :id="project.id"
        :key="project.id"
        class="group grid lg:grid-cols-[1.05fr_1fr] overflow-hidden rounded-[28px] bg-white border border-black/[0.07] shadow-[0_18px_50px_-36px_rgba(15,23,42,0.5)]"
      >
        <!-- Visual: browser frame -->
        <a
          :href="project.url"
          target="_blank"
          rel="noopener noreferrer"
          :aria-label="`Open ${project.name}`"
          class="relative flex items-center justify-center p-6 sm:p-10 bg-[#141414] overflow-hidden"
          :class="i % 2 === 1 ? 'lg:order-2' : ''"
        >
          <div aria-hidden="true" class="absolute -top-20 -left-20 h-64 w-64 rounded-full bg-[#C8102E]/45 blur-3xl transition-transform duration-500 group-hover:scale-125" />
          <div aria-hidden="true" class="absolute -bottom-24 -right-10 h-56 w-56 rounded-full bg-white/10 blur-3xl" />

          <div class="relative w-full max-w-md rounded-2xl bg-white/95 shadow-2xl ring-1 ring-white/20 transition-transform duration-500 group-hover:-translate-y-1.5 group-hover:rotate-[-0.5deg]">
            <div class="flex items-center gap-1.5 border-b border-black/[0.06] px-4 py-3">
              <span class="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
              <span class="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
              <span class="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
              <span class="ml-3 flex-1 truncate rounded-md bg-[#f5f5f7] px-3 py-1 text-xs font-semibold text-[#141414]/60">
                https://{{ project.domain }}
              </span>
            </div>
            <div class="px-6 py-10 sm:py-14 text-center">
              <p class="font-display font-black text-4xl sm:text-5xl tracking-tight text-[#141414]">{{ project.name }}</p>
              <p class="mt-2 text-sm font-semibold text-[#141414]/55">{{ project.tagline }}</p>
            </div>
          </div>
        </a>

        <!-- Details -->
        <div class="flex flex-col p-6 sm:p-10">
          <div class="flex items-center gap-3">
            <span class="font-display font-black text-sm text-[#C8102E]">{{ String(i + 1).padStart(2, '0') }}</span>
            <span class="h-px flex-1 bg-black/10" aria-hidden="true" />
            <span class="rounded-full bg-[#f5f5f7] px-3 py-1 text-xs font-extrabold uppercase tracking-wide text-[#141414]/70">
              {{ project.role }}
            </span>
          </div>

          <h2 class="mt-5 font-display font-black text-3xl sm:text-4xl tracking-tight text-[#141414]">{{ project.name }}</h2>
          <p class="mt-1 font-semibold text-[#C8102E]">{{ project.tagline }}</p>
          <p class="mt-4 text-[15px] sm:text-base leading-relaxed text-[#141414]/70">{{ project.description }}</p>

          <ul class="mt-6 space-y-2.5">
            <li v-for="point in project.highlights" :key="point" class="flex items-start gap-2.5 text-[15px] text-[#141414]/80">
              <CircleCheck class="mt-0.5 w-5 h-5 shrink-0 text-[#C8102E]" aria-hidden="true" />
              <span>{{ point }}</span>
            </li>
          </ul>

          <ul class="mt-6 flex flex-wrap gap-2" aria-label="Tech stack">
            <li
              v-for="tech in project.stack"
              :key="tech"
              class="rounded-lg bg-[#f5f5f7] border border-black/[0.05] px-2.5 py-1 text-xs font-bold text-[#141414]/75"
            >
              {{ tech }}
            </li>
          </ul>

          <div class="mt-auto pt-8">
            <a
              :href="project.url"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center gap-2 rounded-full bg-[#141414] hover:bg-[#C8102E] text-white px-5 py-3 font-bold transition-colors"
            >
              Visit {{ project.domain }}
              <ArrowUpRight class="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </article>
    </section>

    <PageCta title="Need something like this built?" />
  </div>
</template>
