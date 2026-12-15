import { reactive } from 'vue'
import rawThemeConfig from '~~/config/themeConfig.json'
import type { ThemeConfig } from '~~/config/themeConfig'

/**
 * Shared reactive theme state backed by `config/themeConfig.json`.
 * Mutating any property in the Live Demo Customizer—or hot-reloading `themeConfig.json`—
 * updates the Canvas world immediately.
 */
const state = reactive<ThemeConfig>(JSON.parse(JSON.stringify(rawThemeConfig)) as ThemeConfig)

function applyRawConfig(source: ThemeConfig) {
  const fresh = JSON.parse(JSON.stringify(source)) as ThemeConfig
  Object.assign(state.demo, fresh.demo)
  Object.assign(state.identity, fresh.identity)
  Object.assign(state.seo, fresh.seo)
  Object.assign(state.colors, fresh.colors)
  Object.assign(state.atmosphere, fresh.atmosphere)
  Object.assign(state.character, fresh.character)
  Object.assign(state.companions, fresh.companions)
  Object.assign(state.worldObjects, fresh.worldObjects)
  Object.assign(state.cta, fresh.cta)
  state.skills.splice(0, state.skills.length, ...fresh.skills)
  state.projects.splice(0, state.projects.length, ...fresh.projects)
  if (Array.isArray(fresh.faqs)) {
    state.faqs.splice(0, state.faqs.length, ...fresh.faqs)
  }
  Object.assign(state.contacts, fresh.contacts)
}

if (import.meta.hot) {
  import.meta.hot.accept('../config/themeConfig.json', (newMod) => {
    if (newMod?.default) {
      applyRawConfig(newMod.default as ThemeConfig)
    }
  })
}

export function useThemeConfig() {
  const resetThemeConfig = () => {
    applyRawConfig(rawThemeConfig as ThemeConfig)
  }

  const exportThemeConfigJson = () => JSON.stringify(state, null, 2)

  return {
    themeConfig: state,
    resetThemeConfig,
    exportThemeConfigJson
  }
}
