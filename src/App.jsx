import { useCallback, useEffect, useState } from 'react'
import { MotionConfig } from 'framer-motion'
import { gsap, ScrollTrigger, startLenis, useGSAP, reduced } from './lib/motion.js'
import { page, slug, to } from './lib/site.js'
import { projects } from './data.js'
import { Backdrop, Loader, Timeline, TopBar } from './components/Chrome.jsx'
import Hero from './components/Hero.jsx'
import Reel from './components/Reel.jsx'
import Highlight from './components/Highlight.jsx'
import { Gallery, Project, Showcase } from './components/Work.jsx'
import { News, Selected } from './components/Videos.jsx'
import { About, Career, Contact, Process } from './components/Story.jsx'

// links from the old one-page site (/#siima-2023) go to the project's own page
const old = page === 'home' && projects.find((p) => p.slug === location.hash.slice(1))
if (old) location.replace(to(`work/${old.slug}/`))

// the film leader runs once per visit, on the home page only
const seen = () => { try { return !!sessionStorage.getItem('leader') } catch { return false } }
const LEADER = page === 'home' && !reduced && !seen()

function Home() {
  const [ready, setReady] = useState(!LEADER)
  const done = useCallback(() => { try { sessionStorage.setItem('leader', '1') } catch { /* private mode */ } setReady(true) }, [])
  return <>{LEADER && <Loader onDone={done} />}<Hero ready={ready} /><Reel /><Highlight /><Showcase /><News /></>
}

const PAGES = {
  home: () => <Home />,
  work: () => <><Gallery /><Selected /></>,
  about: () => <><About /><Process /></>,
  career: () => <Career />,
  contact: () => <Contact full />,
  project: () => <Project slug={slug} />,
}

export default function App() {
  useEffect(startLenis, [])
  useEffect(() => { document.fonts.ready.then(() => ScrollTrigger.refresh()); const t = setTimeout(() => ScrollTrigger.refresh(), 900); return () => clearTimeout(t) }, [])
  // links like work/#videos: the section only exists once the page is drawn
  useEffect(() => { const el = location.hash.length > 1 && document.getElementById(location.hash.slice(1)); if (el) document.fonts.ready.then(() => el.scrollIntoView()) }, [])
  // the stage light changes as sections arrive
  useGSAP(() => {
    gsap.utils.toArray('[data-look]:not(html)').forEach((s) => ScrollTrigger.create({ trigger: s, start: 'top 55%', end: 'bottom 55%', onToggle: (t) => t.isActive && (document.documentElement.dataset.look = s.dataset.look) }))
  })
  return (
    <MotionConfig reducedMotion="user">
      <Backdrop /><TopBar />
      <main>{(PAGES[page] || PAGES.home)()}</main>
      {page !== 'contact' && <Contact />}
      <Timeline />
    </MotionConfig>
  )
}
