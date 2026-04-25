import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap, ScrollTrigger } from '@/lib/gsap'
import { mm } from '@/lib/scroll'
import { content } from '@/lib/content'
import { setActiveScene } from '@/components/bg/useSceneRouter'
import { whaleWallets } from '@/lib/fakeFeed'

export function WhaleNetwork() {
  const wrap = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const root = wrap.current
      if (!root) return

      ScrollTrigger.matchMedia({
        [mm.desktop]: () => {
          ScrollTrigger.create({
            trigger: root,
            start: 'top top',
            end: '+=180%',
            pin: true,
            scrub: 1,
            anticipatePin: 1,
            onEnter: () => setActiveScene('whale', 0),
            onEnterBack: () => setActiveScene('whale', 0),
            onLeave: () => setActiveScene('ambient', 0),
            onLeaveBack: () => setActiveScene('ambient', 0),
            onUpdate: (self) => setActiveScene('whale', self.progress),
          })

          const echoes = gsap.utils.toArray<HTMLElement>('[data-echo]', root)
          gsap.set(echoes, { opacity: 0, x: -16 })
          gsap.to(echoes, {
            opacity: 1,
            x: 0,
            duration: 0.8,
            stagger: 0.12,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: root,
              start: 'top top',
              end: '+=180%',
              scrub: 1,
            },
          })

          gsap.to('[data-whale-headline] span', {
            color: '#F4F5FA',
            stagger: 0.08,
            ease: 'none',
            scrollTrigger: {
              trigger: root,
              start: 'top top',
              end: '+=180%',
              scrub: 1,
            },
          })
        },
        [mm.tabletOrMobile]: () => {
          // On tablet/mobile: no pin, no canvas swap. Still show content with simple reveals.
          gsap.fromTo(
            '[data-whale-content]',
            { opacity: 0, y: 24 },
            {
              opacity: 1,
              y: 0,
              duration: 0.8,
              ease: 'power3.out',
              scrollTrigger: { trigger: root, start: 'top 70%' },
            },
          )
        },
      })
    },
    { scope: wrap },
  )

  return (
    <section ref={wrap} className="relative">
      <div className="min-h-[100svh] lg:h-[100svh] flex items-center py-24 lg:py-0">
        <div
          data-whale-content
          className="max-w-[1280px] mx-auto px-6 md:px-10 w-full grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] gap-10 lg:gap-20 items-center"
        >
          <div>
            <div className="text-eyebrow text-mint-signal mb-4">{content.whale.eyebrow}</div>
            <h2
              data-whale-headline
              className="font-display tracking-[-0.04em] leading-[0.98] text-[clamp(40px,6vw,84px)]"
            >
              {content.whale.title.split(' ').map((w, i) => (
                <span key={i} style={{ color: 'rgba(244,245,250,0.28)' }} className="inline-block mr-[0.25em]">
                  {w}
                </span>
              ))}
            </h2>
            <p className="mt-6 text-[17px] text-text-mid max-w-lg">{content.whale.supporting}</p>
          </div>

          <div className="relative">
            <div className="glass glass-edge rounded-[22px] p-5 space-y-3">
              <div className="flex items-center justify-between text-eyebrow text-text-lo">
                <span>Top whales · last 24h</span>
                <span className="flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-mint-signal animate-pulse" />
                  live
                </span>
              </div>
              {whaleWallets.slice(0, 5).map((w, i) => (
                <div
                  key={w}
                  data-echo
                  className="flex items-center justify-between gap-3 p-2.5 rounded-xl border border-stroke bg-[rgba(16,19,32,0.4)]"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div
                      className="h-8 w-8 rounded-full flex-shrink-0"
                      style={{
                        background:
                          i === 0
                            ? 'linear-gradient(135deg,#14F195,#22D3EE)'
                            : 'linear-gradient(135deg,#7C5CFF,#22D3EE)',
                      }}
                    />
                    <div className="min-w-0">
                      <div className="text-[13px] text-text-hi truncate">{w}</div>
                      <div className="text-mono-data text-text-lo">4.2k mirrors</div>
                    </div>
                  </div>
                  <div className="text-mono-data text-mint-signal tabular-nums">
                    +{(48 - i * 6).toFixed(1)}%
                  </div>
                </div>
              ))}
              <div className="pt-2 text-center text-mono-data text-text-lo">
                + 12,000 more tracked
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
