<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { ArrowDown, ArrowRight, Award, ExternalLink, Rewind } from '@lucide/vue'
import { useWorldExperience, playWorldChime } from '~/composables/useWorldExperience'
import {
  getCatBreedPalette,
  getDogBreedPalette,
  type CatBreed,
  type DogBreed,
  type ExtraAnimalType,
  type CharacterPreset,
  type WeatherMode
} from '~~/config/themeConfig'
import { useThemeConfig } from '~/composables/useThemeConfig'

const { themeConfig } = useThemeConfig()

/** Total horizontal scroll distance — automatically extends if more pillars/languages/projects/personality texts are added */
const WORLD_LENGTH = computed(() => {
  const id = themeConfig.identity
  const beatCount = 1 + id.pillars.length + id.languages.length + 1 + themeConfig.projects.length + id.personality.length
  return Math.max(themeConfig.worldObjects.worldLength, beatCount * 1180)
})

const { scrollProgress, collectedCoins, motionState, jumpToScene } = useWorldExperience()

const canvasRef = ref<HTMLCanvasElement | null>(null)
const viewportW = ref(1280)
const viewportH = ref(800)
const bgProjectAnchors = ref<Array<{ id: string; label: string; url: string; startX: number; speed: number }>>([])

// Smooth world camera X (0 -> WORLD_LENGTH)
const worldX = ref(0)
const facing = ref<1 | -1>(1)

// Strava-like live run telemetry
const runStartMs = ref<number | null>(null)
const runFinishMs = ref<number | null>(null)
const elapsedSec = ref(0)

// Track which skill coins have been popped
const poppedCoins = ref<boolean[]>(themeConfig.skills.map(() => false))
const coinPopTimes = ref<number[]>(themeConfig.skills.map(() => 0))

// Scene anchor positions along the 820vh scroll track
const sceneAnchors = [
  { id: 'scene-start', topPct: 0, label: 'Start' },
  { id: 'scene-about', topPct: 11, label: 'Pillars' },
  { id: 'scene-expertise', topPct: 31, label: 'Talents' },
  { id: 'scene-experience', topPct: 65, label: 'Experience' },
  { id: 'scene-projects', topPct: 74, label: 'Projects' },
  { id: 'scene-contacts', topPct: 95, label: 'Finish' }
]

const pillarItems = computed(() =>
  themeConfig.identity.pillars.map((pillar, idx) => ({
    number: pillar.eyebrow || String(idx + 1).padStart(2, '0'),
    title: pillar.lines.join(' '),
    worldX: 1150 + idx * 700
  }))
)

// Skill block X coordinates (360px spacing so labels never overlap)
const skillItems = computed(() =>
  themeConfig.skills.map((skill, idx) => ({
    ...skill,
    index: idx,
    worldX: 3350 + idx * 360
  }))
)

// Surface Project Gates from themeConfig.projects (supports any number of projects)
const projectGates = computed(() =>
  themeConfig.projects.map((project, idx) => ({
    ...project,
    worldX: 8350 + idx * 900
  }))
)

const themeForestArchive = computed(() => themeConfig.identity.archive)

const charScreenX = computed(() => Math.min(260, Math.max(110, viewportW.value * 0.2)))

const formattedTime = computed(() => {
  const s = Math.max(0, Math.round(elapsedSec.value))
  const m = Math.floor(s / 60)
  const rem = s % 60
  return `${m}:${String(rem).padStart(2, '0')}`
})

const distanceKm = computed(() => (scrollProgress.value * 1.0).toFixed(2))

const paceLabel = computed(() => {
  const dist = Math.max(0.05, scrollProgress.value * 1.0)
  const secsPerKm = Math.min(599, Math.max(12, Math.round(elapsedSec.value / dist)))
  const pm = Math.floor(secsPerKm / 60)
  const ps = secsPerKm % 60
  return `${pm}:${String(ps).padStart(2, '0')} /km`
})

const scrollTrackRef = ref<HTMLElement | null>(null)
const isDraggingTrack = ref(false)

const updateScrollFromClientY = (clientY: number) => {
  if (!import.meta.client || !scrollTrackRef.value) return
  const rect = scrollTrackRef.value.getBoundingClientRect()
  const ratio = Math.min(1, Math.max(0, (clientY - rect.top) / Math.max(1, rect.height)))
  const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight)
  window.scrollTo({ top: ratio * maxScroll, behavior: 'auto' })
}

const onTrackPointerDown = (e: PointerEvent) => {
  isDraggingTrack.value = true
  ;(e.currentTarget as HTMLElement | null)?.setPointerCapture?.(e.pointerId)
  updateScrollFromClientY(e.clientY)
}

const onTrackPointerMove = (e: PointerEvent) => {
  if (!isDraggingTrack.value) return
  updateScrollFromClientY(e.clientY)
}

const onTrackPointerUp = () => {
  isDraggingTrack.value = false
}

// Helper to compute horizontal screen offset anchored at itemWorldX with mountain-like parallax rate
const getScreenX = (itemWorldX: number, parallaxRate = 1) => {
  return charScreenX.value + (itemWorldX - worldX.value) * parallaxRate
}

const getGroundY = (h: number) => Math.round(h - Math.max(124, Math.min(165, h * 0.19)))

const getSkillLabelTop = (idx: number) => {
  const maxSafeY = Math.max(135, getGroundY(viewportH.value) - 375)
  const bandSpan = Math.max(45, maxSafeY - 88)
  const ratios = [0.05, 0.55, 0.25, 0.95]
  return Math.round(88 + bandSpan * ratios[idx % ratios.length])
}

let rafId = 0
let stridePhase = 0

interface SparkParticle {
  x: number
  y: number
  vx: number
  vy: number
  size: number
  color: string
  life: number
  decay: number
  star?: boolean
}

interface HaloRing {
  x: number
  y: number
  r: number
  maxR: number
  color: string
  life: number
}

// Drone-show 48-point aerial formations: morphing cleanly between One Arrow and Two Arrows
const DRONE_ONE_ARROW: Array<[number, number]> = [
  // Dense triple-row horizontal shaft (24 dots)
  [-60, 0], [-50, 0], [-40, 0], [-30, 0], [-20, 0], [-10, 0], [0, 0], [10, 0], [20, 0], [30, 0], [40, 0], [50, 0],
  [-60, -6], [-45, -6], [-30, -6], [-15, -6], [0, -6], [15, -6],
  [-60, 6], [-45, 6], [-30, 6], [-15, 6], [0, 6], [15, 6],
  // Dense double-layer arrowhead (24 dots)
  [58, 0], [50, -7], [42, -14], [34, -21], [26, -28], [18, -35], [10, -42],
  [50, 7], [42, 14], [34, 21], [26, 28], [18, 35], [10, 42],
  [42, -5], [34, -12], [26, -19], [18, -26],
  [42, 5], [34, 12], [26, 19], [18, 26],
  [30, 0], [38, 0], [46, 0]
]

const DRONE_TWO_ARROWS: Array<[number, number]> = [
  // Left arrow (24 dots)
  [-58, -28], [-50, -21], [-42, -14], [-34, -7], [-26, 0], [-34, 7], [-42, 14], [-50, 21], [-58, 28],
  [-50, -28], [-42, -21], [-34, -14], [-26, -7], [-18, 0], [-26, 7], [-34, 14], [-42, 21], [-50, 28],
  [-58, 0], [-48, 0], [-38, 0], [-54, -5], [-54, 5], [-30, 0],
  // Right arrow (24 dots)
  [8, -28], [16, -21], [24, -14], [32, -7], [40, 0], [32, 7], [24, 14], [16, 21], [8, 28],
  [16, -28], [24, -21], [32, -14], [40, -7], [48, 0], [40, 7], [32, 14], [24, 21], [16, 28],
  [8, 0], [18, 0], [28, 0], [12, -5], [12, 5], [36, 0]
]

const DRONE_STAR: Array<[number, number]> = (() => {
  const pts: Array<[number, number]> = []
  const verts: Array<[number, number]> = []
  for (let i = 0; i < 10; i++) {
    const angle = -Math.PI / 2 + (i * Math.PI) / 5
    const rad = i % 2 === 0 ? 48 : 20
    verts.push([Math.cos(angle) * rad, Math.sin(angle) * rad])
  }
  for (let i = 0; i < 10; i++) {
    const [x1, y1] = verts[i]
    const [x2, y2] = verts[(i + 1) % 10]
    for (let s = 0; s < 4; s++) {
      const t = s / 4
      pts.push([x1 + (x2 - x1) * t, y1 + (y2 - y1) * t])
    }
  }
  for (let i = 0; i < 5; i++) {
    const angle = -Math.PI / 2 + (i * Math.PI * 2) / 5
    pts.push([Math.cos(angle) * 10, Math.sin(angle) * 10])
  }
  pts.push([0, 0], [-4, 2], [4, 2])
  return pts
})()

// 48-point royal 3-peak Crown silhouette
const DRONE_CROWN: Array<[number, number]> = (() => {
  const verts: Array<[number, number]> = [
    [-42, 24], [-46, -18], [-22, 4], [0, -28], [22, 4], [46, -18], [42, 24]
  ]
  const pts: Array<[number, number]> = []
  for (let i = 0; i < verts.length; i++) {
    const [x1, y1] = verts[i]
    const [x2, y2] = verts[(i + 1) % verts.length]
    const segs = i === verts.length - 1 ? 8 : 6
    for (let s = 0; s < segs; s++) {
      const t = s / segs
      pts.push([x1 + (x2 - x1) * t, y1 + (y2 - y1) * t])
    }
  }
  pts.push([-46, -24], [0, -34], [46, -24], [0, 10])
  return pts.slice(0, 48)
})()

// 48-point Championship Trophy silhouette
const DRONE_TROPHY: Array<[number, number]> = (() => {
  const pts: Array<[number, number]> = []
  for (let i = 0; i < 22; i++) {
    const t = i / 21
    const x = -28 + t * 56
    const y = -28 + Math.sin(t * Math.PI) * 34
    pts.push([x, y])
  }
  for (let i = 0; i < 8; i++) {
    pts.push([-28 + (i / 7) * 56, -28])
  }
  pts.push([-32, -22], [-40, -14], [-38, -4], [-28, 0], [32, -22], [40, -14], [38, -4], [28, 0])
  pts.push([0, 8], [0, 16], [-18, 26], [-10, 26], [0, 26], [10, 26], [18, 26], [-14, 32], [0, 32], [14, 32])
  return pts
})()

// 48-point Power Mushroom silhouette
const DRONE_MUSHROOM: Array<[number, number]> = (() => {
  const pts: Array<[number, number]> = []
  for (let i = 0; i < 22; i++) {
    const a = Math.PI + (i / 21) * Math.PI
    pts.push([Math.cos(a) * 40, -4 + Math.sin(a) * 32])
  }
  for (let i = 0; i < 10; i++) {
    pts.push([-38 + (i / 9) * 76, -2])
  }
  for (let i = 0; i < 6; i++) {
    const t = i / 5
    pts.push([-14, 2 + t * 28])
    pts.push([14, 2 + t * 28])
  }
  pts.push([-6, 30], [6, 30], [-16, -18], [16, -18])
  return pts
})()

// 48-point Idea Lightbulb silhouette
const DRONE_BULB: Array<[number, number]> = (() => {
  const pts: Array<[number, number]> = []
  for (let i = 0; i < 26; i++) {
    const a = -Math.PI * 1.25 + (i / 25) * (Math.PI * 1.5)
    pts.push([Math.cos(a) * 28, -10 + Math.sin(a) * 28])
  }
  for (let i = 0; i < 5; i++) {
    const y = 16 + i * 5
    pts.push([-11, y], [11, y])
  }
  pts.push([-6, -10], [0, -16], [6, -10], [0, -4], [-38, -22], [38, -22], [-42, -8], [42, -8], [-28, -36], [28, -36], [0, -44], [0, 38])
  return pts
})()

const dronePositions = DRONE_ONE_ARROW.map(([x, y]) => ({ x, y }))

const birds = Array.from({ length: 5 }, (_, i) => ({
  offsetX: i * 320,
  baseY: 95 + (i % 3) * 42,
  speed: 38 + (i % 3) * 14,
  scale: 0.75 + (i % 2) * 0.28,
  phase: i * 1.3
}))

function drawDroneShow(
  ctx: CanvasRenderingContext2D,
  _centerX: number,
  _centerY: number,
  progress: number,
  time: number,
  viewportW: number,
  charAboveX: number,
  charAboveY: number,
  droneShape: 'arrow' | 'bulb' | 'mushroom' | 'crown' | 'trophy' | 'star'
) {
  const isPromptingScroll = progress < 0.04
  const isSmall = viewportW < 640
  const activeScale = isSmall ? 0.34 : 0.44

  const targetCenterX = charAboveX
  const targetCenterY = charAboveY

  const showTwoArrows = !isPromptingScroll && Math.floor(progress * 10) % 2 === 0
  const target =
    droneShape === 'star'
      ? DRONE_STAR
      : droneShape === 'trophy'
        ? DRONE_TROPHY
        : droneShape === 'crown'
          ? DRONE_CROWN
          : droneShape === 'mushroom'
            ? DRONE_MUSHROOM
            : droneShape === 'bulb'
              ? DRONE_BULB
              : showTwoArrows
                ? DRONE_TWO_ARROWS
                : DRONE_ONE_ARROW
  const bounceX = droneShape === 'arrow' ? Math.abs(Math.sin(time * 3.6)) * 6 : 0

  ctx.save()
  const palette = ['#fbbf24', '#fde68a', '#f59e0b', '#fef08a']
  dronePositions.forEach((pos, idx) => {
    const [tx, ty] = target[idx]
    pos.x += (tx * activeScale - pos.x) * 0.1
    pos.y += (ty * activeScale - pos.y) * 0.1

    const hoverX = targetCenterX + bounceX + pos.x + Math.sin(time * 2 + idx) * 0.8
    const hoverY = targetCenterY + pos.y + Math.cos(time * 2.4 + idx) * 0.8
    const col = palette[idx % palette.length]
    const dotR = 2.2

    ctx.fillStyle = col
    ctx.beginPath()
    ctx.arc(hoverX, hoverY, dotR, 0, Math.PI * 2)
    ctx.fill()

    ctx.strokeStyle = 'rgba(217, 119, 6, 0.45)'
    ctx.lineWidth = 0.9
    ctx.stroke()
  })
  ctx.restore()
}

function drawOrigamiBird(ctx: CanvasRenderingContext2D, x: number, y: number, scale: number, flap: number) {
  ctx.save()
  ctx.translate(x, y)
  ctx.scale(scale, scale)
  const wingY = Math.sin(flap) * 8
  ctx.strokeStyle = '#334155'
  ctx.lineWidth = 2.2
  ctx.lineCap = 'round'
  ctx.beginPath()
  ctx.moveTo(-14, wingY)
  ctx.quadraticCurveTo(-6, -7, 0, 0)
  ctx.quadraticCurveTo(6, -7, 14, wingY)
  ctx.stroke()
  ctx.restore()
}

