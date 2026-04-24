import Lenis from 'lenis'
import { ScrollTrigger } from './gsap'

let lenisInstance: Lenis | null = null

export function initLenis() {
  if (typeof window === 'undefined') return null
  if (lenisInstance) return lenisInstance

  // Mobile: skip Lenis — native scroll is better on iOS
  const isTouch = window.matchMedia('(hover: none), (pointer: coarse)').matches
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (isTouch || reduced) return null

  const lenis = new Lenis({
    duration: 1.2,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // easeOutExpo-ish
    lerp: 0.1,
    smoothWheel: true,
    wheelMultiplier: 1,
    touchMultiplier: 1.5,
  })

  lenis.on('scroll', ScrollTrigger.update)

  const raf = (time: number) => {
    lenis.raf(time)
    requestAnimationFrame(raf)
  }
  requestAnimationFrame(raf)

  lenisInstance = lenis
  return lenis
}

export function getLenis() {
  return lenisInstance
}

export function scrollTo(target: string | number | HTMLElement, opts?: { offset?: number; duration?: number }) {
  if (lenisInstance) {
    lenisInstance.scrollTo(target, opts)
  } else if (typeof target === 'string') {
    const el = document.querySelector(target)
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  } else if (typeof target === 'number') {
    window.scrollTo({ top: target, behavior: 'smooth' })
  }
}
