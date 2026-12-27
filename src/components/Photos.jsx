import { useEffect, useRef, useState } from 'react'
import * as motion from '../lib/motion.js'
import { photo, small } from '../lib/behance.js'

/** Photos in rows, each whole and at its own shape. A click opens one large; the arrow keys or buttons move to the next. */
export default function Photos({ list, name }) {
  const box = useRef(), [n, setN] = useState(null), open = n !== null, [file, alt, r = 1.5] = list[n ?? 0]
  const go = (d) => setN((i) => (i + d + list.length) % list.length)
  useEffect(() => {
    if (!open) return
    box.current.showModal(); box.current.querySelector('.next').focus(); motion.lenis?.stop()
    return () => motion.lenis?.start()
  }, [open])
  return (
    <>
      <ul className="phos">
        {list.map(([f, what, shape = 1.5], i) => (
          <li key={f} style={{ '--r': shape }}><button aria-label={`Open photo: ${what}`} onClick={() => setN(i)}>
            <img src={small(f)} srcSet={`${small(f)} 600w, ${photo(f)} ${f.match(/\d+/)[0]}w`} sizes="(max-width: 899px) 46vw, 31vw" alt="" loading="lazy" decoding="async" />
          </button></li>
        ))}
      </ul>
      <dialog className="vid-box pho-box" ref={box} style={{ '--r': r }} aria-label={`${name} photos`} onClose={() => setN(null)} onClick={(e) => e.target === e.currentTarget && box.current.close()}
        onKeyDown={(e) => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) go(d) }}>
        {open && <>
          <img key={file} src={photo(file)} alt={alt} style={{ backgroundImage: `url(${small(file)})` }} />
          <div><b>{n + 1} of {list.length}</b><button className="btn" onClick={() => go(-1)}>Back</button><button className="btn next" onClick={() => go(1)}>Next</button><button className="btn solid" onClick={() => box.current.close()}>Close</button></div>
        </>}
      </dialog>
    </>
  )
}
