// Twelve small animated scenes, one per project. Each is draw(ctx, w, h, t).
// They are used as covers, hover previews, reel shots and film-strip frames.
const C = { ink: '#1a1a1a', deep: '#b82603', orange: '#fe390c', green: '#2ecd70', yellow: '#fec202', cream: '#fff2e2' }
const TAU = Math.PI * 2
const { sin, cos, abs, floor, max, min, PI } = Math
const hash = (n) => { const x = sin(n * 127.1) * 43758.5453; return x - floor(x) }
const ease = (x) => (x < 0 ? 0 : x > 1 ? 1 : x < 0.5 ? 4 * x * x * x : 1 - (-2 * x + 2) ** 3 / 2)

const fill = (c, w, h, col) => { c.fillStyle = col; c.fillRect(0, 0, w, h) }
const glow = (c, x, y, r, col, a = 1) => {
  const g = c.createRadialGradient(x, y, 0, x, y, r)
  g.addColorStop(0, col); g.addColorStop(1, col + '00')
  c.globalAlpha = a; c.fillStyle = g; c.fillRect(x - r, y - r, r * 2, r * 2); c.globalAlpha = 1
}
const disc = (c, x, y, r, col) => { c.fillStyle = col; c.beginPath(); c.arc(x, y, max(r, 0), 0, TAU); c.fill() }
const beam = (c, x, y, ang, len, spread, col, a) => {
  c.save(); c.translate(x, y); c.rotate(ang); c.globalAlpha = a
  const g = c.createLinearGradient(0, 0, 0, len)
  g.addColorStop(0, col); g.addColorStop(1, col + '00'); c.fillStyle = g
  c.beginPath(); c.moveTo(-spread * 0.07, 0); c.lineTo(spread * 0.07, 0); c.lineTo(spread, len); c.lineTo(-spread, len); c.fill()
  c.restore(); c.globalAlpha = 1
}
const crowd = (c, w, h, t, col) => {
  c.fillStyle = col; const n = 26
  for (let i = 0; i <= n; i++) {
    const r = w * 0.032 * (0.8 + hash(i) * 0.5), y = h - r * 0.7 - abs(sin(t * 3 + i * 1.7)) * h * 0.02
    c.beginPath(); c.arc((i / n) * w, y, r, 0, TAU); c.fill()
  }
}

