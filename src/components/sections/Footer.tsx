import { content } from '@/lib/content'

export function Footer() {
  return (
    <footer className="relative pt-16 pb-10 border-t border-stroke">
      <div className="max-w-[1280px] mx-auto px-6 md:px-10">
        <div className="flex flex-col lg:flex-row gap-10 lg:items-start justify-between">
          <div className="max-w-sm">
            <div className="flex items-center gap-2.5 mb-3">
              <div className="h-6 w-6 rounded-full sig-gradient" />
              <span className="font-display text-[15px] font-medium">
                Trenchers<span className="text-violet-hi">AI</span>
              </span>
            </div>
            <p className="text-text-mid text-[14px] leading-relaxed">
              The Solana trading terminal that doesn't sleep. Built in Rust. Validator-direct.
            </p>
          </div>
          <div className="flex flex-wrap gap-x-10 gap-y-6">
            <div>
              <div className="text-eyebrow text-text-dim mb-3">Product</div>
              <ul className="space-y-2 text-[14px] text-text-mid">
                <li><a href="#overview" className="hover:text-text-hi transition-colors" data-cursor="link">Overview</a></li>
                <li><a href="#arsenal" className="hover:text-text-hi transition-colors" data-cursor="link">Arsenal</a></li>
                <li><a href="#proof" className="hover:text-text-hi transition-colors" data-cursor="link">Proof</a></li>
              </ul>
            </div>
            <div>
              <div className="text-eyebrow text-text-dim mb-3">Legal</div>
              <ul className="space-y-2 text-[14px] text-text-mid">
                <li><a href="#" className="hover:text-text-hi transition-colors" data-cursor="link">Terms</a></li>
                <li><a href="#" className="hover:text-text-hi transition-colors" data-cursor="link">Privacy</a></li>
                <li><a href="#" className="hover:text-text-hi transition-colors" data-cursor="link">Cookies</a></li>
              </ul>
            </div>
            <div>
              <div className="text-eyebrow text-text-dim mb-3">Follow</div>
              <ul className="space-y-2 text-[14px] text-text-mid">
                {content.footer.socials.map((s) => (
                  <li key={s.label}>
                    <a href={s.href} target="_blank" rel="noreferrer" className="hover:text-text-hi transition-colors" data-cursor="link">
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
        <div className="hairline my-10" />
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 text-mono-data text-text-lo">
          <div>© {new Date().getFullYear()} TrenchersAI — All rights reserved.</div>
          <div>Trade at your own risk. Not financial advice.</div>
        </div>
      </div>
    </footer>
  )
}
