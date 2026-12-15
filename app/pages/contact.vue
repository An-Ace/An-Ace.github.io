<script setup lang="ts">
import { ref } from 'vue'
import { ArrowUpRight, Check, Copy, Globe, Mail, MapPin } from '@lucide/vue'
import PageHero from '~/components/page/PageHero.vue'
import SectionTitle from '~/components/page/SectionTitle.vue'
import { profile } from '~~/config/profile'
import { useThemeConfig } from '~/composables/useThemeConfig'
import { usePageSeo } from '~/composables/usePageSeo'
import { AnimatePresence, Motion } from 'motion-v'
import Reveal from '~/components/motion/Reveal.vue'
import RevealItem from '~/components/motion/RevealItem.vue'
import { PRESS, SPRING_POP, SPRING_SNAPPY } from '~/utils/motion'

usePageSeo({
  title: 'Contact',
  description:
    'Contact Muhammad Nasrulloh (Anas) for full-time, remote or freelance work: WhatsApp +62 812-3234-0020 or muhammadnasrulloh.id@gmail.com.',
  path: '/contact'
})

const { themeConfig } = useThemeConfig()
const copied = ref(false)

async function copyEmail() {
  try {
    await navigator.clipboard.writeText(profile.contact.email)
    copied.value = true
    setTimeout(() => (copied.value = false), 1800)
  } catch {
    window.location.href = `mailto:${profile.contact.email}`
  }
}

const socials = [
  { name: 'GitHub', handle: 'github.com/an-ace', url: profile.contact.github, icon: 'simple-icons:github' },
  { name: 'LinkedIn', handle: 'linkedin.com/in/an-ace', url: profile.contact.linkedin, icon: 'simple-icons:linkedin' }
]
</script>

