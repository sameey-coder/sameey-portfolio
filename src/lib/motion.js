/**
 * Shared motion presets for Framer Motion.
 * Keep motion language consistent across the portfolio.
 */

export const easeOutExpo = [0.16, 1, 0.3, 1]

export const fadeIn = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  exit: { opacity: 0 },
  transition: { duration: 0.6, ease: easeOutExpo },
}

export const fadeUp = {
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: 16 },
  transition: { duration: 0.8, ease: easeOutExpo },
}

export const stagger = (staggerChildren = 0.08, delayChildren = 0.1) => ({
  animate: {
    transition: { staggerChildren, delayChildren },
  },
})
