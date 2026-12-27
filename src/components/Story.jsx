// About, process, career and contact.
import { useRef, useState } from 'react'
import { gsap, SplitText, useGSAP, reduced } from '../lib/motion.js'
import { credits, jobs, person, pipeline, projects, tools } from '../data.js'
import { to } from '../lib/site.js'
import Kinetic from './Kinetic.jsx'
import Media from './Media.jsx'
import { Magnetic } from './Chrome.jsx'

export function About() {
  const ref = useRef()
  useGSAP(() => {
    if (reduced) return
    SplitText.create('.statement', { type: 'words,chars', autoSplit: true, onSplit: (s) => gsap.fromTo(s.chars, { opacity: 0.16 }, { opacity: 1, stagger: 0.05, ease: 'none', scrollTrigger: { trigger: '.statement', start: 'top 78%', end: 'bottom 52%', scrub: true } }) })
    // his portrait arrives as misaligned strips and locks into register
    gsap.utils.toArray('.slice').forEach((el, i) => gsap.fromTo(el, { yPercent: [70, -55, 95, -80, 60][i] }, { yPercent: 0, ease: 'power2.out', scrollTrigger: { trigger: '.portrait', start: 'top 100%', end: 'top 28%', scrub: 0.5 } }))
    gsap.utils.toArray('.fact b').forEach((el) => gsap.fromTo(el, { fontStretch: '50%' }, { fontStretch: '150%', ease: 'none', scrollTrigger: { trigger: el, start: 'top 95%', end: 'top 45%', scrub: true } }))
    gsap.fromTo('.wire path', { strokeDashoffset: 1 }, { strokeDashoffset: 0, ease: 'none', stagger: 0.15, scrollTrigger: { trigger: ref.current, start: 'top 80%', end: 'bottom 70%', scrub: true } })
  }, { scope: ref })
  return (
    <section id="about" className="about" ref={ref} data-look="cream">
      <svg className="wire" viewBox="0 0 1200 900" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" d="M-20 860C420 860 320 90 1220 60" /><path pathLength="1" d="M-20 700C620 700 520 330 1220 300" /></svg>
      <Kinetic as="h1" className="about-h">Six years in edit rooms</Kinetic>
      <div className="intro">
        <p className="statement">From classroom animation to live film events. Today I lead a team of eight at Tribixs Media, and I still take a project from rough cut through color and sound to the final master.</p>
      <div className="portrait" role="img" aria-label="Portrait of Hemanathan K">{[0, 1, 2, 3, 4].map((i) => <img key={i} className="slice" src={to(person.photo)} alt="" loading="lazy" style={{ clipPath: `inset(0 ${80 - i * 20 - (i < 4 ? 0.15 : 0)}% 0 ${i * 20}%)` }} />)}</div>
      </div>
      <div className="facts">
        <div className="fact"><b>600+</b><span>videos edited a year at Sun Network</span></div>
        <div className="fact"><b>150+</b><span>animated clips made at LMES Academy</span></div>
        <div className="fact"><b>8</b><span>editors and creatives on the team</span></div>
      </div>
    </section>
  )
}

/** One shot travels through post. Each step changes what is on the monitor. */
export function Process() {
  const ref = useRef(), [step, setStep] = useState(0), shot = projects.find((p) => p.scene === 'siima')
  useGSAP(() => {
    if (reduced) { setStep(2); return }
    gsap.to('.proc-bar i', { scaleX: 1, ease: 'none', scrollTrigger: { trigger: ref.current, start: 'top top', end: 'bottom bottom', scrub: true, onUpdate: (s) => setStep(Math.min(4, Math.floor(s.progress * 5))) } })
  }, { scope: ref })
  const jump = (i) => { if (reduced) return setStep(i); const r = ref.current; window.scrollTo({ top: r.getBoundingClientRect().top + scrollY + (r.offsetHeight - innerHeight) * ((i + 0.5) / 5), behavior: 'instant' }) }
  return (
    <section id="process" className="proc" ref={ref} data-look="black">
      <div className="proc-pin">
        <div className={`monitor s${step}`}>
          <div className="mon-pic"><Media project={shot} playing max={900} /></div>
          <div className="mon-tc" aria-hidden="true">Rough cut v1</div>
          <div className="mon-gfx" aria-hidden="true"><i /><b>Award night</b><span>Live from the main stage</span></div>
          <div className="mon-wave" aria-hidden="true">{Array.from({ length: 56 }, (_, i) => <i key={i} style={{ '--h': 0.2 + 0.8 * Math.abs(Math.sin(i * 0.9) * Math.cos(i * 0.31)), '--d': `${(i % 9) * -0.13}s` }} />)}</div>
          <div className="mon-crop" aria-hidden="true"><i><span>16:9</span></i><i><span>1:1</span></i><i><span>9:16</span></i></div>
        </div>
        <div className="proc-copy">
          <h2>How a cut comes together</h2>
          <ol>{pipeline.map((s, i) => <li key={s.name} className={i === step ? 'on' : i < step ? 'past' : ''}><button onClick={() => jump(i)} aria-current={i === step ? 'step' : undefined}>{s.name}</button><div><p>{s.text}</p></div></li>)}</ol>
          <div className="proc-bar"><i /></div>
        </div>
      </div>
    </section>
  )
}

