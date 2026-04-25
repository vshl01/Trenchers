# TrenchersAI — Implementation Notes

A Solana trading terminal landing page built with **Vite + React 19 + TypeScript**, featuring a live WebGL background, scroll-pinned storytelling, glassmorphism, and Apple-style cursor/motion.

This README is a field guide: if you're trying to build something similar by hand, these are the ideas, files, and code excerpts that matter most.

---

## Folder structure

```
v2/
├── index.html                 # Shell. Preloads General Sans (Fontshare), sets
│                              #  <meta theme-color>, viewport, OG tags.
├── vite.config.ts             # Vite config. Adds Tailwind v4 plugin,
│                              #  `@` → src/ alias, manual chunks for
│                              #  three/gsap/framer.
├── tsconfig.app.json          # TS config. Declares the `@/*` → ./src/*
│                              #  path alias for absolute imports.
├── public/
│   └── fonts/                 # Self-hosted fallbacks (optional).
└── src/
    ├── main.tsx               # React root. Wraps <App> in <HelmetProvider>.
    ├── App.tsx                # Page composition. Lazy-loads SceneCanvas via
    │                          #  React.lazy + useIdleMount (runs AFTER LCP).
    ├── globals.css            # Tailwind v4 theme tokens (colors, fonts,
    │                          #  shadows), .glass / .glass-edge recipes,
    │                          #  marquee keyframes, reduced-motion rules.
    ├── vite-env.d.ts          # Declares `*.vert?raw` / `*.frag?raw`
    │                          #  modules so shaders import as strings.
    │
    ├── shaders/               # ——— The GLSL lives here ———
    │   ├── mesh.vert          # Fullscreen plane vertex shader.
    │   ├── mesh.frag          # Mesh gradient — 3D simplex noise blobs
    │   │                      #  blended in Oklab, gamma + saturation
    │   │                      #  boost, radial vignette, mouse warm-spot.
    │   ├── particles.vert     # Particle drift + cursor repel + shockwave.
    │   ├── particles.frag     # Soft disc with mouse-proximity color mix.
    │   └── noise.frag         # Film grain + vignette overlay.
    │
    ├── lib/                   # ——— Non-visual infrastructure ———
    │   ├── utils.ts           # cn() (tailwind-merge), formatters, lerp.
    │   ├── motion.ts          # Framer variants + easings. The magic
    │   │                      #  cubic-bezier(0.16, 1, 0.3, 1) lives here.
    │   ├── gsap.ts            # Single site that registers ScrollTrigger
    │   │                      #  + Observer. Import gsap from THIS file
    │   │                      #  everywhere else — prevents double-register
    │   │                      #  under React StrictMode / Vite HMR.
    │   ├── scroll.ts          # Re-exports ScrollTrigger + shared
    │   │                      #  matchMedia queries (desktop vs. touch).
    │   ├── lenis.ts           # Boots Lenis smooth-scroll and wires it to
    │   │                      #  ScrollTrigger.update. Skips on touch +
    │   │                      #  prefers-reduced-motion.
    │   ├── content.ts         # Copy bank. All strings live here.
    │   ├── fakeFeed.ts        # Deterministic pseudo-random trade / token /
    │   │                      #  sparkline generators (for the live feel).
    │   └── hooks/
    │       ├── useMouse.ts         # Raw mouse motion values (framer).
    │       ├── useInViewReveal.ts  # IntersectionObserver wrapper.
    │       ├── useReducedMotion.ts # prefers-reduced-motion media query.
    │       └── useIdleMount.ts     # Flip a bool AFTER first paint + idle.
    │
    ├── components/
    │   ├── bg/                # ——— The WebGL stack ———
    │   │   ├── SceneCanvas.tsx     # Single R3F <Canvas> at z-0,
    │   │   │                       #  pointer-events: none. Houses all
    │   │   │                       #  scenes; scene router swaps what's
    │   │   │                       #  foregrounded without creating a
    │   │   │                       #  second GL context.
    │   │   ├── MeshGradient.tsx    # Mounts the mesh.vert/frag shaders
    │   │   │                       #  on a fullscreen plane, feeds uniforms.
    │   │   ├── ParticleField.tsx   # BufferGeometry with 1.4k points,
    │   │   │                       #  runs particles.vert/frag, schedules
    │   │   │                       #  periodic shockwaves.
    │   │   ├── NoiseVignette.tsx   # Overlay plane with noise.frag.
    │   │   ├── WhaleScene.tsx      # 3D graph of node meshes + lineSegments;
    │   │   │                       #  opacity-fades in when active.
    │   │   ├── useMouseSpring.ts   # Shared ref holding mouse in 0..1
    │   │   │                       #  space, Y flipped (GLSL convention).
    │   │   └── useSceneRouter.ts   # Tiny pub/sub store — ScrollTrigger
    │   │                           #  calls setActiveScene('whale', p);
    │   │                           #  SceneCanvas re-renders.
    │   │
    │   ├── ui/                # ——— Reusable primitives ———
    │   │   ├── GlassCard.tsx       # Apple-grade glass. Tracks mouse
    │   │   │                       #  position → CSS vars → radial
    │   │   │                       #  gradient behind the card.
    │   │   ├── MagneticButton.tsx  # Framer Motion spring that pulls
    │   │   │                       #  the button toward the cursor.
    │   │   ├── GradientBorder.tsx  # 1px hairline gradient via
    │   │   │                       #  mask-composite trick.
    │   │   ├── NumberTicker.tsx    # Counts 0 → value on in-view.
    │   │   ├── TokenRow.tsx        # Fake live token row with sparkline.
    │   │   └── Cursor.tsx          # 12px violet dot + 36px lagging ring
    │   │                           #  that morphs on hoverable elements.
    │   │
    │   ├── nav/
    │   │   ├── FloatingNav.tsx     # Glass pill, hide-on-scroll-down.
    │   │   └── MobileMenu.tsx      # Full-screen glass menu + stagger.
    │   │
    │   ├── hero/
    │   │   ├── Hero.tsx            # Section composition.
    │   │   ├── HeadlineReveal.tsx  # Masked per-character reveal.
    │   │   ├── LiveStatsPill.tsx   # Ticking numbers in a glass pill.
    │   │   ├── TerminalMock.tsx    # The floating terminal with cursor-
    │   │   │                       #  driven 3D tilt + rotating toast.
    │   │   └── ChainsMarquee.tsx   # Infinite CSS marquee with edge-fade.
    │   │
    │   └── sections/
    │       ├── EdgeStats.tsx       # 3 tilt cards + number tickers.
    │       ├── AnatomyOfSnipe.tsx  # GSAP-pinned scroll-scrubbed stage 1.
    │       ├── ArsenalBento.tsx    # 6 bento cards with mouse-reactive
    │       │                       #  radial gradients.
    │       ├── WhaleNetwork.tsx    # GSAP-pinned stage 2; drives the
    │       │                       #  scene router so the canvas swaps
    │       │                       #  to the whale graph.
    │       ├── TickerTape.tsx      # CSS marquee with scanlines.
    │       ├── HowItWorks.tsx      # Horizontal-in-vertical-pin on
    │       │                       #  desktop; stacks on tablet/mobile
    │       │                       #  via ScrollTrigger.matchMedia.
    │       ├── Comparison.tsx      # Comparison table, our column glows.
    │       ├── FinalCTA.tsx        # Centered CTA + horizon glow as a
    │       │                       #  background element.
    │       └── Footer.tsx          # Hairline divider + mono socials.
```

---

## The ideas you need before touching any code

1. **Canvas is the spine, not an effect.** One full-viewport WebGL canvas at `z-0` sits behind everything. Content at `z-10` with `pointer-events: none` on the canvas so clicks pass through. The canvas is the visual heartbeat; the DOM is the product.
2. **Scroll is the narrator.** Any story beat (Anatomy of a Snipe, Whale Network) pins a section and maps scroll progress to a GSAP timeline. Ambient loops are only allowed for backgrounds and tickers — never hero content.
3. **Glass is rare and specific.** Used on floating UI (nav pill, bento cards, toasts, ⌘K overlay). Never on whole sections.
4. **One GL context, many scenes.** Do NOT mount a second `<Canvas>`. Reuse the same canvas and swap scenes via a pub/sub router. Saves ~40MB GPU memory on mid-range mobile and avoids Safari context disposal glitches.
5. **Performance is the design.** Lazy-mount the canvas *after* first paint. Keep first-load JS ≤ 180 kB gzip (excluding three.js, which is lazy).

---

## Key pieces of code

### 1. Lazy-mount the WebGL canvas AFTER first paint

If the canvas blocks your LCP, the page feels dead until it shows up. Fix: don't mount it until first paint + idle.

**[src/lib/hooks/useIdleMount.ts](src/lib/hooks/useIdleMount.ts)** — flips `ready` to `true` only after first paint + `requestIdleCallback`:

```ts
export function useIdleMount(delayMs = 200) {
  const [ready, setReady] = useState(false)
  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      const ric = (window as any).requestIdleCallback
      if (ric) ric(() => setReady(true), { timeout: 800 })
      else setReady(true)
    }, delayMs)
    return () => clearTimeout(timeoutId)
  }, [delayMs])
  return ready
}
```

**[src/App.tsx](src/App.tsx)** — wraps the lazy-loaded canvas in a static radial fallback until ready:

```tsx
const SceneCanvas = lazy(() => import('@/components/bg/SceneCanvas'))

function BackgroundSlot() {
  const ready = useIdleMount(300)
  if (!ready) return <div /* static gradient fallback */ />
  return <Suspense fallback={null}><SceneCanvas /></Suspense>
}
```

**Why it matters:** you pay the 235 kB three.js chunk only after the user can see something. LCP stays under 2s.

---

### 2. The mesh-gradient shader (Layer A)

This is the living aurora behind everything. Three blob fields from 3D Simplex noise, blended in **Oklab** (perceptual color space — straight RGB lerps look muddy), cheap gamma + saturation finish.

**[src/shaders/mesh.frag](src/shaders/mesh.frag)** — core idea:

```glsl
// 3 blob fields
float n1 = snoise(vec3(p * 1.2 + mp * 0.12, t + 0.0));
float n2 = snoise(vec3(p * 0.9 - mp * 0.08 + vec2(1.7, -0.3), t * 0.7 + 10.0));
float n3 = snoise(vec3(p * 1.4 + mp * 0.05 + vec2(-2.1, 1.1), t * 0.6 + 20.0));

