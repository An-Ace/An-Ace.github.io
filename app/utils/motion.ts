/**
 * Shared motion presets for the content pages (about, career, projects, contact).
 * The home page (canvas world) and the header deliberately do not use these.
 *
 * Reduced motion: the default layout wraps pages in <MotionConfig reduced-motion="user">,
 * so transform animations are skipped (opacity still fades) when the OS asks for it.
 */
import type { Transition, Variants } from 'motion-v'

/** Soft spring for things entering the screen. */
export const SPRING_SOFT: Transition = { type: 'spring', stiffness: 170, damping: 22, mass: 1 }

/** Snappier spring for hover / press feedback. */
export const SPRING_SNAPPY: Transition = { type: 'spring', stiffness: 420, damping: 26, mass: 0.8 }

/** Bouncy spring for small elements that "pop" (dots, badges, icons). */
export const SPRING_POP: Transition = { type: 'spring', stiffness: 520, damping: 18, mass: 0.7 }

/** Opacity is tweened, never sprung, so it can't overshoot past 1. */
const FADE: Transition = { duration: 0.45, ease: 'easeOut' }

/** Start a reveal once ~15% of the element is visible, and only the first time. */
export const IN_VIEW = { once: true, amount: 0.15 } as const

/**
 * Container: staggers the variants of its children. It also fades in quickly itself,
 * so a container with its own background (stats grid, FAQ card) never shows up empty.
 */
export const staggerGroup = (stagger = 0.07, delay = 0.05): Variants => ({
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { opacity: { duration: 0.3, ease: 'easeOut' }, staggerChildren: stagger, delayChildren: delay }
  }
})

/** Default child: fades in while rising on a spring. */
export const riseItem: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { ...SPRING_SOFT, opacity: FADE } }
}

/** Small chips / tags: fade + scale up with a little bounce. */
export const popItem: Variants = {
  hidden: { opacity: 0, scale: 0.85 },
  visible: { opacity: 1, scale: 1, transition: { ...SPRING_POP, opacity: FADE } }
}

/** Slides in from the left (timeline entries). */
export const slideItem: Variants = {
  hidden: { opacity: 0, x: -28 },
  visible: { opacity: 1, x: 0, transition: { ...SPRING_SOFT, opacity: FADE } }
}

/** Hover lift for cards. */
export const HOVER_LIFT = { y: -6, transition: SPRING_SNAPPY }

/** Press feedback for buttons and clickable cards. */
export const PRESS = { scale: 0.96, transition: SPRING_SNAPPY }