let camZoom = 1.32
let camPanY = 0
let camFocusX = 240
let smoothScrollP = 0
let sparks: SparkParticle[] = []
let halos: HaloRing[] = []
const ambientMotes = Array.from({ length: 12 }, (_, i) => ({
  xSeed: (i * 197) % 1000 / 1000,
  ySeed: (i * 313) % 1000 / 1000,
  speed: 0.25 + (i % 5) * 0.14,
  size: 1.4 + (i % 4) * 0.9,
  phase: i * 0.9
}))

function spawnBurst(x: number, y: number, count = 18) {
  const palette = ['#fbbf24', '#fde68a', '#ffffff', '#C8102E']
  for (let i = 0; i < count; i++) {
    const angle = (i / count) * Math.PI * 2 + Math.random() * 0.35
    const spd = 2.2 + Math.random() * 4.5
    sparks.push({
      x,
      y,
      vx: Math.cos(angle) * spd,
      vy: Math.sin(angle) * spd - 1.5,
      size: 2.5 + Math.random() * 3.5,
      color: palette[i % palette.length],
      life: 1,
      decay: 0.022 + Math.random() * 0.015,
      star: i % 3 === 0
    })
  }
  halos.push({ x, y, r: 10, maxR: 86, color: '#fbbf24', life: 1 })
}

interface CharacterGear {
  hasVestAndGlasses: boolean
  usingGel: boolean
  powerScale: number
  onMotorcycle: boolean
  sitting?: boolean
}

function drawCharacter(
  ctx: CanvasRenderingContext2D,
  x: number,
  groundY: number,
  phase: number,
  speed: number,
  dir: 1 | -1,
  time: number,
  gear: CharacterGear
) {
  ctx.save()
  ctx.translate(x, groundY)

  // Soft ground shadow
  ctx.fillStyle = 'rgba(20, 20, 20, 0.14)'
  ctx.beginPath()
  ctx.ellipse(0, 0, gear.onMotorcycle ? 52 : 22 * gear.powerScale, 5.5, 0, 0, Math.PI * 2)
  ctx.fill()

  ctx.scale(dir * gear.powerScale, gear.powerScale)

  const isRunning = speed >= 9
  const isWalking = speed >= 0.8

  // ── MOTORCYCLE STAGE (Mushroom -> Motorcycle Helmet & Sportbike) ─────────────
  if (gear.onMotorcycle) {
    const wheelSpin = phase * 1.35
    const motoBounce = isWalking ? Math.sin(time * 24) * 1.1 : 0
    ctx.translate(0, motoBounce)

    const drawMotoWheel = (wx: number, wy: number) => {
      ctx.save()
      ctx.translate(wx, wy)
      // Thick sportbike rubber tire
      ctx.strokeStyle = '#141414'
      ctx.lineWidth = 7
      ctx.beginPath()
      ctx.arc(0, 0, 18, 0, Math.PI * 2)
      ctx.stroke()
      // Crimson racing rim stripe
      ctx.strokeStyle = '#C8102E'
      ctx.lineWidth = 2
      ctx.beginPath()
      ctx.arc(0, 0, 13.5, 0, Math.PI * 2)
      ctx.stroke()
      // Brushed alloy spokes & brake rotor
      ctx.strokeStyle = '#cbd5e1'
      ctx.lineWidth = 2
      for (let s = 0; s < 5; s++) {
        const a = wheelSpin + (s * Math.PI * 2) / 5
        ctx.beginPath()
        ctx.moveTo(0, 0)
        ctx.lineTo(Math.cos(a) * 12, Math.sin(a) * 12)
        ctx.stroke()
      }
      ctx.fillStyle = '#334155'
      ctx.beginPath()
      ctx.arc(0, 0, 5.5, 0, Math.PI * 2)
      ctx.fill()
      ctx.restore()
    }

    drawMotoWheel(-34, -20)
    drawMotoWheel(34, -20)

    // Warm summer headlight beam
    const beamGrad = ctx.createLinearGradient(42, -40, 130, -24)
    beamGrad.addColorStop(0, 'rgba(253, 224, 71, 0.45)')
    beamGrad.addColorStop(1, 'rgba(253, 224, 71, 0)')
    ctx.fillStyle = beamGrad
    ctx.beginPath()
    ctx.moveTo(42, -42)
    ctx.lineTo(132, -58)
    ctx.lineTo(132, -16)
    ctx.closePath()
    ctx.fill()

    // Twin chrome exhaust pipe
    ctx.fillStyle = '#94a3b8'
    ctx.beginPath()
    ctx.roundRect(-48, -24, 28, 7, 3.5)
    ctx.fill()
    ctx.fillStyle = '#334155'
    ctx.fillRect(-50, -23, 4, 5)

    // Engine & swingarm block
    ctx.fillStyle = '#1e293b'
    ctx.beginPath()
    ctx.roundRect(-24, -36, 36, 18, 5)
    ctx.fill()

    // Sculpted Crimson & Carbon-Black Fairing + Fuel Tank
    ctx.fillStyle = '#C8102E'
    ctx.beginPath()
    ctx.moveTo(-38, -42)
    ctx.quadraticCurveTo(-18, -38, -2, -46)
    ctx.quadraticCurveTo(16, -54, 34, -44)
    ctx.lineTo(44, -34)
    ctx.lineTo(18, -24)
    ctx.lineTo(-22, -32)
    ctx.closePath()
    ctx.fill()

    // Tinted windscreen & front fork
    ctx.fillStyle = 'rgba(15, 23, 42, 0.75)'
    ctx.beginPath()
    ctx.moveTo(22, -48)
    ctx.lineTo(35, -60)
    ctx.lineTo(38, -44)
    ctx.closePath()
    ctx.fill()

    ctx.strokeStyle = '#cbd5e1'
    ctx.lineWidth = 4
    ctx.beginPath()
    ctx.moveTo(34, -20)
    ctx.lineTo(22, -52)
    ctx.stroke()

    // Headlight lens
    ctx.fillStyle = '#fef08a'
    ctx.beginPath()
    ctx.arc(41, -39, 4.5, 0, Math.PI * 2)
    ctx.fill()

    // Rider Torso leaning into sportbike posture
    ctx.save()
    ctx.translate(-8, -46)
    ctx.rotate(0.38)
    ctx.fillStyle = '#18181b'
    ctx.beginPath()
    ctx.roundRect(-9, -27, 20, 29, 7)
    ctx.fill()
    ctx.fillStyle = '#C8102E'
    ctx.fillRect(-6, -22, 15, 14)

    // Full-Face Motorcycle Helmet + Flowing Red Ponytail
    ctx.fillStyle = '#dc2626'
    ctx.beginPath()
    ctx.ellipse(-20, -35 + Math.sin(time * 9) * 2.5, 13, 5.5, -0.18, 0, Math.PI * 2)
    ctx.fill()

    ctx.fillStyle = '#f8fafc'
    ctx.strokeStyle = '#141414'
    ctx.lineWidth = 2.2
    ctx.beginPath()
    ctx.arc(4, -39, 15, 0, Math.PI * 2)
    ctx.fill()
    ctx.stroke()

    // Crimson racing stripe on helmet
    ctx.fillStyle = '#C8102E'
    ctx.beginPath()
    ctx.roundRect(-6, -51, 18, 4.5, 2)
    ctx.fill()

    // Tinted aerodynamic motorcycle visor
    ctx.fillStyle = '#0f172a'
    ctx.beginPath()
    ctx.roundRect(6, -44, 13, 8.5, 3)
    ctx.fill()
    ctx.fillStyle = 'rgba(255,255,255,0.4)'
    ctx.fillRect(9, -42, 7, 1.8)

    // Arms gripping clip-on handlebars
    ctx.strokeStyle = '#27272a'
    ctx.lineWidth = 6.5
    ctx.lineCap = 'round'
    ctx.beginPath()
    ctx.moveTo(4, -19)
    ctx.lineTo(26, -7)
    ctx.stroke()
    ctx.restore()

    // Rider Boot on footpeg
    ctx.strokeStyle = '#141414'
    ctx.lineWidth = 7.5
    ctx.lineCap = 'round'
    ctx.beginPath()
    ctx.moveTo(-12, -43)
    ctx.lineTo(-2, -31)
    ctx.lineTo(-10, -24)
    ctx.stroke()

    ctx.restore()
    return
  }

  // ── RUNNING / WALKING STAGE ───────────────────────────────────────────────────
  const lean = isRunning ? 0.18 : isWalking ? 0.06 : 0
  const isSitting = Boolean(gear.sitting)
  const bob = isSitting ? 0 : isWalking ? Math.abs(Math.sin(phase)) * (isRunning ? 8 : 4) : 0

  if (isSitting) {
    ctx.translate(0, 18)
  } else {
    ctx.translate(0, -bob)
    ctx.rotate(lean)
  }

  const legSwing = isWalking ? Math.sin(phase) * (isRunning ? 0.72 : 0.42) : 0
  const armSwing = isSitting ? 0.15 : isWalking ? -Math.sin(phase) * (isRunning ? 0.68 : 0.36) : 0

  // Back Leg
  ctx.save()
  ctx.translate(-3, -28)
  ctx.rotate(isSitting ? -1.25 : -legSwing)
  ctx.fillStyle = '#27272a'
  ctx.beginPath()
  ctx.roundRect(-5, 0, 10, 22, 5)
  ctx.fill()
  ctx.fillStyle = '#ffffff'
  ctx.beginPath()
  ctx.roundRect(-6, 20, 17, 8, 4)
  ctx.fill()
  ctx.fillStyle = '#C8102E'
  ctx.fillRect(-6, 25, 17, 3)
  ctx.restore()

  const charCfg = themeConfig.character
  const preset: CharacterPreset = charCfg.preset

  // Flowing Hair Ponytail (runner-girl) or Explorer Scarf (pixel-explorer)
  if (preset === 'runner-girl') {
    const hairWave = isRunning ? Math.sin(phase * 1.4) * 6 + 9 : Math.sin(time * 3.2) * 2.5
    ctx.fillStyle = charCfg.hairColor
    ctx.beginPath()
    ctx.moveTo(-8, -68)
    ctx.quadraticCurveTo(-30 - (isRunning ? 10 : 0), -64 + hairWave * 0.3, -34 - (isRunning ? 12 : 0), -42 + hairWave * 0.7)
    ctx.quadraticCurveTo(-18, -46 + hairWave * 0.4, -10, -56)
    ctx.closePath()
    ctx.fill()
  } else if (preset === 'pixel-explorer') {
    const scarfWave = isRunning ? Math.sin(phase * 1.3) * 5 + 8 : Math.sin(time * 3) * 2
    ctx.fillStyle = charCfg.accentColor
    ctx.beginPath()
    ctx.moveTo(-6, -54)
    ctx.quadraticCurveTo(-24, -50 + scarfWave * 0.4, -28, -36 + scarfWave)
    ctx.lineTo(-14, -40 + scarfWave * 0.4)
    ctx.closePath()
    ctx.fill()
  }

  // Front Leg
  ctx.save()
  ctx.translate(4, -28)
  ctx.rotate(isSitting ? -1.08 : legSwing)
  ctx.fillStyle = '#141414'
  ctx.beginPath()
  ctx.roundRect(-5, 0, 10, 22, 5)
  ctx.fill()
  ctx.fillStyle = '#ffffff'
  ctx.beginPath()
  ctx.roundRect(-5, 20, 17, 8, 4)
  ctx.fill()
  ctx.fillStyle = '#C8102E'
  ctx.fillRect(-5, 25, 17, 3)
  ctx.restore()

  // Back Arm
  ctx.save()
  ctx.translate(-3, -52)
  ctx.rotate(-armSwing)
  ctx.fillStyle = '#3f3f46'
  ctx.beginPath()
  ctx.roundRect(-4.5, 0, 9, 19, 4.5)
  ctx.fill()
  ctx.fillStyle = '#fde2c8'
  ctx.beginPath()
  ctx.arc(0, 20, 4.5, 0, Math.PI * 2)
  ctx.fill()
  ctx.restore()

  // Torso (Jacket + Running Vest when unlocked, using themeConfig.character colors)
  ctx.fillStyle = '#f4f4f5'
  ctx.beginPath()
  ctx.roundRect(-10, -56, 20, 28, 7)
  ctx.fill()
  ctx.fillStyle = charCfg.outfitColor
  ctx.beginPath()
  ctx.roundRect(-12, -56, 22, 20, 7)
  ctx.fill()

  if (gear.hasVestAndGlasses) {
    // Sleek Hydration Running Vest with twin soft flasks
    ctx.fillStyle = charCfg.accentColor
    ctx.beginPath()
    ctx.roundRect(-11, -55, 20, 21, 5)
    ctx.fill()
    ctx.fillStyle = '#e5e7eb'
    ctx.fillRect(2, -50, 5, 11)
    ctx.fillStyle = '#141414'
    ctx.fillRect(3, -53, 3, 3)
  } else {
    ctx.fillStyle = charCfg.accentColor
    ctx.fillRect(-10, -41, 18, 3.5)
  }

  // Head & Preset Silhouette
  if (preset === 'minimal-bot') {
    ctx.fillStyle = '#e2e8f0'
    ctx.strokeStyle = '#141414'
    ctx.lineWidth = 2
    ctx.beginPath()
    ctx.roundRect(-12, -82, 26, 26, 8)
    ctx.fill()
    ctx.stroke()
    // Bot antenna
    ctx.strokeStyle = '#141414'
    ctx.beginPath()
    ctx.moveTo(1, -82)
    ctx.lineTo(1, -91)
    ctx.stroke()
    ctx.fillStyle = charCfg.accentColor
    ctx.beginPath()
    ctx.arc(1, -93, 3.5, 0, Math.PI * 2)
    ctx.fill()
    // Glowing bot screen & eyes
    ctx.fillStyle = '#0f172a'
    ctx.beginPath()
    ctx.roundRect(-5, -76, 17, 11, 4)
    ctx.fill()
    ctx.fillStyle = '#38bdf8'
    ctx.beginPath()
    ctx.arc(3, -70.5, 2.2, 0, Math.PI * 2)
    ctx.arc(9, -70.5, 2.2, 0, Math.PI * 2)
    ctx.fill()
  } else {
    ctx.fillStyle = charCfg.skinColor
    ctx.beginPath()
    ctx.arc(2, -68, 13.5, 0, Math.PI * 2)
    ctx.fill()

    // Hair / Cap / Beanie by preset (supports boys, girls, and explorer styles)
    if (preset === 'pixel-explorer' || preset === 'cap-boy') {
      ctx.fillStyle = charCfg.accentColor
      ctx.beginPath()
      ctx.arc(1, -73, 14, Math.PI, Math.PI * 2)
      ctx.fill()
      ctx.fillRect(preset === 'cap-boy' ? -15 : 0, -75, 18, 4.5)
    } else if (preset === 'beanie-boy') {
      ctx.fillStyle = charCfg.accentColor
      ctx.beginPath()
      ctx.arc(1, -73, 14.5, Math.PI, Math.PI * 2)
      ctx.fill()
      ctx.fillStyle = '#ffffff'
      ctx.beginPath()
      ctx.arc(1, -89, 4.5, 0, Math.PI * 2)
      ctx.fill()
      ctx.fillStyle = '#141414'
      ctx.fillRect(-13, -75, 28, 5)
    } else {
      ctx.fillStyle = charCfg.hairColor
      ctx.beginPath()
      ctx.arc(0, -72, 14.5, Math.PI * 0.92, Math.PI * 2.08)
      ctx.fill()
      if (preset === 'runner-girl') {
        ctx.beginPath()
        ctx.ellipse(4, -77, 11, 6, 0.2, 0, Math.PI * 2)
        ctx.fill()
        ctx.fillStyle = charCfg.accentColor
        ctx.beginPath()
        ctx.arc(-11, -67, 3.5, 0, Math.PI * 2)
        ctx.fill()
      } else if (preset === 'runner-boy') {
        ctx.fillStyle = charCfg.accentColor
        ctx.fillRect(-12, -76, 26, 4)
      }
    }

    // Sport Sunglasses / Cyber Visor OR Expressive Eye
    if (gear.hasVestAndGlasses || preset === 'cyber-dev') {
      ctx.fillStyle = preset === 'cyber-dev' ? '#0ea5e9' : '#141414'
      ctx.beginPath()
      ctx.roundRect(3, -72, 12, 5.5, 2)
      ctx.fill()
      ctx.fillStyle = charCfg.accentColor
      ctx.fillRect(-4, -70, 8, 2)
    } else {
      ctx.fillStyle = '#141414'
      ctx.beginPath()
      ctx.ellipse(8, -68, 2.2, 3.2, 0, 0, Math.PI * 2)
      ctx.fill()
      ctx.fillStyle = '#ffffff'
      ctx.beginPath()
      ctx.arc(8.6, -69, 0.9, 0, Math.PI * 2)
      ctx.fill()
    }

    ctx.strokeStyle = '#991b1b'
    ctx.lineWidth = 1.6
    ctx.beginPath()
    ctx.arc(7.5, -62, 3.2, 0.1, Math.PI * 0.7)
    ctx.stroke()
  }

  // Front Arm (+ Energy Gel Packet when usingGel!)
  ctx.save()
  ctx.translate(3, -52)
  ctx.rotate(gear.usingGel ? -0.95 : armSwing)
  ctx.fillStyle = '#27272a'
  ctx.beginPath()
  ctx.roundRect(-4.5, 0, 9, 19, 4.5)
  ctx.fill()
  ctx.fillStyle = '#fde2c8'
  ctx.beginPath()
  ctx.arc(0, 20, 4.5, 0, Math.PI * 2)
  ctx.fill()

  if (gear.usingGel) {
    ctx.fillStyle = '#C8102E'
    ctx.strokeStyle = '#fbbf24'
    ctx.lineWidth = 1.5
    ctx.beginPath()
    ctx.roundRect(-4, 18, 9, 13, 2)
    ctx.fill()
    ctx.stroke()
  }
  ctx.restore()

  ctx.restore()
}

