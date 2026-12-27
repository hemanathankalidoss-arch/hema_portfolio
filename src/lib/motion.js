import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import { useGSAP } from '@gsap/react'
import Lenis from 'lenis'

gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP)
gsap.defaults({ ease: 'cut', duration: 1 })
// house curve: hard attack, long settle. Like a cut landing.
gsap.registerEase('cut', (p) => 1 - Math.pow(1 - p, 4))

export const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
export const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches

export let lenis = null
export function startLenis() {
  if (reduced) return () => {}
  lenis = new Lenis({ lerp: 0.11, anchors: false })
  lenis.on('scroll', ScrollTrigger.update)
  const tick = (t) => lenis?.raf(t * 1000)
  gsap.ticker.add(tick); gsap.ticker.lagSmoothing(0)
  return () => { gsap.ticker.remove(tick); lenis.destroy(); lenis = null }
}
export function goTo(id) {
  const el = document.getElementById(id); if (!el) return
  lenis ? lenis.scrollTo(el, { duration: 1.6 }) : el.scrollIntoView()
}
export { gsap, ScrollTrigger, SplitText, useGSAP }
