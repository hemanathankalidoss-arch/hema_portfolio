import { useEffect, useRef } from 'react'
import { scenes } from '../lib/scenes.js'
import { reduced } from '../lib/motion.js'
import { to } from '../lib/site.js'
import { pic } from '../lib/youtube.js'

/** A project's picture. Uses a poster, a video's picture or real cover/preview files when set, else its drawn scene. Moves only while `playing` and on screen. */
export default function Media({ project, playing = false, start = 2, max = 1400 }) {
  const cv = useRef(), vid = useRef(), clock = useRef(start), play = useRef(playing), kick = useRef(() => {})
  play.current = playing && !reduced

  useEffect(() => {
    if (project.cover || project.coverVideo || project.poster) return
    const c = cv.current, ctx = c.getContext('2d', { alpha: false }), draw = scenes[project.scene]
    let raf = 0, last = 0, seen = false
    const paint = () => c.width > 1 && draw(ctx, c.width, c.height, clock.current)
    const loop = (now) => {
      raf = 0
      if (!seen || !play.current) return
      clock.current += Math.min((now - (last || now)) / 1000, 0.05); last = now
      paint(); raf = requestAnimationFrame(loop)
    }
    kick.current = () => { if (!raf) { last = 0; raf = requestAnimationFrame(loop) } }
    const size = () => {
      const k = Math.min(window.devicePixelRatio || 1, 1.5, max / (c.clientWidth || 1))
      const w = Math.round(c.clientWidth * k), h = Math.round(c.clientHeight * k)
      if (w && (w !== c.width || h !== c.height)) { c.width = w; c.height = h; if (seen) paint() }
    }
    const ro = new ResizeObserver(size); ro.observe(c)
    const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (seen) { size(); paint(); kick.current() } }, { rootMargin: '20%' })
    io.observe(c)
    return () => { ro.disconnect(); io.disconnect(); cancelAnimationFrame(raf) }
  }, [project, max])

  useEffect(() => {
    kick.current()
    if (vid.current) playing && !reduced ? vid.current.play().catch(() => {}) : vid.current.pause()
  }, [playing])

  // posters and video pictures have text up to the edges, so they are never cropped: a blurred copy fills whatever space is left
  const whole = project.poster ? [to(project.poster), to(project.poster)] : project.coverVideo && [pic(project.coverVideo, 'mqdefault'), pic(project.coverVideo)]
  if (whole) return <div className="media whole">{whole.map((src, i) => <img key={i} src={src} alt="" loading="lazy" />)}</div>
  if (project.cover) return (
    <div className="media">
      <img src={to(project.cover)} alt="" loading="lazy" />
      {project.preview && <video ref={vid} src={to(project.preview)} muted loop playsInline preload="none" className={playing ? 'on' : ''} />}
    </div>
  )
  return <canvas ref={cv} className="media" aria-hidden="true" />
}