let cachedSvgPaths: {
  dinoSkeleton: Path2D
  sittingCat: Path2D
} | null = null

function getSvgPaths() {
  if (cachedSvgPaths || typeof Path2D === 'undefined') return cachedSvgPaths
  cachedSvgPaths = {
    dinoSkeleton: new Path2D('M236.375 34.5l-18.53 2.406 5.06 39.407c-9.114 1.973-18.22 4.657-27.28 8.062l-9.5-40.156-18.188 4.31 10.25 43.345c-8.443 4.105-16.825 8.87-25.093 14.344l-17.28-42.876-17.314 6.968 19.03 47.22c-5.018 4.003-9.758 8.155-14.25 12.468L89.47 89.625l-14.345 12 35.22 42.063c-4.675 5.425-9.01 11.022-12.97 16.78L53.47 133.5l-9.782 15.938 43.874 26.906c-3.705 6.694-6.962 13.558-9.812 20.53l-47.53-12.81-4.845 18.06L71.5 214.532c-3.59 11.932-6.03 24.1-7.344 36.345l-39.656-2.25-1.03 18.688 39.56 2.218c-.18 11.804.654 23.588 2.47 35.19L31.375 311l3.375 18.375 34.47-6.344c2.885 11.524 6.74 22.782 11.56 33.595l-26.31 11.97 7.75 17 27-12.283c5.96 10.538 12.905 20.534 20.78 29.813l-20.53 16.813 11.843 14.468 21.5-17.625c8.905 8.594 18.724 16.354 29.406 23.126L141.53 456l15.564 10.344 11.437-17.22c11.12 5.558 23.014 10.1 35.626 13.47l3.563-17.72c-10.315-2.77-20.055-6.39-29.19-10.812l7.47-11.25-15.563-10.343-8.28 12.467c-9.12-5.807-17.506-12.456-25.157-19.78l13.906-11.407-11.844-14.438-14.843 12.157c-6.764-8.09-12.778-16.756-18-25.908l22.5-10.25-7.75-17-23.19 10.563c-4.193-9.428-7.62-19.208-10.218-29.22l32.313-5.967-3.375-18.375-32.72 6.03c-1.586-10.158-2.347-20.456-2.25-30.78l40.032 2.25 1.063-18.657-39.97-2.25c.73-6.54 1.805-13.07 3.25-19.53 4.226.572 9.16 1.176 15.064 1.843 14.326 1.616 32.835 3.446 51.155 5.186 29.98 2.848 49.638 4.533 59.375 5.375l-33.063 72.345-5.78 12.656 1.343.064L234.563 365l9.406-16.156-29.94-17.375 51.782 2.092.75-18.687-49.343-2 33.593-13.22-6.844-17.405-35.407 13.938L234 240.53l5.5-12.06-13.22-1.126s-35.88-3.062-72.405-6.53c-18.263-1.736-36.696-3.565-50.813-5.158-4.618-.52-8.52-1.014-12.03-1.47 9.83-29.017 27.474-56.23 53.812-78.5l20.937 52 17.345-7-22.875-56.75c.296-.202.578-.42.875-.624 7.11-4.84 14.278-9.096 21.47-12.812l18.874 79.906 18.186-4.28-19.72-83.5c8.432-3.326 16.87-5.95 25.314-7.876l11.78 91.75 18.532-2.375-11.875-92.53c8.964-1.012 17.896-1.247 26.75-.814l3 96.19 18.688-.595-.344-11.25 34.22 39.28-37.28 17.064 7.78 17 32.313-14.782-15.688 32.343 16.813 8.19L353.344 226l2.72-5.563-4.064-4.656-41.375-47.468 50.53-47.843c23.78 15.006 45.428 35.18 63.533 59.343-23.814 6.14-44.022 24.153-50.688 53.718l47 103.064 16.875-2.406-26.938-68.625 17.407-6.844 28.562 72.75 34.813-5-8.408-138.626c-11.76-6.55-24.637-9.992-37.312-10.375-4.585-6.65-9.41-13.05-14.47-19.19l18.564-18.686-13.25-13.156-17.72 17.812c-5.074-5.355-10.35-10.44-15.78-15.28l18.125-27.314-15.595-10.312-17 25.656c-6.047-4.625-12.28-8.927-18.656-12.906l10.56-31.844-17.75-5.875-9.374 28.28c-7.146-3.664-14.46-6.923-21.906-9.75l3.156-33.686-18.625-1.75-2.75 29.5c-8.182-2.25-16.497-3.956-24.905-5.126l-.938-30.188L269 44.22l.875 27.936c-1.664-.064-3.33-.105-5-.125-1.19-.013-2.37-.007-3.563 0-6.633.05-13.29.455-19.968 1.22l-4.97-38.75zm52.844 58.22c7.597 1.222 15.11 2.952 22.53 5.155l-4.438 47.406.407.032-16.376 15.5-2.125-68.093zm40.717 11.56c4.807 1.977 9.565 4.156 14.25 6.532l-16.312 15.438 2.063-21.97zM441.5 195.5c.786-.023 1.572.006 2.375.063 12.852.9 22.34 11.843 21.438 24.687-.902 12.84-11.836 22.34-24.688 21.438-12.852-.902-22.34-11.848-21.438-24.688.845-12.037 10.52-21.152 22.313-21.5zM328.25 439.563c-5.288 1.61-10.488 3.022-15.625 4.28l4 18.282c5.63-1.356 11.322-2.9 17.094-4.656l-5.47-17.908zm-33.906 8.093c-7.15 1.227-14.145 2.1-20.97 2.656l.376 18.532c8.005-.56 16.202-1.516 24.563-2.938l-3.97-18.25zM226 448.75l-3.594 17.78c10.464 1.76 21.356 2.75 32.656 2.876l-.375-18.344c-9.96-.06-19.515-.87-28.687-2.312z'),
    sittingCat: new Path2D('M399.686,108.48c-0.954-3.094-3.28-5.456-6.22-6.278c-10.102-2.854-18.566-10.162-23.222-20.083c-0.794-1.674-1.65-3.29-2.601-4.866c-4.041-6.689-10.037-11.731-17.064-14.42c-6.529-2.497-11.068-6.278-15.285-9.976c-0.453-8.863-2.294-33.415-9.322-50.212c-0.55-1.317-1.713-2.27-3.086-2.555c-1.408-0.291-2.846,0.139-3.879,1.124c-6.836,6.672-19.793,22.122-25.838,46.649c-26.691,12.207-34.69,38.237-34.69,56.239c0,5.59,1.16,10.882,2.828,15.963c-13.332,6.22-26.082,19.46-38.084,40.669l-61.662,74.175l0.033,0.015c-23.381,21.372-39.021,59.623-39.021,103.404c0,9.139,0.81,17.466,2.083,25.28c-0.272,0.386-0.69,0.615-0.936,1.034c-20.146,33.32-17.886,29.647-22.619,39.806c-9.44,25.241-4.175,51.998,10.583,67.34c20.15,20.949,41.785,25.031,49.638,24.561c15.998,0.271,13.009,0.273,98.143-28.422c5.637-1.9,8.854-7.901,7.236-13.682c-1.645-5.975-7.869-9.466-13.844-7.795c-85.793,24.045-83.326,24.738-97.273,21.055c-1.197-0.411-45.578-20.399-15.755-64.13c14.3,21.183,36.196,31.894,61.14,32.768v0.29h90.295c7.124,0,12.924-4.76,12.924-10.631c0-9.324-5.072-18.162-13.815-24.068c-4.069-2.763-8.788-4.677-13.749-5.835c6.383-11.108,10.795-24.6,12.637-40.53l24.559,76.741c0.888,2.588,3.33,4.324,6.062,4.324h42.058c8.207,0,14.865-4.768,14.865-10.624c0-9.332-5.83-18.155-15.898-24.076c-5.93-3.498-13.007-5.591-20.426-6.489l-10.645-39.49l-5.172-87.634c20.359-21.441,33.024-45.532,24.545-90.848c-3.945-20.971,10.631-30.634,13.346-32.243c2.456-0.848,4.91-1.787,7.367-2.529c3.814-1.154,7.662-2.795,11.325-5.281c2.218-1.514,10.132-7.225,16.79-19.803C399.521,114.595,400.606,111.559,399.686,108.48z')
  }
  return cachedSvgPaths
}

function drawDinosaurFossil(ctx: CanvasRenderingContext2D, x: number, groundY: number) {
  ctx.save()
  ctx.translate(x, groundY + 115)

  // Deep fossil chamber cavity
  ctx.fillStyle = '#1e293b'
  ctx.beginPath()
  ctx.ellipse(0, 0, 175, 68, 0, 0, Math.PI * 2)
  ctx.fill()

  // Full Articulated Dinosaur Skeleton Bone SVG (svgrepo.com 320663)
  const paths = getSvgPaths()
  if (paths) {
    ctx.save()
    ctx.translate(-68, -62)
    ctx.scale(0.26, 0.25)
    ctx.fillStyle = '#f8fafc'
    ctx.fill(paths.dinoSkeleton)
    ctx.restore()
  }

  ctx.restore()
}

/**
 * Draws atmospheric weather particles (rain, snow, fireflies, stars) across the sky.
 * Controlled via `themeConfig.atmosphere.weatherMode` in `config/themeConfig.json`.
 */
function drawWeatherParticles(ctx: CanvasRenderingContext2D, w: number, h: number, time: number, mode: WeatherMode) {
  if (mode === 'clear' || mode === 'sunny') return
  ctx.save()
  const count = mode === 'rain' ? 75 : mode === 'stars' ? 55 : 42
  for (let i = 0; i < count; i++) {
    const seedX = ((i * 197 + 31) % 1000) / 1000
    const seedY = ((i * 313 + 73) % 1000) / 1000
    if (mode === 'rain') {
      const rx = ((seedX * w - time * 160) % w + w) % w
      const ry = ((seedY * h + time * 640) % h + h) % h
      ctx.strokeStyle = 'rgba(100, 116, 139, 0.35)'
      ctx.lineWidth = 1.4
      ctx.beginPath()
      ctx.moveTo(rx, ry)
      ctx.lineTo(rx - 5, ry + 16)
      ctx.stroke()
    } else if (mode === 'snow') {
      const sx = ((seedX * w + Math.sin(time * 1.3 + i) * 24) % w + w) % w
      const sy = ((seedY * h + time * (32 + (i % 4) * 9)) % h + h) % h
      ctx.fillStyle = 'rgba(255, 255, 255, 0.8)'
      ctx.beginPath()
      ctx.arc(sx, sy, 2 + (i % 3), 0, Math.PI * 2)
      ctx.fill()
    } else if (mode === 'fireflies') {
      const fx = ((seedX * w + Math.sin(time * 0.9 + i * 1.7) * 35) % w + w) % w
      const fy = ((seedY * h * 0.8 + Math.cos(time * 1.1 + i) * 22) % (h * 0.85))
      const pulse = 0.35 + 0.65 * Math.abs(Math.sin(time * 2.4 + i))
      ctx.fillStyle = `rgba(253, 224, 71, ${pulse.toFixed(2)})`
      ctx.beginPath()
      ctx.arc(fx, fy, 2.5 + pulse * 1.8, 0, Math.PI * 2)
      ctx.fill()
    } else if (mode === 'stars') {
      const stx = seedX * w
      const sty = seedY * h * 0.65
      const twinkle = 0.3 + 0.7 * Math.abs(Math.sin(time * 2.1 + i * 1.3))
      ctx.fillStyle = `rgba(251, 191, 36, ${twinkle.toFixed(2)})`
      ctx.beginPath()
      ctx.arc(stx, sty, 1.4 + (i % 2) * 1.1, 0, Math.PI * 2)
      ctx.fill()
    }
  }
  ctx.restore()
}

