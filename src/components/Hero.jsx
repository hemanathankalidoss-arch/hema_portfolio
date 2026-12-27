import { Component, Suspense, lazy, useEffect, useRef, useState } from 'react'
import { gsap, useGSAP, reduced, fine, goTo } from '../lib/motion.js'
import { to } from '../lib/site.js'
import { channels, person } from '../data.js'
import { Magnetic } from './Chrome.jsx'

const FilmStrip3D = lazy(() => import('./FilmStrip3D.jsx'))
class Safe extends Component { state = { bad: false }; static getDerivedStateFromError() { return { bad: true } } render() { return this.state.bad ? null : this.props.children } }

/** The name fills the line edge to edge; widening one letter squeezes the rest, like trimming clips. */
function StretchName({ ready }) {
  const ref = useRef(), letters = [...'HEMANATHAN']
  useGSAP(() => {
    const L = gsap.utils.toArray('.nm'), w = L.map(() => 100)
    if (reduced) return
    const st = { x: -1, on: 0 }
    const apply = () => {
      const r = ref.current.getBoundingClientRect(), raw = L.map((_, i) => 1 + st.on * 2.6 * Math.exp(-(((i + 0.5) / L.length - (st.x - r.left) / r.width) ** 2) / 0.012)), sum = raw.reduce((a, b) => a + b)
      let busy = false
      L.forEach((el, i) => { const goal = Math.max(50, Math.min(150, (raw[i] / sum) * 100 * L.length)), n = w[i] + (goal - w[i]) * 0.14; if (Math.abs(n - w[i]) > 0.05) { w[i] = n; el.style.fontStretch = n.toFixed(1) + '%'; busy = true } })
      if (!busy && !st.on) gsap.ticker.remove(apply)
    }
    if (!fine) return
    const mv = (e) => { st.x = e.clientX; const r = ref.current.getBoundingClientRect(); st.on = e.clientY > r.top - 90 && e.clientY < r.bottom + 40 ? 1 : 0; if (window.__intro) gsap.ticker.add(apply) }
    addEventListener('pointermove', mv); return () => { removeEventListener('pointermove', mv); gsap.ticker.remove(apply) }
  }, { scope: ref })
  return <span className="name" ref={ref} aria-label={person.name}>{letters.map((c, i) => <span className="nm-mask" key={i} aria-hidden="true"><span className="nm">{c}</span></span>)}</span>
}

export default function Hero({ ready }) {
  const ref = useRef(), [three, setThree] = useState(false)
  useEffect(() => { const id = setTimeout(() => setThree(true), 60); return () => clearTimeout(id) }, [])
  useGSAP(() => {
    if (reduced || !ready) return
    const tl = gsap.timeline({ delay: 0.25, onComplete: () => { window.__intro = true } })
    tl.fromTo('.strip-wrap', { scale: 1.35, rotate: -5 }, { scale: 1, rotate: 0, duration: 1.9 }, 0)
      .fromTo('.nm', { yPercent: 110, fontStretch: '50%' }, { yPercent: 0, fontStretch: '100%', duration: 1.3, stagger: 0.05, ease: 'expo.out' }, 0.15)
      .fromTo('.say-line > span', { yPercent: 115 }, { yPercent: 0, duration: 1.05, stagger: 0.12 }, 0.55)
      .fromTo('.hero-act > *', { autoAlpha: 0, y: 26 }, { autoAlpha: 1, y: 0, duration: 0.8, stagger: 0.09 }, 1)
    gsap.timeline({ scrollTrigger: { trigger: ref.current, start: 'top top', end: 'bottom top', scrub: true } })
      .fromTo('.hero-copy', { '--glow': 1 }, { '--glow': 0, ease: 'none', duration: 0.4 }, 0).to('.name', { yPercent: 28, ease: 'none' }, 0).to('.say', { yPercent: -60, ease: 'none' }, 0).to('.strip-wrap', { opacity: 0.25, ease: 'none' }, 0)
  }, { scope: ref, dependencies: [ready] })
  return (
    <section id="top" className={`hero ${ready || reduced ? 'go' : ''}`} ref={ref} data-look="orange">
      <div className="strip-wrap" role="img" aria-label={`Portrait of Hemanathan K inside a loop of film showing the logos of ${channels.map((c) => c.name).join(', ')}`}>{three && <Safe><Suspense fallback={null}><FilmStrip3D still={reduced} /></Suspense></Safe>}</div>
      <div className="hero-copy">
        <div className="say">
          <p className="say-lines">{['I cut film launches,', 'award shows and news', 'for Tamil screens.'].map((l) => <span className="say-line" key={l}><span>{l} </span></span>)}</p>
          <div className="hero-act">
            <Magnetic><button className="btn solid" onClick={() => goTo('reel')}>Watch the reel</button></Magnetic>
            <Magnetic><a className="btn" href={to('work/')}>See the work</a></Magnetic>
          </div>
        </div>
        <h1><StretchName ready={ready} /></h1>
      </div>
    </section>
  )
}
