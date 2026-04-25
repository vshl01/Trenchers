import { motion } from 'framer-motion'
import { content } from '@/lib/content'
import { EASE_OUT_EXPO } from '@/lib/motion'
import { Check, X } from 'lucide-react'
import { cn } from '@/lib/utils'

function Cell({ value }: { value: string }) {
  const tone =
    value === 'Yes'
      ? 'text-mint-signal'
      : value === 'No' || value === '—'
        ? 'text-crimson/70'
        : 'text-text-hi'
  return (
    <td className={cn('px-4 py-4 font-mono text-[13px] tabular-nums text-center', tone)}>
      {value === 'Yes' ? (
        <Check size={14} className="inline text-mint-signal" />
      ) : value === 'No' ? (
        <X size={14} className="inline text-crimson/80" />
      ) : (
        value
      )}
    </td>
  )
}

export function Comparison() {
  return (
    <section id="proof" className="relative py-[clamp(96px,14vh,180px)]">
      <div className="max-w-[1280px] mx-auto px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-10%' }}
          transition={{ duration: 0.8, ease: EASE_OUT_EXPO }}
          className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10 md:mb-14"
        >
          <div>
            <div className="text-eyebrow text-violet-hi mb-3">{content.proof.eyebrow}</div>
            <h2 className="font-display tracking-[-0.04em] leading-[1.0] text-[clamp(36px,5.5vw,72px)]">
              {content.proof.title}
            </h2>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 32, filter: 'blur(10px)' }}
          whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          viewport={{ once: true, margin: '-10%' }}
          transition={{ duration: 0.9, ease: EASE_OUT_EXPO }}
          className="glass glass-edge rounded-[22px] overflow-hidden"
        >
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px]">
              <thead>
                <tr className="border-b border-stroke">
                  <th className="text-left px-4 py-4 text-eyebrow text-text-lo font-normal">Feature</th>
                  <th className="relative text-center px-4 py-4">
                    <div className="absolute inset-0 bg-violet-core/10 backdrop-blur-sm border-x border-violet-core/20" />
                    <div className="relative flex items-center justify-center gap-2">
                      <div className="h-4 w-4 rounded-full sig-gradient" />
                      <span className="font-display font-medium text-text-hi">Trenchers</span>
                    </div>
                  </th>
                  <th className="px-4 py-4 text-eyebrow text-text-lo font-normal text-center">GMGN</th>
                  <th className="px-4 py-4 text-eyebrow text-text-lo font-normal text-center">Axiom</th>
                  <th className="px-4 py-4 text-eyebrow text-text-lo font-normal text-center">Trojan</th>
                </tr>
              </thead>
              <tbody>
                {content.proof.rows.map((row, i) => (
                  <tr
                    key={row.label}
                    className={cn('border-b border-stroke last:border-b-0', i % 2 === 1 && 'bg-[rgba(255,255,255,0.015)]')}
                  >
                    <td className="px-4 py-4 text-[14px] text-text-mid">{row.label}</td>
                    <td className="relative px-4 py-4 text-center">
                      <div className="absolute inset-0 bg-violet-core/10 border-x border-violet-core/20" />
                      <div className="relative font-mono text-[13px] tabular-nums text-text-hi">
                        {row.us === 'Yes' ? (
                          <Check size={14} className="inline text-mint-signal" />
                        ) : (
                          row.us
                        )}
                      </div>
                    </td>
                    <Cell value={row.gmgn} />
                    <Cell value={row.axiom} />
                    <Cell value={row.trojan} />
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