function drawRedAccentSun(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  time: number,
  sunColor = themeConfig.colors.sunColor,
  sunRadius = themeConfig.atmosphere.sunRadius
) {
  ctx.save()
  ctx.translate(x, y)

  // Subtle warm sun glow
  const sunGlow = ctx.createRadialGradient(0, 0, sunRadius * 0.35, 0, 0, sunRadius * 2.4)
  sunGlow.addColorStop(0, `${sunColor}55`)
  sunGlow.addColorStop(0.5, `${sunColor}1a`)
  sunGlow.addColorStop(1, `${sunColor}00`)
  ctx.fillStyle = sunGlow
  ctx.beginPath()
  ctx.arc(0, 0, sunRadius * 2.4, 0, Math.PI * 2)
  ctx.fill()

  // Subtle pulsing outer ring
  ctx.strokeStyle = `${sunColor}50`
  ctx.lineWidth = 1.8
  ctx.beginPath()
  ctx.arc(0, 0, sunRadius + 8 + Math.sin(time * 1.8) * 3, 0, Math.PI * 2)
  ctx.stroke()

  // Crisp Sun Disc
  ctx.fillStyle = sunColor
  ctx.beginPath()
  ctx.arc(0, 0, sunRadius * 0.76, 0, Math.PI * 2)
  ctx.fill()

  ctx.restore()
}

/**
 * Draws the finish-line cat companion using any predefined `CatBreed` palette from `themeConfig.json`.
 */
function drawCatCompanion(
  ctx: CanvasRenderingContext2D,
  x: number,
  groundY: number,
  time: number,
  breed: CatBreed = themeConfig.companions.cat.breed,
  petName = themeConfig.companions.cat.name
) {
  const paths = getSvgPaths()
  const coat = getCatBreedPalette(breed)
  ctx.save()
  ctx.translate(x, groundY)

  // Ground shadow
  ctx.fillStyle = 'rgba(20, 20, 20, 0.12)'
  ctx.beginPath()
  ctx.ellipse(0, 0, 26, 4.5, 0, 0, Math.PI * 2)
  ctx.fill()

  // Sitting cat silhouette with breed-specific coat patches
  if (paths) {
    ctx.save()
    ctx.translate(-32, -60)
    ctx.scale(0.125, 0.125)

    ctx.fillStyle = coat.base
    ctx.fill(paths.sittingCat)

    ctx.clip(paths.sittingCat)
    ctx.fillStyle = coat.patchA
    ctx.beginPath()
    ctx.arc(320, 140, 72, 0, Math.PI * 2)
    ctx.arc(210, 290, 80, 0, Math.PI * 2)
    ctx.arc(130, 410, 65, 0, Math.PI * 2)
    ctx.fill()

    ctx.fillStyle = coat.patchB
    ctx.beginPath()
    ctx.arc(355, 195, 44, 0, Math.PI * 2)
    ctx.arc(275, 360, 56, 0, Math.PI * 2)
    ctx.arc(385, 115, 28, 0, Math.PI * 2)
    ctx.fill()
    ctx.restore()

    // Cheek ruff + breed eye color
    ctx.fillStyle = '#fef3c7'
    ctx.beginPath()
    ctx.arc(10, -44, 7, 0, Math.PI * 2)
    ctx.fill()
    ctx.fillStyle = coat.eye
    ctx.beginPath()
    ctx.arc(8, -48, 2.2, 0, Math.PI * 2)
    ctx.arc(14, -48, 2.2, 0, Math.PI * 2)
    ctx.fill()
  }

  // Crisp pet nametag
  ctx.fillStyle = 'rgba(255,255,255,0.9)'
  ctx.beginPath()
  ctx.roundRect(-26, -78 + Math.sin(time * 2.5) * 1.5, 52, 16, 8)
  ctx.fill()
  ctx.fillStyle = '#141414'
  ctx.font = '800 9px sans-serif'
  ctx.textAlign = 'center'
  ctx.fillText(petName.toUpperCase(), 0, -67 + Math.sin(time * 2.5) * 1.5)

  ctx.restore()
}

/**
 * Draws the finish-line dog companion using any predefined `DogBreed` palette from `themeConfig.json`.
 */
function drawMiloPomeranian(
  ctx: CanvasRenderingContext2D,
  x: number,
  groundY: number,
  time: number,
  breed: DogBreed = themeConfig.companions.dog.breed,
  petName = themeConfig.companions.dog.name
) {
  const coat = getDogBreedPalette(breed)
  ctx.save()
  ctx.translate(x, groundY)

  const bounce = Math.abs(Math.sin(time * 4.2)) * 3.5

  // Ground shadow
  ctx.fillStyle = 'rgba(20, 20, 20, 0.12)'
  ctx.beginPath()
  ctx.ellipse(0, 0, 24, 4.5, 0, 0, Math.PI * 2)
  ctx.fill()

  ctx.save()
  ctx.translate(0, -bounce)

  // Curled fluffy tail over back
  ctx.fillStyle = coat.base
  ctx.beginPath()
  ctx.arc(-16, -32, 11, 0, Math.PI * 2)
  ctx.arc(-20, -25, 8, 0, Math.PI * 2)
  ctx.fill()
  ctx.fillStyle = coat.ruff
  ctx.beginPath()
  ctx.arc(-16, -33, 6, 0, Math.PI * 2)
  ctx.fill()

  // Body
  ctx.fillStyle = coat.base
  ctx.beginPath()
  ctx.ellipse(-2, -20, 17, 13, 0, 0, Math.PI * 2)
  ctx.fill()

  // Chest ruff
  ctx.fillStyle = coat.ruff
  ctx.beginPath()
  ctx.ellipse(9, -20, 10, 12, 0.2, 0, Math.PI * 2)
  ctx.fill()

  // Little paws
  ctx.fillStyle = coat.ear
  ctx.beginPath()
  ctx.roundRect(-12, -10, 6, 10, 3)
  ctx.roundRect(5, -10, 6, 10, 3)
  ctx.fill()

  // Head + perky ears
  ctx.fillStyle = coat.base
  ctx.beginPath()
  ctx.arc(10, -34, 13, 0, Math.PI * 2)
  ctx.fill()
  ctx.fillStyle = coat.ear
  ctx.beginPath()
  ctx.moveTo(2, -43)
  ctx.lineTo(5, -54)
  ctx.lineTo(10, -45)
  ctx.moveTo(12, -45)
  ctx.lineTo(17, -54)
  ctx.lineTo(19, -42)
  ctx.fill()
  // Muzzle
  ctx.fillStyle = coat.ruff
  ctx.beginPath()
  ctx.ellipse(15, -31, 7, 5.5, 0, 0, Math.PI * 2)
  ctx.fill()
  ctx.fillStyle = '#141414'
  ctx.beginPath()
  ctx.arc(13, -36, 1.8, 0, Math.PI * 2)
  ctx.arc(19, -36, 1.8, 0, Math.PI * 2)
  ctx.arc(18, -32, 2, 0, Math.PI * 2)
  ctx.fill()
  ctx.fillStyle = '#fb7185'
  ctx.beginPath()
  ctx.ellipse(17, -27, 2.2, 3, 0.1, 0, Math.PI * 2)
  ctx.fill()

  ctx.restore()

  // Crisp pet nametag
  ctx.fillStyle = 'rgba(255,255,255,0.9)'
  ctx.beginPath()
  ctx.roundRect(-22, -74, 44, 16, 8)
  ctx.fill()
  ctx.fillStyle = '#141414'
  ctx.font = '800 9px sans-serif'
  ctx.textAlign = 'center'
  ctx.fillText(petName.toUpperCase(), 0, -63)

  ctx.restore()
}

/**
 * Draws an extra predefined animal companion (bunny, fox, duck, or panda) at the finish line.
 */
function drawExtraCompanion(
  ctx: CanvasRenderingContext2D,
  x: number,
  groundY: number,
  time: number,
  type: ExtraAnimalType,
  petName: string
) {
  ctx.save()
  ctx.translate(x, groundY)
  const hop = Math.abs(Math.sin(time * 3.6 + 1.1)) * (type === 'bunny' ? 7 : 3)

  // Shadow
  ctx.fillStyle = 'rgba(20, 20, 20, 0.12)'
  ctx.beginPath()
  ctx.ellipse(0, 0, 20, 4, 0, 0, Math.PI * 2)
  ctx.fill()

  ctx.save()
  ctx.translate(0, -hop)

  if (type === 'bunny') {
    ctx.fillStyle = '#f8fafc'
    ctx.beginPath()
    ctx.ellipse(-2, -16, 13, 12, 0, 0, Math.PI * 2)
    ctx.arc(8, -28, 10, 0, Math.PI * 2)
    ctx.fill()
    ctx.beginPath()
    ctx.ellipse(5, -45, 3.5, 11, -0.15, 0, Math.PI * 2)
    ctx.ellipse(11, -45, 3.5, 11, 0.15, 0, Math.PI * 2)
    ctx.fill()
    ctx.fillStyle = '#fda4af'
    ctx.beginPath()
    ctx.arc(16, -27, 2.2, 0, Math.PI * 2)
    ctx.fill()
  } else if (type === 'fox') {
    ctx.fillStyle = '#ea580c'
    ctx.beginPath()
    ctx.ellipse(-2, -17, 15, 11, 0, 0, Math.PI * 2)
    ctx.arc(10, -29, 11, 0, Math.PI * 2)
    ctx.ellipse(-18, -20, 11, 6, -0.4, 0, Math.PI * 2)
    ctx.fill()
    ctx.fillStyle = '#ffffff'
    ctx.beginPath()
    ctx.arc(-25, -23, 5, 0, Math.PI * 2)
    ctx.ellipse(13, -26, 6, 4.5, 0, 0, Math.PI * 2)
    ctx.fill()
    ctx.fillStyle = '#141414'
    ctx.beginPath()
    ctx.arc(18, -28, 2, 0, Math.PI * 2)
    ctx.fill()
  } else if (type === 'duck') {
    ctx.fillStyle = '#facc15'
    ctx.beginPath()
    ctx.ellipse(-2, -14, 14, 10, 0, 0, Math.PI * 2)
    ctx.arc(9, -27, 9, 0, Math.PI * 2)
    ctx.fill()
    ctx.fillStyle = '#f97316'
    ctx.beginPath()
    ctx.ellipse(18, -26, 6, 3, 0, 0, Math.PI * 2)
    ctx.fill()
  } else {
    // Panda
    ctx.fillStyle = '#ffffff'
    ctx.beginPath()
    ctx.ellipse(-2, -18, 16, 13, 0, 0, Math.PI * 2)
    ctx.arc(8, -32, 12, 0, Math.PI * 2)
    ctx.fill()
    ctx.fillStyle = '#18181b'
    ctx.beginPath()
    ctx.arc(1, -42, 4.5, 0, Math.PI * 2)
    ctx.arc(15, -42, 4.5, 0, Math.PI * 2)
    ctx.ellipse(11, -32, 3.2, 4, 0.2, 0, Math.PI * 2)
    ctx.fill()
  }

  // Eye
  ctx.fillStyle = '#141414'
  ctx.beginPath()
  ctx.arc(12, type === 'panda' ? -32 : -29, 1.8, 0, Math.PI * 2)
  ctx.fill()
  ctx.restore()

  // Nametag
  ctx.fillStyle = 'rgba(255,255,255,0.9)'
  ctx.beginPath()
  ctx.roundRect(-24, -68, 48, 15, 7.5)
  ctx.fill()
  ctx.fillStyle = '#141414'
  ctx.font = '800 9px sans-serif'
  ctx.textAlign = 'center'
  ctx.fillText(petName.toUpperCase(), 0, -57.5)
  ctx.restore()
}

function drawModeBubbleAndShine(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  label: string,
  accent: string,
  time: number
) {
  ctx.save()
  ctx.translate(x, y)

  // Shining aura ring around the character
  const aura = ctx.createRadialGradient(0, -45, 12, 0, -45, 76)
  aura.addColorStop(0, accent)
  aura.addColorStop(1, 'rgba(255,255,255,0)')
  ctx.fillStyle = aura
  ctx.beginPath()
  ctx.arc(0, -45, 76 + Math.sin(time * 5) * 4, 0, Math.PI * 2)
  ctx.fill()

  // Crisp Comic Speech Bubble floating to top-right of the character
  const floatY = -124 + Math.sin(time * 3.8) * 3.5
  const bw = Math.max(122, label.length * 8.4 + 26)
  const bx = 24
  ctx.fillStyle = '#ffffff'
  ctx.strokeStyle = '#141414'
  ctx.lineWidth = 2.2
  ctx.beginPath()
  ctx.roundRect(bx, floatY, bw, 30, 12)
  ctx.fill()
  ctx.stroke()

  // Speech bubble pointer tail
  ctx.fillStyle = '#ffffff'
  ctx.beginPath()
  ctx.moveTo(bx + 14, floatY + 29)
  ctx.lineTo(bx + 4, floatY + 40)
  ctx.lineTo(bx + 24, floatY + 29)
  ctx.closePath()
  ctx.fill()
  ctx.stroke()

  ctx.fillStyle = '#141414'
  ctx.font = '900 11px sans-serif'
  ctx.textAlign = 'center'
  ctx.fillText(label, bx + bw / 2, floatY + 19)

  ctx.restore()
}

function shadeHex(hex: string, delta: number): string {
  const clean = hex.replace('#', '')
  if (clean.length !== 6) return hex
  const n = parseInt(clean, 16)
  const clamp = (v: number) => Math.max(0, Math.min(255, v))
  const r = clamp(((n >> 16) & 255) + delta)
  const g = clamp(((n >> 8) & 255) + delta)
  const b = clamp((n & 255) + delta)
  return `rgb(${r}, ${g}, ${b})`
}

function drawPointyMountain(ctx: CanvasRenderingContext2D, x: number, groundY: number, w: number, h: number, fillCol: string, _shadowCol?: string) {
  ctx.fillStyle = fillCol
  ctx.beginPath()
  ctx.moveTo(x - w / 2, groundY)
  ctx.lineTo(x, groundY - h)
  ctx.lineTo(x + w / 2, groundY)
  ctx.closePath()
  ctx.fill()
}

