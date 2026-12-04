import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { MotionConfig } from 'motion/react'
import { useRef, useState } from 'react'
import PageMascot from './components/PageMascot'
import TrialDialog from './components/TrialDialog'
import AgeProgramsSection from './components/sections/AgeProgramsSection'
import AdvantagesSection from './components/sections/AdvantagesSection'
import FAQSection from './components/sections/FAQSection'
import Footer from './components/sections/Footer'
import GallerySection from './components/sections/GallerySection'
import Hero from './components/sections/Hero'
import HighlightsSection from './components/sections/HighlightsSection'
import LocationsSection from './components/sections/LocationsSection'
import Navbar from './components/sections/Navbar'
import OnlineClassSection from './components/sections/OnlineClassSection'
import SafetySection from './components/sections/SafetySection'
import TeachersSection from './components/sections/TeachersSection'
import TrialBanner from './components/sections/TrialBanner'
import WhySection from './components/sections/WhySection'

gsap.registerPlugin(ScrollTrigger, useGSAP)

function App() {
  const page = useRef<HTMLDivElement>(null)
  const [trialOpen, setTrialOpen] = useState(false)

  useGSAP(
    () => {
      const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      if (reduceMotion) return

      const reveal = (selector: string, trigger: string) => {
        const cards = gsap.utils.toArray<HTMLElement>(selector)
        if (!cards.length) return
        gsap.fromTo(
          cards,
          { y: 22, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.52,
            stagger: 0.08,
            ease: 'power2.out',
            scrollTrigger: { trigger, start: 'top 82%', once: true },
          },
        )
      }

      reveal('.highlight-item', '.highlights')
      reveal('.advantage-card', '.advantages')
      reveal('.program-card', '.programs')
      reveal('.why-card', '.why-section')
      reveal('.stat-card', '.advantages')

      gsap.to('.hero-decoration', {
        yPercent: 10,
        ease: 'none',
        scrollTrigger: {
          trigger: '.hero',
          start: 'top top',
          end: 'bottom top',
          scrub: 0.6,
        },
      })
    },
    { scope: page },
  )

  return (
    <MotionConfig reducedMotion="user">
      <div ref={page} id="top">
        <Navbar onTrial={() => setTrialOpen(true)} />
        <main id="main" className="w-full">
          <Hero onTrial={() => setTrialOpen(true)} />
          <HighlightsSection />
          <WhySection />
          <AdvantagesSection />
          <AgeProgramsSection onTrial={() => setTrialOpen(true)} />
          <SafetySection />
          <GallerySection />
          <TeachersSection />
          <LocationsSection />
          <OnlineClassSection onTrial={() => setTrialOpen(true)} />
          <TrialBanner onTrial={() => setTrialOpen(true)} />
          <FAQSection />
        </main>
        <Footer onTrial={() => setTrialOpen(true)} />
        <PageMascot onTrial={() => setTrialOpen(true)} />
        <TrialDialog open={trialOpen} onClose={() => setTrialOpen(false)} />
      </div>
    </MotionConfig>
  )
}

export default App
