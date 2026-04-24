import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Observer } from 'gsap/Observer'

// Single registration site — never register plugins in component files
// (prevents double-registration under React 19 StrictMode + Vite HMR).
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger, Observer)
}

export { gsap, ScrollTrigger, Observer }
