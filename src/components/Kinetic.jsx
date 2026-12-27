import { useRef } from 'react'
import { gsap, SplitText, useGSAP, reduced } from '../lib/motion.js'

/** Heading whose characters rise out of a mask while their width stretches open. */
export default function Kinetic({ as: Tag = 'h2', children, className = '', delay = 0 }) {
  const ref = useRef()
  useGSAP(() => {
    if (reduced) return
    SplitText.create(ref.current, {
      type: 'lines,words,chars', mask: 'lines', linesClass: 'line', autoSplit: true,
      onSplit: (s) => gsap.from(s.chars, {
        yPercent: 115, fontStretch: '50%', duration: 1.1, delay, stagger: { each: 0.022, from: 'start' },
        scrollTrigger: { trigger: ref.current, start: 'top 86%', once: true },
      }),
    })
  }, { scope: ref })
  return <Tag ref={ref} className={`kinetic ${className}`}>{children}</Tag>
}