export const scenes = {
  // two crossing pairs of stage beams make the double X
  doublex(c, w, h, t) {
    fill(c, w, h, C.yellow)
    for (const [x, k] of [[0.32, 0], [0.68, 1]]) {
      const a = 0.5 + sin(t * 0.9 + k) * 0.13
      beam(c, w * x - h * 0.5 * Math.tan(a), 0, -a, h * 1.35, h * 0.12, k ? C.deep : C.orange, 0.95)
      beam(c, w * x + h * 0.5 * Math.tan(a), 0, a, h * 1.35, h * 0.12, k ? C.deep : C.orange, 0.95)
    }
    crowd(c, w, h, t, C.ink)
  },
  // sun on a dust horizon, ringed by an equaliser
  miller(c, w, h, t) {
    const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, C.orange); g.addColorStop(0.45, '#ff7a1a'); g.addColorStop(0.72, C.yellow); fill(c, w, h, g)
    const x = w / 2, y = h * 0.62, r = min(w, h) * 0.2
    c.save(); c.translate(x, y); c.strokeStyle = C.cream; c.lineWidth = r * 0.06; c.lineCap = 'round'
    for (let i = 0; i < 56; i++) {
      const a = (i / 56) * TAU, l = r * (0.2 + 0.85 * abs(sin(t * 2.1 + i * 0.9) * cos(t * 1.3 + i * 0.37)))
      c.beginPath(); c.moveTo(cos(a) * r * 1.2, sin(a) * r * 1.2); c.lineTo(cos(a) * (r * 1.2 + l), sin(a) * (r * 1.2 + l)); c.stroke()
    }
    c.restore(); disc(c, x, y, r, C.cream)
    for (let k = 0; k < 3; k++) {
      c.fillStyle = [C.deep, '#6b1702', C.ink][k]; c.beginPath(); c.moveTo(0, h)
      for (let i = 0; i <= 40; i++) c.lineTo((i / 40) * w, h * (0.68 + k * 0.09) + sin(i * 0.35 + k * 2 + t * (0.12 + k * 0.1)) * h * 0.035)
      c.lineTo(w, h); c.fill()
    }
  },
  // award stage: spots from the rig and falling foil
  siima(c, w, h, t) {
    fill(c, w, h, C.deep); glow(c, w / 2, h, w * 0.75, '#fe390c', 1)
    c.globalCompositeOperation = 'lighter'
    for (let i = 0; i < 7; i++) beam(c, w * (i + 0.5) / 7, 0, sin(t * 0.8 + i * 0.9) * 0.45, h * 1.1, w * 0.07, i % 2 ? C.yellow : C.cream, 0.42)
    c.globalCompositeOperation = 'source-over'
    c.fillStyle = C.ink; c.beginPath(); c.ellipse(w / 2, h * 1.02, w * 0.42, h * 0.16, 0, 0, TAU); c.fill()
    for (let i = 0; i < 70; i++) {
      const y = ((hash(i) + t * (0.08 + hash(i + 9) * 0.12)) % 1.1) * h, x = (hash(i + 3) + sin(t + i) * 0.015) * w, s = w * 0.011
      c.save(); c.translate(x, y); c.rotate(i + t); c.scale(1, sin(t * 4 + i)); c.fillStyle = i % 3 ? C.yellow : C.cream; c.fillRect(-s, -s / 2, s * 2, s); c.restore()
    }
  },
  // sound rings hovering like a craft, with a beam below
  ayalaan(c, w, h, t) {
    fill(c, w, h, C.ink)
    for (let i = 0; i < 90; i++) { c.globalAlpha = 0.3 + 0.7 * abs(sin(t * 1.5 + i)); disc(c, hash(i) * w, hash(i + 50) * h, w * 0.0018 * (1 + hash(i + 7)), C.cream) }
    c.globalAlpha = 1
    const y = h * (0.4 + sin(t * 1.1) * 0.03)
    beam(c, w / 2, y, 0, h * 0.7, w * 0.24, C.green, 0.85)
    c.lineWidth = h * 0.012
    for (let i = 9; i >= 0; i--) {
      const r = w * (0.05 + i * 0.032) * (1 + 0.04 * sin(t * 5 - i * 0.8))
      c.strokeStyle = i % 3 === 0 ? C.yellow : i % 3 === 1 ? C.orange : C.cream
      c.beginPath(); c.ellipse(w / 2, y - (9 - i) * h * 0.012, r, r * 0.24, sin(t * 0.7) * 0.08, 0, TAU); c.stroke()
    }
    disc(c, w / 2, y - h * 0.12, h * 0.03, C.cream)
  },
  // no time to love: two hands that keep missing each other
  clock(c, w, h, t) {
    fill(c, w, h, C.yellow); const x = w / 2, y = h / 2, r = min(w, h) * 0.38
    disc(c, x, y, r * 1.12, C.cream)
    c.strokeStyle = C.ink; c.lineCap = 'round'
    for (let i = 0; i < 60; i++) {
      const a = (i / 60) * TAU, b = i % 5 === 0; c.lineWidth = r * (b ? 0.035 : 0.012)
      c.beginPath(); c.moveTo(x + cos(a) * r, y + sin(a) * r); c.lineTo(x + cos(a) * r * (b ? 0.86 : 0.93), y + sin(a) * r * (b ? 0.86 : 0.93)); c.stroke()
    }
    const a1 = t * 1.4, a2 = t * 1.4 + PI + sin(t * 0.7) * 2.2
    c.lineWidth = r * 0.05
    for (const [a, l, col] of [[a1, 0.78, C.orange], [a2, 0.58, C.ink]]) {
      c.strokeStyle = col; c.beginPath(); c.moveTo(x, y); c.lineTo(x + cos(a) * r * l, y + sin(a) * r * l); c.stroke()
      const s = r * 0.13, hx = x + cos(a) * r * l, hy = y + sin(a) * r * l
      c.fillStyle = col; c.beginPath(); c.moveTo(hx, hy + s); c.bezierCurveTo(hx - s * 1.7, hy - s * 0.1, hx - s * 0.8, hy - s * 1.3, hx, hy - s * 0.45); c.bezierCurveTo(hx + s * 0.8, hy - s * 1.3, hx + s * 1.7, hy - s * 0.1, hx, hy + s); c.fill()
    }
    disc(c, x, y, r * 0.06, C.ink)
  },
  // newsroom wall of tiles with a running lower third
  ticker(c, w, h, t) {
    fill(c, w, h, C.orange); const cols = 5, rows = 3, gw = w / cols, gh = (h * 0.78) / rows
    for (let i = 0; i < cols * rows; i++) {
      const x = (i % cols) * gw, y = floor(i / cols) * gh, k = floor(t * 0.8 + hash(i) * 6), p = ease(((t * 0.8 + hash(i) * 6) % 1) * 3)
      const col = [C.ink, C.cream, C.yellow, C.deep, C.orange]
      c.fillStyle = col[(k + i) % 5]; c.fillRect(x + 2, y + 2, gw - 4, gh - 4)
      c.fillStyle = col[(k + i + 1) % 5]; c.fillRect(x + 2, y + 2, (gw - 4) * p, gh - 4)
      c.fillStyle = C.green; c.fillRect(x + gw * 0.12, y + gh * 0.68, gw * 0.5 * p, gh * 0.09)
    }
    c.fillStyle = C.cream; c.fillRect(0, h * 0.78, w, h * 0.22); c.fillStyle = C.ink
    let x = -((t * w * 0.16) % (w * 1.2)); for (let i = 0; x < w; i++) { const l = w * (0.06 + hash(i % 12) * 0.13); c.fillRect(x, h * 0.86, l, h * 0.055); x += l + w * 0.025 }
    c.fillStyle = C.orange; c.fillRect(0, h * 0.78, w * 0.17, h * 0.22); disc(c, w * 0.085, h * 0.89, h * 0.035 * (1 + 0.25 * sin(t * 5)), C.cream)
  },
  // vertical frames being thumbed past
  phones(c, w, h, t) {
    fill(c, w, h, C.green); const pw = min(w * 0.2, h * 0.42), ph = pw * 1.7
    const cols = [C.orange, C.cream, C.ink, C.yellow, C.deep]
    for (let k = -2; k <= 2; k++) {
      const x = w / 2 + k * pw * 1.18, sp = t * (k % 2 ? -0.35 : 0.35) + k * 0.4, f = floor(sp), p = ease((sp - f) * 1.6)
      for (let j = -2; j <= 2; j++) {
        const y = h / 2 + (j - p) * ph * 1.08 + (k % 2) * ph * 0.3, n = ((f + j + k * 2) % 5 + 10) % 5
        c.fillStyle = cols[n]; c.beginPath(); c.roundRect(x - pw / 2, y - ph / 2, pw, ph, pw * 0.1); c.fill()
        c.fillStyle = cols[(n + 2) % 5]; c.beginPath(); c.moveTo(x - pw * 0.13, y - pw * 0.17); c.lineTo(x + pw * 0.19, y); c.lineTo(x - pw * 0.13, y + pw * 0.17); c.fill()
      }
    }
  },
  // the graph editor, driving a shape
  curves(c, w, h, t) {
    fill(c, w, h, C.ink); c.strokeStyle = '#ffffff16'; c.lineWidth = 1
    for (let i = 1; i < 16; i++) { c.beginPath(); c.moveTo((i * w) / 16, 0); c.lineTo((i * w) / 16, h); c.moveTo(0, (i * h) / 9); c.lineTo(w, (i * h) / 9); c.stroke() }
    const u = (t * 0.45) % 2, p = u < 1 ? u : 2 - u, k = 0.35 + 0.6 * abs(sin(t * 0.35))
    const X = (s) => 3 * (1 - s) ** 2 * s * k + 3 * (1 - s) * s * s * (1 - k) + s ** 3, Y = (s) => 3 * (1 - s) * s * s + s ** 3
    const px = (s) => w * (0.1 + 0.8 * X(s)), py = (s) => h * (0.86 - 0.72 * Y(s))
    c.lineWidth = h * 0.014; c.strokeStyle = C.orange; c.beginPath(); for (let i = 0; i <= 50; i++) c.lineTo(px(i / 50), py(i / 50)); c.stroke()
    c.lineWidth = h * 0.006; c.strokeStyle = C.yellow
    c.beginPath(); c.moveTo(w * 0.1, h * 0.86); c.lineTo(w * (0.1 + 0.8 * k), h * 0.86); c.moveTo(w * 0.9, h * 0.14); c.lineTo(w * (0.9 - 0.8 * k), h * 0.14); c.stroke()
    disc(c, w * (0.1 + 0.8 * k), h * 0.86, h * 0.02, C.yellow); disc(c, w * (0.9 - 0.8 * k), h * 0.14, h * 0.02, C.yellow)
    for (let i = 6; i >= 0; i--) {
      const s = max(0, min(1, p + (u < 1 ? -1 : 1) * i * 0.035)), r = h * 0.15; c.save(); c.translate(px(s), py(s)); c.rotate(Y(s) * PI); c.globalAlpha = i ? 0.13 : 1
      c.fillStyle = C.green; c.beginPath(); c.roundRect(-r / 2, -r / 2, r, r, r * 0.5 * Y(s)); c.fill(); c.restore()
    }
    c.globalAlpha = 1
  },
  // pendulum wave, a classroom favourite
  pendulum(c, w, h, t) {
    fill(c, w, h, C.yellow); const n = 15; c.fillStyle = C.ink; c.fillRect(w * 0.12, h * 0.08, w * 0.76, h * 0.025)
    for (let i = 0; i < n; i++) {
      const a = 0.62 * sin((t + 3) * (1.5 + i * 0.07)), l = h * (0.42 + i * 0.024), x0 = w * (0.18 + (0.64 * i) / (n - 1)), x = x0 + sin(a) * l * 0.5, y = h * 0.1 + cos(a) * l
      c.strokeStyle = '#1a1a1a88'; c.lineWidth = max(1, h * 0.004); c.beginPath(); c.moveTo(x0, h * 0.1); c.lineTo(x, y); c.stroke()
      disc(c, x, y, h * 0.045, [C.orange, C.deep, C.ink][i % 3])
    }
  },
  // rotating tiles of a poster grid
  shapes(c, w, h, t) {
    fill(c, w, h, C.cream); const cols = 6, s = w / cols, rows = Math.ceil(h / s), P = [C.orange, C.yellow, C.cream, C.ink, C.green]
    for (let i = 0; i < cols * rows; i++) {
      const x = (i % cols) * s, y = floor(i / cols) * s, m = t * 0.5 + hash(i) * 4, r = (floor(m) + ease((m % 1) * 2.5)) * (PI / 2)
      c.fillStyle = P[floor(hash(i + 2) * 5)]; c.fillRect(x, y, s + 0.5, s + 0.5)
      c.save(); c.translate(x + s / 2, y + s / 2); c.rotate(r); c.fillStyle = P[(floor(hash(i + 2) * 5) + 1 + floor(hash(i + 5) * 3)) % 5]
      c.beginPath(); const k = floor(hash(i + 11) * 3)
      if (k === 0) { c.moveTo(-s / 2, -s / 2); c.arc(-s / 2, -s / 2, s, 0, PI / 2) } else if (k === 1) c.arc(0, -s / 2, s / 2, 0, PI)
      else { c.moveTo(-s / 2, s / 2); c.lineTo(s / 2, s / 2); c.lineTo(-s / 2, -s / 2) }
      c.fill(); c.restore()
    }
  },
  // evening tide
  beach(c, w, h, t) {
    const g = c.createLinearGradient(0, 0, 0, h * 0.55); g.addColorStop(0, C.orange); g.addColorStop(1, '#ffc56b'); fill(c, w, h, g)
    disc(c, w * 0.68, h * 0.44, h * 0.15, C.cream)
    for (let k = 0; k < 7; k++) {
      c.fillStyle = ['#ff9d5c', '#ff7d3c', '#ff5a22', C.orange, '#d92f07', C.deep, '#ffdca6'][k]; c.beginPath(); c.moveTo(0, h)
      const y = h * (0.5 + k * 0.066 + (k === 6 ? 0.03 : 0)), am = h * 0.006 * (k + 1)
      for (let i = 0; i <= 60; i++) c.lineTo((i / 60) * w, y + sin(i * (0.55 - k * 0.055) + t * (1.4 - k * 0.12) + k * 1.3) * am)
      c.lineTo(w, h); c.fill()
    }
    c.fillStyle = C.cream; for (let i = 0; i < 9; i++) { c.globalAlpha = 0.75; const l = w * 0.15 * abs(sin(t * 1.2 + i * 2.1)) * (1 - i / 14); c.fillRect(w * 0.68 - l / 2, h * (0.525 + i * 0.036), l, h * 0.008) } c.globalAlpha = 1
  },
  // three-point lighting on a sphere: key, fill and rim
  lights(c, w, h, t) {
    fill(c, w, h, '#2a2a2a'); const x = w / 2, y = h * 0.52, r = min(w, h) * 0.27, a = t * 0.5
    const L = [[a + 3.9, '#fec202', 1], [a + 5.7, '#fe390c', 0.9], [a + 1.5, '#2ecd70', 0.8]]
    for (const [q, col] of L) { const lx = x + cos(q) * r * 2.4, ly = y + sin(q) * r * 1.45; glow(c, lx, ly, r * 1.5, col, 0.55); beam(c, lx, ly, Math.atan2(y - ly, x - lx) - PI / 2, r * 2, r * 0.7, col, 0.4) }
    c.save(); c.beginPath(); c.arc(x, y, r, 0, TAU); c.clip(); fill(c, w, h, C.ink); c.globalCompositeOperation = 'lighter'
    for (const [q, col, s] of L) glow(c, x + cos(q) * r * 0.85, y + sin(q) * r * 0.85, r * 1.35, col, s)
    c.restore()
    for (const [q, col] of L) disc(c, x + cos(q) * r * 2.4, y + sin(q) * r * 1.45, r * 0.13, col)
  },
}
