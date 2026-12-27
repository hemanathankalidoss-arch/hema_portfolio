import { useEffect, useRef, useState } from 'react'
import { gsap, useGSAP, reduced } from '../lib/motion.js'
import { picks, REEL, videos } from '../data.js'
import { to } from '../lib/site.js'
import { pic, watch } from '../lib/youtube.js'
import { embed, play, Player } from './Videos.jsx'

// seconds: a picture stays for STILL, a video for SHOT. Each video loads out of sight behind the pictures and is shown
// once it has run for LEAD, when YouTube's own title and buttons have faded. If it has not started after WAIT, another is tried.
const STILL = 3.2, SHOT = 8, LEAD = 4.2, WAIT = 40
const from = (id) => Math.round(videos[id][3] * 0.35) // past the intro
const canPlay = embed && location.protocol.startsWith('http') && !navigator.connection?.saveData

let api
const loadApi = () => (api ??= new Promise((ok, fail) => {
  window.onYouTubeIframeAPIReady = () => ok(window.YT)
  document.head.append(Object.assign(document.createElement('script'), { src: 'https://www.youtube.com/iframe_api', onerror: fail }))
}))

/** His YouTube videos, cut together without sound, with their pictures in between. If they cannot play, the pictures carry on alone. */
function ReelVideos({ near, on, shot, cut }) {
  const box = useRef(), yt = useRef({ at: 0 })
  useEffect(() => () => { yt.current.p?.destroy(); yt.current = { gone: true } }, [])
  useEffect(() => { for (const k of [1, 2]) new Image().src = pic(picks[(yt.current.at + k) % picks.length]) }, [shot])
  useEffect(() => { // the player itself loads as soon as the section comes near
    const y = yt.current
    if (!near || !canPlay || y.asked) return
    y.asked = true
    loadApi().then((YT) => {
      if (y.gone || !box.current) return
      y.p = new YT.Player(box.current.appendChild(document.createElement('div')), {
        host: 'https://www.youtube-nocookie.com', width: '100%', height: '100%',
        playerVars: { autoplay: 1, mute: 1, controls: 0, disablekb: 1, fs: 0, rel: 0, playsinline: 1, iv_load_policy: 3 },
        events: {
          onReady: () => { y.p.mute(); y.ready = true }, onError: () => { y.bad = true },
          onStateChange: (e) => { if (e.data === 1) y.p.unloadModule?.('captions') }, // YouTube switches subtitles on when there is no sound
        },
      })
    }).catch(() => {})
  }, [near])
  useEffect(() => {
    const y = yt.current, take = () => (y.at = (y.at + 1) % picks.length)
    if (!on) { if (y.ready) y.p.stopVideo(); return } // not paused: a paused YouTube video shows its own buttons
    let t = 0, wait = 0, stall = 0, live = false, next = null, last = performance.now()
    const timer = setInterval(() => {
      const now = performance.now(), dt = Math.min((now - last) / 1000, 0.5); last = now; t += dt; wait += dt
      if (!live && next !== null && (y.bad || wait > WAIT)) next = null
      if (y.ready && next === null && t > 0.6) { next = take(); wait = 0; y.bad = false; y.p.loadVideoById(picks[next], from(picks[next])) } // once the picture has wiped in
      stall = live && y.p.getPlayerState() !== 1 ? stall + dt : 0
      if (t < (live ? SHOT : STILL) && stall < 1) return
      const clean = !live && next !== null && y.p.getPlayerState() === 1 && y.p.getVideoUrl().includes(picks[next]) && y.p.getCurrentTime() - from(picks[next]) > LEAD
      t = 0
      if (clean) { live = true; cut((s) => ({ ...s, i: next, live })); return }
      if (live) { live = false; next = null }
      const i = take(); cut({ i, still: i, live })
    }, 200)
    return () => { clearInterval(timer); cut((s) => ({ i: s.i, still: s.i, live: false })) }
  }, [on, cut])
  return (
    <>
      <img className="reel-blur" src={pic(picks[shot.i], 'mqdefault')} alt="" />
      <div className="reel-yt" ref={box} inert />
      <img key={shot.still} className={`reel-pic ${shot.live ? 'gone' : ''}`} src={pic(picks[shot.still])} alt="" />
    </>
  )
}

