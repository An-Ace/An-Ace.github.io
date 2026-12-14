<script setup lang="ts">
import { computed, ref } from 'vue'
import { SlidersHorizontal, X, Download, Copy, RotateCcw, Sparkles } from '@lucide/vue'
import { useThemeConfig } from '~/composables/useThemeConfig'
import { useToast } from '~/composables/useToast'
import {
  DEMO_WORLD_PRESETS,
  type CatBreed,
  type CharacterPreset,
  type DemoPreset,
  type DogBreed,
  type ExtraAnimalType,
  type WeatherMode
} from '~~/config/themeConfig'

/**
 * Live Demo Customizer Drawer
 * Visible when `themeConfig.demo.enabled` is true OR when visited with `?preview=1`
 * (used for Live Preview traffic via `?preview=1`).
 */
const route = useRoute()
const { themeConfig, resetThemeConfig, exportThemeConfigJson } = useThemeConfig()
const showCustomizer = computed(
  () => route.query.preview === '1' || route.query.preview === 'true' || themeConfig.demo.enabled
)
const toast = useToast()
const isOpen = ref(false)
const activeTab = ref<'presets' | 'character' | 'weather' | 'companions' | 'colors' | 'text'>('presets')
const activePresetId = ref('mira-classic')

const characterPresets: Array<{ id: CharacterPreset; label: string }> = [
  { id: 'runner-girl', label: 'Runner Girl' },
  { id: 'runner-boy', label: 'Runner Boy' },
  { id: 'cap-boy', label: 'Cap Boy' },
  { id: 'beanie-boy', label: 'Beanie Boy' },
  { id: 'cyber-dev', label: 'Cyber Dev' },
  { id: 'minimal-bot', label: 'Minimal Bot' },
  { id: 'pixel-explorer', label: 'Explorer' }
]

const weatherModes: Array<{ id: WeatherMode; label: string }> = [
  { id: 'sunny', label: 'Sunny' },
  { id: 'clear', label: 'Clear' },
  { id: 'rain', label: 'Rain' },
  { id: 'snow', label: 'Snow' },
  { id: 'fireflies', label: 'Fireflies' },
  { id: 'stars', label: 'Stars' }
]

const catBreeds: Array<{ id: CatBreed; label: string }> = [
  { id: 'persian-tortie', label: 'Persian Tortie' },
  { id: 'tuxedo', label: 'Tuxedo' },
  { id: 'tabby', label: 'Orange Tabby' },
  { id: 'siamese', label: 'Siamese' },
  { id: 'calico', label: 'Calico' },
  { id: 'black', label: 'Midnight Black' },
  { id: 'russian-blue', label: 'Russian Blue' }
]

const dogBreeds: Array<{ id: DogBreed; label: string }> = [
  { id: 'pomeranian', label: 'Pomeranian' },
  { id: 'corgi', label: 'Corgi' },
  { id: 'shiba', label: 'Shiba Inu' },
  { id: 'husky', label: 'Husky' },
  { id: 'french-bulldog', label: 'French Bulldog' },
  { id: 'golden-retriever', label: 'Golden Retriever' },
  { id: 'dalmatian', label: 'Dalmatian' }
]

const extraAnimals: Array<{ id: ExtraAnimalType; label: string }> = [
  { id: 'fox', label: 'Fox' },
  { id: 'bunny', label: 'Bunny' },
  { id: 'duck', label: 'Duck' },
  { id: 'panda', label: 'Panda' }
]