export function Career() {
  const ref = useRef()
  const now = new Date(), T0 = 2020 * 12 + 2, end = now.getFullYear() * 12 + now.getMonth() + 1, total = end - T0
  useGSAP(() => {
    if (reduced) return
    gsap.utils.toArray('.job').forEach((j) => {
      const tl = gsap.timeline({ scrollTrigger: { trigger: j, start: 'top 82%', once: true } })
      tl.from(j.querySelector('.job-bar i'), { scaleX: 0, duration: 1.2, ease: 'expo.inOut' }).from(j.querySelectorAll('li'), { opacity: 0, x: 40, stagger: 0.08, duration: 0.8 }, 0.5)
      gsap.fromTo(j.querySelector('h3'), { fontStretch: '50%' }, { fontStretch: '125%', ease: 'none', scrollTrigger: { trigger: j, start: 'top 95%', end: 'top 40%', scrub: true } })
    })
    gsap.utils.toArray('.tool b').forEach((b) => gsap.from(b, { fontStretch: '50%', opacity: 0.2, duration: 1.2, scrollTrigger: { trigger: b, start: 'top 92%', once: true } }))
  }, { scope: ref })
  return (
    <section id="career" className="career" ref={ref} data-look="cream">
      <Kinetic as="h1">Career on the timeline</Kinetic>
      <div className="jobs">
        <div className="years" aria-hidden="true">{Array.from({ length: now.getFullYear() - 2020 }, (_, i) => <span key={i} style={{ left: `${(((2021 + i) * 12 - T0) / total) * 100}%` }}>{2021 + i}</span>)}</div>
        {jobs.map((j, i) => {
          const a = j.from[0] * 12 + j.from[1] - 1 - T0, b = (j.to ? j.to[0] * 12 + j.to[1] : end) - T0
          return (
            <article className="job" key={j.org}>
              <div className="job-bar" aria-hidden="true"><i className={`c${i % 4}`} style={{ left: `${(a / total) * 100}%`, width: `${((b - a) / total) * 100}%` }} /></div>
              <div className="job-h"><h3>{j.org}</h3><p>{j.role}<br />{j.dates}</p></div>
              <ul>{j.points.map((x) => <li key={x}>{x}</li>)}</ul>
            </article>
          )
        })}
      </div>
      <div className="kit"><Kinetic as="h2">Toolkit</Kinetic><p>The wider the name, the deeper the skill.</p>
        <ul>{tools.map(([n, l]) => <li className={`tool ${l}`} key={n}><b>{n}</b><span>{l}</span></li>)}</ul></div>
      <div className="creds">{credits.map((g) => <div key={g.h}><h3>{g.h}</h3><dl>{g.items.map(([a, b]) => <div key={a}><dt>{a}</dt><dd>{b}</dd></div>)}</dl></div>)}</div>
    </section>
  )
}

/** The whole contact page when `full`, otherwise the closing block of every other page. */
export function Contact({ full = false }) {
  const ref = useRef(), [ok, setOk] = useState(false)
  useGSAP(() => { if (!reduced) gsap.fromTo('.bigmail', { fontStretch: '50%' }, { fontStretch: '100%', ease: 'none', scrollTrigger: { trigger: ref.current, start: 'top 85%', end: 'top 15%', scrub: true } }) }, { scope: ref })
  const copy = async () => {
    try { await navigator.clipboard.writeText(person.email) } catch { // no clipboard on addresses without https: copy the old way
      const box = Object.assign(document.createElement('textarea'), { value: person.email, readOnly: true })
      box.style.cssText = 'position:fixed;top:0;opacity:0'; document.body.append(box); box.select()
      const done = document.execCommand('copy'); box.remove(); if (!done) return
    }
    setOk(true); setTimeout(() => setOk(false), 2200)
  }
  return (
    <footer id="contact" className={`contact ${full ? '' : 'compact'}`} ref={ref} data-look="orange">
      <Kinetic as={full ? 'h1' : 'h2'}>Got footage? Let’s cut it.</Kinetic>
      <a className="bigmail" href={`mailto:${person.email}`}>{person.email}</a>
      <div className="con-row">
        <Magnetic><button className="btn solid" onClick={copy} aria-live="polite">{ok ? 'Email copied' : 'Copy email'}</button></Magnetic>
        <Magnetic><a className="btn" href={`tel:${person.phone.replace(/\s/g, '')}`}>{person.phone}</a></Magnetic>
        <Magnetic><a className="btn" href={person.linkedin}>LinkedIn</a></Magnetic>
        <Magnetic><a className="btn" href={person.behance}>Behance</a></Magnetic>
      </div>
      <p className="end">Hemanathan K. Chennai, Tamil Nadu. Available for full-time work.</p>
    </footer>
  )
}
