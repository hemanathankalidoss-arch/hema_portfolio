// Site furniture: film-leader loader, magnetic wrapper, timeline navigation, drifting backdrop.
import { useEffect, useRef, useState } from 'react'
import { gsap, useGSAP, reduced, fine } from '../lib/motion.js'
import { page, to } from '../lib/site.js'
import { person } from '../data.js'
import { nav } from '../pages.js'

// project pages belong to Work
const current = Math.max(0, nav.findIndex((n) => n.id === (page === 'project' ? 'work' : page)))
const here = (i) => (i === current ? (page === 'project' ? 'true' : 'page') : undefined)

export function Loader({ onDone }) {
  const ref = useRef(), [n, setN] = useState(3)
  useGSAP(() => {
    if (reduced) { onDone(); return }
    const o = { a: 0 }, hand = ref.current.querySelector('.leader-sweep')
    const fonts = Promise.race([document.fonts.load('800 80px "Anybody Variable"'), new Promise((r) => setTimeout(r, 2500))])
    const tl = gsap.timeline({ paused: true })
    tl.to(o, { a: 1080, duration: 1.5, ease: 'none', onUpdate: () => { hand.style.setProperty('--a', (o.a % 360) + 'deg'); setN(Math.max(1, 3 - Math.floor(o.a / 360))) } })
      .add(() => onDone())
      .to('.leader-face', { scale: 1.6, autoAlpha: 0, duration: 0.35, ease: 'power2.in' }, '<')
      .to('.leader-top', { yPercent: -101, duration: 0.95, ease: 'expo.inOut' }, '<0.05')
      .to('.leader-bot', { yPercent: 101, duration: 0.95, ease: 'expo.inOut' }, '<')
      .set(ref.current, { display: 'none' })
    fonts.finally(() => tl.play())
  }, { scope: ref })
  if (reduced) return null
  return (
    <div className="leader" ref={ref} role="status" aria-label="Loading">
      <div className="leader-top" /><div className="leader-bot" />
      <div className="leader-face" aria-hidden="true"><div className="leader-sweep" /><i /><i /><b>{n}</b></div>
    </div>
  )
}

export function Magnetic({ children, pull = 0.35 }) {
  const ref = useRef()
  useEffect(() => {
    if (!fine || reduced) return
    const el = ref.current, x = gsap.quickTo(el, 'x', { duration: 0.7, ease: 'elastic.out(1,.45)' }), y = gsap.quickTo(el, 'y', { duration: 0.7, ease: 'elastic.out(1,.45)' })
    const m = (e) => { const r = el.getBoundingClientRect(); x((e.clientX - r.left - r.width / 2) * pull); y((e.clientY - r.top - r.height / 2) * pull) }
    const l = () => { x(0); y(0) }
    el.addEventListener('pointermove', m); el.addEventListener('pointerleave', l)
    return () => { el.removeEventListener('pointermove', m); el.removeEventListener('pointerleave', l) }
  }, [pull])
  return <span className="magnetic" ref={ref}>{children}</span>
}

export function TopBar() {
  return (
    <header className="topbar">
      <a href={to('')}>{person.name}</a>
      <nav className="menu" aria-label="Main">
        {nav.map((n, i) => i > 0 && <Magnetic key={n.id}><a className={n.id === 'contact' ? 'pill' : ''} href={to(n.path)} aria-current={here(i)}>{n.label}</a></Magnetic>)}
      </nav>
    </header>
  )
}

/** The whole site as one sequence: each page is a clip, and the playhead moves through the current clip as you scroll. */
export function Timeline() {
  const ref = useRef()
  useEffect(() => {
    const head = ref.current.querySelector('.playhead'), tc = ref.current.querySelector('.tc'), clip = ref.current.querySelectorAll('.clip')[current]
    const pad = (n) => String(Math.floor(n)).padStart(2, '0')
    let end = 1
    const paint = () => {
      const p = end > 0 ? Math.min(1, Math.max(0, scrollY / end)) : 0, s = (current + p) * 18
      tc.textContent = `00:${pad(s / 60)}:${pad(s % 60)}:${pad((s % 1) * 25)}`
      head.style.transform = `translateX(${clip.offsetLeft + p * clip.offsetWidth}px)`
    }
    const measure = () => { end = document.documentElement.scrollHeight - innerHeight; paint() }
    const ro = new ResizeObserver(measure); ro.observe(document.body); ro.observe(ref.current)
    measure(); addEventListener('scroll', paint, { passive: true })
    return () => { ro.disconnect(); removeEventListener('scroll', paint) }
  }, [])
  return (
    <nav className="timeline" ref={ref} aria-label="Pages">
      <span className="tc" aria-hidden="true">00:00:00:00</span>
      <div className="lane">
        {nav.map((n, i) => <a key={n.id} href={to(n.path)} className={`clip c${i % 4} ${i === current ? 'on' : ''}`} aria-current={here(i)}>{n.label}</a>)}
        <i className="playhead" />
      </div>
    </nav>
  )
}

/** One broad brush stroke behind everything, a shade away from the page colour. */
export function Backdrop() {
  return <div className="backdrop" aria-hidden="true"><svg viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice"><path d="M-80 760C160 300 420 60 560 240S420 820 640 860 1000 260 1180 180s240 220 120 460 180 300 420 60" /></svg></div>
}
