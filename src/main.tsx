import { StrictMode, useEffect } from 'react'
import { createRoot } from 'react-dom/client'
import { ReactLenis, useLenis } from 'lenis/react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import App from './App'

gsap.registerPlugin(ScrollTrigger)

type SlotImage = string | { src: string; alt?: string }

declare global {
  interface Window {
    hallmarkSlots: (sources: Record<string, SlotImage>) => void
  }
}

window.hallmarkSlots = (sources) => {
  Object.entries(sources).forEach(([name, source]) => {
    const image = document.querySelector<HTMLImageElement>(`[data-slot="${name}"] > img`)
    if (!image) return
    image.src = typeof source === 'string' ? source : source.src
    if (typeof source !== 'string' && source.alt) image.alt = source.alt
  })
}

function LenisGsapSync() {
  const lenis = useLenis()

  useEffect(() => {
    if (!lenis) return

    const updateScrollTrigger = () => ScrollTrigger.update()
    const animateScroll = (time: number) => lenis.raf(time * 1000)
    lenis.on('scroll', updateScrollTrigger)
    gsap.ticker.add(animateScroll)
    gsap.ticker.lagSmoothing(0)

    return () => {
      lenis.off('scroll', updateScrollTrigger)
      gsap.ticker.remove(animateScroll)
      gsap.ticker.lagSmoothing(500, 33)
    }
  }, [lenis])

  return null
}

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ReactLenis root options={{ autoRaf: false, smoothWheel: !reducedMotion }}>
      <LenisGsapSync />
      <App />
    </ReactLenis>
  </StrictMode>,
)
