import { motion } from 'framer-motion'
import { ArrowRight, Play } from 'lucide-react'
import { content } from '@/lib/content'
import { MagneticButton } from '@/components/ui/MagneticButton'
import { HeadlineReveal } from './HeadlineReveal'
import { LiveStatsPill } from './LiveStatsPill'
import { TerminalMock } from './TerminalMock'
import { ChainsMarquee } from './ChainsMarquee'

export function Hero() {
  return (
    <section
      id="overview"
      className="relative min-h-[100svh] pt-28 md:pt-36 pb-16 md:pb-24 flex flex-col"
    >
      <div className="relative z-10 max-w-[1280px] mx-auto px-6 md:px-10 w-full flex flex-col flex-1">
        {/* Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="text-eyebrow text-cyan-hi/90 flex items-center gap-2 mb-5 md:mb-6"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-mint-signal shadow-[0_0_10px_rgba(20,241,149,0.8)] animate-pulse" />
          {content.hero.eyebrow}
        </motion.div>

        <HeadlineReveal text={content.hero.headline} delay={0.2} />

        <motion.p
          initial={{ opacity: 0, y: 16, filter: 'blur(10px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ delay: 0.9, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mt-5 md:mt-6 font-display text-[clamp(20px,3vw,32px)] tracking-[-0.02em] text-text-mid max-w-2xl"
        >
          {content.hero.subhead}
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.15, duration: 0.6 }}
          className="mt-5 text-[15px] md:text-[17px] leading-[1.55] text-text-lo max-w-xl"
        >
          {content.hero.supporting}
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.3, duration: 0.6 }}
          className="mt-8 flex flex-wrap items-center gap-3"
        >
          <MagneticButton
            variant="primary"
            trailing={<ArrowRight size={16} />}
            data-cursor-label="launch"
          >
            {content.hero.primaryCta}
          </MagneticButton>
          <MagneticButton variant="ghost" leading={<Play size={14} fill="currentColor" />} magnetic={false}>
            {content.hero.secondaryCta}
          </MagneticButton>
        </motion.div>

        <div className="mt-8">
          <LiveStatsPill />
        </div>

        {/* Terminal hero visual */}
        <div className="mt-14 md:mt-20 flex-1 flex items-start">
          <TerminalMock />
        </div>

        {/* Chains marquee */}
        <div className="mt-14 md:mt-20">
          <div className="text-eyebrow text-text-dim mb-4 text-center">Built for multi-chain · Solana first</div>
          <ChainsMarquee />
        </div>
      </div>
    </section>
  )
}
