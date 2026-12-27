import { useEffect, useRef, useState } from 'react'
import { gsap, ScrollTrigger, useGSAP, reduced } from '../lib/motion.js'
import { to } from '../lib/site.js'
import { highlight as H } from '../data.js'
import Kinetic from './Kinetic.jsx'
import { Magnetic } from './Chrome.jsx'

const COLORS = ['#fe390c', '#1a1a1a', '#b82603', '#fff2e2']

/** Diwali sparks: a few rockets when the video lands, more while it is hovered. The loop stops when the sky is empty. */
function useSparks(cv) {
  const api = useRef({ launch() {} })
  useEffect(() => {
    if (reduced) return
    const c = cv.current, x = c.getContext('2d'); let raf = 0, last = 0, bits = []
    const loop = (t) => {
      const d = Math.min((t - (last || t)) / 1000, 0.05); last = t; x.clearRect(0, 0, c.width, c.height)
      for (const b of bits) {
        b.life -= d; b.vy += (b.rocket ? 260 : 190) * d; b.vx *= b.rocket ? 1 : 0.985; const px = b.x, py = b.y; b.x += b.vx * d; b.y += b.vy * d
        if (b.rocket && b.vy > -40) { b.life = 0; const n = 46; for (let i = 0; i < n; i++) { const a = (i / n) * 6.283, s = 120 + Math.random() * 190; bits.push({ x: b.x, y: b.y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, life: 0.9 + Math.random() * 0.7, max: 1.6, col: i % 4 ? b.col : COLORS[3] }) } }
        x.globalAlpha = b.rocket ? 1 : Math.max(0, Math.min(1, b.life / 0.8)); x.strokeStyle = b.col; x.lineWidth = b.rocket ? 4 : 2.6; x.lineCap = 'round'
        x.beginPath(); x.moveTo(px - b.vx * 0.03, py - b.vy * 0.03); x.lineTo(b.x, b.y); x.stroke()
      }
      bits = bits.filter((b) => b.life > 0); raf = bits.length ? requestAnimationFrame(loop) : 0; if (!raf) x.clearRect(0, 0, c.width, c.height)
    }
    api.current.launch = (n = 3) => {
      if (!raf) { c.width = c.clientWidth; c.height = c.clientHeight; last = 0 }
      if (bits.length > 260) return
      const f = c.parentElement.querySelector('.high-stage'), base = f.offsetTop + f.offsetHeight * 0.35
      for (let i = 0; i < n; i++) { const side = i % 2 ? 0.8 + Math.random() * 0.17 : 0.03 + Math.random() * 0.17; bits.push({ rocket: true, x: c.width * side, y: base + i * 70, vx: (Math.random() - 0.5) * 60, vy: -430 - Math.random() * 90, life: 4, col: COLORS[i % 3] }) }
      if (!raf) raf = requestAnimationFrame(loop)
    }
    return () => cancelAnimationFrame(raf)
  }, [])
  return api
}

export default function Highlight() {
  const ref = useRef(), cv = useRef(), sparks = useSparks(cv), [on, setOn] = useState(false)
  const link = H.id ? `https://www.youtube.com/watch?v=${H.id}` : H.search
  const canPlay = H.id && window.self === window.top
  useGSAP(() => {
    if (reduced) return
    const r = getComputedStyle(ref.current.querySelector('.high-frame')).borderTopLeftRadius
    gsap.fromTo('.high-frame', { rotateX: 48, scale: 0.72, clipPath: `inset(0% 14% 0% 14% round ${r})` }, { rotateX: 0, scale: 1, clipPath: `inset(0% 0% 0% 0% round ${r})`, ease: 'none', scrollTrigger: { trigger: '.high-stage', start: 'top 98%', end: 'top 30%', scrub: 0.5 } })
    ScrollTrigger.create({ trigger: '.high-stage', start: 'top 42%', onEnter: () => sparks.current.launch(5) })
  }, { scope: ref })
  const play = (e) => { if (canPlay) { e.preventDefault(); setOn(true) } }
  return (
    <section id="highlight" className="high" ref={ref} data-look="yellow">
      <canvas className="high-sparks" ref={cv} aria-hidden="true" />
      <div className="high-top"><Kinetic>{H.title}</Kinetic><p>{H.text}</p></div>
      <div className="high-stage">
        {on ? <div className="high-frame"><iframe title={H.title} src={`https://www.youtube-nocookie.com/embed/${H.id}?autoplay=1`} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen /></div>
          : <a className="high-frame" href={link} onClick={play} onPointerEnter={() => sparks.current.launch(3)}><img src={to(H.poster)} alt={`${H.title}, Sun News video`} loading="lazy" /></a>}
      </div>
      <div className="high-act"><Magnetic><a className="btn solid" href={link} onClick={play}>{H.id ? 'Watch the highlight' : 'Find it on YouTube'}</a></Magnetic></div>
    </section>
  )
}
