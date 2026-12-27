// The hero's 3D set, loaded lazily: a looped strip of film whose frames are the channel logos,
// with his portrait standing inside the loop, plus keyframe diamonds, a play head and a reel.
// Pointer and scroll speed drive it.
import { useEffect, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { channels, person } from '../data.js'
import { to } from '../lib/site.js'

// One canvas holds every channel logo once and runs twice round the loop. The two sides of the film
// read it in opposite directions, so a logo is never mirrored, whichever side faces the camera.
function filmTextures(done) {
  const n = channels.length, cw = 390, H = 216, w = cw * n, cv = document.createElement('canvas'); cv.width = w * 2; cv.height = H * 2
  const c = cv.getContext('2d'); c.scale(2, 2); c.fillStyle = '#1a1a1a'; c.fillRect(0, 0, w, H)
  const holes = Math.round(w / 34), gap = w / holes; c.globalCompositeOperation = 'destination-out'
  for (let i = 0; i < holes; i++) for (const y of [8, H - 20]) { c.beginPath(); c.roundRect((i + 0.5) * gap - 7.5, y, 15, 12, 3); c.fill() }
  c.globalCompositeOperation = 'source-over'
  const inner = new THREE.CanvasTexture(cv); inner.wrapS = THREE.RepeatWrapping; inner.colorSpace = THREE.SRGBColorSpace; inner.anisotropy = 8; inner.repeat.x = 2
  const outer = inner.clone(); outer.repeat.x = -2
  channels.forEach((ch, i) => {
    const img = new Image()
    img.onload = () => { c.save(); c.beginPath(); c.roundRect(i * cw + 8, 28, cw - 16, 160, 22); c.clip(); c.drawImage(img, i * cw + 8, 28, cw - 16, 160); c.restore(); inner.needsUpdate = outer.needsUpdate = true; done() }
    img.src = to(ch.logo)
  })
  return { inner, outer }
}
function ribbon() {
  const N = 320, W = 1.32, pos = [], uv = [], idx = [], P = new THREE.Vector3(), Q = new THREE.Vector3(), T = new THREE.Vector3(), S = new THREE.Vector3(), up = new THREE.Vector3(0, 1, 0)
  const at = (a, o) => o.set(4.1 * Math.cos(a), 1.25 * Math.sin(2 * a + 0.5), 2.5 * Math.sin(a))
  let len = 0; const L = [0]; for (let i = 1; i <= N; i++) { at(((i - 1) / N) * 2 * Math.PI, P); at((i / N) * 2 * Math.PI, Q); len += P.distanceTo(Q); L.push(len) }
  for (let i = 0; i <= N; i++) {
    const a = (i / N) * 2 * Math.PI; at(a, P); at(a + 0.01, Q); T.subVectors(Q, P).normalize()
    S.copy(up).addScaledVector(T, -up.dot(T)).normalize().applyAxisAngle(T, Math.sin(a) * 0.75 + 0.15)
    for (const s of [-1, 1]) { pos.push(P.x + S.x * s * W / 2, P.y + S.y * s * W / 2, P.z + S.z * s * W / 2); uv.push(L[i] / len, s < 0 ? 0 : 1) }
    if (i < N) { const k = i * 2; idx.push(k, k + 1, k + 2, k + 1, k + 3, k + 2) }
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals(); return g
}
// his cut-out photo on a yellow arch; the hair breaks out over the top
function Portrait({ still, tilt }) {
  const ref = useRef(), { invalidate } = useThree(), [tex, setTex] = useState(null)
  useEffect(() => {
    const img = new Image(); let t
    img.onload = () => {
      const pad = 6, w = 1090, h = 860, top = 96, cv = document.createElement('canvas'); cv.width = w + pad * 2; cv.height = h + pad * 2
      const c = cv.getContext('2d'); c.translate(pad, pad)
      const arch = () => c.roundRect(0, top, w, h - top, [330, 330, 70, 70])
      c.fillStyle = '#fec202'; c.beginPath(); arch(); c.fill()
      // below the arch's shoulder he stays inside it, above it he may stand proud
      c.beginPath(); c.rect(0, -pad, w * 0.62, top + 300); arch(); c.clip(); c.drawImage(img, 0, 0, w, (w * img.height) / img.width)
      t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; setTex(t); invalidate()
    }
    img.src = to(person.cutout)
    return () => { img.onload = null; t?.dispose() }
  }, [])
  // turn back towards the camera, so the face is never skewed by the loop's own turn
  useFrame(() => { const m = ref.current; if (!m) return; m.rotation.set(-tilt.current.rotation.x * 0.8, -tilt.current.rotation.y * 0.75, 0); m.material.opacity = still ? 1 : Math.min(1, m.material.opacity + 0.05) })
  return tex && <mesh ref={ref} position={[0.155, 0.5, 0]}><planeGeometry args={[4.28, 3.39]} /><meshBasicMaterial map={tex} transparent opacity={still ? 1 : 0} /></mesh>
}
// polygon with every corner rounded off by r
function soft(pts, r) {
  const s = new THREE.Shape(), n = pts.length, toward = (a, b) => { const d = Math.hypot(b[0] - a[0], b[1] - a[1]); return [a[0] + ((b[0] - a[0]) * r) / d, a[1] + ((b[1] - a[1]) * r) / d] }
  pts.forEach((p, i) => { const a = toward(p, pts[(i + n - 1) % n]), b = toward(p, pts[(i + 1) % n]); i ? s.lineTo(...a) : s.moveTo(...a); s.quadraticCurveTo(...p, ...b) })
  s.closePath(); return s
}
function playShape() {
  const s = soft([[-0.46, -0.6], [0.7, 0], [-0.46, 0.6]], 0.26)
  return new THREE.ExtrudeGeometry(s, { depth: 0.28, bevelSize: 0.13, bevelThickness: 0.13, bevelSegments: 5 }).center()
}
// keyframe marker
function keyShape() {
  return new THREE.ExtrudeGeometry(soft([[0, -0.36], [0.36, 0], [0, 0.36], [-0.36, 0]], 0.16), { depth: 0.16, bevelSize: 0.07, bevelThickness: 0.07, bevelSegments: 5 }).center()
}
function reelShape() {
  const s = new THREE.Shape().absarc(0, 0, 0.8, 0, Math.PI * 2)
  for (let i = 0; i < 5; i++) { const a = (i / 5) * Math.PI * 2; s.holes.push(new THREE.Path().absarc(Math.cos(a) * 0.47, Math.sin(a) * 0.47, 0.18, 0, Math.PI * 2, true)) }
  s.holes.push(new THREE.Path().absarc(0, 0, 0.09, 0, Math.PI * 2, true))
  return new THREE.ExtrudeGeometry(s, { depth: 0.12, bevelSize: 0.03, bevelThickness: 0.03, bevelSegments: 2, curveSegments: 28 }).center()
}

function Set3D({ still, onReady }) {
  const root = useRef(), bits = useRef(), { viewport, size, invalidate } = useThree(), look = useRef({ x: 0, y: 0, v: 0, s: 0 }), run = useRef(0.7) // starts with the first channel in front
  const tex = useMemo(() => filmTextures(invalidate), []), geo = useMemo(ribbon, []), play = useMemo(playShape, []), reel = useMemo(reelShape, [])
  const narrow = viewport.width < 7
  // on tall screens the film sits midway between the header and the sentence below it
  const mid = useMemo(() => { const say = document.querySelector('.say'); return say ? (0.5 - (76 + say.offsetTop) / 2 / size.height) * viewport.height : 0.75 }, [size, viewport.height])
  useEffect(() => {
    onReady(); const m = (e) => { look.current.x = e.clientX / innerWidth - 0.5; look.current.y = e.clientY / innerHeight - 0.5 }
    addEventListener('pointermove', m, { passive: true }); return () => removeEventListener('pointermove', m)
  }, [])
  useFrame((st, dt) => {
    const l = look.current, t = still ? 2 : st.clock.elapsedTime, d = Math.min(dt, 0.05)
    const dv = Math.abs(scrollY - l.s); l.s = scrollY; l.v += (Math.min(dv / 60, 2) - l.v) * 0.08
    if (!still) run.current += d * (0.024 + l.v * 0.24)
    tex.inner.offset.x = -run.current; tex.outer.offset.x = run.current
    const r = root.current, p = Math.min(scrollY / innerHeight, 1)
    r.rotation.y += (l.x * 0.5 + Math.sin(t * 0.2) * 0.12 + p * 0.9 - r.rotation.y) * 0.05
    r.rotation.x += (l.y * 0.3 + 0.12 - r.rotation.x) * 0.05
    r.position.y = (narrow ? mid : 0.75) + p * 1.6
    bits.current.children.forEach((m, i) => { m.position.y = m.userData.y + Math.sin(t * 0.8 + i * 1.9) * 0.16; if (i) { m.rotation.x += d * 0.15; m.rotation.y += d * (0.25 + i * 0.05) } else { m.rotation.y = -0.35 + Math.sin(t * 0.6) * 0.4; m.rotation.z = Math.sin(t * 0.4) * 0.1 } m.position.x = m.userData.x + l.x * (0.4 + i * 0.22) })
  })
  const B = ({ p, g, c, s = 1, r = [0, 0, 0] }) => <mesh geometry={g} position={p} rotation={r} scale={s} userData={{ x: p[0], y: p[1] }}><meshStandardMaterial color={c} emissive={c} emissiveIntensity={0.3} roughness={0.45} metalness={0} /></mesh>
  const key = useMemo(keyShape, [])
  return (
    <>
      <ambientLight intensity={1.7} color="#fff2e2" />
      <pointLight position={[-5, 3, 4]} intensity={26} color="#fff2e2" /><pointLight position={[5, 4, 3]} intensity={26} color="#fff2e2" /><pointLight position={[0, -4, 3]} intensity={10} color="#ffd9c0" />
      <group ref={root} position={[narrow ? 0 : Math.min(3.2, viewport.width * 0.25), 0.7, 0]} scale={narrow ? 0.29 + viewport.width * 0.11 : Math.min(1, viewport.width / 12.6)}>
        {[[tex.outer, THREE.FrontSide], [tex.inner, THREE.BackSide]].map(([map, side]) => <mesh key={side} geometry={geo}><meshStandardMaterial map={map} emissiveMap={map} emissive="#ffffff" emissiveIntensity={0.28} side={side} alphaTest={0.5} roughness={0.65} /></mesh>)}
        {person.cutout && <Portrait still={still} tilt={root} />}
        <group ref={bits}>
          <B g={play} p={[2.4, 1.5, 0.4]} c="#fff2e2" s={0.42} r={[0.2, -0.5, 0]} />
          <B g={key} p={[-4.6, 1.7, -0.5]} c="#fec202" /><B g={key} p={[-2.6, 1.9, -1.6]} c="#2ecd70" s={0.8} />
          <B g={reel} p={[3.5, -0.75, 1]} c="#fff2e2" s={0.85} r={[0.4, 0.6, 0]} />
        </group>
      </group>
    </>
  )
}

export default function FilmStrip3D({ still }) {
  const box = useRef(), [on, setOn] = useState(true), [ready, setReady] = useState(false)
  useEffect(() => { const io = new IntersectionObserver(([e]) => setOn(e.isIntersecting)); io.observe(box.current); return () => io.disconnect() }, [])
  return (
    <div className={`strip3d ${ready ? 'ready' : ''}`} ref={box}>
      {/* offsetSize: measure the layout size, not the size mid-way through the opening zoom */}
      <Canvas flat resize={{ offsetSize: true }} dpr={[1, 1.5]} camera={{ position: [0, 0, 8.4], fov: 42 }} gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }} frameloop={still ? 'demand' : on ? 'always' : 'never'}>
        <Set3D still={still} onReady={() => setReady(true)} />
      </Canvas>
    </div>
  )
}
