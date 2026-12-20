import { lifetime } from './lifetime.js'
import { descent } from './descent.js'
import { felt } from './material.js'
import { outfit } from './trades.js'
import { sleeve } from './sleeves.js'
import * as T from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
export function scene(rootEl, signal) {
  const observe = lifetime(signal)
  const clamp = (x) => Math.min(1, Math.max(0, x))
  const smooth = (x) => clamp(x) ** 2 * (3 - 2 * clamp(x))
  const vec = (...args) => new T.Vector3(...args)
  const scene = new T.Scene()
  function group(parent) {
    const part = new T.Group()
    parent.add(part)
    return part
  }
  function mesh(parent, geometry, material, x = 0, y = 0, z = 0) {
    const part = new T.Mesh(geometry, material)
    parent.add(part)
    part.position.set(x, y, z)
    return part
  }

  // Sweep a soft rectangular cross-section along a fold. The second spline
  // defines the changing width and twist, independently of the centre line.
  function fold(parent, material, points, thickness = 0.085) {
    const spline = (i) =>
      new T.CatmullRomCurve3(
        points.map((p) => vec(...p.slice(i, i + 3))),
        false,
        'catmullrom',
        0.45,
      )
    const spine = spline(0),
      widths = spline(3)
    const pos = [],
      uv = [],
      indices = [],
      rings = 76,
      sides = 40
    const length = spine.getLength()
    const soft = (x) => Math.sign(x) * Math.abs(x) ** 0.36
    for (let i = 0; i <= rings; i++) {
      const t = i / rings,
        c = spine.getPoint(t),
        w = widths.getPoint(t)
      const n = spine.getTangent(t).cross(w).normalize()
      const end = Math.min(i, rings - i)
      const bevel = [0.74, 0.89, 0.95, 0.984][end] ?? 1
      for (let j = 0; j < sides; j++) {
        const a = (2 * Math.PI * j) / sides
        const p = c
          .clone()
          .addScaledVector(w, soft(Math.cos(a)) * bevel)
          .addScaledVector(n, thickness * soft(Math.sin(a)) * (end === 0 ? 0.52 : 1))
        pos.push(...p.toArray())
        uv.push(t * length, 0.47 * Math.cos(a) + 0.11 * Math.sin(a))
        const k = i * sides + j,
          k2 = i * sides + ((j + 1) % sides)
        if (i < rings) indices.push(k, k2, k + sides, k2, k2 + sides, k + sides)
        if ((!i || i === rings) && j > 0 && j < sides - 1) indices.push(i * sides, k, k2)
      }
    }
    const geo = new T.BufferGeometry()
    geo.setAttribute('position', new T.Float32BufferAttribute(pos, 3))
    geo.setAttribute('uv', new T.Float32BufferAttribute(uv, 2))
    geo.setIndex(indices)
    geo.computeVertexNormals()
    return mesh(parent, geo, material)
  }
  function makeAgent(color, shade, mask) {
    const body = group(scene),
      head = group(body),
      eyes = group(head)
    const coat = felt(color, 'cloth'),
      inner = felt(shade, 'cloth')
    // The head and overlapping fabric shade the straps below the visor.
    for (const mat of [coat, inner]) {
      mat.fragmentShader = mat.fragmentShader.replace(
        'gl_FragColor=vec4(col,1.);',
        `
      float underHood=(1.-smoothstep(.0,.48,abs(P.y-.13)))*(1.-smoothstep(.14,.55,P.z));
      float hem=smoothstep(.35,.68,P.y);
      col*=1.-underHood*.45;
      col+=vec3(.11,.072,.036)*hem*max(n.y,0.);
      gl_FragColor=vec4(col,1.);`,
      )
    }
    // Two overlapping straps curl under the feet.
    const trailing = fold(
      body,
      inner,
      [
        [-0.18, 0.18, -0.21, 0.31, 0, 0],
        [0.04, -0.2, -0.18, 0.28, 0.05, 0],
        [0.42, -0.57, -0.25, 0.26, 0.04, 0],
        [0.46, -0.83, -0.4, 0.24, 0.02, 0],
        [0.48, -0.92, -0.62, 0.21, 0, 0],
      ],
      0.14,
    )
    const leading = fold(
      body,
      coat,
      [
        [-0.48, -0.9, -0.35, 0.27, 0, 0],
        [-0.55, -0.94, -0.13, 0.28, 0, 0],
        [-0.57, -0.8, 0.13, 0.29, 0, 0.03],
        [-0.39, -0.49, 0.24, 0.32, 0, -0.01],
        [-0.03, -0.13, 0.25, 0.35, 0, -0.04],
        [0.08, 0.22, 0.07, 0.37, 0, 0],
      ],
      0.115,
    )
    head.position.y = 0.22
    const visor = felt(mask, 'enamel')
    visor.fragmentShader = visor.fragmentShader.replace(
      'gl_FragColor=vec4(col,1.);',
      `
    float shadow=smoothstep(-.28,.17,P.y-.32*P.x);
    col=mix(col*.64,tint*.15,shadow)+.038*vec3(1.,.51,.16)*exp(-9.*length(P.xy-vec2(.17,-.11)));
    gl_FragColor=vec4(col,1.);`,
    )
    mesh(head, new RoundedBoxGeometry(1.14, 0.79, 0.6, 8, 0.19), visor, 0.034, 0.225, -0.015).rotation.z =
      0.06
    // Bonnet wraps from behind the visor around the left temple.
    fold(
      head,
      coat,
      [
        [0.49, 0.52, -0.39, 0.06, 0.29, 0],
        [-0.31, 0.45, -0.5, 0.04, 0.33, 0],
        [-0.65, 0.24, -0.24, 0.08, 0.36, 0],
        [-0.659, 0.146, 0.14, 0.08, 0.36, 0],
        [-0.57, 0.32, 0.39, 0.055, 0.3, 0],
        [-0.21, 0.56, 0.5, 0.04, 0.258, 0],
        [0.36, 0.68, 0.44, 0.03, 0.24, 0],
        [0.706, 0.79, 0.24, 0.07, 0.215, 0],
      ],
      0.124,
    )
    const front = sleeve(T, body, coat)
    const rear = sleeve(T, body, coat, true)
    eyes.position.set(0.184, 0.117, 0.279)
    eyes.rotation.z = 0.048
    const light = felt(0xffddb0, 'enamel')
    light.fragmentShader = light.fragmentShader.replace(
      'gl_FragColor=vec4(col,1.);',
      'gl_FragColor=vec4(col*.42+vec3(.72,.49,.25),1.);',
    )
    const arcs = group(eyes),
      bars = group(eyes)
    for (const x of [-0.142, 0.142]) {
      mesh(bars, new RoundedBoxGeometry(0.091, 0.186, 0.06, 6, 0.037), light, x, 0, 0)
      mesh(arcs, new T.TorusGeometry(0.064, 0.019, 12, 32, Math.PI), light, x, -0.03, 0)
    }
    return { body, head, eyes, front, rear, leading, trailing, arcs, bars }
  }
  const cast = [
    makeAgent(0x599bff, 0x2663c4, 0x152546),
    makeAgent(0x57b8c2, 0x227685, 0x122e33),
    makeAgent(0x63d791, 0x25835d, 0x102e28),
  ]
  outfit(cast)
  const $ = (q) => rootEl.querySelector(q),
    all = (q) => [...rootEl.querySelectorAll(q)]
  const v = Number(rootEl.dataset.n),
    box = $('.picture'),
    art = $('.art')
  const { width: W, height: H } = art.viewBox.baseVal
  const camera = new T.OrthographicCamera(-W / 2, W / 2, H / 2, -H / 2, 0.1, 5000)
  camera.position.z = 1700
  camera.top += H * 0.12
  camera.bottom -= H * 0.08
  camera.updateProjectionMatrix()
  const mask = mesh(scene, new T.PlaneGeometry(1, 1), new T.MeshBasicMaterial({ colorWrite: false }))
  mask.renderOrder = -5
  function cut(x, y, w, h, depth) {
    mask.visible = true
    mask.position.set(x + w / 2 - W / 2, H / 2 - y - h / 2, depth)
    mask.scale.set(w, h, 1)
  }
  let renderer
  const still = matchMedia('(prefers-reduced-motion: reduce)')
  const duration = 0.9
  let quiet = still.matches,
    elapsed = 0,
    from = 1,
    to = 1,
    start = -duration,
    inView = true,
    last = 0,
    raf = 0
  function wake() {
    if (!signal.aborted && !raf && !document.hidden) raf = requestAnimationFrame(frame)
  }
  function fallback() {
    renderer?.dispose()
    renderer = null
    box.classList.add('flat')
    wake()
  }
  try {
    renderer = new T.WebGLRenderer({ canvas: $('.picture canvas'), alpha: true, antialias: true })
    renderer.domElement.addEventListener('webglcontextlost', fallback, { signal })
  } catch {
    fallback()
  }
  function fit() {
    if (renderer) {
      renderer.setPixelRatio(Math.min(2, Math.max(1.35, devicePixelRatio)))
      renderer.setSize(box.offsetWidth, Math.round(box.offsetHeight * 1.2), false)
    }
    wake()
  }
  observe(new ResizeObserver(fit), box)
  observe(
    new IntersectionObserver(([e]) => {
      inView = e.isIntersecting
      wake()
    }),
    box,
  )
  document.addEventListener('visibilitychange', wake, { signal })
  const lerp = (a, b, t) => a + (b - a) * t,
    ease = (t, a, b) => smooth((t - a) / (b - a))
  const move = (q, x, y, r = 0) =>
    $(q).setAttribute('transform', 'translate(' + x + ' ' + y + ') rotate(' + r + ')')
  const world = vec()
  function rig(
    n,
    x,
    y,
    size,
    dir,
    left,
    right,
    lean = 0,
    aim = [x, y],
    squash = 0,
    smile = false,
    action = null,
  ) {
    const { body, front, rear, head, eyes, arcs, bars, leading, trailing } = cast[n]
    if (!renderer) return
    body.visible = true
    body.position.set(x - W / 2, H / 2 - y, 0)
    body.rotation.z = lean
    body.scale.set(dir * size * (1 + squash * 0.56), size * (1 - squash), size)
    body.updateMatrixWorld(true)
    const lookX = clamp(0.5 + (aim[0] - x) / (2 * size)) - 0.5,
      lookY = clamp(0.5 + (aim[1] - y) / (2 * size)) - 0.5
    head.rotation.set(0.33 * lookY, 0.39 * lookX * dir, -lean * dir * 0.52)
    head.position.y = 0.23 - 0.05 * squash
    eyes.position.set(0.103 + 0.114 * lookX * dir, 0.148 - 0.09 * lookY, 0.3)
    eyes.scale.y = quiet ? 1 : 1 - 0.94 * Math.exp(-(blinkDistance(n) ** 2) / [0.003, 0.004, 0.0024][n])
    bars.visible = !smile
    arcs.visible = smile
    leading.rotation.z = -squash * 0.72
    trailing.rotation.z = squash * 0.92
    function reach(hand, target, side) {
      if (!target) {
        hand.bend(0.53, -0.42, 0.34, 0.16, -0.21)
        return
      }
      world.set(target[0] - W / 2, H / 2 - target[1], size * 0.93)
      body.worldToLocal(world)
      hand.bend(world.x * side, world.y, world.z, 0.39, 0.09)
    }
    reach(front, dir === 1 ? right : left, 1)
    reach(rear, dir === 1 ? left : right, -1)
    cast[n].pose(action?.lift ?? 0, action?.stroke ?? 0, action?.writing ?? 0, action === null)
  }

  let preview = null,
    blinkTimer
  const periods = [5.6, 4.35, 6.17]
  const offsets = [1.1, 3.8, 0.2]
  const blinkDistance = (n) => ((last / 1000 + offsets[n]) % periods[n]) - 3.2
  const pointer = { x: 245, y: 171, inside: false }
  const attention = [0, 1, 2].map(() => ({ dx: 0, dy: 0, hover: 0 }))
  let delta = 0,
    tracking = false
  function followPointer(e) {
    if (quiet || e.pointerType === 'touch' || !inView) return
    const b = box.getBoundingClientRect()
    pointer.x = (W * (e.clientX - b.left)) / b.width
    pointer.y = (H * (e.clientY - b.top)) / b.height
    pointer.inside = true
    wake()
  }
  function releasePointer() {
    pointer.inside = false
    preview = null
    wake()
  }
  const stage = $('.opening')
  stage.addEventListener('pointermove', followPointer, { signal })
  stage.addEventListener('pointerleave', releasePointer, { signal })
  window.addEventListener('blur', releasePointer, { signal })
  function response(j, x, t) {
    const a = attention[j],
      active = preview === agentTargets[j] || agentTargets[j]?.matches(':focus-visible')
    const rest = t === 1 && !quiet
    const target = rest && active ? 1 : 0
    // Orion watches the pointer. Mika attends to her task. Iris follows the incoming handoff.
    let dx = 0,
      dy = 25
    if (rest && pointer.inside && j === 0) {
      dx = 48 * Math.tanh((pointer.x - x) / 250)
      dy = 40 * Math.tanh((pointer.y - 108) / 240)
    } else if (active && rest) {
      dx = j === 1 ? 10 : 35
      dy = -14
    }
    const k = quiet ? 1 : 1 - Math.exp(-delta * [16, 9, 6.8][j])
    for (const [key, value] of [
      ['hover', target],
      ['dx', dx],
      ['dy', dy],
    ]) {
      a[key] += k * (value - a[key])
      if (Math.abs(value - a[key]) > (key === 'hover' ? 0.003 : 0.27)) tracking = true
    }
    return a
  }
  const ride = descent(T, cast[1], rig, wake, box, rootEl, signal)
  const anchors = [245, 589, 941]
  function sceneAt(t) {
    cast.forEach((a) => (a.body.visible = false))
    mask.visible = false
    const settle = Math.sin(Math.PI * ease(t, 0.79, 1))
    if (v === 1) {
      const pull = 3 * Math.sin(Math.PI * ease(t, 0.1, 0.76)) - settle
      move('#rail', 0, pull)
      $('.window').style.transform = 'translateY(' + (pull / H) * box.clientHeight + 'px)'

      cut(130, 157 + pull, 940, 600, 63)
      for (const [j, i] of [2, 0, 1].entries()) {
        const x = anchors[j],
          hand = 159 + pull
        const { dx, dy, hover } = response(j, x, t)
        const beat = (a, b) => Math.sin(Math.PI * ease(t, a, b))
        const send = from !== to && j === from ? beat(0.01, 0.53) : 0
        const receive = to === j ? beat([0.16, 0.22, 0.52][j], [0.83, 0.9, 1][j]) : 0
        const sign = Math.sign(to - from)
        const weight = hover + receive
        const glance = j === 2 && to === 2 ? beat(0.05, 0.71) : 0
        const catchSignal = j === 2 ? beat(0.33, 0.9) * Number(to === 2) : 0
        const shift = [dx * 0.21, 14 * weight, -9 * weight][j] + sign * send * 10
        const lift = [8 * hover + 19 * receive, 17 * hover + 31 * receive, 6 * hover + 14 * receive][j]
        const nod = j === 2 && to === 2 ? beat(0.72, 0.99) : 0
        const y = hand - 28 - lift + nod * 12 + send * 5
        const aim = [x + shift + dx + sign * send * 44 - 47 * glance, y + dy - receive * 40 + nod * 30]
        const tilt = [-0.075 + dx * 0.0016, -0.13 * weight, 0.09 + 0.07 * glance - 0.08 * hover][j]
        const grips = [
          [73, 56],
          [75, 72],
          [53, 69],
        ][j]
        const left = [x - grips[0] + (j === 1 ? weight * 17 : 0) - catchSignal * 38, hand - catchSignal * 31]
        const right = [x + grips[1] + (j === 0 ? send * 30 : 0), hand - (j === 0 ? send * 14 : 0)]
        if (from !== to && (j === from || j === to)) {
          const direction = j === from ? sign : -sign
          const reach = j === from ? send : beat(0.44, 0.94)
          const grip = direction > 0 ? right : left
          grip[0] = lerp(grip[0], x + direction * 94, reach)
          grip[1] = hand - 32 * reach
          aim[0] = x + direction * reach * 56
          aim[1] -= reach * 28
        }
        if (j === 2 && ride.active)
          ride.pose(x + shift, y, left, right, tilt, aim, 0.06 * send + 0.05 * nod, nod > 0.38)
        else
          rig(
            i,
            x + shift,
            y,
            j === 1 ? 111 : 100,
            j === 2 ? -1 : 1,
            left,
            right,
            tilt - 0.1 * send * sign,
            aim,
            0.06 * send + 0.05 * nod,
            j === 2 && nod > 0.38,
            {
              lift: clamp(weight),
              stroke: to === j ? Math.sin(Math.PI * [3, 5, 4][j] * t) * receive : 0,
              writing: j === 2 && to === j && !quiet ? t : 0,
            },
          )
      }
    }
    if (renderer && inView) renderer.render(scene, camera)
  }
  function frame(ms) {
    raf = 0
    if (document.hidden) return
    const descending = ride.animate(ms, quiet, !!renderer)
    if (!renderer) return
    if (!inView && !ride.active && !quiet) return
    delta = Math.max(0, Math.min(0.05, (ms - last) / 1000))
    elapsed += Math.max(0, Math.min(0.1, (ms - last) / 1000))
    last = ms
    tracking = false
    const t = quiet ? 1 : clamp((elapsed - start) / duration)
    sceneAt(t)
    box.dataset.phase = t === 1 ? 'ready' : 'moving'
    clearTimeout(blinkTimer)
    if (t < 1 || descending) wake()
    else if (!quiet && renderer && inView) {
      const blink = cast.some(({ body }, i) => body.visible && Math.abs(blinkDistance(i)) < 0.2)
      if (blink || tracking) wake()
      else {
        const next = Math.min(
          ...periods.map((seconds, i) => {
            const until = -blinkDistance(i) - 0.173
            return until > 0 ? until : seconds + until
          }),
        )
        blinkTimer = setTimeout(wake, Math.max(16, 1000 * next))
      }
    }
  }
  function run(i) {
    if (box.dataset.phase === 'moving' && to !== i) sceneAt(1)
    if (!quiet) last = performance.now()
    from = to
    to = i
    start = elapsed
    if (quiet) sceneAt(1)
    wake()
  }
  const agentTargets = all('.operator')
  agentTargets.forEach((btn, i) => {
    btn.addEventListener('focus', wake, { signal })
    btn.addEventListener('blur', wake, { signal })
    btn.addEventListener(
      'click',
      () => {
        preview = null
        run(i)
      },
      { signal },
    )
    btn.addEventListener(
      'pointerenter',
      (event) => {
        if (!quiet && event.pointerType !== 'touch') {
          preview = btn
          wake()
        }
      },
      { signal },
    )
    btn.addEventListener(
      'pointerleave',
      () => {
        if (preview === btn) {
          preview = null
          wake()
        }
      },
      { signal },
    )
  })
  function motion(value) {
    quiet = value
    rootEl.classList.toggle('still', value)
    if (quiet) {
      releasePointer()
      ride.animate(performance.now(), true, !!renderer)
      sceneAt(1)
      start = elapsed - 2
    }
    wake()
  }
  still.addEventListener('change', () => motion(still.matches), { signal })
  fit()
  motion(quiet)
  signal.addEventListener(
    'abort',
    () => {
      clearTimeout(blinkTimer)
      cancelAnimationFrame(raf)
      if (ride.active) scene.add(cast[1].body)
      scene.traverse((item) => {
        item.geometry?.dispose()
        item.material?.dispose()
      })
      renderer?.dispose()
    },
    { once: true },
  )
}
