import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap, ScrollTrigger } from '@/lib/gsap'
import { mm } from '@/lib/scroll'
import { content } from '@/lib/content'
import { safetyFilters } from '@/lib/fakeFeed'
import { Check, Radio, Zap, TrendingUp } from 'lucide-react'

const STAGES = content.anatomy.stages

export function AnatomyOfSnipe() {
  const wrap = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const root = wrap.current
      if (!root) return

      ScrollTrigger.matchMedia({
        [mm.desktop]: () => {
          const timeline = gsap.timeline({
            scrollTrigger: {
              trigger: root,
              start: 'top top',
              end: '+=250%',
              pin: true,
              scrub: 1,
              anticipatePin: 1,
            },
          })

          // Stage progress -> fades, checkpoints, terminal reveals
          const stageEls = gsap.utils.toArray<HTMLElement>('[data-stage]', root)
          stageEls.forEach((el, i) => {
            timeline.to(
              el,
              {
                opacity: 1,
                y: 0,
                filter: 'blur(0px)',
                duration: 1,
                ease: 'power3.out',
              },
              i,
            )
            if (i < stageEls.length - 1) {
              timeline.to(
                el,
                {
                  opacity: 0.2,
                  y: -20,
                  filter: 'blur(4px)',
                  duration: 1,
                },
                i + 0.8,
              )
            }
          })

          // Safety checkmarks stream in
          const checks = gsap.utils.toArray<HTMLElement>('[data-check]', root)
          timeline.to(
            checks,
            {
              opacity: 1,
              y: 0,
              stagger: 0.04,
              duration: 0.6,
            },
            1,
          )

          // Chart line draws
          timeline.to(
            '[data-chart-line]',
            {
              strokeDashoffset: 0,
              duration: 1.2,
              ease: 'power2.inOut',
            },
            2.2,
          )

          // Position card flies in
          timeline.fromTo(
            '[data-position-card]',
            { x: 80, y: 40, opacity: 0, rotate: -6, scale: 0.9 },
            { x: 0, y: 0, opacity: 1, rotate: 0, scale: 1, duration: 1.2, ease: 'power3.out' },
            2.6,
          )
        },
        [mm.tabletOrMobile]: () => {
          // Mobile/tablet: no pin. Reveal stages via simple in-view fades.
          gsap.utils.toArray<HTMLElement>('[data-stage]', root).forEach((el) => {
            gsap.fromTo(
              el,
              { opacity: 0, y: 24, filter: 'blur(8px)' },
              {
                opacity: 1,
                y: 0,
                filter: 'blur(0px)',
                duration: 0.8,
                ease: 'power3.out',
                scrollTrigger: { trigger: el, start: 'top 80%' },
              },
            )
          })
        },
      })
    },
    { scope: wrap },
  )

  return (
    <section ref={wrap} className="relative">
      <div className="min-h-[100svh] lg:h-[100svh] flex items-center py-24 lg:py-0">
        <div className="max-w-[1280px] mx-auto px-6 md:px-10 w-full grid grid-cols-1 lg:grid-cols-[1fr_1.1fr] gap-10 lg:gap-20 items-center">
          {/* Left — narrative */}
          <div className="relative">
            <div className="text-eyebrow text-violet-hi mb-4">{content.anatomy.eyebrow}</div>
            <h2 className="font-display tracking-[-0.04em] leading-[1.0] text-[clamp(36px,5vw,72px)] max-w-[620px]">
              {content.anatomy.title}
            </h2>

            <div className="mt-10 space-y-5 relative min-h-[260px]">
              {STAGES.map((s, i) => (
                <div
                  key={s.label}
                  data-stage
                  className="lg:absolute lg:inset-0 flex items-start gap-4"
                  style={{
                    opacity: i === 0 ? 1 : 0.18,
                    transform: `translateY(${i === 0 ? 0 : 12}px)`,
                    filter: i === 0 ? 'blur(0px)' : 'blur(4px)',
                  }}
                >
                  <div className="text-mono-data text-text-dim mt-1.5 w-5 shrink-0">0{i + 1}</div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2 text-text-hi font-medium">
                      {i === 0 && <Radio size={14} className="text-mint-signal" />}
                      {i === 1 && <Check size={14} className="text-cyan-hi" />}
                      {i === 2 && <Zap size={14} className="text-violet-hi" />}
                      {i === 3 && <TrendingUp size={14} className="text-mint-signal" />}
                      {s.label}
                    </div>
                    <div className="mt-1.5 font-mono text-[13px] text-text-mid">{s.line}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right — stage visual */}
          <div className="relative">
            <div className="relative glass glass-edge rounded-[22px] overflow-hidden aspect-[4/3]">
              {/* Radar dot */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="relative">
                  <div className="h-3 w-3 rounded-full bg-mint-signal shadow-[0_0_20px_rgba(20,241,149,0.9)] animate-pulse" />
                  <div className="absolute inset-0 rounded-full bg-mint-signal/30 animate-ping" />
                </div>
              </div>

              {/* Safety grid */}
              <div className="absolute inset-0 p-5 grid grid-cols-3 gap-2 content-end">
                {safetyFilters.slice(0, 15).map((f) => (
                  <div
                    key={f}
                    data-check
                    className="flex items-center gap-1.5 text-[11px] font-mono text-text-mid"
                    style={{ opacity: 0, transform: 'translateY(8px)' }}
                  >
                    <Check size={10} className="text-mint-signal flex-shrink-0" />
                    <span className="truncate">{f}</span>
                  </div>
                ))}
              </div>

              {/* Chart line */}
              <svg
                viewBox="0 0 400 200"
                className="absolute bottom-0 left-0 right-0 h-2/3 pointer-events-none"
                preserveAspectRatio="none"
              >
                <defs>
                  <linearGradient id="anatomyLine" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#7C5CFF" />
                    <stop offset="55%" stopColor="#22D3EE" />
                    <stop offset="100%" stopColor="#14F195" />
                  </linearGradient>
                </defs>
                <path
                  data-chart-line
                  d="M 0 150 L 40 140 L 70 155 L 100 120 L 140 130 L 180 90 L 220 100 L 260 60 L 300 70 L 340 30 L 400 20"
                  fill="none"
                  stroke="url(#anatomyLine)"
                  strokeWidth={2.5}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  vectorEffect="non-scaling-stroke"
                  pathLength={1}
                  strokeDasharray={1}
                  strokeDashoffset={1}
                />
              </svg>

              {/* Position card */}
              <div
                data-position-card
                className="absolute top-4 right-4 glass glass-edge rounded-2xl p-3.5 w-[220px]"
                style={{ opacity: 0 }}
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-1.5">
                    <div className="h-5 w-5 rounded-full sig-gradient" />
                    <span className="font-medium text-[13px]">$WIF</span>
                  </div>
                  <span className="text-mono-data text-mint-signal">+200%</span>
                </div>
                <div className="space-y-1 text-mono-data">
                  <div className="flex justify-between"><span className="text-text-lo">size</span><span>0.5 SOL</span></div>
                  <div className="flex justify-between"><span className="text-text-lo">tp</span><span className="text-mint-signal">+200%</span></div>
                  <div className="flex justify-between"><span className="text-text-lo">sl</span><span className="text-crimson">-15%</span></div>
                  <div className="flex justify-between"><span className="text-text-lo">filled</span><span>1.42s</span></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
