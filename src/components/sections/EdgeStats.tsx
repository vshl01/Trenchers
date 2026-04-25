import { motion } from 'framer-motion'
import { content } from '@/lib/content'
import { GlassCard } from '@/components/ui/GlassCard'
import { NumberTicker } from '@/components/ui/NumberTicker'
import { EASE_OUT_EXPO } from '@/lib/motion'

export function EdgeStats() {
  return (
    <section className="relative py-[clamp(96px,14vh,200px)]">
      <div className="max-w-[1280px] mx-auto px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-10%' }}
          transition={{ duration: 0.8, ease: EASE_OUT_EXPO }}
          className="flex flex-col items-start mb-12 md:mb-16 max-w-2xl"
        >
          <div className="text-eyebrow text-violet-hi mb-4">{content.edge.eyebrow}</div>
          <h2 className="font-display tracking-[-0.04em] leading-[1.0] text-[clamp(36px,5.5vw,72px)]">
            You're not trading against humans.
            <br />
            <span className="sig-gradient-text">You're trading against machines.</span>
          </h2>
          <p className="mt-5 text-text-mid text-[17px] max-w-lg">
            So we built a better one. Sub-2s execution, validator-direct, 0.5% flat.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {content.edge.stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 32, filter: 'blur(12px)' }}
              whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              viewport={{ once: true, margin: '-10%' }}
              transition={{ duration: 0.8, delay: i * 0.08, ease: EASE_OUT_EXPO }}
            >
              <GlassCard tilt className="p-8 h-full" data-cursor="card">
                <div className="text-eyebrow text-text-lo mb-8">0{i + 1}</div>
                <div className="font-display font-medium leading-none text-[clamp(56px,6vw,88px)] tracking-[-0.04em] sig-gradient-text">
                  <NumberTicker
                    value={s.value}
                    prefix={'prefix' in s ? s.prefix : ''}
                    suffix={s.suffix}
                    decimals={s.value < 10 ? 1 : 0}
                    duration={1600}
                  />
                </div>
                <div className="mt-5 text-[16px] text-text-hi">{s.label}</div>
                <div className="mt-1 text-[13px] text-text-lo">{s.sub}</div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
