import { motion } from 'framer-motion'
import { charReveal } from '@/lib/motion'
import { cn } from '@/lib/utils'

type Props = {
  text: string
  className?: string
  stagger?: number
  delay?: number
}

export function HeadlineReveal({ text, className, stagger = 0.018, delay = 0 }: Props) {
  const words = text.split(' ')
  let idx = 0
  return (
    <motion.h1
      aria-label={text}
      className={cn(
        'font-display font-medium tracking-[-0.05em] leading-[0.95]',
        'text-[clamp(56px,9vw,140px)]',
        className,
      )}
      initial="hidden"
      animate="visible"
    >
      {words.map((word, w) => (
        <span key={`w-${w}`} className="inline-block mr-[0.25em]">
          {word.split('').map((ch) => {
            const custom = idx++
            return (
              <span key={`c-${custom}`} className="char-mask" aria-hidden>
                <motion.span
                  variants={charReveal}
                  custom={custom * stagger * 50 + delay * 50}
                  transition={{ delay: delay + custom * stagger }}
                  className="inline-block will-change-transform"
                >
                  {ch}
                </motion.span>
              </span>
            )
          })}
        </span>
      ))}
    </motion.h1>
  )
}
