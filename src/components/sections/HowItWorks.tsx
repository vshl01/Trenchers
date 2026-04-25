import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap, ScrollTrigger } from '@/lib/gsap'
import { mm } from '@/lib/scroll'
import { content } from '@/lib/content'

export function HowItWorks() {
  const wrap = useRef<HTMLDivElement>(null)
  const track = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const root = wrap.current
      const rail = track.current
      if (!root || !rail) return

      ScrollTrigger.matchMedia({
        [mm.desktop]: () => {
          const steps = gsap.utils.toArray<HTMLElement>('[data-step]', rail)
          const totalWidth = () => rail.scrollWidth - window.innerWidth + 240

          const containerTween = gsap.to(rail, {
            x: () => -totalWidth(),
            ease: 'none',
            scrollTrigger: {
              trigger: root,
              start: 'top top',
              end: () => `+=${totalWidth()}`,
              scrub: 1,
              pin: true,
              anticipatePin: 1,
              invalidateOnRefresh: true,
            },
          })

          steps.forEach((step) => {
            gsap.fromTo(
              step,
              { opacity: 0.4, filter: 'blur(6px)' },
              {
                opacity: 1,
                filter: 'blur(0px)',
                ease: 'none',
                scrollTrigger: {
                  trigger: step,
                  containerAnimation: containerTween,
                  start: 'left 70%',
                  end: 'left 30%',
                  scrub: true,
                },
              },
            )
          })
        },
        [mm.tabletOrMobile]: () => {
          // Vertical stack — no pin, no horizontal scrub
          gsap.utils.toArray<HTMLElement>('[data-step]', rail).forEach((el) => {
            gsap.fromTo(
              el,
              { opacity: 0, y: 24 },
              {
                opacity: 1,
                y: 0,
                duration: 0.7,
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

  const steps = content.flow.steps

  return (
    <section ref={wrap} className="relative py-[clamp(96px,14vh,180px)] lg:py-0 lg:min-h-screen lg:h-screen overflow-hidden">
      <div className="lg:h-full flex flex-col justify-center">
        <div className="max-w-[1280px] mx-auto px-6 md:px-10 w-full">
          <div className="mb-10 md:mb-14 max-w-2xl">
            <div className="text-eyebrow text-violet-hi mb-3">{content.flow.eyebrow}</div>
            <h2 className="font-display tracking-[-0.04em] leading-[1.0] text-[clamp(36px,5.5vw,72px)]">
              {content.flow.title}
            </h2>
          </div>
        </div>

        <div
          ref={track}
          className="flex flex-col lg:flex-row gap-6 lg:gap-10 lg:pl-[max(40px,calc((100vw-1280px)/2+40px))] lg:pr-[60vw] px-6 md:px-10 lg:px-0 will-change-transform"
        >
          {steps.map((s, i) => (
            <div
              key={s.number}
              data-step
              className="glass glass-edge rounded-[22px] p-7 lg:p-10 lg:min-w-[520px] lg:max-w-[520px] shrink-0 flex flex-col gap-5"
            >
              <div className="flex items-center justify-between">
                <div className="font-mono text-mono-data text-text-dim">{s.number}</div>
                <div className="h-9 w-9 rounded-full sig-gradient shadow-[0_0_30px_rgba(124,92,255,0.5)]" />
              </div>
              <h3 className="font-display text-[clamp(28px,3.2vw,44px)] tracking-[-0.03em] leading-[1.05]">
                {s.title}
              </h3>
              <p className="text-text-mid text-[16px] leading-[1.55]">{s.description}</p>
              <div className="mt-auto pt-6 border-t border-stroke">
                <div className="text-eyebrow text-text-dim">
                  Step {i + 1} of {steps.length}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
