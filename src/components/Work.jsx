import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { gsap, ScrollTrigger, useGSAP, reduced, fine, lenis } from '../lib/motion.js'
import { to } from '../lib/site.js'
import { watch } from '../lib/youtube.js'
import { cats, person, photos, projects, videos } from '../data.js'
import Media from './Media.jsx'
import Kinetic from './Kinetic.jsx'
import Photos from './Photos.jsx'
import { Magnetic } from './Chrome.jsx'
import { Length, Player, Videos, play } from './Videos.jsx'

function Card({ p }) {
  const [hot, setHot] = useState(false), pic = useRef()
  // touch screens have no hover, so the card nearest the middle plays
  useEffect(() => {
    if (fine || reduced) return
    const io = new IntersectionObserver(([e]) => setHot(e.isIntersecting), { rootMargin: '-35% -20% -35% -20%' }); io.observe(pic.current); return () => io.disconnect()
  }, [])
  return (
    <a className={`card ${p.coverVideo || p.poster ? 'has-whole' : ''}`} href={to(`work/${p.slug}/`)}
      onPointerEnter={() => fine && setHot(true)} onPointerLeave={() => fine && setHot(false)} onFocus={() => setHot(true)} onBlur={() => setHot(false)}>
      <span className="card-pic" ref={pic}><span className={`card-zoom ${p.coverVideo || p.poster ? 'still' : ''}`}><Media project={p} playing={hot} max={1000} /></span></span>
      <span className="card-t"><b>{p.title}</b><span>{p.sub}</span></span>
    </a>
  )
}

/** The row stays on screen while scrolling down slides it sideways, on every screen size. On touch screens a sideways swipe moves it too. */
export function Showcase() {
  const ref = useRef(), track = useRef(), swipe = useRef(null), list = projects.filter((p) => p.featured)
  useGSAP(() => {
    if (reduced) return
    const dist = () => Math.max(0, track.current.scrollWidth - innerWidth)
    const setH = () => { ref.current.style.height = dist() + innerHeight + 'px' }
    setH(); ScrollTrigger.addEventListener('refreshInit', setH)
    const run = gsap.to(track.current, { x: () => -dist(), ease: 'none', scrollTrigger: { trigger: ref.current, start: 'top top', end: 'bottom bottom', scrub: 0.5, invalidateOnRefresh: true } })
    gsap.fromTo('.show-t', { fontStretch: '50%' }, { fontStretch: () => (innerWidth < 900 ? '100%' : '150%'), ease: 'none', scrollTrigger: { trigger: ref.current, start: 'top 90%', end: 'top top', scrub: true, invalidateOnRefresh: true } })
    gsap.utils.toArray('.card').forEach((el) => {
      const z = el.querySelector('.card-zoom'), pic = el.querySelector('.card-pic'), r = getComputedStyle(pic).borderTopLeftRadius
      if (!z.classList.contains('still')) gsap.fromTo(z, { xPercent: -9 }, { xPercent: 9, ease: 'none', scrollTrigger: { trigger: el, containerAnimation: run, start: 'left right', end: 'right left', scrub: true } })
      gsap.fromTo(pic, { clipPath: `inset(12% 0% 12% 60% round ${r})` }, { clipPath: `inset(0% 0% 0% 0% round ${r})`, ease: 'none', scrollTrigger: { trigger: el, containerAnimation: run, start: 'left 100%', end: 'left 55%', scrub: true } })
    })
    return () => ScrollTrigger.removeEventListener('refreshInit', setH)
  }, { scope: ref })
  const drop = () => { swipe.current = null }
  const drag = reduced ? {} : {
    onPointerDown: (e) => { swipe.current = e.pointerType === 'touch' ? { x: e.clientX, v: 0 } : null },
    onPointerMove: (e) => { const s = swipe.current; if (!s) return; const d = s.x - e.clientX; s.x = e.clientX; s.v = s.v * 0.6 + d * 0.4; scrollBy({ top: d, behavior: 'instant' }) },
    onPointerUp: () => { const v = swipe.current?.v || 0; drop(); if (Math.abs(v) > 2) lenis?.scrollTo(scrollY + v * 14, { duration: 0.9 }) }, // a flick keeps rolling
    onPointerCancel: drop, // the browser took over: an ordinary up or down scroll
  }
  return (
    <section id="work" className="show" ref={ref} data-look="cream">
      <div className="show-pin" {...drag}><div className="show-track" ref={track}>
        <div className="show-head"><h2 className="show-t">Film<br />events</h2><p>Audio launches and an award show, cut from many cameras into one evening.</p></div>
        {list.map((p) => <Card key={p.slug} p={p} />)}
        <div className="show-more"><Magnetic><a className="btn solid" href={to('work/')}>See all {projects.length} projects</a></Magnetic></div>
      </div></div>
    </section>
  )
}

