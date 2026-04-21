import Hero from '@/components/sections/Hero'
import Sectors from '@/components/sections/Sectors'
import Services from '@/components/sections/Services'
import StandsList from '@/components/sections/StandsList'
import WaveGradient from '@/components/sections/WaveGradient'
import EspaceVivrier from '@/components/sections/EspaceVivrier'
import ReservationSection from '@/components/sections/ReservationSection'
import CTAVendeur from '@/components/sections/CTAVendeur'

export default function Home() {
  return (
    <>
      {/* ── TOP OF PAGE ── */}
      <Hero />
      <Sectors />
      <Services />
      <StandsList />
      <WaveGradient />

      {/* ── BOTTOM OF PAGE ── */}
      <EspaceVivrier />
      <div className="h-px bg-gray-200" />
      <ReservationSection />
      <CTAVendeur />
    </>
  )
}
