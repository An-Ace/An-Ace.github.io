import rawThemeConfig from './themeConfig.json'

/** Supported atmospheric weather particle effects */
export type WeatherMode = 'clear' | 'sunny' | 'rain' | 'snow' | 'fireflies' | 'stars'

/** Predefined playable character silhouettes (girls, boys, and bots) */
export type CharacterPreset =
  | 'runner-girl'
  | 'runner-boy'
  | 'cap-boy'
  | 'beanie-boy'
  | 'cyber-dev'
  | 'minimal-bot'
  | 'pixel-explorer'

/** Predefined cat breeds for the finish-line companion */
export type CatBreed =
  | 'persian-tortie'
  | 'tuxedo'
  | 'tabby'
  | 'siamese'
  | 'calico'
  | 'black'
  | 'russian-blue'

/** Predefined dog breeds for the finish-line companion */
export type DogBreed =
  | 'pomeranian'
  | 'corgi'
  | 'shiba'
  | 'husky'
  | 'french-bulldog'
  | 'golden-retriever'
  | 'dalmatian'

/** Additional finish-line animal companion types */
export type ExtraAnimalType = 'bunny' | 'fox' | 'duck' | 'panda'

export interface ThemeConfig {
  demo: {
    enabled: boolean
    buttonLabel: string
  }
  identity: {
    brandText?: string
    greetingBig?: string
    name: string
    eyebrow: string
    role: string
    tagline: string
    languagesLabel: string
    languages: string[]
    personalityLabel: string
    personality: string[]
    pillars: Array<{ eyebrow?: string; lines: string[] }>
    archive: {
      eyebrow?: string
      lines: string[]
      id: string
      label: string
      url: string
    }
  }
  seo: {
    title: string
    description: string
    url: string
    ogImage: string
    ogImageAlt?: string
    siteName: string
    locale?: string
    twitterHandle: string
    author: string
    keywords: string
    dateModified?: string
    services?: string[]
  }
  colors: {
    skyTop: string
    skyMid: string
    skyBottom: string
    accentPrimary: string
    accentDark: string
    inkPrimary: string
    inkMuted: string
    groundFill: string
    groundSubFill: string
    trackColor: string
    mountainFar: string
    mountainMid: string
    mountainNear: string
    sunColor: string
    starColor: string
    droneNeutralColor: string
  }
  atmosphere: {
    weatherMode: WeatherMode
    showSun: boolean
    sunXRatio: number
    sunY: number
    sunRadius: number
    showClouds: boolean
    cloudSpeed: number
    showBirds: boolean
    birdCount: number
    showLightShafts: boolean
    mountainLayers: {
      far: boolean
      mid: boolean
      near: boolean
    }
  }
  character: {
    preset: CharacterPreset
    sitOffsetX?: number
    sitOffsetY?: number
    hairColor: string
    outfitColor: string
    skinColor: string
    accentColor: string
    shoeColor: string
    modes: {
      developer: { enabled: boolean; startX: number; endX: number; label: string }
      biker: { enabled: boolean; startX: number; endX: number; label: string }
      runner: { enabled: boolean; startX: number; endX: number; label: string }
      superPower: { enabled: boolean; startX: number; endX: number; label: string }
    }
  }
  companions: {
    cat: { enabled: boolean; breed: CatBreed; name: string; offsetX: number }
    dog: { enabled: boolean; breed: DogBreed; name: string; offsetX: number }
    extra: { enabled: boolean; type: ExtraAnimalType; name: string; offsetX: number }
  }
  worldObjects: {
    worldLength: number
    showTrafficLight: boolean
    showDroneShow: boolean
    showFinishFlag: boolean
    showFinishStar: boolean
    showStravaStats: boolean
    stravaLabel: string
  }
  cta: {
    eyebrow: string
    label: string
    url: string
    showReplayButton: boolean
  }
  skills: Array<{
    name: string
    shortLabel: string
    desc: string
    color: string
  }>
  projects: Array<{
    eyebrow?: string
    number?: string
    id: string
    title: string
    subtitle: string
    description: string
    buttonLabel?: string
    url: string
  }>
  faqs: Array<{
    question: string
    answer: string
  }>
  contacts: {
    email: string
    whatsapp?: string
    upwork: string
    github: string
    linkedin: string
    twitter: string
    themeforest: string
  }
}