const applyPreset = (p: DemoPreset) => {
  activePresetId.value = p.id
  themeConfig.character.preset = p.characterPreset
  themeConfig.character.hairColor = p.hairColor
  themeConfig.character.outfitColor = p.outfitColor
  themeConfig.character.accentColor = p.accentColor
  themeConfig.atmosphere.weatherMode = p.weatherMode
  themeConfig.atmosphere.showSun = p.showSun
  themeConfig.colors.skyTop = p.skyTop
  themeConfig.colors.skyMid = p.skyMid
  themeConfig.colors.skyBottom = p.skyBottom
  themeConfig.colors.mountainFar = p.mountainFar
  themeConfig.colors.mountainMid = p.mountainMid
  themeConfig.colors.mountainNear = p.mountainNear
  themeConfig.colors.groundFill = p.groundFill
  themeConfig.colors.groundSubFill = p.groundSubFill
  themeConfig.colors.trackColor = p.trackColor
  themeConfig.colors.sunColor = p.sunColor
  themeConfig.companions.cat.breed = p.catBreed
  themeConfig.companions.dog.breed = p.dogBreed
  themeConfig.companions.extra.enabled = p.extraEnabled
  themeConfig.companions.extra.type = p.extraType
  themeConfig.companions.extra.name = p.extraName
}

const copyConfig = async () => {
  if (!import.meta.client) return
  await navigator.clipboard.writeText(exportThemeConfigJson())
  toast.success('themeConfig.json copied to clipboard!')
}

