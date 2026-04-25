import { motion } from 'framer-motion'
import { X } from 'lucide-react'
import { content } from '@/lib/content'
import { MagneticButton } from '@/components/ui/MagneticButton'
import { scrollTo } from '@/lib/lenis'

export function MobileMenu({ onClose }: { onClose: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="fixed inset-0 z-[100] md:hidden"
    >
      <div className="absolute inset-0 bg-void/85 backdrop-blur-2xl" onClick={onClose} />
      <motion.div
        initial={{ y: '-100%' }}
        animate={{ y: 0 }}
        exit={{ y: '-100%' }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className="absolute inset-x-0 top-0 glass glass-edge m-4 rounded-3xl p-6 pt-5"
      >
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2.5">
            <div className="h-6 w-6 rounded-full sig-gradient" />
            <span className="font-display font-medium">TrenchersAI</span>
          </div>
          <button
            onClick={onClose}
            aria-label="Close menu"
            className="h-10 w-10 grid place-items-center rounded-full border border-stroke"
          >
            <X size={18} />
          </button>
        </div>
        <nav className="flex flex-col gap-1">
          {content.nav.links.map((l, i) => (
            <motion.a
              key={l.href}
              href={l.href}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + i * 0.05, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => {
                if (l.href.startsWith('#')) {
                  e.preventDefault()
                  scrollTo(l.href, { offset: -60 })
                  onClose()
                }
              }}
              className="py-3 text-2xl font-display font-medium text-text-hi border-b border-stroke"
            >
              {l.label}
            </motion.a>
          ))}
        </nav>
        <div className="mt-6">
          <MagneticButton variant="primary" magnetic={false} className="w-full justify-center">
            {content.nav.cta}
          </MagneticButton>
        </div>
      </motion.div>
    </motion.div>
  )
}
