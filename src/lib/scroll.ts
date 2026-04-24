import { ScrollTrigger } from './gsap'

export { ScrollTrigger }

/** Call once on app mount (after Lenis is initialized). */
export function refreshScroll() {
  ScrollTrigger.refresh()
}

/** Shared matchMedia queries — single source of truth. */
export const mm = {
  desktop: '(min-width: 1280px) and (hover: hover) and (pointer: fine)',
  tabletOrMobile: '(max-width: 1279px), (hover: none)',
  reducedMotion: '(prefers-reduced-motion: reduce)',
}