const downloadConfig = () => {
  if (!import.meta.client) return
  const blob = new Blob([exportThemeConfigJson()], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = 'themeConfig.json'
  a.click()
  URL.revokeObjectURL(url)
}
</script>

<template>
  <div v-if="showCustomizer" class="fixed bottom-4 right-4 z-50 pointer-events-auto select-none">
    <!-- Floating Trigger Pill -->
    <button
      v-if="!isOpen"
      type="button"
      @click="isOpen = true"
      class="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#141414]/90 hover:bg-[#C8102E] text-white text-xs sm:text-sm font-bold tracking-wide shadow-lg backdrop-blur-md transition-colors cursor-pointer"
    >
      <SlidersHorizontal class="w-4 h-4" aria-hidden="true" />
      <span>{{ themeConfig.demo.buttonLabel }}</span>
    </button>

    <!-- Slide-Over Customizer Panel -->
    <div
      v-else
      class="w-[335px] sm:w-[390px] max-h-[82vh] flex flex-col rounded-2xl bg-white/95 backdrop-blur-xl border border-black/10 shadow-2xl text-[#141414] overflow-hidden"
    >
      <div class="flex items-center justify-between px-4 py-3 border-b border-black/10 bg-[#f8f9fb]">
        <div>
          <p class="text-xs font-black uppercase tracking-wider text-[#C8102E]">Live Theme Customizer</p>
          <p class="text-[11px] text-[#141414]/60">Preview presets &amp; export themeConfig.json</p>
        </div>
        <button
          type="button"
          @click="isOpen = false"
          aria-label="Close customizer"
          class="p-1.5 rounded-full hover:bg-black/5 cursor-pointer"
        >
          <X class="w-4 h-4" />
        </button>
      </div>

      <!-- Tabs -->
      <div class="grid grid-cols-6 border-b border-black/10 text-[10px] sm:text-[11px] font-bold bg-[#f8f9fb]">
        <button
          v-for="tab in (['presets', 'character', 'weather', 'companions', 'colors', 'text'] as const)"
          :key="tab"
          type="button"
          @click="activeTab = tab"
          class="py-2 capitalize transition-colors cursor-pointer"
          :class="activeTab === tab ? 'text-[#C8102E] border-b-2 border-[#C8102E] bg-white' : 'text-[#141414]/65 hover:text-[#141414]'"
        >
          {{ tab }}
        </button>
      </div>

      <!-- Tab Body -->
      <div class="p-4 space-y-3.5 overflow-y-auto text-xs">
        <!-- FULL WORLD PRESETS TAB -->
        <template v-if="activeTab === 'presets'">
          <p class="font-bold flex items-center gap-1.5">
            <Sparkles class="w-3.5 h-3.5 text-[#C8102E]" />
            <span>One-Click World Presets</span>
          </p>
          <div class="grid grid-cols-2 gap-2">
            <button
              v-for="preset in DEMO_WORLD_PRESETS"
              :key="preset.id"
              type="button"
              @click="applyPreset(preset)"
              class="p-2.5 rounded-xl border text-left transition-all cursor-pointer"
              :class="activePresetId === preset.id ? 'border-[#C8102E] bg-[#C8102E]/10' : 'border-black/10 hover:bg-black/5'"
            >
              <div class="flex items-center justify-between mb-1">
                <span class="font-bold text-[#141414]">{{ preset.name }}</span>
                <span class="text-[10px] font-extrabold uppercase px-1.5 py-0.5 rounded bg-black/5 text-[#141414]/70">{{ preset.badge }}</span>
              </div>
              <div class="flex items-center gap-1">
                <span class="w-3.5 h-3.5 rounded-full border border-black/15" :style="{ background: preset.skyMid }"></span>
                <span class="w-3.5 h-3.5 rounded-full border border-black/15" :style="{ background: preset.accentColor }"></span>
                <span class="text-[10px] text-[#141414]/60 ml-1">{{ preset.characterPreset }}</span>
              </div>
            </button>
          </div>
        </template>

        <!-- CHARACTER TAB -->
        <template v-else-if="activeTab === 'character'">
          <div>
            <label class="block font-bold mb-1.5">Character Preset (Boys, Girls &amp; Bots)</label>
            <div class="grid grid-cols-2 gap-1.5">
              <button
                v-for="p in characterPresets"
                :key="p.id"
                type="button"
                @click="themeConfig.character.preset = p.id"
                class="px-2.5 py-2 rounded-lg border text-left font-semibold cursor-pointer transition-colors"
                :class="themeConfig.character.preset === p.id ? 'border-[#C8102E] bg-[#C8102E]/10 text-[#C8102E]' : 'border-black/10 hover:bg-black/5'"
              >
                {{ p.label }}
              </button>
            </div>
          </div>

          <div class="grid grid-cols-3 gap-2">
            <label class="block">
              <span class="block font-semibold mb-1">Hair</span>
              <input v-model="themeConfig.character.hairColor" type="color" class="w-full h-8 rounded cursor-pointer border border-black/10" />
            </label>
            <label class="block">
              <span class="block font-semibold mb-1">Outfit</span>
              <input v-model="themeConfig.character.outfitColor" type="color" class="w-full h-8 rounded cursor-pointer border border-black/10" />
            </label>
            <label class="block">
              <span class="block font-semibold mb-1">Accent</span>
              <input v-model="themeConfig.character.accentColor" type="color" class="w-full h-8 rounded cursor-pointer border border-black/10" />
            </label>
          </div>

          <div class="space-y-1.5 pt-1">
            <p class="font-bold">Character Modes</p>
            <label class="flex items-center justify-between py-1">
              <span>Developer Mode</span>
              <input v-model="themeConfig.character.modes.developer.enabled" type="checkbox" class="accent-[#C8102E]" />
            </label>
            <label class="flex items-center justify-between py-1">
              <span>Biker Mode (Motorcycle)</span>
              <input v-model="themeConfig.character.modes.biker.enabled" type="checkbox" class="accent-[#C8102E]" />
            </label>
            <label class="flex items-center justify-between py-1">
              <span>Runner Mode</span>
              <input v-model="themeConfig.character.modes.runner.enabled" type="checkbox" class="accent-[#C8102E]" />
            </label>
            <label class="flex items-center justify-between py-1">
              <span>Super Gel Power-Up</span>
              <input v-model="themeConfig.character.modes.superPower.enabled" type="checkbox" class="accent-[#C8102E]" />
            </label>
          </div>
        </template>

        <!-- WEATHER & OBJECTS TAB -->
        <template v-else-if="activeTab === 'weather'">
          <div>
            <label class="block font-bold mb-1.5">Weather Mode</label>
            <div class="grid grid-cols-3 gap-1.5">
              <button
                v-for="wMode in weatherModes"
                :key="wMode.id"
                type="button"
                @click="themeConfig.atmosphere.weatherMode = wMode.id"
                class="px-2 py-1.5 rounded-lg border font-semibold cursor-pointer"
                :class="themeConfig.atmosphere.weatherMode === wMode.id ? 'border-[#C8102E] bg-[#C8102E]/10 text-[#C8102E]' : 'border-black/10 hover:bg-black/5'"
              >
                {{ wMode.label }}
              </button>
            </div>
          </div>

          <div class="space-y-1.5 pt-1">
            <p class="font-bold">Sky &amp; World Objects</p>
            <label class="flex items-center justify-between py-0.5">
              <span>Show Sun</span>
              <input v-model="themeConfig.atmosphere.showSun" type="checkbox" class="accent-[#C8102E]" />
            </label>
            <label class="flex items-center justify-between py-0.5">
              <span>Show Clouds</span>
              <input v-model="themeConfig.atmosphere.showClouds" type="checkbox" class="accent-[#C8102E]" />
            </label>
            <label class="flex items-center justify-between py-0.5">
              <span>Show Origami Birds</span>
              <input v-model="themeConfig.atmosphere.showBirds" type="checkbox" class="accent-[#C8102E]" />
            </label>
            <label class="flex items-center justify-between py-0.5">
              <span>Show Light Shafts</span>
              <input v-model="themeConfig.atmosphere.showLightShafts" type="checkbox" class="accent-[#C8102E]" />
            </label>
            <label class="flex items-center justify-between py-0.5">
              <span>Far Mountains</span>
              <input v-model="themeConfig.atmosphere.mountainLayers.far" type="checkbox" class="accent-[#C8102E]" />
            </label>
            <label class="flex items-center justify-between py-0.5">
              <span>Mid Mountains</span>
              <input v-model="themeConfig.atmosphere.mountainLayers.mid" type="checkbox" class="accent-[#C8102E]" />
            </label>
            <label class="flex items-center justify-between py-0.5">
              <span>Near Mountains</span>
              <input v-model="themeConfig.atmosphere.mountainLayers.near" type="checkbox" class="accent-[#C8102E]" />
            </label>
            <label class="flex items-center justify-between py-0.5">
              <span>Traffic Light</span>
              <input v-model="themeConfig.worldObjects.showTrafficLight" type="checkbox" class="accent-[#C8102E]" />
            </label>
            <label class="flex items-center justify-between py-0.5">
              <span>Drone Particle Show</span>
              <input v-model="themeConfig.worldObjects.showDroneShow" type="checkbox" class="accent-[#C8102E]" />
            </label>
            <label class="flex items-center justify-between py-0.5">
              <span>Finish Flag</span>
              <input v-model="themeConfig.worldObjects.showFinishFlag" type="checkbox" class="accent-[#C8102E]" />
            </label>
            <label class="flex items-center justify-between py-0.5">
              <span>Finish Star</span>
              <input v-model="themeConfig.worldObjects.showFinishStar" type="checkbox" class="accent-[#C8102E]" />
            </label>
          </div>
        </template>

        <!-- COMPANIONS TAB -->
        <template v-else-if="activeTab === 'companions'">
          <div class="p-2.5 rounded-xl border border-black/10 space-y-2">
            <label class="flex items-center justify-between font-bold">
              <span>Cat Companion</span>
              <input v-model="themeConfig.companions.cat.enabled" type="checkbox" class="accent-[#C8102E]" />
            </label>
            <input
              v-model="themeConfig.companions.cat.name"
              type="text"
              placeholder="Cat Name"
              class="w-full px-2.5 py-1.5 rounded-lg border border-black/15"
            />
            <select v-model="themeConfig.companions.cat.breed" class="w-full px-2.5 py-1.5 rounded-lg border border-black/15 bg-white">
              <option v-for="b in catBreeds" :key="b.id" :value="b.id">{{ b.label }}</option>
            </select>
          </div>

          <div class="p-2.5 rounded-xl border border-black/10 space-y-2">
            <label class="flex items-center justify-between font-bold">
              <span>Dog Companion</span>
              <input v-model="themeConfig.companions.dog.enabled" type="checkbox" class="accent-[#C8102E]" />
            </label>
            <input
              v-model="themeConfig.companions.dog.name"
              type="text"
              placeholder="Dog Name"
              class="w-full px-2.5 py-1.5 rounded-lg border border-black/15"
            />
            <select v-model="themeConfig.companions.dog.breed" class="w-full px-2.5 py-1.5 rounded-lg border border-black/15 bg-white">
              <option v-for="b in dogBreeds" :key="b.id" :value="b.id">{{ b.label }}</option>
            </select>
          </div>

          <div class="p-2.5 rounded-xl border border-black/10 space-y-2">
            <label class="flex items-center justify-between font-bold">
              <span>Extra Animal (Fox, Bunny, Duck, Panda)</span>
              <input v-model="themeConfig.companions.extra.enabled" type="checkbox" class="accent-[#C8102E]" />
            </label>
            <input
              v-model="themeConfig.companions.extra.name"
              type="text"
              placeholder="Pet Name"
              class="w-full px-2.5 py-1.5 rounded-lg border border-black/15"
            />
            <select v-model="themeConfig.companions.extra.type" class="w-full px-2.5 py-1.5 rounded-lg border border-black/15 bg-white">
              <option v-for="a in extraAnimals" :key="a.id" :value="a.id">{{ a.label }}</option>
            </select>
          </div>
        </template>

        <!-- COLORS TAB -->
        <template v-else-if="activeTab === 'colors'">
          <div class="grid grid-cols-2 gap-2.5">
            <label class="block">
              <span class="block font-semibold mb-1">Sky Top</span>
              <input v-model="themeConfig.colors.skyTop" type="color" class="w-full h-8 rounded border border-black/10 cursor-pointer" />
            </label>
            <label class="block">
              <span class="block font-semibold mb-1">Sky Mid</span>
              <input v-model="themeConfig.colors.skyMid" type="color" class="w-full h-8 rounded border border-black/10 cursor-pointer" />
            </label>
            <label class="block">
              <span class="block font-semibold mb-1">Sky Bottom</span>
              <input v-model="themeConfig.colors.skyBottom" type="color" class="w-full h-8 rounded border border-black/10 cursor-pointer" />
            </label>
            <label class="block">
              <span class="block font-semibold mb-1">Sun Color</span>
              <input v-model="themeConfig.colors.sunColor" type="color" class="w-full h-8 rounded border border-black/10 cursor-pointer" />
            </label>
            <label class="block">
              <span class="block font-semibold mb-1">Far Mountain</span>
              <input v-model="themeConfig.colors.mountainFar" type="color" class="w-full h-8 rounded border border-black/10 cursor-pointer" />
            </label>
            <label class="block">
              <span class="block font-semibold mb-1">Mid Mountain</span>
              <input v-model="themeConfig.colors.mountainMid" type="color" class="w-full h-8 rounded border border-black/10 cursor-pointer" />
            </label>
            <label class="block">
              <span class="block font-semibold mb-1">Near Mountain</span>
              <input v-model="themeConfig.colors.mountainNear" type="color" class="w-full h-8 rounded border border-black/10 cursor-pointer" />
            </label>
            <label class="block">
              <span class="block font-semibold mb-1">Ground Top</span>
              <input v-model="themeConfig.colors.groundFill" type="color" class="w-full h-8 rounded border border-black/10 cursor-pointer" />
            </label>
            <label class="block">
              <span class="block font-semibold mb-1">Ground Sub</span>
              <input v-model="themeConfig.colors.groundSubFill" type="color" class="w-full h-8 rounded border border-black/10 cursor-pointer" />
            </label>
            <label class="block">
              <span class="block font-semibold mb-1">Track Color</span>
              <input v-model="themeConfig.colors.trackColor" type="color" class="w-full h-8 rounded border border-black/10 cursor-pointer" />
            </label>
          </div>
        </template>

        <!-- TEXT TAB -->
        <template v-else-if="activeTab === 'text'">
          <div class="grid grid-cols-3 gap-2">
            <label class="block">
              <span class="block font-semibold mb-1">Big Greeting</span>
              <input v-model="themeConfig.identity.greetingBig" type="text" class="w-full px-2 py-1.5 rounded-lg border border-black/15" />
            </label>
            <label class="block">
              <span class="block font-semibold mb-1">Small Intro</span>
              <input v-model="themeConfig.identity.eyebrow" type="text" class="w-full px-2 py-1.5 rounded-lg border border-black/15" />
            </label>
            <label class="block">
              <span class="block font-semibold mb-1">Hero Name</span>
              <input v-model="themeConfig.identity.name" type="text" class="w-full px-2 py-1.5 rounded-lg border border-black/15" />
            </label>
          </div>

          <div class="space-y-1.5 pt-1">
            <div class="flex items-center justify-between">
              <span class="font-bold">Projects (auto-extends road)</span>
              <button
                type="button"
                @click="themeConfig.projects.push({ number: String(themeConfig.projects.length + 1).padStart(2, '0'), id: `proj-${Date.now()}`, title: 'New Project', subtitle: 'Interactive Build', description: '', url: 'https://example.com' })"
                class="px-2 py-0.5 rounded bg-[#C8102E] text-white text-[10px] font-bold cursor-pointer"
              >
                + Add
              </button>
            </div>
            <div v-for="(proj, idx) in themeConfig.projects" :key="proj.id" class="grid grid-cols-3 gap-1">
              <input v-model="themeConfig.projects[idx].title" type="text" placeholder="Title" class="px-2 py-1 rounded border border-black/15" />
              <input v-model="themeConfig.projects[idx].buttonLabel" type="text" placeholder="Button Text" class="px-2 py-1 rounded border border-black/15" />
              <input v-model="themeConfig.projects[idx].url" type="url" placeholder="https://..." class="px-2 py-1 rounded border border-black/15" />
            </div>
          </div>

          <label class="block">
            <span class="block font-semibold mb-1">CTA Eyebrow</span>
            <input v-model="themeConfig.cta.eyebrow" type="text" class="w-full px-2.5 py-1.5 rounded-lg border border-black/15" />
          </label>
          <label class="block">
            <span class="block font-semibold mb-1">CTA Button Label</span>
            <input v-model="themeConfig.cta.label" type="text" class="w-full px-2.5 py-1.5 rounded-lg border border-black/15" />
          </label>
          <label class="block">
            <span class="block font-semibold mb-1">CTA Link URL</span>
            <input v-model="themeConfig.cta.url" type="url" class="w-full px-2.5 py-1.5 rounded-lg border border-black/15" />
          </label>
          <label class="flex items-center justify-between pt-1">
            <span>Show Replay Button</span>
            <input v-model="themeConfig.cta.showReplayButton" type="checkbox" class="accent-[#C8102E]" />
          </label>
        </template>
      </div>

      <!-- Footer Actions -->
      <div class="flex items-center justify-between gap-2 px-4 py-3 border-t border-black/10 bg-[#f8f9fb]">
        <button
          type="button"
          @click="resetThemeConfig"
          class="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-black/15 text-xs font-semibold hover:bg-black/5 cursor-pointer"
        >
          <RotateCcw class="w-3.5 h-3.5" />
          <span>Reset</span>
        </button>
        <div class="flex items-center gap-1.5">
          <button
            type="button"
            @click="copyConfig"
            class="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#141414] text-white text-xs font-semibold hover:bg-[#333] cursor-pointer"
          >
            <Copy class="w-3.5 h-3.5" />
            <span>Copy JSON</span>
          </button>
          <button
            type="button"
            @click="downloadConfig"
            class="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#C8102E] text-white text-xs font-semibold hover:bg-[#a30d25] cursor-pointer"
          >
            <Download class="w-3.5 h-3.5" />
            <span>Export</span>
          </button>
        </div>
      </div>
    </div>
  </div>
</template>
