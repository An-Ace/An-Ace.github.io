<script setup lang="ts">
import { ArrowRight, Cloud, CodeXml, Database, GraduationCap, Languages, MapPin, Plug, Wrench } from '@lucide/vue'
import PageHero from '~/components/page/PageHero.vue'
import SectionTitle from '~/components/page/SectionTitle.vue'
import PageCta from '~/components/page/PageCta.vue'
import { profile, SKILL_ICONS } from '~~/config/profile'
import { usePageSeo } from '~/composables/usePageSeo'
import Reveal from '~/components/motion/Reveal.vue'
import RevealItem from '~/components/motion/RevealItem.vue'
import PressSpring from '~/components/motion/PressSpring.vue'
import { popItem, staggerGroup } from '~/utils/motion'

usePageSeo({
  title: 'About',
  description:
    'About Muhammad Nasrulloh (Anas): Fullstack Developer, DevOps and Database Engineer from Mojokerto, Indonesia, with ~3 years of experience owning web products end to end.',
  path: '/about'
})

const strengthIcons = [CodeXml, Cloud, Database, Plug]
</script>

<template>
  <div>
    <PageHero
      eyebrow="About me"
      :title="profile.name"
      :lead="profile.headline"
    >
      <div class="flex flex-wrap items-center gap-2.5 text-sm font-semibold">
        <span class="inline-flex items-center gap-1.5 rounded-full bg-[#f5f5f7] border border-black/[0.06] px-3.5 py-1.5 text-[#141414]/80">
          <MapPin class="w-4 h-4 text-[#C8102E]" aria-hidden="true" />
          {{ profile.location }}
        </span>
        <span class="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 border border-emerald-200 px-3.5 py-1.5 text-emerald-800">
          <span class="h-2 w-2 rounded-full bg-emerald-500" aria-hidden="true" />
          {{ profile.status }}
        </span>
      </div>
      <div class="mt-6 flex flex-wrap gap-3">
        <PressSpring lift>
          <NuxtLink
            to="/career"
            class="inline-flex items-center gap-2 rounded-full bg-[#141414] hover:bg-[#C8102E] text-white px-5 py-3 font-bold transition-colors"
          >
            See my career
            <ArrowRight class="w-4 h-4" aria-hidden="true" />
          </NuxtLink>
        </PressSpring>
        <PressSpring lift>
          <a
            :href="profile.contact.github"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-2 rounded-full bg-white border border-black/10 hover:border-[#141414] px-5 py-3 font-bold transition-colors"
          >
            <Icon name="simple-icons:github" class="w-4 h-4" aria-hidden="true" />
            GitHub
          </a>
        </PressSpring>
        <PressSpring lift>
          <a
            :href="profile.contact.linkedin"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-2 rounded-full bg-white border border-black/10 hover:border-[#141414] px-5 py-3 font-bold transition-colors"
          >
            <Icon name="simple-icons:linkedin" class="w-4 h-4" aria-hidden="true" />
            LinkedIn
          </a>
        </PressSpring>
      </div>
    </PageHero>

    <!-- Stats -->
    <section class="max-w-6xl mx-auto px-5 sm:px-8 pt-10 sm:pt-14">
      <Reveal
        as="dl"
        :stagger="0.08"
        class="grid grid-cols-2 lg:grid-cols-4 gap-px overflow-hidden rounded-3xl bg-black/[0.06] border border-black/[0.06]"
      >
        <RevealItem v-for="stat in profile.stats" :key="stat.label" class="bg-white px-5 py-6 sm:px-7 sm:py-8">
          <dt class="text-sm text-[#141414]/60 font-semibold">{{ stat.label }}</dt>
          <dd class="mt-1 font-display font-black text-3xl sm:text-4xl tracking-tight text-[#141414]">{{ stat.value }}</dd>
        </RevealItem>
      </Reveal>
    </section>

    <!-- Story -->
    <section class="max-w-6xl mx-auto px-5 sm:px-8 py-16 sm:py-24 grid lg:grid-cols-[1fr_1.3fr] gap-10 lg:gap-16">
      <div>
        <SectionTitle eyebrow="Who I am" title="I take products from idea to production, then keep them running." />
        <Reveal class="relative mt-8 w-full max-w-[300px] sm:max-w-[340px] lg:max-w-[384px]">
          <!-- Accent block offset behind the photo -->
          <div
            aria-hidden="true"
            class="absolute inset-0 translate-x-3 translate-y-3 rounded-3xl bg-[#C8102E]/10 border border-[#C8102E]/15"
          />
          <img
            src="/images/me/technician.webp"
            :alt="`${profile.name} at work`"
            width="384"
            height="477"
            loading="lazy"
            decoding="async"
            class="relative w-full h-auto rounded-3xl border border-black/[0.06] bg-[#f5f5f7] object-cover shadow-[0_18px_40px_-24px_rgba(15,23,42,0.35)]"
          >
        </Reveal>
      </div>
      <Reveal :stagger="0.1" class="space-y-5 text-base sm:text-[17px] leading-relaxed text-[#141414]/75">
        <RevealItem v-for="(para, i) in profile.summary" :key="i" as="p">{{ para }}</RevealItem>
      </Reveal>
    </section>

    <!-- Strengths -->
    <section class="bg-white border-y border-black/[0.06]">
      <div class="max-w-6xl mx-auto px-5 sm:px-8 py-16 sm:py-24">
        <SectionTitle
          eyebrow="What I do"
          title="One person across the whole stack"
          desc="Frontend, backend, deployment and data: I can own each layer, so nothing gets lost between teams."
        />
        <Reveal stagger class="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <!-- Spring lift on hover comes from motion; CSS only transitions colour and shadow -->
          <RevealItem
            v-for="(item, i) in profile.strengths"
            :key="item.title"
            as="article"
            hover
            class="group rounded-2xl border border-black/[0.07] bg-[#f8f9fb] p-6 transition-[background-color,box-shadow] duration-300 hover:bg-white hover:shadow-[0_18px_40px_-24px_rgba(15,23,42,0.35)]"
          >
            <span class="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#C8102E]/10 text-[#C8102E] group-hover:bg-[#C8102E] group-hover:text-white transition-colors">
              <component :is="strengthIcons[i]" class="w-5 h-5" aria-hidden="true" />
            </span>
            <h3 class="mt-5 font-display font-extrabold text-lg text-[#141414]">{{ item.title }}</h3>
            <p class="mt-2 text-[15px] leading-relaxed text-[#141414]/65">{{ item.desc }}</p>
          </RevealItem>
        </Reveal>
      </div>
    </section>

    <!-- Tech stack -->
    <section class="max-w-6xl mx-auto px-5 sm:px-8 py-16 sm:py-24">
      <SectionTitle eyebrow="Toolbox" title="Tech stack" desc="The tools I reach for every day, grouped by layer." />
      <Reveal stagger class="grid md:grid-cols-2 gap-4">
        <RevealItem
          v-for="group in profile.stack"
          :key="group.group"
          class="rounded-2xl bg-white border border-black/[0.07] p-6"
        >
          <h3 class="text-xs font-extrabold uppercase tracking-[0.16em] text-[#141414]/50">{{ group.group }}</h3>
          <!-- Chips pop in one after another once their card is revealed -->
          <RevealItem as="ul" :variants="staggerGroup(0.03, 0.15)" class="mt-4 flex flex-wrap gap-2">
            <RevealItem
              v-for="item in group.items"
              :key="item"
              as="li"
              :variants="popItem"
              class="inline-flex items-center gap-2 rounded-lg bg-[#f5f5f7] border border-black/[0.05] px-3 py-1.5 text-sm font-semibold text-[#141414]"
            >
              <Icon
                v-if="SKILL_ICONS[item]"
                :name="SKILL_ICONS[item]"
                class="h-[18px] w-[18px] shrink-0"
                aria-hidden="true"
              />
              {{ item }}
            </RevealItem>
          </RevealItem>
        </RevealItem>
      </Reveal>

      <Reveal as="h3" class="mt-14 font-display font-black text-xl sm:text-2xl text-[#141414]">Integrations & automation</Reveal>
      <Reveal stagger class="mt-5 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <RevealItem
          v-for="group in profile.integrations"
          :key="group.group"
          class="rounded-2xl border border-dashed border-black/15 p-5"
        >
          <h4 class="font-bold text-[#141414]">{{ group.group }}</h4>
          <ul class="mt-2 flex flex-wrap gap-x-3 gap-y-1.5 text-sm leading-relaxed text-[#141414]/65">
            <li v-for="item in group.items" :key="item" class="inline-flex items-center gap-1.5">
              <Icon
                v-if="SKILL_ICONS[item]"
                :name="SKILL_ICONS[item]"
                class="h-4 w-4 shrink-0"
                aria-hidden="true"
              />
              {{ item }}
            </li>
          </ul>
        </RevealItem>
      </Reveal>
    </section>

    <!-- Education, languages, tools -->
    <Reveal as="section" stagger class="max-w-6xl mx-auto px-5 sm:px-8 pb-16 sm:pb-24 grid lg:grid-cols-3 gap-4">
      <RevealItem class="rounded-2xl bg-white border border-black/[0.07] p-6 lg:col-span-1">
        <GraduationCap class="w-6 h-6 text-[#C8102E]" aria-hidden="true" />
        <h3 class="mt-4 text-xs font-extrabold uppercase tracking-[0.16em] text-[#141414]/50">Education</h3>
        <p class="mt-2 font-display font-extrabold text-lg leading-snug text-[#141414]">{{ profile.education.degree }}</p>
        <p class="mt-1 text-[15px] text-[#141414]/70">{{ profile.education.school }}</p>
        <p class="mt-3 text-sm font-semibold text-[#141414]/50">
          {{ profile.education.location }} · {{ profile.education.period }}
        </p>
      </RevealItem>
      <RevealItem class="rounded-2xl bg-white border border-black/[0.07] p-6">
        <Languages class="w-6 h-6 text-[#C8102E]" aria-hidden="true" />
        <h3 class="mt-4 text-xs font-extrabold uppercase tracking-[0.16em] text-[#141414]/50">Languages</h3>
        <ul class="mt-3 divide-y divide-black/[0.06]">
          <li v-for="lang in profile.languages" :key="lang.name" class="flex items-center justify-between py-2.5">
            <span class="font-bold text-[#141414]">{{ lang.name }}</span>
            <span class="text-sm font-semibold text-[#141414]/55">{{ lang.level }}</span>
          </li>
        </ul>
      </RevealItem>
      <RevealItem class="rounded-2xl bg-white border border-black/[0.07] p-6">
        <Wrench class="w-6 h-6 text-[#C8102E]" aria-hidden="true" />
        <h3 class="mt-4 text-xs font-extrabold uppercase tracking-[0.16em] text-[#141414]/50">Daily tools</h3>
        <ul class="mt-4 flex flex-wrap gap-2">
          <li
            v-for="tool in profile.tools"
            :key="tool"
            class="rounded-full border border-black/10 px-3 py-1 text-sm font-semibold text-[#141414]/80"
          >
            {{ tool }}
          </li>
        </ul>
      </RevealItem>
    </Reveal>

    <PageCta />
  </div>
</template>
