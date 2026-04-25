import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu } from 'lucide-react'
import { cn } from '@/lib/utils'
import { content } from '@/lib/content'
import { MagneticButton } from '@/components/ui/MagneticButton'
import { scrollTo } from '@/lib/lenis'
import { MobileMenu } from './MobileMenu'

export function FloatingNav() {
  const [hidden, setHidden] = useState(false)
  const [atTop, setAtTop] = useState(true)
  const [open, setOpen] = useState(false)
  const lastY = useRef(0)

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY
      setAtTop(y < 20)
      if (Math.abs(y - lastY.current) > 6) {
        setHidden(y > lastY.current && y > 100)
        lastY.current = y
      }
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <motion.header
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: hidden ? -80 : 0, opacity: hidden ? 0 : 1 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        className="fixed top-4 md:top-5 left-1/2 -translate-x-1/2 z-50 px-4 w-full max-w-[960px]"
      >
        <div
          className={cn(
            'glass glass-edge flex items-center justify-between gap-3 pl-5 pr-2 h-14 rounded-full transition-colors',
            atTop ? 'bg-transparent' : '',
          )}
        >
          <a href="#overview" className="flex items-center gap-2.5" data-cursor="link" data-cursor-label="home">
            <div className="h-6 w-6 rounded-full sig-gradient shadow-[0_0_16px_rgba(124,92,255,0.45)]" />
            <span className="font-display text-[15px] font-medium tracking-tight text-text-hi">
              Trenchers<span className="text-violet-hi">AI</span>
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-1">
            {content.nav.links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={(e) => {
                  if (l.href.startsWith('#')) {
                    e.preventDefault()
                    scrollTo(l.href, { offset: -80 })
                  }
                }}
                className="px-3 py-1.5 text-[13px] text-text-mid hover:text-text-hi transition-colors rounded-full"
                data-cursor="link"
              >
                {l.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <MagneticButton
              variant="primary"
              className="hidden md:inline-flex h-10 px-5 text-[13px]"
              magnetic={false}
            >
              {content.nav.cta}
            </MagneticButton>
            <button
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              className="md:hidden h-10 w-10 grid place-items-center rounded-full glass glass-edge"
            >
              <Menu size={18} />
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>{open && <MobileMenu onClose={() => setOpen(false)} />}</AnimatePresence>
    </>
  )
}