export const themeConfig = rawThemeConfig as ThemeConfig

/** Returns coat & marking colors for each predefined cat breed */
export function getCatBreedPalette(breed: CatBreed) {
  const palettes: Record<CatBreed, { base: string; patchA: string; patchB: string; eye: string }> = {
    'persian-tortie': { base: '#4a3525', patchA: '#8b5e34', patchB: '#2d1e12', eye: '#fbbf24' },
    tuxedo: { base: '#18181b', patchA: '#f8fafc', patchB: '#3f3f46', eye: '#4ade80' },
    tabby: { base: '#d97706', patchA: '#92400e', patchB: '#fef3c7', eye: '#84cc16' },
    siamese: { base: '#f5ead6', patchA: '#5c4033', patchB: '#3e2723', eye: '#38bdf8' },
    calico: { base: '#ffffff', patchA: '#ea580c', patchB: '#1c1917', eye: '#facc15' },
    black: { base: '#09090b', patchA: '#18181b', patchB: '#27272a', eye: '#facc15' },
    'russian-blue': { base: '#64748b', patchA: '#94a3b8', patchB: '#475569', eye: '#10b981' }
  }
  return palettes[breed] ?? palettes['persian-tortie']
}

/** Returns coat & ruff colors for each predefined dog breed */
export function getDogBreedPalette(breed: DogBreed) {
  const palettes: Record<DogBreed, { base: string; ruff: string; ear: string; nose: string }> = {
    pomeranian: { base: '#f59e0b', ruff: '#fef3c7', ear: '#d97706', nose: '#141414' },
    corgi: { base: '#ea580c', ruff: '#ffffff', ear: '#c2410c', nose: '#141414' },
    shiba: { base: '#d97706', ruff: '#fffbeb', ear: '#b45309', nose: '#141414' },
    husky: { base: '#64748b', ruff: '#f8fafc', ear: '#334155', nose: '#0f172a' },
    'french-bulldog': { base: '#d6d3d1', ruff: '#f5f5f4', ear: '#44403c', nose: '#1c1917' },
    'golden-retriever': { base: '#fbbf24', ruff: '#fef3c7', ear: '#d97706', nose: '#141414' },
    dalmatian: { base: '#f8fafc', ruff: '#ffffff', ear: '#18181b', nose: '#141414' }
  }
  return palettes[breed] ?? palettes.pomeranian
}

export interface DemoPreset {
  id: string
  name: string
  badge: string
  characterPreset: CharacterPreset
  hairColor: string
  outfitColor: string
  accentColor: string
  weatherMode: WeatherMode
  showSun: boolean
  skyTop: string
  skyMid: string
  skyBottom: string
  mountainFar: string
  mountainMid: string
  mountainNear: string
  groundFill: string
  groundSubFill: string
  trackColor: string
  sunColor: string
  catBreed: CatBreed
  dogBreed: DogBreed
  extraEnabled: boolean
  extraType: ExtraAnimalType
  extraName: string
}