// Perceptual blend in Oklab — this is the move that makes it look expensive
vec3 col = VOID;
col = mixOklab(col, VIOLET, f1 * 0.85);
col = mixOklab(col, CYAN,   f2 * (0.55 + uScroll * 0.35));
col = mixOklab(col, MINT,   f3 * (0.25 + uScroll * 0.55));

// Luma-preserving saturation boost
float luma = dot(col, vec3(0.2126, 0.7152, 0.0722));
col = mix(vec3(luma), col, 1.06);

// Radial vignette
col = mix(VOID, col, smoothstep(1.35, 0.2, length(p)));
```

**Uniforms you must drive:** `uTime` (delta-accumulated), `uMouse` (0..1, Y flipped), `uScroll` (page progress), `uOpacity` (fade when alt scene active), `uRes`, `uReduced`.

**Why Oklab?** RGB gradients between violet/cyan/mint produce ugly gray middles. Oklab's perceptual linearity gives smooth, "wet" transitions. Ashima simplex noise gives organic, non-repeating motion.

---

### 3. The particle field + cursor repel + shockwaves

1.4k GPU-instanced points, each with a stable random offset + seed. Vertex shader does all the work — drift, cursor repel, shockwave — so CPU cost is near zero.

**[src/shaders/particles.vert](src/shaders/particles.vert)** — the key section:

```glsl
// Cursor gentle repel
vec2 toMouse = pos.xy - uMouse;
float d = length(toMouse);
float rep = smoothstep(0.9, 0.0, d) * 0.18;
pos.xy += normalize(toMouse + 0.0001) * rep;