function drawFluffyCloud(ctx: CanvasRenderingContext2D, x: number, y: number, scale: number) {
  ctx.save()
  ctx.translate(x, y)
  ctx.scale(scale, scale)

  // Soft blue-silver underside shadow
  ctx.fillStyle = 'rgba(148, 175, 206, 0.34)'
  ctx.beginPath()
  ctx.arc(-28, 8, 18, 0, Math.PI * 2)
  ctx.arc(-4, 4, 24, 0, Math.PI * 2)
  ctx.arc(24, 8, 19, 0, Math.PI * 2)
  ctx.roundRect(-42, 4, 82, 18, 9)
  ctx.fill()

  // Fluffy light blue-silver cloud puffs
  ctx.fillStyle = '#dbe7f3'
  ctx.beginPath()
  ctx.arc(-30, 2, 17, 0, Math.PI * 2)
  ctx.arc(-8, -8, 25, 0, Math.PI * 2)
  ctx.arc(18, -3, 21, 0, Math.PI * 2)
  ctx.arc(36, 4, 14, 0, Math.PI * 2)
  ctx.roundRect(-44, 0, 92, 18, 9)
  ctx.fill()

  // Soft pearl-blue top rim highlight
  ctx.fillStyle = 'rgba(239, 246, 255, 0.7)'
  ctx.beginPath()
  ctx.arc(-8, -11, 18, Math.PI * 1.1, Math.PI * 1.9)
  ctx.fill()
  ctx.restore()
}

function draw3DTree(ctx: CanvasRenderingContext2D, x: number, groundY: number, scale: number) {
  ctx.save()
  ctx.translate(x, groundY)
  ctx.scale(scale, scale)

  // Soft 3D cast ground shadow
  ctx.fillStyle = 'rgba(20,20,20,0.12)'
  ctx.beginPath()
  ctx.ellipse(6, 0, 36, 7, 0, 0, Math.PI * 2)
  ctx.fill()

  // 3D Cylindrical shaded trunk
  const trunkGrad = ctx.createLinearGradient(-7, -60, 9, -60)
  trunkGrad.addColorStop(0, '#64748b')
  trunkGrad.addColorStop(0.55, '#334155')
  trunkGrad.addColorStop(1, '#1e293b')
  ctx.fillStyle = trunkGrad
  ctx.beginPath()
  ctx.roundRect(-7, -56, 14, 56, 5)
  ctx.fill()

  // Volumetric 3D foliage spheres with off-center specular highlight & deep ambient occlusion
  const draw3DSphere = (sx: number, sy: number, r: number, hi: string, mid: string, dark: string) => {
    const g = ctx.createRadialGradient(sx - r * 0.32, sy - r * 0.34, r * 0.1, sx, sy, r)
    g.addColorStop(0, hi)
    g.addColorStop(0.45, mid)
    g.addColorStop(1, dark)
    ctx.fillStyle = g
    ctx.beginPath()
    ctx.arc(sx, sy, r, 0, Math.PI * 2)
    ctx.fill()
  }

  // Back/lower 3D clusters
  draw3DSphere(-22, -74, 24, '#34d399', '#059669', '#064e3b')
  draw3DSphere(22, -74, 24, '#34d399', '#059669', '#064e3b')
  // Mid 3D clusters
  draw3DSphere(-14, -100, 26, '#6ee7b7', '#10b981', '#047857')
  draw3DSphere(16, -98, 25, '#6ee7b7', '#10b981', '#047857')
  // Top crown 3D sphere
  draw3DSphere(0, -118, 28, '#a7f3d0', '#10b981', '#047857')

  ctx.restore()
}

function drawQuestionBlock(ctx: CanvasRenderingContext2D, x: number, y: number, popped: boolean, popAge: number) {
  const bounce = popped && popAge < 0.35 ? Math.sin((popAge / 0.35) * Math.PI) * -16 : 0
  ctx.save()
  ctx.translate(x, y + bounce)

  // 3D beveled silver diamond/crystal block
  const s = 24
  ctx.fillStyle = popped ? '#cbd5e1' : '#ffffff'
  ctx.strokeStyle = '#141414'
  ctx.lineWidth = 2.5
  ctx.beginPath()
  ctx.roundRect(-s, -s, s * 2, s * 2, 10)
  ctx.fill()
  ctx.stroke()

  // Inner metallic bevel
  ctx.fillStyle = popped ? '#94a3b8' : '#C8102E'
  ctx.beginPath()
  ctx.arc(0, 0, 14, 0, Math.PI * 2)
  ctx.fill()

  ctx.fillStyle = '#ffffff'
  ctx.font = '900 18px sans-serif'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.fillText(popped ? '✓' : '★', 0, 1)

  // Popping gold coin animation
  if (popped && popAge < 0.8) {
    const t = popAge / 0.8
    const coinY = -34 - Math.sin(t * Math.PI) * 56
    ctx.globalAlpha = 1 - t
    ctx.fillStyle = '#fbbf24'
    ctx.strokeStyle = '#141414'
    ctx.lineWidth = 2
    ctx.beginPath()
    ctx.arc(0, coinY, 12, 0, Math.PI * 2)
    ctx.fill()
    ctx.stroke()
    ctx.fillStyle = '#141414'
    ctx.font = '900 14px sans-serif'
    ctx.fillText('+1', 0, coinY - 22)
  }

  ctx.restore()
}

function drawWarpPipe(ctx: CanvasRenderingContext2D, x: number, groundY: number) {
  ctx.save()
  ctx.translate(x, groundY)
  // Sleek silver architectural monolith gate (replaces plain pipe)
  ctx.fillStyle = '#e2e8f0'
  ctx.strokeStyle = '#141414'
  ctx.lineWidth = 2.5
  ctx.beginPath()
  ctx.moveTo(-24, 0)
  ctx.lineTo(-18, -90)
  ctx.lineTo(0, -108)
  ctx.lineTo(18, -90)
  ctx.lineTo(24, 0)
  ctx.closePath()
  ctx.fill()
  ctx.stroke()

  // Shaded right face
  ctx.fillStyle = '#cbd5e1'
  ctx.beginPath()
  ctx.moveTo(0, -108)
  ctx.lineTo(18, -90)
  ctx.lineTo(24, 0)
  ctx.lineTo(0, 0)
  ctx.closePath()
  ctx.fill()

  // Crimson crest
  ctx.fillStyle = '#C8102E'
  ctx.beginPath()
  ctx.moveTo(0, -108)
  ctx.lineTo(7, -96)
  ctx.lineTo(0, -84)
  ctx.lineTo(-7, -96)
  ctx.closePath()
  ctx.fill()
  ctx.restore()
}

function drawTrafficPole(ctx: CanvasRenderingContext2D, x: number, groundY: number, progress: number) {
  ctx.save()
  ctx.translate(x, groundY)
  // Pole
  ctx.fillStyle = '#374151'
  ctx.fillRect(-4, -180, 8, 180)
  // Signal housing
  ctx.fillStyle = '#141414'
  ctx.fillRect(-16, -185, 32, 74)
  const activeIdx = progress < 0.025 ? 0 : progress < 0.048 ? 1 : 2
  const colors = ['#ef4444', '#f59e0b', '#10b981']
  colors.forEach((col, i) => {
    ctx.fillStyle = i === activeIdx ? col : 'rgba(255,255,255,0.2)'
    ctx.beginPath()
    ctx.arc(0, -168 + i * 21, 7, 0, Math.PI * 2)
    ctx.fill()
  })
  ctx.restore()
}

function drawHugeFinishMedal(ctx: CanvasRenderingContext2D, x: number, y: number, scale: number, time: number) {
  ctx.save()
  ctx.translate(x, y)
  ctx.scale(scale, scale)

  // Rotating golden light rays behind shining star
  ctx.save()
  ctx.globalCompositeOperation = 'lighter'
  ctx.rotate(time * 0.45)
  for (let r = 0; r < 8; r++) {
    ctx.rotate(Math.PI / 4)
    const rayGrad = ctx.createLinearGradient(0, 0, 76, 0)
    rayGrad.addColorStop(0, 'rgba(253, 230, 138, 0.55)')
    rayGrad.addColorStop(1, 'rgba(253, 230, 138, 0)')
    ctx.fillStyle = rayGrad
    ctx.beginPath()
    ctx.moveTo(0, -4.5)
    ctx.lineTo(76, -13)
    ctx.lineTo(76, 13)
    ctx.lineTo(0, 4.5)
    ctx.closePath()
    ctx.fill()
  }
  ctx.restore()

  // Warm ambient star halo
  const haloGrad = ctx.createRadialGradient(0, 0, 4, 0, 0, 44)
  haloGrad.addColorStop(0, 'rgba(254, 240, 138, 0.7)')
  haloGrad.addColorStop(1, 'rgba(254, 240, 138, 0)')
  ctx.fillStyle = haloGrad
  ctx.beginPath()
  ctx.arc(0, 0, 44, 0, Math.PI * 2)
  ctx.fill()

  const traceStar = (outerR: number, innerR: number) => {
    ctx.beginPath()
    for (let i = 0; i < 10; i++) {
      const angle = -Math.PI / 2 + (i * Math.PI) / 5
      const rad = i % 2 === 0 ? outerR : innerR
      const px = Math.cos(angle) * rad
      const py = Math.sin(angle) * rad
      if (i === 0) ctx.moveTo(px, py)
      else ctx.lineTo(px, py)
    }
    ctx.closePath()
  }

  // Outer shining gold star
  const starGrad = ctx.createRadialGradient(-4, -6, 2, 0, 0, 28)
  starGrad.addColorStop(0, '#fef9c3')
  starGrad.addColorStop(0.55, '#fbbf24')
  starGrad.addColorStop(1, '#f59e0b')
  ctx.fillStyle = starGrad
  ctx.strokeStyle = '#141414'
  ctx.lineWidth = 2.4
  ctx.lineJoin = 'round'
  traceStar(28, 12.5)
  ctx.fill()
  ctx.stroke()

  // Inner bright highlight star
  ctx.fillStyle = '#fef08a'
  traceStar(15, 6.8)
  ctx.fill()

  // Twinkling cross-sparkles around the star
  for (let s = 0; s < 4; s++) {
    const a = time * 1.1 + (s * Math.PI) / 2
    const dist = 34 + Math.sin(time * 3.5 + s) * 3
    const sx = Math.cos(a) * dist
    const sy = Math.sin(a) * dist
    const sp = 2.6 + Math.sin(time * 5 + s * 1.7) * 1.2
    ctx.fillStyle = '#fef9c3'
    ctx.beginPath()
    ctx.moveTo(sx, sy - sp * 1.8)
    ctx.lineTo(sx + sp * 0.55, sy - sp * 0.55)
    ctx.lineTo(sx + sp * 1.8, sy)
    ctx.lineTo(sx + sp * 0.55, sy + sp * 0.55)
    ctx.lineTo(sx, sy + sp * 1.8)
    ctx.lineTo(sx - sp * 0.55, sy + sp * 0.55)
    ctx.lineTo(sx - sp * 1.8, sy)
    ctx.lineTo(sx - sp * 0.55, sy - sp * 0.55)
    ctx.closePath()
    ctx.fill()
  }
  ctx.restore()
}

function drawFinishFlagAndMedal(ctx: CanvasRenderingContext2D, x: number, groundY: number, time: number, flagRiseT: number) {
  ctx.save()
  ctx.translate(x, groundY)

  // Tall Flagpole
  ctx.fillStyle = '#141414'
  ctx.fillRect(-4, -320, 8, 320)
  ctx.fillStyle = '#fbbf24'
  ctx.beginPath()
  ctx.arc(0, -328, 11, 0, Math.PI * 2)
  ctx.fill()

  // Large Crimson Flag smoothly gliding up the pole
  const clampedRise = Math.min(1, Math.max(0, flagRiseT))
  const easeRise = clampedRise * clampedRise * (3 - 2 * clampedRise)
  const flagY = -190 - 116 * easeRise
  const wave = Math.sin(time * 5) * 7
  ctx.fillStyle = '#C8102E'
  ctx.beginPath()
  ctx.moveTo(4, flagY)
  ctx.lineTo(130, flagY + 32 + wave)
  ctx.lineTo(4, flagY + 66)
  ctx.closePath()
  ctx.fill()

  ctx.restore()
}

