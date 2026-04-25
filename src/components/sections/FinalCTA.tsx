import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { content } from '@/lib/content'
import { MagneticButton } from '@/components/ui/MagneticButton'
import { HeadlineReveal } from '@/components/hero/HeadlineReveal'
import { EASE_OUT_EXPO } from '@/lib/motion'

export function FinalCTA() {
  return (
    <section className="relative py-[clamp(120px,20vh,260px)] overflow-hidden">
      {/* Horizon glow — as a background element, NOT a property of the button.
          Lives in the background stack per motion principle 1. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[70%]"
        style={{
          background:
            'radial-gradient(60% 100% at 50% 100%, rgba(124,92,255,0.35), rgba(34,211,238,0.15) 45%, transparent 70%)',
          maskImage: 'linear-gradient(to top, black, transparent)',
        }}
      />
      <div className="relative max-w-[1280px] mx-auto px-6 md:px-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-eyebrow text-violet-hi mb-6"
        >
          {content.final.eyebrow}
        </motion.div>
        <div className="max-w-[1080px] mx-auto">
          <HeadlineReveal text={content.final.title} className="text-[clamp(56px,10vw,160px)]" />
        </div>
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3, ease: EASE_OUT_EXPO }}
          className="mt-8 text-[17px] md:text-[19px] text-text-mid max-w-xl mx-auto"
        >
          {content.final.supporting}
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5, ease: EASE_OUT_EXPO }}
          className="mt-10 flex justify-center"
        >
          <MagneticButton
            variant="primary"
            className="h-14 px-8 text-[16px]"
            trailing={<ArrowRight size={18} />}
            data-cursor-label="launch"
          >
            {content.final.cta}
          </MagneticButton>
        </motion.div>
      </div>
    </section>
  )
}
