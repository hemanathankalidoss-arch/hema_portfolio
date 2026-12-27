// YouTube videos as picture cards. A click opens the video over the page; without that it is a plain link to YouTube.
import { useEffect, useRef, useState } from 'react'
import * as motion from '../lib/motion.js'
import { to } from '../lib/site.js'
import { pic, watch } from '../lib/youtube.js'
import { newsPicks, picks, projects, videos } from '../data.js'
import Kinetic from './Kinetic.jsx'
import { Magnetic } from './Chrome.jsx'

export const embed = window.self === window.top
/** Click handler for a video link: plays it here, unless the visitor asked for a new tab or the site is inside a frame. */
export const play = (id, open) => (e) => { if (embed && !e.metaKey && !e.ctrlKey) { e.preventDefault(); open(id) } }
// the black bars on the 480 and 640 sizes are cropped off by the 16:9 frame
const sizes = [['mqdefault', 320], ['hqdefault', 480], ['sddefault', 640], ['maxresdefault', 1280]]
export const time = (s) => { const h = Math.floor(s / 3600), m = Math.floor(s / 60) % 60, z = (n) => String(n).padStart(2, '0'); return (h ? `${h}:${z(m)}` : m) + ':' + z(s % 60) }
// widths out of 12 columns, chosen so every row is full; 'big' also takes two rows
function widths(n) {
  if (n === 3) return ['8 big', 4, 4]
  const lead = [n === 4 ? [6, 6, 6, 6] : [], ['6 big'], [6, 6], [4, 4, 4]][n % 4]
  return Array.from({ length: n }, (_, i) => lead[i] ?? 3)
}

/** The video over the page. `id` null means closed. */
export function Player({ id, onClose }) {
  const box = useRef()
  useEffect(() => {
    if (!id) return
    box.current.showModal(); box.current.querySelector('button').focus(); motion.lenis?.stop() // focus on Close keeps Esc working
    return () => motion.lenis?.start()
  }, [id])
  return (
    <dialog className="vid-box" ref={box} aria-label={id ? videos[id][0] : 'Video'} onClose={onClose} onClick={(e) => e.target === e.currentTarget && box.current.close()}>
      {id && <>
        <iframe title={videos[id][0]} src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1`} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen />
        <div><b>{videos[id][0]}</b><a className="btn" href={watch(id)}>Open on YouTube</a><button className="btn solid" onClick={() => box.current.close()}>Close</button></div>
      </>}
    </dialog>
  )
}

export const Length = ({ secs }) => <i className="vid-len"><svg viewBox="0 0 10 12" aria-hidden="true"><path d="M0 0l10 6-10 6z" /></svg>{time(secs)}</i>

/** `named`: say which project a video belongs to, for lists that mix projects. */
export function Videos({ ids, named }) {
  const [id, setId] = useState(null), size = widths(ids.length)
  return (
    <>
      <ul className="vids">
        {ids.map((v, i) => {
          const [title, channel, year, secs] = videos[v], [w, big] = String(size[i]).split(' '), from = (named && projects.find((p) => p.videos.includes(v))?.title) || channel, by = from.includes(year) ? from : `${from}, ${year}`
          return (
            <li key={v} style={{ '--w': w }} className={(w >= 6 ? 'wide ' : '') + (big || '')}>
              <a className="vid" href={watch(v)} aria-label={`Play ${title}, ${by}, ${time(secs)}`} onClick={play(v, setId)}>
                <span className="vid-pic">
                  <img src={pic(v, 'mqdefault')} srcSet={sizes.map(([s, px]) => `${pic(v, s)} ${px}w`).join(', ')} sizes={`(max-width: 899px) ${w >= 6 ? 92 : 46}vw, ${Math.round(w * 7.6)}vw`} alt="" loading="lazy" decoding="async" />
                  <Length secs={secs} />
                </span>
                <b>{title}</b><span>{by}</span>
              </a>
            </li>
          )
        })}
      </ul>
      <Player id={id} onClose={() => setId(null)} />
    </>
  )
}

/** Home page: the news side of his work, after the film events. */
export function News() {
  return (
    <section id="news" className="vid-sec" data-look="black">
      <div className="vid-top"><Kinetic>News and interviews</Kinetic><p>Cut for Sun News: long interviews, explainers, vlogs and quick news stories.</p></div>
      <Videos ids={newsPicks} />
      <div className="vid-act"><Magnetic><a className="btn solid" href={to('work/#videos')}>See {picks.length} videos</a></Magnetic></div>
    </section>
  )
}

/** Work page: the selected videos from every project. */
export function Selected() {
  return (
    <section id="videos" className="vid-sec" data-look="black">
      <div className="vid-top"><Kinetic>Videos</Kinetic><p>Live performances, speeches, award nights, interviews and news. Each one plays here.</p></div>
      <Videos ids={picks} named />
    </section>
  )
}
