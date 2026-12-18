import { lifetime } from './lifetime.js'
// The same Iris mesh changes cameras at takeoff. Keep the rope in CSS pixels
// and project her wrist out of the 1200-unit hero scene each frame.
export function descent(T, actor, rig, wake, box, rootEl, signal) {
  const observe = lifetime(signal)
  const layer = rootEl.querySelector('.descent')
  const canvas = layer.querySelector('canvas'),
    paths = layer.querySelectorAll('path')
  const air = new T.Scene()
  const bezel = new T.Mesh(new T.PlaneGeometry(1, 1), new T.MeshBasicMaterial({ colorWrite: false }))
  bezel.renderOrder = -5
  air.add(bezel)
  const cam = new T.OrthographicCamera(-150, 150, 150, -150, 0.1, 5000)
  cam.position.z = 1700
  const hand = layer.querySelector('circle')
  const main = actor.body.parent
  const target = rootEl.querySelectorAll('.operator')[2]
  const mast = rootEl.querySelector('.mast')
  let gl,
    failed = false,
    offset = Math.max(0, scrollY),
    velocity = 0,
    lastMS = 0,
    phase = 0,
    travel = 0
  let climbing = false,
    measure
  function fit() {
    const b = box.getBoundingClientRect()
    const w = document.documentElement.clientWidth,
      h = innerHeight
    const side = w <= 740 ? Math.min(19, w * 0.042) : Math.min(45, w * 0.028)
    measure = {
      w,
      h,
      unit: b.width / 1200,
      top: b.top + scrollY,
      left: b.left,
      side,
      margin: mast.offsetHeight,
      limit: Math.max(1, document.documentElement.scrollHeight - h),
      distance: Math.min(480, h * 0.54, b.top + scrollY + 50),
    }
    wake()
  }
  function animate(ms, quiet, enabled) {
    if (!measure) fit()
    const dt = Math.max(0.001, Math.min(0.045, (ms - lastMS) / 1000))
    lastMS = ms
    const dest = Math.max(0, scrollY)
    const prev = offset
    offset += (dest - offset) * (1 - Math.exp(-dt * 17))
    if (Math.abs(dest - offset) < 0.25) offset = dest
    velocity += (Math.tanh((offset - prev) / dt / 950) - velocity) * (1 - Math.exp(-dt * 10))
    if (Math.abs(velocity) < 0.001) velocity = 0
    const { distance, limit } = measure
    const live = enabled && !quiet && !failed
    phase = live ? Math.min(1, offset / distance) : 0
    travel = Math.max(0, Math.min(1, (offset - distance) / Math.max(1, limit - distance)))
    if (phase > 0 && !gl) {
      try {
        gl = new T.WebGLRenderer({ canvas, alpha: true, antialias: true })
        gl.setSize(444, 444, false)
        canvas.addEventListener('webglcontextlost', () => {
          failed = true
          wake()
        })
      } catch {
        failed = true
        phase = 0
      }
    }
    if (climbing !== phase > 0) {
      climbing = phase > 0
      layer.hidden = !climbing
      target.hidden = climbing
      ;(climbing ? air : main).add(actor.body)
    }
    return live && (dest !== offset || velocity !== 0)
  }
  function pose(x, y, left, right, lean, aim, squash, smile) {
    const { w, h, unit, top, left: origin, side, margin, distance } = measure
    const smooth = (v) => v * v * (3 - 2 * v)
    const ease = (a, b) => smooth(Math.max(0, Math.min(1, (phase - a) / (b - a))))
    const reach = ease(0.035, 0.23),
      jump = ease(0.21, 0.98),
      release = ease(0.225, 0.52)
    const sway = velocity * jump
    const arch = Math.sin(Math.PI * jump)
    const scale = unit * 100 * (1 - jump) + side * jump
    const drop = (h - margin) * (0.18 + 0.56 * travel) + margin
    const anchor = w - side * 1.23 - 3
    const x0 = origin + x * unit
    const y0 = top + y * unit - Math.min(scrollY, offset + 18, distance)
    const cx = x0 + (anchor - x0) * jump - arch * unit * 12 + sway * side * 0.084
    const cy = y0 + (drop - y0) * jump - arch * unit * 54 - velocity * jump * side * 0.11
    const half = scale * 1.5
    const gripX = right[0] - x + (91 - (right[0] - x)) * reach
    const gripY = right[1] - y + (-67 - (right[1] - y)) * reach + 8 * sway
    const u = cx + (gripX * scale) / 100,
      v = cy + (gripY * scale) / 100
    const ropeX = w - Math.max(9, side * 0.4)
    const headY = margin - 8
    const tip = v + scale * (0.26 + 0.85 * release)
    const bottom = tip + (headY - tip) * (1 - ease(0, 0.13))
    const end = u + scale * (0.025 + 0.055 * release) - sway * scale * 0.08
    const tension = (1 - jump) * Math.min(42, w * 0.05)
    const d =
      'M' +
      ropeX +
      ' ' +
      headY +
      ' Q' +
      (ropeX - tension) +
      ' ' +
      (headY + (v - headY) * 0.63) +
      ' ' +
      u +
      ' ' +
      v +
      ' Q' +
      u +
      ' ' +
      (v + scale * 0.21) +
      ' ' +
      end +
      ' ' +
      tip
    for (const path of paths) path.setAttribute('d', d)
    hand.setAttribute('cx', end)
    hand.setAttribute('cy', tip)
    hand.setAttribute('r', Math.max(3, scale * 0.06))
    layer.querySelector('svg').style.clipPath = 'inset(0 0 ' + Math.max(0, h - bottom - 8) + 'px 0)'
    const tilt = lean + (0.18 - lean) * reach + 0.16 * arch + 0.12 * sway
    const free = [
      (left[0] - x) * (1 - release) + (-68 + 12 * sway) * release,
      (left[1] - y) * (1 - release) + (44 + 9 * sway) * release,
    ]
    const eye = [
      (aim[0] - x) * (1 - reach) + reach * (56 - 101 * jump),
      (aim[1] - y) * (1 - reach) + reach * (-75 + 98 * jump + 44 * sway),
    ]
    rig(
      1,
      600,
      257.5,
      100,
      -1,
      [600 + free[0], 257.5 + free[1]],
      [600 + gripX, 257.5 + gripY],
      tilt,
      [600 + eye[0], 257.5 + eye[1]],
      squash * (1 - reach) + 0.055 * arch,
      smile || travel > 0.985,
    )
    actor.trailing.rotation.z -= 0.16 * sway
    actor.leading.rotation.z += 0.12 * arch
    canvas.style.width = canvas.style.height = scale * 3 + 'px'
    canvas.style.transform = 'translate3d(' + (cx - half) + 'px,' + (cy - half) + 'px,0)'
    // Only expose the legs once the feet have cleared the bezel.
    const edge = top + (left[1] - 2) * unit - scrollY
    bezel.visible = phase < 0.54
    bezel.position.set(((origin + 600 * unit - cx) * 100) / scale, ((cy - edge) * 100) / scale - 300, 63)
    bezel.scale.set((940 * unit * 100) / scale, 600, 1)
    if (phase === 1) {
      const swing = Math.sin(travel * 24) * 0.08
      actor.trailing.rotation.z -= swing
      actor.leading.rotation.z += swing * 0.45
    }
    gl.render(air, cam)
  }
  addEventListener('scroll', wake, { passive: true, signal })
  addEventListener('resize', fit, { signal })
  observe(new ResizeObserver(fit), rootEl)
  document.fonts.ready.then(() => {
    if (!signal.aborted) fit()
  })
  signal.addEventListener(
    'abort',
    () => {
      gl?.dispose()
      bezel.geometry.dispose()
      bezel.material.dispose()
    },
    { once: true },
  )
  return {
    animate,
    pose,
    get active() {
      return climbing
    },
  }
}
