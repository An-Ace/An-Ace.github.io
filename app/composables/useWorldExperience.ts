import { ref, computed } from 'vue'
import { WORLD_SCENES } from '~~/config/portfolioWorld'

const scrollProgress = ref(0)
const activeSceneIndex = ref(0)
const soundEnabled = ref(false)
const webglSupported = ref(true)
const prefersReducedMotion = ref(false)
const pointerNorm = ref({ x: 0, y: 0 })
const collectedCoins = ref(0)
const motionState = ref<'idle' | 'walk' | 'run'>('idle')

let audioCtx: AudioContext | null = null

export function detectWebGLSupport(): boolean {
  if (!import.meta.client) return true
  try {
    const canvas = document.createElement('canvas')
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext('webgl2') || canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))
    )
  } catch {
    return false
  }
}

export function playWorldChime(freq = 523.25) {
  if (!import.meta.client || !soundEnabled.value) return
  try {
    const AudioCtx =
      window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
    if (!AudioCtx) return
    if (!audioCtx) audioCtx = new AudioCtx()
    if (audioCtx.state === 'suspended') {
      void audioCtx.resume()
    }
    const osc = audioCtx.createOscillator()
    const gain = audioCtx.createGain()
    osc.type = 'sine'
    osc.frequency.setValueAtTime(freq, audioCtx.currentTime)
    osc.frequency.exponentialRampToValueAtTime(freq * 1.25, audioCtx.currentTime + 0.14)
    gain.gain.setValueAtTime(0.04, audioCtx.currentTime)
    gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 0.28)
    osc.connect(gain)
    gain.connect(audioCtx.destination)
    osc.start()
    osc.stop(audioCtx.currentTime + 0.3)
  } catch {
    // Audio playback is optional
  }
}

export function useWorldExperience() {
  const initEnvironment = () => {
    if (!import.meta.client) return
    webglSupported.value = detectWebGLSupport()
    prefersReducedMotion.value = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false
  }

  const toggleSound = () => {
    soundEnabled.value = !soundEnabled.value
    if (soundEnabled.value) playWorldChime(659.25)
  }

  const jumpToScene = (targetId: string) => {
    if (!import.meta.client) return
    const el = document.getElementById(targetId)
    if (el) {
      el.scrollIntoView({ behavior: prefersReducedMotion.value ? 'auto' : 'smooth', block: 'start' })
      playWorldChime(523.25)
    }
  }

  const updateScroll = () => {
    if (!import.meta.client) return
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight)
    const p = Math.min(1, Math.max(0, window.scrollY / maxScroll))
    scrollProgress.value = p

    let foundIdx = 0
    const anchorY = window.innerHeight * 0.38
    WORLD_SCENES.forEach((scene, idx) => {
      const el = document.getElementById(scene.id)
      if (!el) return
      const rect = el.getBoundingClientRect()
      if (rect.top <= anchorY) {
        foundIdx = idx
      }
    })
    activeSceneIndex.value = foundIdx
  }

  const activeScene = computed(() => WORLD_SCENES[activeSceneIndex.value] || WORLD_SCENES[0])

  return {
    scrollProgress,
    activeSceneIndex,
    activeScene,
    soundEnabled,
    webglSupported,
    prefersReducedMotion,
    pointerNorm,
    collectedCoins,
    motionState,
    initEnvironment,
    toggleSound,
    jumpToScene,
    updateScroll
  }
}
