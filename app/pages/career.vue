<script setup lang="ts">
import { ArrowUpRight, Briefcase, Calendar, GraduationCap, Sparkles } from '@lucide/vue'
import PageHero from '~/components/page/PageHero.vue'
import SectionTitle from '~/components/page/SectionTitle.vue'
import PageCta from '~/components/page/PageCta.vue'
import { profile } from '~~/config/profile'
import { usePageSeo } from '~/composables/usePageSeo'

usePageSeo({
  title: 'Career',
  description:
    'Work experience of Muhammad Nasrulloh (Anas): Fullstack Developer & DevOps at XPRO Group, Fullstack & Cloud Engineer at Roket Market, Backend Team Lead at MyBuild, Backend Developer at Whitebox.',
  path: '/career'
})

const roles = profile.career
const companies = new Set(roles.map((r) => r.company)).size
</script>

<template>
  <div>
    <PageHero
      eyebrow="Career"
      title="Where I've worked and what I shipped"
      lead="About 3 years of building and running web products, from backend intern to backend team lead to owning fullstack and DevOps."
    >
      <dl class="flex flex-wrap gap-3">
        <div class="rounded-2xl bg-[#f5f5f7] border border-black/[0.06] px-5 py-3">
          <dt class="text-xs font-bold uppercase tracking-wider text-[#141414]/50">Roles</dt>
          <dd class="font-display font-black text-2xl text-[#141414]">{{ roles.length }}</dd>
        </div>
        <div class="rounded-2xl bg-[#f5f5f7] border border-black/[0.06] px-5 py-3">
          <dt class="text-xs font-bold uppercase tracking-wider text-[#141414]/50">Companies</dt>
          <dd class="font-display font-black text-2xl text-[#141414]">{{ companies }}</dd>
        </div>
        <div class="rounded-2xl bg-[#f5f5f7] border border-black/[0.06] px-5 py-3">
          <dt class="text-xs font-bold uppercase tracking-wider text-[#141414]/50">Since</dt>
          <dd class="font-display font-black text-2xl text-[#141414]">Dec 2023</dd>
        </div>
      </dl>
    </PageHero>

    <section class="max-w-6xl mx-auto px-5 sm:px-8 py-16 sm:py-24">
      <SectionTitle eyebrow="Experience" title="Work history" desc="Most recent first. Products link to their live sites where they're public." />

      <ol class="relative">
        <!-- Timeline rail -->
        <span aria-hidden="true" class="absolute left-[15px] sm:left-[19px] top-2 bottom-2 w-px bg-gradient-to-b from-[#C8102E] via-black/15 to-black/5" />

        <li v-for="(role, i) in roles" :key="`${role.company}-${role.role}`" class="relative pl-12 sm:pl-16 pb-10 last:pb-0">
          <!-- Dot -->
          <span
            aria-hidden="true"
            class="absolute left-0 top-1 flex h-8 w-8 sm:h-10 sm:w-10 items-center justify-center rounded-full border-4 border-[#f5f5f7]"
            :class="i === 0 ? 'bg-[#C8102E] text-white' : 'bg-white text-[#141414] ring-1 ring-black/10'"
          >
            <Briefcase class="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          </span>

          <article class="rounded-3xl bg-white border border-black/[0.07] p-6 sm:p-8 shadow-[0_10px_30px_-24px_rgba(15,23,42,0.4)]">
            <header class="flex flex-col md:flex-row md:items-start md:justify-between gap-3">
              <div>
                <h3 class="font-display font-black text-xl sm:text-2xl tracking-tight text-[#141414]">{{ role.role }}</h3>
                <p class="mt-1 text-[15px] font-semibold text-[#141414]/75">
                  {{ role.company }}
                  <template v-if="role.brand"> · {{ role.brand }}</template>
                  <a
                    v-if="role.companyUrl"
                    :href="role.companyUrl"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="ml-1 inline-flex items-center gap-0.5 text-[#C8102E] hover:underline"
                  >
                    {{ role.companyUrl.replace(/^https?:\/\//, '') }}
                    <ArrowUpRight class="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </p>
              </div>
              <div class="flex flex-wrap md:justify-end gap-2 shrink-0">
                <span class="inline-flex items-center gap-1.5 rounded-full bg-[#f5f5f7] px-3 py-1 text-sm font-bold text-[#141414]/80">
                  <Calendar class="w-3.5 h-3.5" aria-hidden="true" />
                  {{ role.period }}
                </span>
                <span v-if="role.type" class="rounded-full border border-black/10 px-3 py-1 text-sm font-semibold text-[#141414]/65">
                  {{ role.type }}
                </span>
              </div>
            </header>

            <p
              v-if="role.note"
              class="mt-4 inline-flex items-center gap-1.5 rounded-lg bg-amber-50 border border-amber-200 px-3 py-1.5 text-sm font-semibold text-amber-900"
            >
              {{ role.note }}
            </p>

            <ul class="mt-6 grid sm:grid-cols-2 gap-3">
              <li
                v-for="product in role.products"
                :key="product.name"
                class="rounded-2xl bg-[#f8f9fb] border border-black/[0.05] p-4"
              >
                <div class="flex items-start justify-between gap-2">
                  <a
                    v-if="product.url"
                    :href="product.url"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="inline-flex items-center gap-1 font-bold text-[#141414] hover:text-[#C8102E] transition-colors"
                  >
                    {{ product.name }}
                    <ArrowUpRight class="w-4 h-4" aria-hidden="true" />
                  </a>
                  <span v-else class="font-bold text-[#141414]">{{ product.name }}</span>
                </div>
                <p class="mt-1.5 text-sm leading-relaxed text-[#141414]/65">{{ product.desc }}</p>
                <p
                  v-if="product.highlight"
                  class="mt-3 inline-flex items-center gap-1.5 rounded-full bg-[#C8102E] px-3 py-1 text-xs font-extrabold uppercase tracking-wide text-white"
                >
                  <Sparkles class="w-3.5 h-3.5" aria-hidden="true" />
                  {{ product.highlight }}
                </p>
              </li>
            </ul>
          </article>
        </li>
      </ol>
    </section>

    <section class="max-w-6xl mx-auto px-5 sm:px-8 pb-16 sm:pb-24">
      <SectionTitle eyebrow="Education" title="Where I studied" />
      <div class="flex flex-col sm:flex-row sm:items-center gap-5 rounded-3xl bg-white border border-black/[0.07] p-6 sm:p-8">
        <span class="inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#C8102E]/10 text-[#C8102E]">
          <GraduationCap class="w-7 h-7" aria-hidden="true" />
        </span>
        <div class="flex-1">
          <h3 class="font-display font-black text-xl text-[#141414]">{{ profile.education.degree }}</h3>
          <p class="mt-1 font-semibold text-[#141414]/70">{{ profile.education.school }} · {{ profile.education.location }}</p>
        </div>
        <span class="inline-flex items-center gap-1.5 self-start sm:self-center rounded-full bg-[#f5f5f7] px-3 py-1 text-sm font-bold text-[#141414]/80">
          <Calendar class="w-3.5 h-3.5" aria-hidden="true" />
          {{ profile.education.period }}
        </span>
      </div>
    </section>

    <PageCta title="Want this experience on your team?" />
  </div>
</template>