export default function Reel() {
  const ref = useRef(), vid = useRef(), [playing, setPlaying] = useState(!reduced), [near, setNear] = useState(false), [seen, setSeen] = useState(false), [shot, cut] = useState({ i: 0, still: 0, live: false }), [full, setFull] = useState(null)
  const on = playing && seen && !full, id = picks[shot.i]
  useEffect(() => { if (vid.current) on ? vid.current.play().catch(() => {}) : vid.current.pause() }, [on])
  useEffect(() => {
    let half = false; const set = () => setSeen(half && !document.hidden)
    const io = new IntersectionObserver(([e]) => { if (e.intersectionRatio > 0.02) setNear(true); half = e.intersectionRatio >= 0.5; set() }, { threshold: [0.03, 0.5] }); io.observe(ref.current.querySelector('.reel-pin'))
    document.addEventListener('visibilitychange', set)
    return () => { io.disconnect(); document.removeEventListener('visibilitychange', set) }
  }, [])
  useGSAP(() => {
    if (reduced) return
    const f = ref.current.querySelector('.reel-frame'), r = getComputedStyle(f).borderTopLeftRadius
    // the closed window is video-shaped and the video just fills it; on tall screens it starts almost as wide as the screen
    const ratio = () => f.offsetWidth / f.offsetHeight, side = () => (ratio() < 1.5 ? 6 : 33), wide = () => 1 - side() / 50
    const shut = () => { const y = 50 - 28.125 * wide() * ratio(); return `inset(${y}% ${side()}% ${y}% ${side()}% round ${r})` }
    gsap.timeline({ scrollTrigger: { trigger: ref.current, start: 'top top', end: 'bottom bottom', scrub: 0.4, invalidateOnRefresh: true } })
      .fromTo(f, { clipPath: shut }, { clipPath: `inset(1.6% 1% 1.6% 1% round ${r})`, ease: 'power2.inOut', duration: 0.62 }, 0)
      .fromTo('.reel-in', { scale: () => 1.01 * wide() * (ratio() < 1.5 ? 1 : Math.min(1, ratio() / (16 / 9))) }, { scale: 1, ease: 'power2.inOut', duration: 0.62 }, 0)
      .fromTo('.rw-l', { fontStretch: '105%', x: 0 }, { fontStretch: '50%', xPercent: -130, ease: 'power2.in', duration: 0.3 }, 0.02)
      .fromTo('.rw-r', { fontStretch: '105%', x: 0 }, { fontStretch: '50%', xPercent: 130, ease: 'power2.in', duration: 0.3 }, 0.02)
      .to('.reel-words', { autoAlpha: 0, duration: 0.08 }, 0.26)
      .fromTo('.reel-btn', { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.08 }, 0.6).to({}, { duration: 0.3 })
  }, { scope: ref })
  return (
    <section id="reel" className="reel" ref={ref} data-look="black">
      <div className="reel-pin">
        <h2 className="reel-words"><span className="rw-l">Roll </span><span className="rw-r">the reel</span></h2>
        <div className="reel-frame" onClick={() => setPlaying(!playing)}>
          <div className="reel-in">{REEL ? <video ref={vid} src={to(REEL)} muted loop playsInline preload="metadata" /> : <ReelVideos near={near && playing} on={on} shot={shot} cut={cut} />}</div>
        </div>
        {!REEL && <a className="btn reel-btn reel-now" href={watch(id)} aria-label={`Watch ${videos[id][0]}`} onClick={play(id, setFull)}><span>{videos[id][0]}</span></a>}
        <button className="btn reel-btn" onClick={() => setPlaying(!playing)}>{playing ? 'Pause reel' : 'Play reel'}</button>
      </div>
      <Player id={full} onClose={() => setFull(null)} />
    </section>
  )
}
