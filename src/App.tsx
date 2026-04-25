import { Suspense, lazy, useEffect } from 'react'
import { Helmet } from 'react-helmet-async'
import { initLenis } from '@/lib/lenis'
import { useIdleMount } from '@/lib/hooks/useIdleMount'
import { FloatingNav } from '@/components/nav/FloatingNav'
import { Hero } from '@/components/hero/Hero'
import { EdgeStats } from '@/components/sections/EdgeStats'
import { AnatomyOfSnipe } from '@/components/sections/AnatomyOfSnipe'
import { ArsenalBento } from '@/components/sections/ArsenalBento'
import { WhaleNetwork } from '@/components/sections/WhaleNetwork'
import { TickerTape } from '@/components/sections/TickerTape'
import { HowItWorks } from '@/components/sections/HowItWorks'
import { Comparison } from '@/components/sections/Comparison'
import { FinalCTA } from '@/components/sections/FinalCTA'
import { Footer } from '@/components/sections/Footer'
import { Cursor } from '@/components/ui/Cursor'

const SceneCanvas = lazy(() => import('@/components/bg/SceneCanvas'))

function BackgroundSlot() {
  const ready = useIdleMount(300)
  if (!ready) {
    return (
      <div
        aria-hidden
        className="fixed inset-0 z-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(80% 60% at 50% 0%, rgba(124,92,255,0.18), transparent 60%), radial-gradient(50% 50% at 80% 80%, rgba(34,211,238,0.12), transparent 70%), #05060A',
        }}
      />
    )
  }
  return (
    <Suspense fallback={null}>
      <SceneCanvas />
    </Suspense>
  )
}

function App() {
  useEffect(() => {
    const lenis = initLenis()
    return () => {
      lenis?.destroy()
    }
  }, [])

  return (
    <>
      <Helmet>
        <title>TrenchersAI — Trade like the whales do.</title>
        <meta
          name="description"
          content="The Solana trading terminal that doesn't sleep. Sub-2s snipes, whale copy-trading, 5-tier rewards. Built in Rust, wired into Solana validators."
        />
      </Helmet>

      <BackgroundSlot />
      <Cursor />
      <FloatingNav />

      <main className="relative z-10">
        <Hero />
        <EdgeStats />
        <AnatomyOfSnipe />
        <ArsenalBento />
        <WhaleNetwork />
        <TickerTape />
        <HowItWorks />
        <Comparison />
        <FinalCTA />
        <Footer />
      </main>
    </>
  )
}

export default App
