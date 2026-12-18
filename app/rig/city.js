import { lifetime } from './lifetime.js'

export function city(rootEl, signal) {
  const observe = lifetime(signal)
  const one = (s) => rootEl.querySelector(s),
    root = one('.opening')
  const isNight = () => document.documentElement.classList.contains('dark')
  let night = isNight()
  let w,
    h,
    s,
    origin,
    ratio,
    mobile,
    clock = 0,
    active = true,
    raf = 0,
    previous = 0,
    seed = 5,
    signals = []
  const addLayer = () => {
    const layer = document.createElement('canvas')
    layer.className = 'backdrop'
    layer.setAttribute('aria-hidden', 'true')
    root.appendChild(layer)
    return layer.getContext('2d')
  }
  const base = addLayer(),
    live = addLayer()
  if (!base || !live) return
  const safe = document.createElement('canvas').getContext('2d')
  if (!safe) return
  let pen = base
  const rnd = () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296
  const clamp = (t, min = 0, max = 1) => Math.max(min, Math.min(t, max))
  const tau = Math.PI * 2
  const save = (x = 0, y = 0, a = 0) => {
    pen.save()
    pen.translate(x, y)
    pen.rotate(a)
  }
  const end = () => pen.restore()
  function fill(c) {
    pen.fillStyle = c
    pen.fill()
  }
  function stroke(c, b = 1) {
    pen.strokeStyle = c
    pen.lineWidth = b
    pen.stroke()
  }
  function rect(x, y, W, H, c, r = 0, edge) {
    pen.beginPath()
    pen.roundRect(x, y, W, H, r)
    if (c) fill(c)
    if (edge) stroke(edge)
  }
  function dot(x, y, r, c, edge, width = 1) {
    pen.beginPath()
    pen.arc(x, y, r, 0, tau)
    if (c) fill(c)
    if (edge) stroke(edge, width)
  }
  function line(pts, c, b = 1, f) {
    pen.beginPath()
    pen.moveTo(...pts[0])
    for (const p of pts.slice(1))
      p.length === 6
        ? pen.bezierCurveTo(...p)
        : p.length === 4
          ? pen.quadraticCurveTo(...p)
          : pen.lineTo(...p)
    if (f) {
      pen.closePath()
      fill(f)
    }
    if (c) stroke(c, b)
  }
  function type(x, y, msg, c, size = 13, align = 'left', weight = 500) {
    pen.font = weight + ' ' + size + 'px ui-monospace,Menlo,Consolas,monospace'
    pen.textAlign = align
    pen.textBaseline = 'middle'
    pen.fillStyle = c
    pen.fillText(msg, x, y)
  }
  function wing(right, fn) {
    save(right ? w : 0, origin)
    pen.scale(right ? -s : s, s)
    fn(right)
    end()
  }
  const sides = (fn) => {
    wing(false, fn)
    wing(true, fn)
  }
  function tag(x, y, t, col, right = false, size = 13) {
    save(x, y)
    if (right) pen.scale(-1, 1)
    type(0, 0, t, col, size, right ? 'right' : 'left')
    end()
  }
  function route(pts, c, width, right, speed = 1) {
    line(pts, c, width)
    const p = pen.getTransform(),
      path = []
    // Native path sampling is done once per layout, never during the animation.
    const el = document.createElementNS('http://www.w3.org/2000/svg', 'path')
    el.setAttribute(
      'd',
      pts
        .map((xy, i) => (!i ? 'M' : xy.length === 6 ? 'C' : xy.length === 4 ? 'Q' : 'L') + xy.join(' '))
        .join(' '),
    )
    const len = el.getTotalLength()
    for (let n = 0; n < 181; n++) {
      const xy = el.getPointAtLength((n / 180) * len)
      path.push([(p.a * xy.x + p.c * xy.y + p.e) / ratio, (p.b * xy.x + p.d * xy.y + p.f) / ratio])
    }
    signals.push({ path, c, right, speed, offset: rnd() })
  }
  function blocks() {
    const tile = (x, y, n, pal) => {
      const a = 32,
        b = 16,
        H = n * 15
      const [top, l, r] = pal
      line(
        [
          [x - a, y],
          [x, y + b],
          [x, y + b - H],
          [x - a, y - H],
        ],
        '#8178b14d',
        0.8,
        l,
      )
      line(
        [
          [x, y + b],
          [x + a, y],
          [x + a, y - H],
          [x, y + b - H],
        ],
        '#8178b14d',
        0.8,
        r,
      )
      line(
        [
          [x - a, y - H],
          [x, y - b - H],
          [x + a, y - H],
          [x, y + b - H],
        ],
        night ? '#bcb8ed50' : '#fff9',
        1,
        top,
      )
      if (n > 4) {
        for (let j = 1; j < 5; j++)
          line(
            [
              [x + 6, y - H + b + j * 9],
              [x + 26, y - H + b - 10 + j * 9],
            ],
            night ? (j === 2 ? '#ffce80' : '#171626') : '#352e6855',
            2,
          )
        for (let j = 0; j < 3; j++) dot(x - 7 - j * 6, y - H + b + 6 - j * 3, 1.75, '#fff9bd')
      }
    }
    const shades = night ? [
      ['#59587d', '#393754', '#282538'],
      ['#434363', '#2f304a', '#1d1e34'],
      ['#7465ac', '#51477d', '#332d50'],
      ['#ffce87', '#ab674d', '#633b3b'],
      ['#8ad6bc', '#34736d', '#234449'],
    ] : [
      ['#f7f5ff', '#bfb7ea', '#9891ce'],
      ['#eae6ff', '#aba1e3', '#7872b3'],
      ['#c4b8ff', '#8d7be0', '#5b509a'],
      ['#ffdfae', '#f5a569', '#ce7354'],
      ['#c2ffdf', '#83d4b8', '#4d9d97'],
    ]
    // One lattice across both wings. Mirroring the grid duplicates lines at the centre.
    wing(false, () => {
      const span = w / s
      const first = Math.floor((-origin / s - span / 2) / 32)
      const last = Math.ceil(((h - origin) / s + span / 2) / 32)
      for (let i = first; i <= last; i++)
        for (const d of [-1, 1])
          line(
            [
              [0, i * 32],
              [span, i * 32 + d * span / 2],
            ],
            night ? '#a4a0ed32' : '#625e9d26',
            0.8,
          )
    })
    sides((right) => {
      for (let j = -11; j < Math.ceil((h - origin) / s / 16) + 8; j++)
        for (let i = -1; i <= 16; i++) {
          if ((i + j) % 2 !== 0) continue
          const x = 32 * i,
            y = j * 16
          if (y < -178 + Math.sin(0.61 * i + (right ? 1 : 0)) * 74 + i * 25 || rnd() < 0.09) continue
          const height = 1 + Math.floor(rnd() ** 3 * 6)
          tile(x, y, height, shades[rnd() > 0.87 ? 3 + Number(rnd() > 0.5) : Math.floor(rnd() * 3)])
        }
      const x = mobile ? 39 : right ? 143 : 121,
        y = mobile ? -110 : right ? -222 : -231
      for (let j = 0; j < 4; j++)
        route(
          [
            [x - 18 + j * 10, y + 20],
            [x - 18 + j * 10, y + 90],
            [x + 46 + j * 10, y + 122],
            [x + 46 + j * 10, y + 182],
          ],
          night ? '#aea5f9' : '#7267bb',
          1.8,
          right,
        )
      tile(x, y + 24, 4, shades[right ? 3 : 2])
      tag(x - 11, y - 36, right ? 'fn' : 'AI', night ? '#fff1cb' : '#302958', right, 16)
    })
  }
  function protect() {
    save()
    pen.globalCompositeOperation = 'destination-out'
    pen.drawImage(safe.canvas, 0, 0, w, h)
    end()
  }
  function boundaries() {
    pen = safe
    safe.canvas.width = Math.round(w)
    safe.canvas.height = Math.round(h)
    const rootBox = root.getBoundingClientRect()
    const fade = (el, dx, dy) => {
      const b = el.getBoundingClientRect(),
        x = b.left - rootBox.left - dx,
        y = b.top - rootBox.top - dy
      const W = b.width + 2 * dx,
        H = b.height + 2 * dy
      const padding = Math.min(w * 0.09, 126)
      // Soft boundaries keep line art out of the text while preserving the margins.
      for (let i = 0; i < 15; i++) {
        const n = i / 14
        const radius = padding * (1 - n)
        rect(
          x - radius,
          y - radius * 0.65,
          W + radius * 2,
          H + radius * 1.3,
          'rgba(0,0,0,' + (0.008 + 0.22 * n ** 2) + ')',
          radius,
        )
      }
      rect(x, y, W, H, '#000')
    }
    save()

    fade(one('h1'), -w * 0.045, 6)
    fade(one('.copy>p'), 6, 7)
    end()
  }

  const edge = one('.close')
  let nearFooter = false
  function fixed() {
    signals = []
    seed = 9898
    pen = base
    pen.clearRect(0, 0, w, h)
    pen.lineJoin = pen.lineCap = 'round'
    blocks()
    protect()
    if (nearFooter) paintFooter()
  }
  function paintFooter() {
    if (!edge.style.backgroundImage || edge.dataset.width != w || edge.dataset.night !== String(night)) {
      const piece = document.createElement('canvas'),
        height = Math.round(Math.min(w * 0.32, 400))
      piece.width = base.canvas.width
      piece.height = height * ratio
      const ctx = piece.getContext('2d')
      ctx.drawImage(base.canvas, 0, -origin * ratio + piece.height * 0.18)
      const fade = ctx.createLinearGradient(0, 0, 0, piece.height)
      fade.addColorStop(0, 'transparent')
      fade.addColorStop(0.4, 'black')
      fade.addColorStop(0.84, 'black')
      fade.addColorStop(1, 'transparent')
      ctx.globalCompositeOperation = 'destination-in'
      ctx.fillStyle = fade
      ctx.fillRect(0, 0, piece.width, piece.height)
      edge.style.backgroundImage = 'url(' + piece.toDataURL('image/webp', 0.94) + ')'
      edge.dataset.width = w
      edge.dataset.night = String(night)
    }
  }
  function pulse(t) {
    pen = live
    pen.clearRect(0, 0, w, h)
    for (const { path, c, speed, offset } of signals) {
      const [x, y] = path[Math.floor(180 * ((t * speed * 0.12 + offset) % 1))]
      dot(x, y, 7 * s, c + '2b')
      dot(x, y, 3.8 * s, c, '#fff', 1.25)
    }
    protect()
  }
  function size() {
    const r = root.getBoundingClientRect()
    w = Math.round(r.width)
    h = Math.round(r.height)
    ratio = Math.min(2, Math.max(1.25, devicePixelRatio), Math.sqrt(4.5e6 / (w * h)))
    const picture = one('.picture').getBoundingClientRect()

    origin = picture.top - r.top + picture.height * 0.313
    mobile = w <= 740
    s = mobile ? Math.min(0.62, w / 850) : Math.min(1.45, w / 1440)
    for (const ctx of [base, live]) {
      ctx.canvas.width = Math.round(w * ratio)
      ctx.canvas.height = Math.round(h * ratio)
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0)
    }
    boundaries()
    fixed()
    pulse(clock)
    root.classList.add('painted')
    wake()
  }
  const stopped = () => rootEl.classList.contains('still')
  function wake() {
    if (!signal.aborted && !raf && active && !document.hidden && !stopped()) raf = requestAnimationFrame(loop)
  }
  function loop(ms) {
    raf = 0
    if (!active || document.hidden || stopped()) return
    if (ms - previous >= 38) {
      clock += Math.min(0.075, (ms - previous) * 0.001)

      previous = ms
      pulse(clock)
    }
    wake()
  }

  document.addEventListener('visibilitychange', wake, { signal })
  observe(new MutationObserver(wake), rootEl, { attributes: true, attributeFilter: ['class'] })
  observe(
    new IntersectionObserver(([entry]) => {
      active = entry.isIntersecting
      wake()
    }),
    root,
  )
  observe(new MutationObserver(() => {
    if (night === isNight()) return
    night = isNight()
    fixed()
    pulse(clock)
  }), document.documentElement, { attributes: true, attributeFilter: ['class'] })
  // Encoding the footer as WebP is synchronous. Keep it off the initial render path.
  observe(
    new IntersectionObserver(([entry]) => {
      nearFooter = entry.isIntersecting
      if (nearFooter) paintFooter()
    }, { rootMargin: '800px' }),
    edge,
  )
  observe(new ResizeObserver(size), root)
  document.fonts.ready.then(() => {
    if (!signal.aborted) size()
  })
  size()

  signal.addEventListener(
    'abort',
    () => {
      active = false
      cancelAnimationFrame(raf)
      base.canvas.remove()
      live.canvas.remove()
    },
    { once: true },
  )
}