// Periodic shockwave (synced from JS timer)
float dShock = distance(pos.xy, uShockOrigin);
float wave = sin(dShock * 6.0 - uTime * 3.0) * exp(-dShock * 1.2);
pos.xy += normalize(pos.xy - uShockOrigin + 0.0001) * wave * uShock * 0.1;

// Size + brightness boost near cursor
float mouseBoost = smoothstep(0.5, 0.0, d) * 1.4;
gl_PointSize = (0.6 + mouseBoost) * depthScale * (0.8 + 0.4 * aSeed);
```

**[src/components/bg/ParticleField.tsx](src/components/bg/ParticleField.tsx)** — JS schedules the shockwave every 7-11s:

```ts
const now = performance.now()
if (now >= shockRef.current.nextAt) {
  shockRef.current.origin.set(/* random edge position */)
  shockRef.current.strength = 1
  shockRef.current.nextAt = now + 7000 + Math.random() * 4000
}
shockRef.current.strength *= 0.955  // decay each frame
```

**Trick:** `BufferGeometry` with an `aOffset` attribute (stable per-particle) + an `aSeed` attribute (for per-particle randomness). Update only uniforms per frame — never touch the attributes.

---

### 4. Single canvas, multiple scenes — the scene router

Don't mount two `<Canvas>` elements. One GL context; a tiny pub/sub store toggles what's foregrounded.

**[src/components/bg/useSceneRouter.ts](src/components/bg/useSceneRouter.ts)**:

```ts
const listeners = new Set<(scene, progress) => void>()
let currentScene = 'ambient', currentProgress = 0

