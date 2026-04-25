import { chains } from '@/lib/fakeFeed'

export function ChainsMarquee() {
  const all = [...chains, ...chains]
  return (
    <div className="w-full overflow-hidden mask-fade">
      <div className="marquee" style={{ ['--marquee-duration' as string]: '50s' }}>
        {all.map((c, i) => (
          <span
            key={`${c}-${i}`}
            className="text-eyebrow text-text-lo px-10 whitespace-nowrap flex items-center gap-2"
          >
            <span className="h-1 w-1 rounded-full bg-text-lo/60" />
            {c}
          </span>
        ))}
      </div>
      <style>{`
        .mask-fade {
          mask-image: linear-gradient(to right, transparent, #000 12%, #000 88%, transparent);
          -webkit-mask-image: linear-gradient(to right, transparent, #000 12%, #000 88%, transparent);
        }
      `}</style>
    </div>
  )
}