onMounted(() => {
  const updateViewport = () => {
    viewportW.value = window.innerWidth
    viewportH.value = window.innerHeight
    const canvas = canvasRef.value
    if (canvas) {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      canvas.width = Math.floor(viewportW.value * dpr)
      canvas.height = Math.floor(viewportH.value * dpr)
    }
  }
  updateViewport()
  window.addEventListener('resize', updateViewport, { passive: true })

  const startTime = performance.now()
  let lastNow = startTime
  let smoothSpeed = 0
  let heldKeyDir: -1 | 0 | 1 = 0

  const tick = (now: number) => {
    rafId = requestAnimationFrame(tick)
    const dt = Math.min(0.05, Math.max(0.001, (now - lastNow) / 1000))
    lastNow = now

    const activeHoldDir = heldKeyDir
    if (activeHoldDir !== 0) {
      // 'instant' (bukan 'auto'): html memakai scroll-behavior: smooth, sehingga 'auto'
      // memicu animasi smooth baru tiap frame yang langsung dibatalkan frame berikutnya
      window.scrollBy({ top: activeHoldDir * (1050 * dt), behavior: 'instant' })
    }
    const elapsed = (now - startTime) / 1000

    const INTRO_END_P = 0.068
    const runP = scrollProgress.value <= INTRO_END_P
      ? 0
      : (scrollProgress.value - INTRO_END_P) / (1 - INTRO_END_P)
    const targetWorldX = runP * WORLD_LENGTH.value
    const prevX = worldX.value
    const worldEase = 1 - Math.exp(-5.5 * dt)
    const scrollEase = 1 - Math.exp(-4.5 * dt)
    worldX.value += (targetWorldX - worldX.value) * worldEase
    smoothScrollP += (scrollProgress.value - smoothScrollP) * scrollEase

    const deltaX = worldX.value - prevX
    const rawSpeed = Math.abs(deltaX) / (dt * 60)
    smoothSpeed += (rawSpeed - smoothSpeed) * (1 - Math.exp(-8 * dt))
    const speed = smoothSpeed
    if (speed > 0.25) {
      facing.value = deltaX >= 0 ? 1 : -1
    }

    if (speed >= 0.8) {
      motionState.value = speed >= 9 ? 'run' : 'walk'
      // Constant running cadence along the entire road
      stridePhase += 0.24 * (dt * 60)
    } else {
      motionState.value = 'idle'
    }

    // Track Strava-like live elapsed run time
    if (scrollProgress.value > 0.01 && runStartMs.value === null) {
      runStartMs.value = now
    }
    if (scrollProgress.value >= 0.96 && runFinishMs.value === null && runStartMs.value !== null) {
      runFinishMs.value = now
    }
    if (runStartMs.value !== null) {
      const endMs = runFinishMs.value ?? now
      elapsedSec.value = Math.max(1, (endMs - runStartMs.value) / 1000)
    }

    // Collect skill coins as the character passes them with a shining burst!
    skillItems.value.forEach((item, idx) => {
      if (!poppedCoins.value[idx] && worldX.value >= item.worldX - 40) {
        poppedCoins.value[idx] = true
        coinPopTimes.value[idx] = elapsed
        collectedCoins.value = poppedCoins.value.filter(Boolean).length
        playWorldChime(523.25 + idx * 35)
        spawnBurst(getScreenX(item.worldX), viewportH.value - 206, 20)
      }
    })

    // Celebration gold shimmer at the finish line
    if (scrollProgress.value > 0.92 && Math.random() < 0.35) {
      const flagSx = getScreenX(WORLD_LENGTH.value - 120)
      sparks.push({
        x: flagSx + 90 + (Math.random() - 0.5) * 44,
        y: viewportH.value - 210 + (Math.random() - 0.5) * 32,
        vx: (Math.random() - 0.5) * 1.6,
        vy: -1.4 - Math.random() * 1.8,
        size: 2.4 + Math.random() * 2.5,
        color: Math.random() > 0.3 ? '#fbbf24' : '#ffffff',
        life: 1,
        decay: 0.025,
        star: true
      })
    }

    // Draw 2D Side-Scrolling Interactive World Canvas
    const canvas = canvasRef.value
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
    const w = viewportW.value
    const h = viewportH.value
    const groundY = getGroundY(h)

    // Smooth rolling hills along mid-course (flat at start, fossil dig, and finish)
    const getTerrainY = (wx: number) => {
      let env = 0
      if (wx > 2000 && wx < 6400) {
        const t = Math.min(1, (wx - 2000) / 450, (6400 - wx) / 450)
        env = t * t * (3 - 2 * t)
      } else if (wx > 7850 && wx < WORLD_LENGTH.value - 850) {
        const t = Math.min(1, (wx - 7850) / 400, (WORLD_LENGTH.value - 850 - wx) / 400)
        env = t * t * (3 - 2 * t)
      }
      return env * (Math.sin(wx * 0.0028) * 38 + Math.cos(wx * 0.0014) * 16)
    }

    const charSlope = (getTerrainY(worldX.value + 16) - getTerrainY(worldX.value - 16)) / 32

    // Scroll-Controlled Intro Camera: Stay locked on first scene while Red->Yellow->Green plays and the character enters from left
    const inFossilArchive = worldX.value >= 6600 && worldX.value <= 7750
    const inFinish = smoothScrollP > 0.92
    const bikerMode = themeConfig.character.modes.biker
    const onMotoNow = bikerMode.enabled && worldX.value >= bikerMode.startX && worldX.value <= bikerMode.endX

    let targetZoom = 1.01
    let targetPanY = 0
    const targetFocusX = w / 2

    if (inFossilArchive) {
      targetZoom = 0.72
      targetPanY = -105
    } else if (inFinish) {
      targetZoom = 0.88
      targetPanY = 65
    } else if (onMotoNow) {
      targetZoom = 0.94
    }

    const camEase = 1 - Math.exp(-4.2 * dt)
    const focusEase = 1 - Math.exp(-5.0 * dt)
    camZoom += (targetZoom - camZoom) * camEase
    camPanY += (targetPanY - camPanY) * camEase
    camFocusX += (targetFocusX - camFocusX) * focusEase

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    ctx.save()
    ctx.translate(camFocusX, groundY - 60 + camPanY)
    ctx.scale(camZoom, camZoom)
    ctx.translate(-camFocusX, -(groundY - 60))

    // Atmospheric sky gradient (configured via themeConfig.colors)
    const skyGrad = ctx.createLinearGradient(0, 0, 0, h)
    skyGrad.addColorStop(0, themeConfig.colors.skyTop)
    skyGrad.addColorStop(0.65, themeConfig.colors.skyMid)
    skyGrad.addColorStop(1, themeConfig.colors.skyBottom)
    ctx.fillStyle = skyGrad
    ctx.fillRect(-w * 0.4, -h * 0.4, w * 1.8, h * 1.8)

    // Sunrise (right horizon) -> Noon (zenith) -> Sunset (left horizon) across the full scroll
    if (themeConfig.atmosphere.showSun || themeConfig.atmosphere.weatherMode === 'sunny') {
      const startRatio = themeConfig.atmosphere.sunXRatio || 0.88
      const endRatio = 0.1
      const sunX = w * (startRatio + (endRatio - startRatio) * smoothScrollP)
      const arcLift = Math.sin(smoothScrollP * Math.PI)
      const horizonY = groundY - 28
      const noonY = Math.max(74, themeConfig.atmosphere.sunY - 18)
      const sunY = horizonY - (horizonY - noonY) * arcLift
      const activeSunColor = arcLift < 0.35 ? '#fb923c' : themeConfig.colors.sunColor
      drawRedAccentSun(
        ctx,
        sunX,
        sunY,
        elapsed,
        activeSunColor,
        themeConfig.atmosphere.sunRadius
      )
    }

    // Atmospheric weather particles (rain, snow, fireflies, stars)
    drawWeatherParticles(ctx, w, h, elapsed, themeConfig.atmosphere.weatherMode)

    // Subtle Diagonal Silver-White Volumetric Light Shafts (extend above -0.5*h so zoom-out never clips top)
    if (themeConfig.atmosphere.showLightShafts) {
      ctx.save()
      ctx.globalCompositeOperation = 'lighter'
      for (let b = 0; b < 2; b++) {
        const beamX = ((w * (0.25 + b * 0.48) - (worldX.value * 0.08)) % (w + 300)) - 150
        const beamTop = -h * 0.5
        const beamGrad = ctx.createLinearGradient(beamX, beamTop, beamX + 240, h * 0.9)
        beamGrad.addColorStop(0, 'rgba(255, 255, 255, 0.16)')
        beamGrad.addColorStop(1, 'rgba(255, 255, 255, 0)')
        ctx.fillStyle = beamGrad
        ctx.beginPath()
        ctx.moveTo(beamX - 70, beamTop)
        ctx.lineTo(beamX + 60, beamTop)
        ctx.lineTo(beamX + 340, h * 0.9)
        ctx.lineTo(beamX + 150, h * 0.9)
        ctx.closePath()
        ctx.fill()
      }
      ctx.restore()
    }

    // Layer 1: Far parallax polygon mountain peaks (0.12x, wide spacing)
    if (themeConfig.atmosphere.mountainLayers.far) {
      const farBase = themeConfig.colors.mountainFar
      const mStep1 = 1050
      const mOffset1 = (worldX.value * 0.12) % mStep1
      for (let mx = -mStep1; mx < w + mStep1; mx += mStep1) {
        drawPointyMountain(ctx, mx - mOffset1 + 220, groundY + 40, 420, 255, farBase, shadeHex(farBase, -22))
        drawPointyMountain(ctx, mx - mOffset1 + 740, groundY + 40, 330, 190, shadeHex(farBase, -10), shadeHex(farBase, -32))
      }
    }

    // Layer 2: Mid parallax faceted polygon mountains (0.24x, wide spacing)
    if (themeConfig.atmosphere.mountainLayers.mid) {
      const midBase = themeConfig.colors.mountainMid
      const mStep2 = 900
      const mOffset2 = (worldX.value * 0.24) % mStep2
      for (let mx = -mStep2; mx < w + mStep2; mx += mStep2) {
        drawPointyMountain(ctx, mx - mOffset2 + 180, groundY + 40, 300, 175, midBase, shadeHex(midBase, -24))
        drawPointyMountain(ctx, mx - mOffset2 + 630, groundY + 40, 250, 138, shadeHex(midBase, -10), shadeHex(midBase, -34))
      }
    }

    // Mid parallax fluffy clouds (0.28x + configurable breeze, keyed by invariant cloudIdx)
    if (themeConfig.atmosphere.showClouds) {
      const cStep = 340
      const cloudScroll = worldX.value * 0.28 + elapsed * themeConfig.atmosphere.cloudSpeed
      const baseCloudIdx = Math.floor(cloudScroll / cStep)
      const cOffset = cloudScroll % cStep
      for (let i = -1; i < Math.ceil(w / cStep) + 2; i++) {
        const cloudIdx = baseCloudIdx + i
        const cx = i * cStep - cOffset + 140
        const cy = 130 + (((cloudIdx % 3) + 3) % 3) * 44
        const cScale = 0.9 + (((cloudIdx % 2) + 2) % 2) * 0.25
        drawFluffyCloud(ctx, cx, cy, cScale)
      }
    }

    // Layer 3: Closer parallax polygon foothills (0.68x, wide spacing)
    if (themeConfig.atmosphere.mountainLayers.near) {
      const nearBase = themeConfig.colors.mountainNear
      const mCycle3 = 1200
      const mOffset3 = (worldX.value * 0.68) % mCycle3
      for (let mx = -mCycle3; mx < w + mCycle3; mx += mCycle3) {
        drawPointyMountain(ctx, mx - mOffset3 + 240, groundY + 45, 260, 114, nearBase, shadeHex(nearBase, -22))
        drawPointyMountain(ctx, mx - mOffset3 + 820, groundY + 45, 230, 98, shadeHex(nearBase, -8), shadeHex(nearBase, -30))
      }
    }

    // Background Monumental Typography Layer (varied parallax speeds, slides down behind ground when passed)
    const isMobile = w < 640
    const mobileLineSize = Math.min(68, Math.max(36, w * 0.12))
    const rawBgHeadlines: Array<{ eyebrow?: string; lines: string[]; sizePx: number }> = [
      {
        lines: [themeConfig.identity.greetingBig || 'Hi'],
        sizePx: isMobile
          ? Math.min(110, Math.max(72, w * 0.23))
          : Math.min(310, Math.max(130, Math.min(w * 0.24, (groundY - 120) * 0.72)))
      },
      {
        eyebrow: themeConfig.identity.eyebrow,
        lines: [themeConfig.identity.name],
        sizePx: isMobile
          ? Math.min(118, Math.max(76, w * 0.25))
          : Math.min(360, Math.max(140, Math.min(w * 0.28, (groundY - 120) * 0.78)))
      },
      ...themeConfig.identity.pillars.map((pillar) => ({
        eyebrow: pillar.eyebrow,
        lines: pillar.lines,
        sizePx: isMobile ? mobileLineSize : Math.min(130, Math.max(46, w * 0.09))
      })),
      ...themeConfig.identity.languages.map((lang) => ({
        eyebrow: themeConfig.identity.languagesLabel,
        lines: [lang],
        sizePx: isMobile ? mobileLineSize : Math.min(125, Math.max(44, w * 0.085))
      })),
      {
        eyebrow: themeConfig.identity.archive.eyebrow,
        lines: themeConfig.identity.archive.lines,
        sizePx: isMobile ? mobileLineSize : Math.min(150, Math.max(52, w * 0.11))
      },
      ...projectGates.value.map((g) => ({
        eyebrow: g.eyebrow ?? g.number,
        lines: [g.title],
        sizePx: isMobile ? mobileLineSize : Math.min(190, Math.max(60, w * 0.13))
      })),
      ...themeConfig.identity.personality.map((trait) => ({
        eyebrow: themeConfig.identity.personalityLabel,
        lines: [trait],
        sizePx: isMobile ? mobileLineSize : Math.min(125, Math.max(44, w * 0.085))
      }))
    ]
    ctx.save()
    ctx.textBaseline = 'alphabetic'
    ctx.textAlign = 'left'

    const gap = Math.max(200, w * 0.26)
    let cursorX = isMobile ? 20 : Math.max(24, charScreenX.value - 90)
    const laidOutHeadlines = rawBgHeadlines.map((item) => {
      const eyebrowSize = Math.round(Math.max(22, Math.min(48, item.sizePx * 0.16)))
      ctx.font = `800 ${eyebrowSize}px system-ui, -apple-system, sans-serif`
      const eyebrowW = item.eyebrow ? ctx.measureText(item.eyebrow).width : 0
      ctx.font = `900 ${Math.round(item.sizePx)}px system-ui, -apple-system, sans-serif`
      const linesW = Math.max(...item.lines.map((line) => ctx.measureText(line).width))
      const blockW = Math.max(eyebrowW, linesW)
      const startX = cursorX
      cursorX += blockW + gap
      return { ...item, eyebrowSize, blockW, startX }
    })

    // Assign monotonically decreasing parallax speeds so earlier items pull away, never overlap,
    // and the final headline finishes scrolling past before reaching the finish star.
    const lastEndX = cursorX - gap
    const finishTravelX = WORLD_LENGTH.value * 0.85
    const minSpeed = Math.max(0.45, (lastEndX - charScreenX.value * 0.5) / finishTravelX)
    const maxSpeed = minSpeed + 0.12
    const countMinusOne = Math.max(1, laidOutHeadlines.length - 1)

    const archiveIdx = 2 + themeConfig.identity.pillars.length + themeConfig.identity.languages.length
    const projectStartIdx = archiveIdx + 1
    const nextProjectAnchors = [
      { id: themeForestArchive.value.id, label: themeForestArchive.value.label, url: themeForestArchive.value.url, idx: archiveIdx },
      ...projectGates.value.map((g, gIdx) => ({ id: g.id, label: g.buttonLabel || `Open ${g.title}`, url: g.url, idx: projectStartIdx + gIdx }))
    ].map((entry) => {
      const hItem = laidOutHeadlines[entry.idx]
      const hSpeed = maxSpeed - (entry.idx / countMinusOne) * (maxSpeed - minSpeed)
      return { id: entry.id, label: entry.label, url: entry.url, startX: hItem?.startX ?? 0, speed: hSpeed }
    })
    if (
      bgProjectAnchors.value.length !== nextProjectAnchors.length ||
      bgProjectAnchors.value[0]?.startX !== nextProjectAnchors[0]?.startX ||
      bgProjectAnchors.value[0]?.label !== nextProjectAnchors[0]?.label
    ) {
      bgProjectAnchors.value = nextProjectAnchors
    }

    // Sequence Step 1: Big "HI," starts above ground; small "I'm" + huge "ANAS" (idx === 1) starts underground and slides up on scroll (0.002 -> 0.042)
    const introRiseT = Math.min(1, Math.max(0, (smoothScrollP - 0.002) / 0.04))
    const easeIntro = introRiseT * introRiseT * (3 - 2 * introRiseT)
    const introOffsetY = (1 - easeIntro) * (Math.round(laidOutHeadlines[1].sizePx * 0.78) + 60)

    const activeHeadlineBoxes: Array<[number, number]> = []

    laidOutHeadlines.forEach((bh, idx) => {
      const speed = maxSpeed - (idx / countMinusOne) * (maxSpeed - minSpeed)
      const bx = bh.startX - worldX.value * speed
      if (bx > -w * 1.5 && bx < w * 1.5) {
        activeHeadlineBoxes.push([bx - 60, bx + bh.blockW + 60])
        const lineStep = Math.round(bh.sizePx * 0.94)
        const triggerX = isMobile ? bx + bh.blockW * 0.58 : bx + bh.blockW * 0.15
        const passDist = Math.max(0, charScreenX.value - 40 - triggerX)
        const passT = Math.min(1, passDist / Math.max(260, bh.blockW * 0.78))
        const slideDownY = passT * passT * (3 - 2 * passT) * 280
        const introY = idx === 1 ? introOffsetY : 0
        const baseY = groundY - 46 - (bh.lines.length - 1) * lineStep + slideDownY + introY

        ctx.save()
        ctx.globalAlpha = Math.max(0, 1 - passT * 0.85)

        const lerpRgb = (a: [number, number, number], b: [number, number, number], t: number) => {
          const c = Math.min(1, Math.max(0, t))
          return `rgb(${Math.round(a[0] + (b[0] - a[0]) * c)}, ${Math.round(a[1] + (b[1] - a[1]) * c)}, ${Math.round(a[2] + (b[2] - a[2]) * c)})`
        }
        const eyebrowY = baseY - Math.round(bh.sizePx * 0.82) - 12

        if (idx === 0) {
          // Big "HI," standing above ground in the opening scene
          ctx.fillStyle = themeConfig.colors.inkPrimary
        } else if (idx === 1) {
          // Small "I'm" dark + huge "ANAS" in accent red rising from underground
          const imT = (smoothScrollP - 0.008) / 0.016
          const nameT = (smoothScrollP - 0.022) / 0.016
          if (bh.eyebrow) {
            ctx.font = `800 ${bh.eyebrowSize}px system-ui, -apple-system, sans-serif`
            ctx.fillStyle = lerpRgb([166, 178, 194], [30, 41, 59], imT)
            ctx.fillText(bh.eyebrow, bx, eyebrowY)
          }
          ctx.fillStyle = lerpRgb([136, 150, 171], [200, 16, 46], nameT)
        } else {
          // Sequential reveal as each road headline enters view: small eyebrow dark -> main headline accent red
          const eyebrowT = (w * 0.88 - bx) / Math.max(200, w * 0.24)
          const mainT = (w * 0.68 - bx) / Math.max(200, w * 0.24)

          if (bh.eyebrow) {
            ctx.fillStyle = lerpRgb([166, 178, 194], [30, 41, 59], eyebrowT)
            ctx.font = `800 ${bh.eyebrowSize}px system-ui, -apple-system, sans-serif`
            ctx.fillText(bh.eyebrow, bx, eyebrowY)
          }

          ctx.fillStyle = lerpRgb([136, 150, 171], [200, 16, 46], mainT)
        }

        ctx.font = `900 ${Math.round(bh.sizePx)}px system-ui, -apple-system, sans-serif`
        bh.lines.forEach((line, lineIdx) => {
          ctx.fillText(line, bx, baseY + lineIdx * lineStep)
        })
        ctx.restore()
      }
    })
    ctx.restore()

    // Staged Finish Beat in Background: 1) Flag (0.85->0.90), 2) Strava Data (0.90->0.945), 3) Medal (0.94->0.985)
    const flagT = Math.min(1, Math.max(0, (smoothScrollP - 0.85) / 0.05))
    const flagRiseT = Math.min(1, Math.max(0, (smoothScrollP - 0.88) / 0.045))
    const stravaT = Math.min(1, Math.max(0, (smoothScrollP - 0.9) / 0.045))
    const medalT = Math.min(1, Math.max(0, (smoothScrollP - 0.94) / 0.045))

    if (themeConfig.worldObjects.showStravaStats && stravaT > 0.005) {
      const statSize = isMobile
        ? Math.round(Math.min(44, Math.max(30, w * 0.1)))
        : Math.round(Math.min(100, Math.max(48, w * 0.072)))
      const statLineStep = Math.round(statSize * 0.94)
      const statEyebrowSize = Math.round(Math.max(16, Math.min(28, statSize * 0.24)))
      const statLines = [`${distanceKm.value} KM`, formattedTime.value, paceLabel.value]
      const statBottomOffset = isMobile ? 200 : 46
      const statBaseY = groundY - statBottomOffset - (statLines.length - 1) * statLineStep
      const targetStatX = isMobile ? 20 : Math.max(480, w * 0.36)
      // Scroll in from right like other BG texts, then stay in place (do not exit)
      const statX = w + 40 + (targetStatX - (w + 40)) * stravaT

      const lerpStravaRgb = (a: [number, number, number], b: [number, number, number], t: number) => {
        const c = Math.min(1, Math.max(0, t))
        return `rgb(${Math.round(a[0] + (b[0] - a[0]) * c)}, ${Math.round(a[1] + (b[1] - a[1]) * c)}, ${Math.round(a[2] + (b[2] - a[2]) * c)})`
      }
      const sEyebrowT = (w * 0.92 - statX) / Math.max(180, w * 0.25)
      const sMainT = (w * 0.78 - statX) / Math.max(180, w * 0.25)

      ctx.save()
      ctx.textBaseline = 'alphabetic'
      ctx.textAlign = 'left'

      ctx.fillStyle = lerpStravaRgb([166, 178, 194], [30, 41, 59], sEyebrowT)
      ctx.font = `800 ${statEyebrowSize}px system-ui, -apple-system, sans-serif`
      ctx.fillText(`${themeConfig.worldObjects.stravaLabel || 'STRAVA'} · RUN STATS`, statX, statBaseY - Math.round(statSize * 0.82) - 12)

      ctx.fillStyle = lerpStravaRgb([136, 150, 171], [200, 16, 46], sMainT)
      ctx.font = `900 ${statSize}px system-ui, -apple-system, sans-serif`
      statLines.forEach((line, lineIdx) => {
        ctx.fillText(line, statX, statBaseY + lineIdx * statLineStep)
      })
      ctx.restore()
    }

    if (themeConfig.worldObjects.showFinishStar && medalT > 0.01) {
      const easeMedal = 1 - Math.pow(1 - medalT, 3)
      const medalScale = isMobile
        ? Math.max(1.3, Math.min(1.65, w / 260))
        : Math.max(2.0, Math.min(2.6, w / 480))
      const medalSlideUpY = (1 - easeMedal) * 340
      const medalX = w - (isMobile ? 92 : 185)
      const medalY = (isMobile ? groundY - 305 : groundY - 335) + medalSlideUpY + Math.sin(elapsed * 2.4) * 8
      ctx.save()
      ctx.globalAlpha = easeMedal
      drawHugeFinishMedal(ctx, medalX, medalY, medalScale, elapsed)
      ctx.restore()
    }

    // Passing Origami Birds coming and going across the sky
    if (themeConfig.atmosphere.showBirds) {
      birds.slice(0, themeConfig.atmosphere.birdCount).forEach((b) => {
        const bx = w + 80 - (((elapsed * b.speed + b.offsetX + worldX.value * 0.12) % (w + 260)))
        const by = b.baseY + Math.sin(elapsed * 1.4 + b.phase) * 14
        drawOrigamiBird(ctx, bx, by, b.scale, elapsed * 7.5 + b.phase)
      })
    }

    // Start Traffic Signal Pole positioned cleanly after "Hi" (scroll-controlled Red -> Amber -> Green)
    if (themeConfig.worldObjects.showTrafficLight) {
      const poleWorldX = isMobile ? 240 : 380
      const poleScreenX = getScreenX(poleWorldX)
      if (poleScreenX > -120 && poleScreenX < w + 120) {
        drawTrafficPole(ctx, poleScreenX, groundY + getTerrainY(poleWorldX), smoothScrollP)
      }
    }

    // Origami Birds carrying large, chip-free uppercase Skill Texts centered below each bird (varied parallax speeds)
    skillItems.value.forEach((item, idx) => {
      const birdParallax = 0.72 + (idx % 3) * 0.14
      const bx = getScreenX(item.worldX, birdParallax)
      if (bx > -360 && bx < w + 360) {
        const by = Math.max(30, getSkillLabelTop(idx) + Math.sin(elapsed * 2.2 + idx * 0.9) * 5)
        const active = poppedCoins.value[idx]

        // Origami bird flying centered above the text
        drawOrigamiBird(ctx, bx, by, 1.2, elapsed * 8 + idx)

        // Vertical tow line down to centered large bold uppercase text (no chip)
        ctx.save()
        ctx.strokeStyle = active ? 'rgba(200, 16, 46, 0.45)' : 'rgba(136, 150, 171, 0.45)'
        ctx.lineWidth = 1.5
        ctx.beginPath()
        ctx.moveTo(bx, by + 12)
        ctx.lineTo(bx, by + 32)
        ctx.stroke()

        const textSize = isMobile ? 22 : 30
        ctx.font = `900 ${textSize}px system-ui, -apple-system, sans-serif`
        ctx.fillStyle = active ? '#C8102E' : '#8896ab'
        ctx.textBaseline = 'top'
        ctx.textAlign = 'center'
        ctx.fillText(item.shortLabel.toUpperCase(), bx, by + 35)
        ctx.restore()
      }
    })

    // Finish Flagpole & Flag smoothly sliding up from bottom to top first (0.85 -> 0.90)
    const flagWorldX = WORLD_LENGTH.value - (isMobile ? 95 : 165)
    const flagScreenX = getScreenX(flagWorldX)
    if (themeConfig.worldObjects.showFinishFlag && flagT > 0.01 && flagScreenX > -200 && flagScreenX < w + 250) {
      const easeFlag = flagT * flagT * (3 - 2 * flagT)
      const flagSlideUpY = (1 - easeFlag) * 340
      drawFinishFlagAndMedal(ctx, flagScreenX, groundY + getTerrainY(flagWorldX) + flagSlideUpY, elapsed, flagRiseT)
    }

    // Rolling Hills Layered Geological Ground Strata
    const hillStep = 28
    const startSx = -w * 0.5
    const endSx = w * 1.5
    const sampleGroundY = (sx: number) => {
      const wx = worldX.value + (sx - charScreenX.value)
      let yOff = getTerrainY(wx)
      for (let i = 0; i < activeHeadlineBoxes.length; i++) {
        const [boxL, boxR] = activeHeadlineBoxes[i]
        const ramp = 150
        if (sx > boxL - ramp && sx < boxR + ramp) {
          if (sx >= boxL && sx <= boxR) return groundY
          const d = sx < boxL ? (boxL - sx) / ramp : (sx - boxR) / ramp
          yOff *= d * d * (3 - 2 * d)
        }
      }
      return groundY + yOff
    }

    ctx.fillStyle = themeConfig.colors.groundFill
    ctx.beginPath()
    ctx.moveTo(startSx, h + 340)
    for (let sx = startSx; sx <= endSx; sx += hillStep) {
      ctx.lineTo(sx, sampleGroundY(sx))
    }
    ctx.lineTo(endSx, h + 340)
    ctx.closePath()
    ctx.fill()

    ctx.fillStyle = themeConfig.colors.groundSubFill
    ctx.beginPath()
    ctx.moveTo(startSx, h + 340)
    for (let sx = startSx; sx <= endSx; sx += hillStep) {
      ctx.lineTo(sx, sampleGroundY(sx) + 72)
    }
    ctx.lineTo(endSx, h + 340)
    ctx.closePath()
    ctx.fill()

    // Racing track top rim following rolling hills
    ctx.strokeStyle = themeConfig.colors.trackColor
    ctx.lineWidth = 5
    ctx.beginPath()
    for (let sx = startSx; sx <= endSx; sx += hillStep) {
      const sy = sampleGroundY(sx)
      if (sx === startSx) ctx.moveTo(sx, sy)
      else ctx.lineTo(sx, sy)
    }
    ctx.stroke()

    // Grass tufts & textured strata along rolling hills
    const tileW = 48
    const tileOffset = worldX.value % tileW
    for (let gx = -tileW * 4; gx < w * 1.4; gx += tileW) {
      const tx = gx - tileOffset
      const ty = sampleGroundY(tx + 18)

      // Darker tuft sitting along the track rim
      ctx.fillStyle = shadeHex(themeConfig.colors.trackColor, -42)
      ctx.beginPath()
      ctx.arc(tx + 12, ty, 4.5, Math.PI, 0)
      ctx.arc(tx + 19, ty, 5.5, Math.PI, 0)
      ctx.arc(tx + 26, ty, 4, Math.PI, 0)
      ctx.fill()

      // Subtle pebble speckles underground
      ctx.fillStyle = 'rgba(51, 65, 85, 0.25)'
      ctx.beginPath()
      ctx.arc(tx + 18, ty + 95, 3, 0, Math.PI * 2)
      ctx.arc(tx + 36, ty + 135, 2.2, 0, Math.PI * 2)
      ctx.fill()
    }

    // Dinosaur Fossil Skeleton buried underground at ThemeForest Old Archive (worldX = 7200)
    const fossilScreenX = getScreenX(7200)
    if (fossilScreenX > -380 && fossilScreenX < w + 380) {
      drawDinosaurFossil(ctx, fossilScreenX, groundY)
    }

    // Companion pets waiting at the finish line (breeds, names & offsets configured via themeConfig.companions)
    if (themeConfig.companions.cat.enabled) {
      const catWorldX = WORLD_LENGTH.value + themeConfig.companions.cat.offsetX
      const catScreenX = getScreenX(catWorldX)
      if (catScreenX > -120 && catScreenX < w + 120) {
        drawCatCompanion(
          ctx,
          catScreenX,
          groundY + getTerrainY(catWorldX),
          elapsed,
          themeConfig.companions.cat.breed,
          themeConfig.companions.cat.name
        )
      }
    }
    if (themeConfig.companions.dog.enabled) {
      const miloWorldX = WORLD_LENGTH.value + (isMobile ? Math.max(180, themeConfig.companions.dog.offsetX - 25) : themeConfig.companions.dog.offsetX)
      const miloScreenX = getScreenX(miloWorldX)
      if (miloScreenX > -120 && miloScreenX < w + 120) {
        drawMiloPomeranian(
          ctx,
          miloScreenX,
          groundY + getTerrainY(miloWorldX),
          elapsed,
          themeConfig.companions.dog.breed,
          themeConfig.companions.dog.name
        )
      }
    }
    if (themeConfig.companions.extra?.enabled) {
      const extraWorldX = WORLD_LENGTH.value + (themeConfig.companions.extra.offsetX || 330)
      const extraScreenX = getScreenX(extraWorldX)
      if (extraScreenX > -120 && extraScreenX < w + 120) {
        drawExtraCompanion(
          ctx,
          extraScreenX,
          groundY + getTerrainY(extraWorldX),
          elapsed,
          themeConfig.companions.extra.type,
          themeConfig.companions.extra.name
        )
      }
    }

    // Character Modes (ranges & labels configured via themeConfig.character.modes; steady running speed on Super Gel)
    const mCfg = themeConfig.character.modes
    const powerScale = 1
    const charY = sampleGroundY(charScreenX.value)
    const flatCharSlope = (sampleGroundY(charScreenX.value + 16) - sampleGroundY(charScreenX.value - 16)) / 32

    // Mode Speech Bubble & Shining Aura around Character
    const activeMode = mCfg.superPower.enabled && worldX.value >= mCfg.superPower.startX && worldX.value < mCfg.superPower.endX
      ? { label: mCfg.superPower.label, accent: 'rgba(251, 191, 36, 0.36)' }
      : mCfg.runner.enabled && worldX.value >= mCfg.runner.startX && worldX.value < mCfg.runner.endX
        ? { label: mCfg.runner.label, accent: 'rgba(200, 16, 46, 0.28)' }
        : mCfg.biker.enabled && worldX.value >= mCfg.biker.startX && worldX.value <= mCfg.biker.endX
          ? { label: mCfg.biker.label, accent: 'rgba(200, 16, 46, 0.32)' }
          : mCfg.developer.enabled && worldX.value >= mCfg.developer.startX && worldX.value < mCfg.developer.endX
            ? { label: mCfg.developer.label, accent: 'rgba(16, 185, 129, 0.3)' }
            : null

    if (activeMode) {
      drawModeBubbleAndShine(ctx, charScreenX.value, charY, activeMode.label, activeMode.accent, elapsed)
    }

    // First scene: Character stands on top of "H" of "Hi" (laidOutHeadlines[0]) while "I'm ANAS" rises from underground, then jumps & runs
    // First scene: Character stands on the ground right in front of "Hi" (optional offset via sitOffsetX/Y)
    const introOffsetLerp = Math.max(0, 1 - worldX.value / 300)
    const charDrawX = charScreenX.value + (themeConfig.character.sitOffsetX ?? 0) * introOffsetLerp
    const charDrawY = charY + (themeConfig.character.sitOffsetY ?? 0) * introOffsetLerp

    ctx.save()
    ctx.translate(charDrawX, charDrawY)
    ctx.rotate(Math.atan(flatCharSlope) * 0.65)
    drawCharacter(ctx, 0, 0, stridePhase, speed, facing.value, elapsed, {
      hasVestAndGlasses: mCfg.runner.enabled && worldX.value >= mCfg.runner.startX,
      usingGel: mCfg.superPower.enabled && worldX.value >= mCfg.superPower.startX && worldX.value <= mCfg.superPower.startX + 800,
      powerScale,
      onMotorcycle: mCfg.biker.enabled && worldX.value >= mCfg.biker.startX && worldX.value <= mCfg.biker.endX,
      sitting: false
    })
    ctx.restore()

    // Synchronized Drone-Show Particle Formation: small yellow-orange arrow above character's head at start, then bulb -> mushroom -> crown -> trophy -> star
    if (themeConfig.worldObjects.showDroneShow) {
      const modes = themeConfig.character.modes
      const droneShape: 'arrow' | 'bulb' | 'mushroom' | 'crown' | 'trophy' | 'star' =
        smoothScrollP < 0.068
          ? 'arrow'
          : (modes.superPower.enabled && worldX.value >= modes.superPower.startX) || smoothScrollP >= 0.88
            ? 'star'
            : modes.runner.enabled && worldX.value >= modes.runner.startX
              ? 'trophy'
              : worldX.value > modes.biker.endX
                ? 'crown'
                : modes.biker.enabled && worldX.value >= modes.biker.startX
                  ? 'mushroom'
                  : 'bulb'
      drawDroneShow(
        ctx,
        charDrawX,
        charDrawY - (isMobile ? 115 : 132),
        smoothScrollP,
        elapsed,
        w,
        charDrawX,
        charDrawY - (isMobile ? 115 : 132),
        droneShape
      )
    }

    // Spawn shining star-sparks & dust right behind the character's legs above the ground track
    if (speed >= 5 && Math.random() < 0.75) {
      sparks.push({
        x: charDrawX - facing.value * 16,
        y: charDrawY - 8 - Math.random() * 18,
        vx: -facing.value * (1.8 + Math.random() * 2.2),
        vy: -0.9 - Math.random() * 1.5,
        size: 2.6 + Math.random() * 2.4,
        color: Math.random() > 0.55 ? '#fbbf24' : Math.random() > 0.4 ? '#ffffff' : '#C8102E',
        life: 1,
        decay: 0.042,
        star: true
      })
    }

    // Cinematic Shining Ambient Motes, Shockwave Halos & Star-Sparks
    ctx.save()
    ctx.globalCompositeOperation = 'lighter'

    // Ambient floating silver shimmer motes
    ctx.save()
    ctx.globalCompositeOperation = 'source-over'
    ambientMotes.forEach((m) => {
      const mx = ((m.xSeed * w - worldX.value * 0.18 + elapsed * 14 * m.speed) % w + w) % w
      const my = -h * 0.35 + m.ySeed * (groundY + h * 0.3) + Math.sin(elapsed * m.speed + m.phase) * 14
      const pulse = 0.35 + 0.65 * Math.abs(Math.sin(elapsed * 1.8 + m.phase))
      ctx.fillStyle = `rgba(148, 163, 184, ${pulse * 0.36})`
      ctx.beginPath()
      ctx.arc(mx, my, m.size, 0, Math.PI * 2)
      ctx.fill()
    })
    ctx.restore()

    // Expanding golden/crimson halos on coin collect
    halos = halos.filter((hl) => hl.life > 0.04)
    halos.forEach((hl) => {
      hl.r += (hl.maxR - hl.r) * 0.14
      hl.life *= 0.9
      ctx.strokeStyle = hl.color
      ctx.globalAlpha = hl.life * 0.75
      ctx.lineWidth = 2.5
      ctx.beginPath()
      ctx.arc(hl.x, hl.y, hl.r, 0, Math.PI * 2)
      ctx.stroke()
    })

    // Running dust & star-sparks in normal blending so they stay crisp above the light track
    ctx.globalCompositeOperation = 'source-over'
    sparks = sparks.filter((p) => p.life > 0.04)
    sparks.forEach((p) => {
      p.x += p.vx
      p.y += p.vy
      p.vy += 0.08
      p.life -= p.decay
      ctx.globalAlpha = Math.max(0, p.life)
      ctx.fillStyle = p.color
      if (p.star) {
        ctx.shadowBlur = 10
        ctx.shadowColor = p.color
        const r = p.size * 2.1
        ctx.beginPath()
        ctx.moveTo(p.x, p.y - r)
        ctx.lineTo(p.x + r * 0.32, p.y - r * 0.32)
        ctx.lineTo(p.x + r, p.y)
        ctx.lineTo(p.x + r * 0.32, p.y + r * 0.32)
        ctx.lineTo(p.x, p.y + r)
        ctx.lineTo(p.x - r * 0.32, p.y + r * 0.32)
        ctx.lineTo(p.x - r, p.y)
        ctx.lineTo(p.x - r * 0.32, p.y - r * 0.32)
        ctx.closePath()
        ctx.fill()
      } else {
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
        ctx.fill()
      }
    })
    ctx.restore()

    ctx.restore()
  }

  // Keyboard Left / Right arrows move the character smoothly backward or forward
  const onKeyDown = (e: KeyboardEvent) => {
    if ((e.target as HTMLElement | null)?.closest('input, textarea, select')) return
    if (e.key === 'ArrowRight') {
      e.preventDefault()
      heldKeyDir = 1
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault()
      heldKeyDir = -1
    }
  }
  const onKeyUp = (e: KeyboardEvent) => {
    if ((e.key === 'ArrowRight' && heldKeyDir === 1) || (e.key === 'ArrowLeft' && heldKeyDir === -1)) {
      heldKeyDir = 0
    }
  }
  const onWindowBlur = () => {
    heldKeyDir = 0
  }
  window.addEventListener('keydown', onKeyDown)
  window.addEventListener('keyup', onKeyUp)
  window.addEventListener('blur', onWindowBlur)

  rafId = requestAnimationFrame(tick)

  onBeforeUnmount(() => {
    cancelAnimationFrame(rafId)
    window.removeEventListener('resize', updateViewport)
    window.removeEventListener('keydown', onKeyDown)
    window.removeEventListener('keyup', onKeyUp)
    window.removeEventListener('blur', onWindowBlur)
  })
})
</script>