export function setActiveScene(s, progress = 0) {
  currentScene = s; currentProgress = progress
  listeners.forEach((fn) => fn(s, progress))
}

export function useActiveScene() {
  const [state, setState] = useState({ scene: currentScene, progress: currentProgress })
  useEffect(() => {
    const h = (scene, progress) => setState({ scene, progress })
    listeners.add(h); return () => { listeners.delete(h) }
  }, [])
  return state
}
```

**[src/components/sections/WhaleNetwork.tsx](src/components/sections/WhaleNetwork.tsx)** — a GSAP pin drives it:

```ts
ScrollTrigger.create({
  trigger: root,
  start: 'top top', end: '+=180%',
  pin: true, scrub: 1,
  onEnter:  () => setActiveScene('whale', 0),
  onLeave:  () => setActiveScene('ambient', 0),
  onUpdate: (self) => setActiveScene('whale', self.progress),
})
```

**[src/components/bg/SceneCanvas.tsx](src/components/bg/SceneCanvas.tsx)** — the mesh fades to 0.3 opacity while whale graph becomes visible, all in one canvas:

```tsx
const { scene, progress } = useActiveScene()
meshOpacityRef.current = scene === 'whale' ? 0.3 : 1
whaleProgressRef.current = progress
```

---

### 5. Scroll-pinned GSAP timelines (the Apple-grade story)

Always use `useGSAP` from `@gsap/react` — it handles cleanup under React StrictMode + Vite HMR. Always register plugins ONCE in a single file ([src/lib/gsap.ts](src/lib/gsap.ts)).

**[src/components/sections/AnatomyOfSnipe.tsx](src/components/sections/AnatomyOfSnipe.tsx)** — a scrubbed timeline pinned for 2.5× viewport height:

```ts
useGSAP(() => {
  ScrollTrigger.matchMedia({
    '(min-width: 1280px) and (hover: hover)': () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: root,
          start: 'top top',
          end: '+=250%',
          pin: true,
          scrub: 1,
        },
      })
      // Each stage fades in at a specific timeline position
      tl.to(stage1, { opacity: 1 }, 0)
      tl.to(safetyChecks, { opacity: 1, stagger: 0.04 }, 1)
      tl.to('[data-chart-line]', { strokeDashoffset: 0, duration: 1.2 }, 2.2)
      tl.fromTo('[data-position-card]', { x: 80, opacity: 0 }, { x: 0, opacity: 1 }, 2.6)
    },
    '(max-width: 1279px), (hover: none)': () => {
      // No pin on touch — plain in-view reveals
    },
  })
}, { scope: wrap })
```

**Rules:**
- Every pin uses `scrub: 1` — never unscrubbed pins for storytelling.
- Use `ScrollTrigger.matchMedia` to disable pins on tablet/touch (the horizontal-in-vertical-pin trap).
- Draw SVG lines via `strokeDashoffset: 0 ← 1` with `pathLength={1}`.

---

### 6. Glassmorphism — the Apple recipe

**[src/globals.css](src/globals.css)** — the exact values that make it not look like 2021 Dribbble:

```css
.glass {
  background: linear-gradient(180deg, rgba(255,255,255,0.06), rgba(255,255,255,0.02));
  backdrop-filter: blur(24px) saturate(180%);
  border: 1px solid rgba(255,255,255,0.08);
  box-shadow:
    0 1px 0 rgba(255,255,255,0.06) inset,   /* top hairline highlight */
    0 8px 40px rgba(0,0,0,0.45),            /* ambient shadow */
    0 0 0 1px rgba(124,92,255,0.08);        /* violet bleed */
  border-radius: 20px;
}