<template>
  <div>
    <PageHero
      eyebrow="Contact"
      title="Let's build something together"
      lead="I'm open to full-time, remote and freelance opportunities. WhatsApp is the fastest way to reach me; email works too."
    />

    <Reveal as="section" stagger class="max-w-6xl mx-auto px-5 sm:px-8 py-16 sm:py-20 grid lg:grid-cols-2 gap-4">
      <!-- WhatsApp -->
      <RevealItem
        as="a"
        hover
        press
        :href="profile.contact.whatsappUrl"
        target="_blank"
        rel="noopener noreferrer"
        class="group relative overflow-hidden rounded-[28px] bg-[#141414] p-7 sm:p-9 text-white"
      >
        <div aria-hidden="true" class="absolute -top-16 -right-16 h-56 w-56 rounded-full bg-emerald-500/30 blur-3xl transition-transform duration-500 group-hover:scale-125" />
        <div class="relative flex items-start justify-between">
          <span class="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-500 text-white">
            <Icon name="simple-icons:whatsapp" class="w-6 h-6" aria-hidden="true" />
          </span>
          <ArrowUpRight class="w-6 h-6 text-white/50 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-white" aria-hidden="true" />
        </div>
        <p class="relative mt-10 text-sm font-extrabold uppercase tracking-[0.16em] text-white/55">WhatsApp · fastest reply</p>
        <p class="relative mt-1 font-display font-black text-3xl sm:text-4xl tracking-tight">{{ profile.contact.whatsappDisplay }}</p>
      </RevealItem>

      <!-- Email -->
      <RevealItem class="relative rounded-[28px] bg-white border border-black/[0.07] p-7 sm:p-9">
        <div class="flex items-start justify-between">
          <span class="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#C8102E]/10 text-[#C8102E]">
            <Mail class="w-6 h-6" aria-hidden="true" />
          </span>
          <!-- Morphing button: the pill resizes on a spring (layout), the icon spins over
               and the label rolls to "Copied" -->
          <Motion
            as="button"
            type="button"
            layout
            :transition="SPRING_SNAPPY"
            :while-press="PRESS"
            :style="{ borderRadius: '9999px' }"
            class="relative inline-flex items-center gap-1.5 overflow-hidden border px-3.5 py-1.5 text-sm font-bold transition-colors cursor-pointer"
            :class="
              copied
                ? 'border-emerald-300 bg-emerald-50 text-emerald-700'
                : 'border-black/10 text-[#141414]/75 hover:border-[#141414] hover:text-[#141414]'
            "
            :aria-label="copied ? 'Email copied' : 'Copy email address'"
            @click="copyEmail"
          >
            <AnimatePresence mode="popLayout" :initial="false">
              <Motion
                :key="copied ? 'check' : 'copy'"
                as="span"
                layout="position"
                class="inline-flex"
                :initial="{ scale: 0.3, rotate: -90, opacity: 0 }"
                :animate="{ scale: 1, rotate: 0, opacity: 1 }"
                :exit="{ scale: 0.3, rotate: 90, opacity: 0 }"
                :transition="SPRING_POP"
              >
                <Check v-if="copied" class="w-4 h-4 text-emerald-600" aria-hidden="true" />
                <Copy v-else class="w-4 h-4" aria-hidden="true" />
              </Motion>
            </AnimatePresence>
            <AnimatePresence mode="popLayout" :initial="false">
              <Motion
                :key="copied ? 'copied' : 'copy'"
                as="span"
                layout="position"
                :initial="{ y: 14, opacity: 0 }"
                :animate="{ y: 0, opacity: 1 }"
                :exit="{ y: -14, opacity: 0 }"
                :transition="SPRING_SNAPPY"
              >
                {{ copied ? 'Copied' : 'Copy' }}
              </Motion>
            </AnimatePresence>
          </Motion>
        </div>
        <p class="mt-10 text-sm font-extrabold uppercase tracking-[0.16em] text-[#141414]/50">Email</p>
        <a
          :href="`mailto:${profile.contact.email}`"
          class="mt-1 block break-all font-display font-black text-lg sm:text-2xl lg:text-[22px] xl:text-2xl leading-tight tracking-tight text-[#141414] hover:text-[#C8102E] transition-colors"
        >
          {{ profile.contact.email }}
        </a>
      </RevealItem>

      <!-- Socials -->
      <RevealItem
        v-for="social in socials"
        :key="social.name"
        as="a"
        hover
        press
        :href="social.url"
        target="_blank"
        rel="noopener noreferrer"
        class="group flex items-center gap-5 rounded-3xl bg-white border border-black/[0.07] p-6 hover:border-[#141414]/40 transition-colors"
      >
        <span class="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#f5f5f7] text-[#141414]">
          <Icon :name="social.icon" class="w-6 h-6" aria-hidden="true" />
        </span>
        <div class="flex-1 min-w-0">
          <p class="font-display font-extrabold text-lg text-[#141414]">{{ social.name }}</p>
          <p class="truncate text-sm font-semibold text-[#141414]/55">{{ social.handle }}</p>
        </div>
        <ArrowUpRight class="w-5 h-5 text-[#141414]/40 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#C8102E]" aria-hidden="true" />
      </RevealItem>

      <!-- Location & portfolio -->
      <RevealItem class="rounded-3xl bg-white border border-black/[0.07] p-6 flex items-start gap-5">
        <span class="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#f5f5f7] text-[#141414]">
          <MapPin class="w-6 h-6" aria-hidden="true" />
        </span>
        <div>
          <p class="font-display font-extrabold text-lg text-[#141414]">{{ profile.location }}</p>
          <p class="text-sm font-semibold text-[#141414]/55">UTC+7 (WIB) · Remote-friendly</p>
        </div>
      </RevealItem>
      <RevealItem class="rounded-3xl bg-white border border-black/[0.07] p-6 flex items-start gap-5">
        <span class="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#f5f5f7] text-[#141414]">
          <Globe class="w-6 h-6" aria-hidden="true" />
        </span>
        <div>
          <p class="font-display font-extrabold text-lg text-[#141414]">Elsewhere on the web</p>
          <p class="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-sm font-bold">
            <a
              v-for="link in profile.contact.portfolio"
              :key="link.url"
              :href="link.url"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center gap-0.5 text-[#C8102E] hover:underline"
            >
              {{ link.label }}
              <ArrowUpRight class="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </p>
        </div>
      </RevealItem>
    </Reveal>

    <section v-if="themeConfig.faqs.length" class="max-w-6xl mx-auto px-5 sm:px-8 pb-16 sm:pb-24">
      <SectionTitle eyebrow="FAQ" title="Quick answers" />
      <!-- Questions stagger in; each answer opens with a spring height animation (.faq-details in main.scss) -->
      <Reveal :stagger="0.06" class="divide-y divide-black/[0.07] rounded-3xl bg-white border border-black/[0.07]">
        <RevealItem
          v-for="faq in themeConfig.faqs"
          :key="faq.question"
          as="details"
          class="faq-details group px-6 sm:px-8 py-5"
        >
          <summary class="flex cursor-pointer list-none items-center justify-between gap-4 font-bold text-[#141414] [&::-webkit-details-marker]:hidden">
            {{ faq.question }}
            <span class="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#f5f5f7] text-lg leading-none transition-transform duration-500 ease-(--ease-spring) group-open:rotate-45" aria-hidden="true">+</span>
          </summary>
          <p class="mt-3 pr-10 text-[15px] leading-relaxed text-[#141414]/70">{{ faq.answer }}</p>
        </RevealItem>
      </Reveal>
    </section>
  </div>
</template>
