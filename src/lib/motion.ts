import type { Variants, Transition } from 'framer-motion'

export const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const
export const EASE_IN_OUT_QUART = [0.76, 0, 0.24, 1] as const

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 32, filter: 'blur(12px)' },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: 0.8, ease: EASE_OUT_EXPO },
  },
}

export const fadeUpStagger = (i = 0): Variants => ({
  hidden: { opacity: 0, y: 32, filter: 'blur(12px)' },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: 0.8, delay: i * 0.06, ease: EASE_OUT_EXPO },
  },
})

export const charReveal: Variants = {
  hidden: { y: '110%', opacity: 0, filter: 'blur(8px)' },
  visible: (i: number = 0) => ({
    y: '0%',
    opacity: 1,
    filter: 'blur(0px)',
    transition: { duration: 0.7, delay: i * 0.02, ease: EASE_OUT_EXPO },
  }),
}

export const springy: Transition = {
  type: 'spring',
  stiffness: 180,
  damping: 22,
  mass: 1,
}

export const cursorSpring: Transition = {
  type: 'spring',
  stiffness: 520,
  damping: 38,
  mass: 0.6,
}

export const ringSpring: Transition = {
  type: 'spring',
  stiffness: 200,
  damping: 26,
  mass: 1,
}
