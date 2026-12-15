import Lenis from 'lenis'
import 'lenis/dist/lenis.css'

/**
 * Smooth (inertia) wheel scrolling on the content pages.
 *
 * Off on the home page: its canvas world is driven by the native scroll position and
 * by per-frame window.scrollBy from the arrow keys, which Lenis would fight.
 * Off when the OS asks for reduced motion. Touch scrolling stays native (Lenis default).
 */
export default defineNuxtPlugin(() => {
  const router = useRouter()
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
  const isHome = (path: string) => path === '/' || path === ''

  let lenis: Lenis | null = null

  const enable = () => {
    if (lenis || reducedMotion.matches) return
    lenis = new Lenis({ autoRaf: true, anchors: true, lerp: 0.1, wheelMultiplier: 1 })
  }
  const disable = () => {
    lenis?.destroy()
    lenis = null
  }
  const sync = (path: string) => (isHome(path) ? disable() : enable())

  // Stop any glide in progress before the route changes, and turn Lenis off before
  // the home page mounts; turn it on once a content page is the current route.
  router.beforeEach((to) => {
    lenis?.reset()
    if (isHome(to.path)) disable()
  })
  router.afterEach((to) => sync(to.path))

  reducedMotion.addEventListener('change', () => {
    disable()
    sync(router.currentRoute.value.path)
  })

  sync(router.currentRoute.value.path)
})