/** One-click full-world presets for the ThemeForest Live Customizer */
export const DEMO_WORLD_PRESETS: DemoPreset[] = [
  {
    id: 'anas-classic',
    name: 'Anas Classic',
    badge: 'Default',
    characterPreset: 'runner-girl',
    hairColor: '#dc2626',
    outfitColor: '#18181b',
    accentColor: '#C8102E',
    weatherMode: 'sunny',
    showSun: true,
    skyTop: '#f8f9fb',
    skyMid: '#e7eaef',
    skyBottom: '#d3d9e3',
    mountainFar: '#dce3ec',
    mountainMid: '#c8d3e1',
    mountainNear: '#dde4ee',
    groundFill: '#e5e7eb',
    groundSubFill: '#cbd5e1',
    trackColor: '#C8102E',
    sunColor: '#fde047',
    catBreed: 'persian-tortie',
    dogBreed: 'pomeranian',
    extraEnabled: false,
    extraType: 'fox',
    extraName: 'Foxy'
  },
  {
    id: 'cyber-night',
    name: 'Cyber Night',
    badge: 'Neon',
    characterPreset: 'cyber-dev',
    hairColor: '#38bdf8',
    outfitColor: '#0f172a',
    accentColor: '#06b6d4',
    weatherMode: 'stars',
    showSun: false,
    skyTop: '#0f172a',
    skyMid: '#1e293b',
    skyBottom: '#334155',
    mountainFar: '#1e293b',
    mountainMid: '#334155',
    mountainNear: '#475569',
    groundFill: '#1e293b',
    groundSubFill: '#0f172a',
    trackColor: '#06b6d4',
    sunColor: '#38bdf8',
    catBreed: 'tuxedo',
    dogBreed: 'husky',
    extraEnabled: true,
    extraType: 'panda',
    extraName: 'Pochi'
  },
  {
    id: 'winter-alpine',
    name: 'Winter Alpine',
    badge: 'Snow',
    characterPreset: 'beanie-boy',
    hairColor: '#78350f',
    outfitColor: '#1e3a8a',
    accentColor: '#0284c7',
    weatherMode: 'snow',
    showSun: true,
    skyTop: '#e0f2fe',
    skyMid: '#bae6fd',
    skyBottom: '#e2e8f0',
    mountainFar: '#cbd5e1',
    mountainMid: '#94a3b8',
    mountainNear: '#e2e8f0',
    groundFill: '#f1f5f9',
    groundSubFill: '#cbd5e1',
    trackColor: '#0284c7',
    sunColor: '#fef08a',
    catBreed: 'siamese',
    dogBreed: 'golden-retriever',
    extraEnabled: true,
    extraType: 'bunny',
    extraName: 'Snowy'
  },
  {
    id: 'sunset-fireflies',
    name: 'Golden Dusk',
    badge: 'Warm',
    characterPreset: 'cap-boy',
    hairColor: '#292524',
    outfitColor: '#7c2d12',
    accentColor: '#ea580c',
    weatherMode: 'fireflies',
    showSun: true,
    skyTop: '#fef3c7',
    skyMid: '#fde68a',
    skyBottom: '#fed7aa',
    mountainFar: '#fcd34d',
    mountainMid: '#fbbf24',
    mountainNear: '#fde68a',
    groundFill: '#fef3c7',
    groundSubFill: '#fde68a',
    trackColor: '#ea580c',
    sunColor: '#f97316',
    catBreed: 'calico',
    dogBreed: 'shiba',
    extraEnabled: true,
    extraType: 'fox',
    extraName: 'Kitsune'
  },
  {
    id: 'rainy-runner',
    name: 'Rainy Runner',
    badge: 'Rain',
    characterPreset: 'runner-boy',
    hairColor: '#18181b',
    outfitColor: '#27272a',
    accentColor: '#C8102E',
    weatherMode: 'rain',
    showSun: false,
    skyTop: '#cbd5e1',
    skyMid: '#94a3b8',
    skyBottom: '#64748b',
    mountainFar: '#94a3b8',
    mountainMid: '#64748b',
    mountainNear: '#cbd5e1',
    groundFill: '#475569',
    groundSubFill: '#334155',
    trackColor: '#C8102E',
    sunColor: '#e2e8f0',
    catBreed: 'black',
    dogBreed: 'dalmatian',
    extraEnabled: true,
    extraType: 'duck',
    extraName: 'Puddles'
  },
  {
    id: 'forest-explorer',
    name: 'Forest Quest',
    badge: 'Adventure',
    characterPreset: 'pixel-explorer',
    hairColor: '#92400e',
    outfitColor: '#14532d',
    accentColor: '#16a34a',
    weatherMode: 'clear',
    showSun: true,
    skyTop: '#ecfdf5',
    skyMid: '#d1fae5',
    skyBottom: '#a7f3d0',
    mountainFar: '#a7f3d0',
    mountainMid: '#6ee7b7',
    mountainNear: '#d1fae5',
    groundFill: '#dcfce7',
    groundSubFill: '#bbf7d0',
    trackColor: '#16a34a',
    sunColor: '#fde047',
    catBreed: 'tabby',
    dogBreed: 'corgi',
    extraEnabled: true,
    extraType: 'bunny',
    extraName: 'Clover'
  }
]