function rows(n) { // fill every row: 2,3,2,3… with no orphan holes
  const out = []; let left = n, i = 0
  while (left > 0) {
    let t = Math.min(i % 2 ? 3 : 2, left); if (left - t === 1) t = t === 2 ? 3 : 2
    out.push(...(t === 1 ? [12] : t === 2 ? (i % 4 ? [5, 7] : [7, 5]) : [4, 4, 4])); left -= t; i++
  }
  return out
}

export function Gallery() {
  const ref = useRef(), [cat, setCat] = useState(cats[0]), list = projects.filter((p) => cat === cats[0] || p.cat === cat), span = rows(list.length)
  useEffect(() => { const id = setTimeout(() => ScrollTrigger.refresh(), 750); return () => clearTimeout(id) }, [cat])
  return (
    <section id="gallery" className="gallery" ref={ref} data-look="cream">
      <div className="gal-top"><Kinetic as="h1">All work</Kinetic>
        <div className="filters" role="group" aria-label="Filter projects">
          {cats.map((c) => <button key={c} aria-pressed={c === cat} onClick={() => setCat(c)}>{c === cat && <motion.i layoutId="fpill" style={{ borderRadius: 999 }} transition={{ type: 'spring', stiffness: 420, damping: 34 }} />}<span>{c}</span></button>)}
        </div>
      </div>
      <div className="grid">
        <AnimatePresence mode="popLayout" initial={false}>
          {list.map((p, i) => (
            <motion.div key={p.slug} layout className="cell" style={{ '--s': span[i] }} initial={{ opacity: 0, scale: 0.86 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.86 }} transition={{ duration: reduced ? 0 : 0.55, ease: [0.16, 1, 0.3, 1] }}>
              <motion.div className="cell-in" initial={reduced ? false : 'off'} whileInView="on" viewport={{ once: true, amount: 0.2 }}
                variants={{ off: {}, on: {} }}>
                <motion.div variants={{ off: { clipPath: i % 2 ? 'inset(100% 0% 0% 0%)' : 'inset(0% 100% 0% 0%)' }, on: { clipPath: 'inset(-3% -3% -3% -3%)', transition: { duration: 1, delay: (i % 3) * 0.09, ease: [0.16, 1, 0.3, 1] } } }}><Card p={p} /></motion.div>
              </motion.div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
      <p className="more">More travel photos and the full image sets are on <a href={person.behance}>Behance</a>.</p>
    </section>
  )
}

/** One project, on its own page. */
export function Project({ slug }) {
  const [vid, setVid] = useState(null), p = projects.find((x) => x.slug === slug) || projects[0], lead = p.coverVideo, whole = lead || p.poster, rest = p.videos.filter((v) => v !== lead), next = projects[(projects.indexOf(p) + 1) % projects.length]
  const up = (d) => (reduced ? {} : { initial: { y: '110%' }, animate: { y: 0 }, transition: { duration: 0.95, delay: d, ease: [0.16, 1, 0.3, 1] } })
  return (
    <article className="view" data-look="cream">
      <div className={`view-hero ${whole ? 'film' : ''}`}>{!whole && <motion.div className="view-pic" initial={reduced ? false : { scale: 1.3 }} animate={{ scale: 1 }} transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}><Media project={p} playing /></motion.div>}
        <h1>{p.title.split(' ').map((w, i) => <span className="line" key={i}><motion.span {...up(0.2 + i * 0.08)}>{w} </motion.span></span>)}</h1>
        {lead && <a className="view-film" href={watch(lead)} aria-label={`Play ${videos[lead][0]}`} onClick={play(lead, setVid)}><Media project={p} /><Length secs={videos[lead][3]} /></a>}
        {!lead && whole && <div className="view-film"><Media project={p} /></div>}
      </div>
      {lead && <Player id={vid} onClose={() => setVid(null)} />}
      <div className="view-body">
        <div><p className="lead">{p.text}</p><div className="con-row"><a className="btn" href={p.url}>See it on Behance</a><a className="btn" href={to('work/')}>All work</a></div></div>
        <dl><dt>Type</dt><dd>{p.sub}</dd>{p.credit && <><dt>With</dt><dd>{p.credit}</dd></>}{p.tools.length > 0 && <><dt>{p.cat === 'Photography' ? 'Camera' : 'Made with'}</dt><dd>{p.tools.join(', ')}</dd></>}</dl>
      </div>
      {rest.length > 0 && <div className="view-vids"><h2>{lead ? 'More videos' : 'Watch'}</h2><Videos ids={rest} /></div>}
      {photos[p.slug] && <div className="view-vids"><h2>Photos</h2><Photos list={photos[p.slug]} name={p.title} />{p.total && <a className="btn all-phos" href={p.url}>See all {p.total} photos on Behance</a>}</div>}
      <a className="view-next" href={to(`work/${next.slug}/`)}><Media project={next} playing={false} /><span>Next project<b>{next.title}</b></span></a>
    </article>
  )
}