/* 1px hairline gradient border via mask-composite */
.glass-edge::before {
  content: ''; position: absolute; inset: 0;
  border-radius: inherit; padding: 1px;
  background: linear-gradient(135deg,
    rgba(124,92,255,0.6), rgba(34,211,238,0.3), rgba(255,255,255,0.05));
  -webkit-mask:
    linear-gradient(#000 0 0) content-box,
    linear-gradient(#000 0 0);
  -webkit-mask-composite: xor;
          mask-composite: exclude;
  pointer-events: none;
}
```

**Critical details most people miss:**
- `saturate(180%)` on the backdrop-filter — the real magic, pulls color from what's behind.
- The three-part `box-shadow` (inner highlight + ambient shadow + violet tint) is what makes it feel physical.
- The hairline border is a `mask-composite: exclude` trick, NOT a `border-image`. Crisper, works at any corner radius.

**Use glass sparingly.** Only on floating UI. Never on full sections — it kills the compositor.

---

### 7. Hover interactions

#### 7a. Mouse-reactive radial gradient on cards

**[src/components/ui/GlassCard.tsx](src/components/ui/GlassCard.tsx)** — track mouse, write CSS vars, let CSS do the render:

```tsx
const handleMove = (e) => {
  const rect = el.getBoundingClientRect()
  const mx = ((e.clientX - rect.left) / rect.width) * 100
  const my = ((e.clientY - rect.top) / rect.height) * 100
  el.style.setProperty('--mx', `${mx}%`)
  el.style.setProperty('--my', `${my}%`)
  // Optional 3D tilt
  if (tilt) {
    const rx = ((my - 50) / 50) * -3
    const ry = ((mx - 50) / 50) * 3
    el.style.setProperty('transform',
      `perspective(1200px) rotateX(${rx}deg) rotateY(${ry}deg)`)
  }
}
```

```css
.mx-card::after {
  content: ''; position: absolute; inset: 0;
  border-radius: inherit;
  background: radial-gradient(600px circle at var(--mx,50%) var(--my,50%),
    rgba(124,92,255,0.18), transparent 40%);
  opacity: 0;
  transition: opacity 300ms cubic-bezier(0.16,1,0.3,1);
  z-index: -1;
}
.mx-card:hover::after { opacity: 1; }
```

**Why CSS vars > React state:** you're writing to the DOM 60×/sec. React re-renders cost orders of magnitude more than a raw `style.setProperty`.

#### 7b. Magnetic button

**[src/components/ui/MagneticButton.tsx](src/components/ui/MagneticButton.tsx)** — framer-motion spring pulls the button toward the cursor:

```tsx
const mx = useMotionValue(0), my = useMotionValue(0)
const sx = useSpring(mx, { stiffness: 180, damping: 22, mass: 0.8 })
const sy = useSpring(my, { stiffness: 180, damping: 22, mass: 0.8 })

const onMove = (e) => {
  const rect = button.getBoundingClientRect()
  const cx = rect.left + rect.width / 2
  const cy = rect.top + rect.height / 2
  mx.set((e.clientX - cx) * 0.35)  // 35% of cursor offset
  my.set((e.clientY - cy) * 0.35)
}

<motion.button style={{ x: sx, y: sy }} ... />
```

**Spring values that feel right:** stiffness 180 / damping 22 / mass 0.8. The `0.35` multiplier is the "magnetic pull" — above 0.5 feels aggressive, below 0.2 is imperceptible.

#### 7c. Custom cursor

**[src/components/ui/Cursor.tsx](src/components/ui/Cursor.tsx)** — two layers: a fast dot and a lagging ring that morphs on hoverable elements.

```tsx
const dotX = useSpring(x, { stiffness: 1200, damping: 60 })   // fast
const ringX = useSpring(x, { stiffness: 200, damping: 26 })   // lagging

const onOver = (e) => {
  const el = e.target.closest('a, button, [data-cursor]')
  setHovering(el?.dataset.cursor === 'card' ? 'card' : el ? 'link' : null)
  setLabel(el?.dataset.cursorLabel ?? null)
}
// ring scales 1.6× on link, 2.2× on cards
```

**Detail:** hide the default cursor with `cursor: none` inside `@media (hover: hover) and (pointer: fine)` — never on touch.

#### 7d. Terminal cursor-driven 3D wobble

**[src/components/hero/TerminalMock.tsx](src/components/hero/TerminalMock.tsx)** — subtle perspective tilt follows the cursor across the whole viewport:

```tsx
const mx = useMotionValue(0), my = useMotionValue(0)
const sx = useSpring(mx, { stiffness: 80, damping: 20 })
const sy = useSpring(my, { stiffness: 80, damping: 20 })
const rotY = useTransform(sx, [-1, 1], [4, -4])  // degrees
const rotX = useTransform(sy, [-1, 1], [-3, 3])

<motion.div
  style={{ perspective: 1800 }}
>
  <motion.div style={{ rotateX: rotX, rotateY: rotY }}>
    {/* terminal UI */}
  </motion.div>
</motion.div>
```

**Rule:** keep the range small (±3–4°). Anything more feels like a novelty toy, not a product.

---

### 7e. Why the background still reacts when your cursor is over a card

This is a detail most people get wrong. The canvas sits at `z-0` with `pointer-events: none`, and glass cards at `z-10` sit on top. But the particles and mesh gradient still react to the cursor even when you're hovering a card — including dragging across it, interacting with buttons, etc.

**How:** mouse position is tracked at the **window level**, not the canvas element.

**[src/components/bg/useMouseSpring.ts](src/components/bg/useMouseSpring.ts)**:

```ts
export function useMouseSpring() {
  const ref = useRef({ x: 0.5, y: 0.5 })
  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      ref.current.x = e.clientX / window.innerWidth
      ref.current.y = 1 - e.clientY / window.innerHeight   // Y flipped for GLSL
    }
    window.addEventListener('mousemove', onMove, { passive: true })
    return () => window.removeEventListener('mousemove', onMove)
  }, [])
  return ref
}
```

Two behaviors to understand:

1. **`window.addEventListener('mousemove', ...)`** — fires for every pixel the cursor moves across the viewport, regardless of whether it's over a card, a button, empty space, or the canvas itself. You get continuous coverage with a single listener.
2. **`pointer-events: none` on the canvas** — the canvas never "catches" clicks/hovers, so buttons and cards still work normally. Events bubble through as if the canvas weren't there.

Combined: the DOM handles clicks, the window handles motion tracking, the canvas just reads the shared position ref inside `useFrame` and updates shader uniforms. That's why the aurora "follows you" everywhere, even across cards.

**Why not listen on the canvas element directly?** You'd lose position updates the moment the cursor enters any child DOM element in front of it. The window-level listener avoids that trap entirely.

**What this also buys you:** zero event-handler duplication. One listener feeds the mesh-gradient shader, the particle shader, the custom cursor, and anything else that wants mouse position.

---

### 8. Smooth scroll that plays nice with GSAP

**[src/lib/lenis.ts](src/lib/lenis.ts)** — Lenis on desktop only, wired to ScrollTrigger:

```ts
const lenis = new Lenis({ lerp: 0.1, duration: 1.2, smoothWheel: true })
lenis.on('scroll', ScrollTrigger.update)           // <-- the critical line
const raf = (time) => { lenis.raf(time); requestAnimationFrame(raf) }
requestAnimationFrame(raf)
```

**The gotcha:** if you don't call `lenis.on('scroll', ScrollTrigger.update)`, pinned sections will feel sticky/juddery. Both libraries must read the same clock.

**When to skip Lenis:** on `(hover: none) or (pointer: coarse)` (native iOS scroll is better), and always on `prefers-reduced-motion: reduce`.

---

### 9. Masked character reveal on the hero

**[src/components/hero/HeadlineReveal.tsx](src/components/hero/HeadlineReveal.tsx)** — per-character reveal from below a clip mask.

```tsx
// Each character lives in an .char-mask wrapper with overflow: hidden
{text.split('').map((ch, i) => (
  <span className="char-mask"><motion.span
    variants={{ hidden: { y: '110%' }, visible: { y: '0%' } }}
    transition={{ delay: i * 0.018, ease: [0.16, 1, 0.3, 1] }}
  >{ch}</motion.span></span>
))}
```

**The trick:** the `.char-mask` is `display: inline-block; overflow: hidden`. The inner `<span>` starts at `y: 110%` (fully below the mask) and springs to `y: 0`. No typography clip-paths, no masking SVGs — just overflow.

---

### 10. Number ticker

**[src/components/ui/NumberTicker.tsx](src/components/ui/NumberTicker.tsx)** — on in-view, RAF up from 0 to target with `easeOutQuart`:

```ts
const step = (now) => {
  if (startRef.current == null) startRef.current = now
  const t = Math.min((now - startRef.current) / duration, 1)
  const eased = 1 - Math.pow(1 - t, 4)
  setDisplay(from + (to - from) * eased)
  if (t < 1) rafRef.current = requestAnimationFrame(step)
}
```

**Rule:** never fade a number in — it must count. That's a motion principle, not a preference.

---

## Performance rules that aren't optional

1. **`pointer-events: none` on the canvas** — clicks pass through to DOM. Never `z-index: -1` (that'll render *behind* the body background-color).
2. **Cap DPR at 1.5 on desktop, 1.0 on touch.** Above that you're burning pixels for no visible gain.
3. **`frameloop="demand"` when `prefers-reduced-motion`** — shader freezes, saves 100% GPU.
4. **Shaders run at `depthTest: false, depthWrite: false, transparent: true`** for full-screen background planes. No depth buffer needed.
5. **Read scroll from `window.scrollY` directly** inside `useFrame` — do NOT read React state. State updates would re-render, killing 60fps.
6. **CSS vars over React state for hover.** `style.setProperty('--mx', '52%')` is microseconds; setState is milliseconds.
7. **`content-visibility: auto`** on below-the-fold sections to skip rendering until scrolled near.
8. **All scroll listeners `{ passive: true }`.**
9. **Register GSAP plugins once**, in one file. React StrictMode + HMR will double-register otherwise.
10. **No second `<Canvas>`.** One GL context. Scene-route inside it.

---

## Running it

```
npm install
npm run dev          # http://localhost:5173
npm run build        # type-check + vite build
npm run preview      # preview the production build
```

Main deps: `react@19`, `three`, `@react-three/fiber`, `@react-three/drei`, `framer-motion`, `gsap`, `@gsap/react`, `lenis`, `tailwindcss@4`, `@fontsource-variable/inter`, `@fontsource-variable/jetbrains-mono`, `react-helmet-async`, `lucide-react`.