<template>
  <div
    class="relative -mt-20 w-full bg-[#e7eaef] text-[#141414]"
    :style="{ height: `${Math.max(820, Math.round((WORLD_LENGTH / 15200) * 820))}vh` }"
  >
    <!-- Invisible semantic section anchors for navigation & accessibility -->
    <section
      v-for="anchor in sceneAnchors"
      :id="anchor.id"
      :key="anchor.id"
      :aria-label="anchor.label"
      class="absolute inset-x-0 h-1 pointer-events-none"
      :style="{ top: `${anchor.topPct}%` }"
    />

    <!-- Sticky 2D Game Viewport -->
    <div class="sticky top-0 h-screen w-full overflow-hidden">
      <canvas
        ref="canvasRef"
        aria-hidden="true"
        class="absolute inset-0 w-full h-full block"
      />

      <!-- Horizontal-Scrolling Minimal Game Elements (Right -> Left, Zero Overlap) -->
      <div class="absolute inset-0 pointer-events-none overflow-hidden">
        <!-- 01 START BEAT: sr-only H1 (Bouncy drone scroll-arrow & giant "ANAS" render in Canvas) -->
        <h1 class="sr-only">
          {{ themeConfig.identity.name }}
        </h1>

        <!-- Semantic sr-only headings for Pillars, Multilingual, Mindset (visual titles & eyebrows render in Canvas BG) -->
        <h2 v-for="pillar in pillarItems" :key="pillar.number" class="sr-only">
          {{ pillar.title }}
        </h2>
        <h2 class="sr-only">
          {{ themeConfig.identity.languages.join(' · ') }}
        </h2>
        <h2 class="sr-only">
          {{ themeConfig.identity.personality.join(' · ') }}
        </h2>

        <!-- Skill banners are carried by origami birds in Canvas sky -->

        <!-- 04 & 05 UNDERGROUND PROJECT LINKS (Positioned in ground strata under their related BG texts) -->
        <h2 class="sr-only">
          {{ themeForestArchive.lines.join(' ') }}
        </h2>
        <div
          v-for="anchor in bgProjectAnchors"
          :key="anchor.id"
          v-show="(anchor.startX - worldX * anchor.speed) > -320 && (anchor.startX - worldX * anchor.speed) < viewportW + 220"
          class="absolute left-0 pointer-events-auto"
          :style="{
            top: `${getGroundY(viewportH) + 26}px`,
            transform: `translate3d(${Math.round(anchor.startX - worldX * anchor.speed)}px, 0, 0)`
          }"
        >
          <NuxtLink
            :to="anchor.url"
            :target="anchor.url.startsWith('/') ? undefined : '_blank'"
            :rel="anchor.url.startsWith('/') ? undefined : 'noopener noreferrer'"
            class="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#141414] hover:bg-[#C8102E] text-white font-display font-bold text-sm sm:text-base uppercase tracking-wider transition-colors shadow-sm"
          >
            <span>{{ anchor.label }}</span>
            <ArrowRight v-if="anchor.url.startsWith('/')" class="w-4 h-4" aria-hidden="true" />
            <ExternalLink v-else class="w-4 h-4" aria-hidden="true" />
          </NuxtLink>
        </div>

        <!-- 05 PROJECT STAGE GATES (Semantic sr-only headings; BIG titles render in Canvas BG) -->
        <h3 v-for="gate in projectGates" :key="gate.id" class="sr-only">
          {{ gate.title }}
        </h3>

        <!-- 06 FINISH LINE: BIG HIRE ME LINK TO UPWORK + EMAIL / REPLAY (Stats & Huge Medal render in Canvas BG) -->
        <div
          v-if="scrollProgress > 0.96"
          class="absolute bottom-24 right-5 sm:right-14 sm:bottom-28 pointer-events-auto text-right space-y-2 sm:space-y-3"
          :style="{
            opacity: Math.min(1, (scrollProgress - 0.96) / 0.03),
            transform: `translate3d(${Math.round((1 - Math.min(1, (scrollProgress - 0.96) / 0.03)) * 90)}px, 0, 0)`
          }"
        >
          <p class="sr-only">
            Run stats: {{ distanceKm }} km, {{ formattedTime }}, {{ paceLabel }}
          </p>
          <a
            :href="themeConfig.cta.url"
            target="_blank"
            rel="noopener noreferrer"
            class="group block font-display font-black text-5xl sm:text-7xl lg:text-8xl uppercase leading-[0.88] tracking-tight text-[#C8102E] hover:text-[#141414] transition-colors"
          >
            <span class="block text-sm sm:text-base font-extrabold tracking-widest text-[#1e293b] mb-1">
              {{ themeConfig.cta.eyebrow }}
            </span>
            <span class="inline-flex items-center gap-3">
              <span>{{ themeConfig.cta.label }}</span>
              <ExternalLink class="w-8 h-8 sm:w-11 sm:h-11 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" aria-hidden="true" />
            </span>
          </a>

          <div v-if="themeConfig.cta.showReplayButton" class="flex justify-end pt-2">
            <button
              type="button"
              @click="jumpToScene('scene-start')"
              aria-label="Replay"
              title="Replay"
              class="p-3.5 rounded-full bg-white/90 hover:bg-white border border-[#141414]/15 text-[#141414] shadow-md hover:scale-110 active:scale-95 transition-transform cursor-pointer animate-bounce"
            >
              <Rewind class="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      <!-- Vertical Drag Scrollbar (Mobile Touch & Desktop Mouse) -->
      <div class="fixed right-3 sm:right-5 top-1/2 -translate-y-1/2 z-40 flex flex-col items-center pointer-events-auto select-none touch-none">
        <div
          ref="scrollTrackRef"
          role="slider"
          aria-label="Drag vertically to scroll through portfolio"
          :aria-valuenow="Math.round(scrollProgress * 100)"
          aria-valuemin="0"
          aria-valuemax="100"
          tabindex="0"
          @pointerdown.prevent="onTrackPointerDown"
          @pointermove="onTrackPointerMove"
          @pointerup="onTrackPointerUp"
          @pointercancel="onTrackPointerUp"
          class="relative w-2 h-48 sm:h-64 rounded-full bg-white/80 backdrop-blur-md border border-[#141414]/15 shadow-inner cursor-pointer touch-none"
        >
          <div
            class="absolute top-0 left-0 w-full rounded-full bg-[#C8102E]/45 pointer-events-none"
            :style="{ height: `${Math.min(100, Math.max(0, scrollProgress * 100))}%` }"
          ></div>
          <div
            class="absolute left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-[#C8102E] text-white shadow-lg border-2 border-white flex flex-col items-center justify-center gap-0.5 cursor-grab active:cursor-grabbing active:scale-110 transition-transform pointer-events-none"
            :style="{ top: `calc(${Math.min(100, Math.max(0, scrollProgress * 100))}% - 16px)` }"
          >
            <span class="w-3.5 h-0.5 rounded-full bg-white/95"></span>
            <span class="w-3.5 h-0.5 rounded-full bg-white/95"></span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

