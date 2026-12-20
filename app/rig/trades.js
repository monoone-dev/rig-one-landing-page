import * as T from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { felt } from './material.js'

const point = (...a) => new T.Vector3(...a)
const metal = (color) => felt(color, 'enamel')
const amber = () => metal(0xff961f)
const night = () => metal(0x18223d)

function add(parent, shape, finish, x = 0, y = 0, z = 0) {
  const part = shape ? new T.Mesh(shape, finish) : new T.Group()
  part.position.set(x, y, z)
  parent.add(part)
  return part
}

function block(parent, material, width, height, depth, corner, ...at) {
  return add(parent, new RoundedBoxGeometry(width, height, depth, 3, corner), material, ...at)
}

function wire(parent, material, thickness, points, closed = false) {
  const curve = new T.CatmullRomCurve3(
    points.map((p) => point(...p)),
    closed,
  )
  return add(parent, new T.TubeGeometry(curve, closed ? 40 : 16, thickness, 9, closed), material)
}

function glass(parent, radius, bezel, density) {
  const frame = add(parent)
  const lip = new T.TorusGeometry(radius, 0.035, 12, 48)
  add(frame, lip, night(), 0, -0.015, -0.037)
  add(frame, lip, bezel)
  const optics = new T.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: { density: { value: density } },
    vertexShader: `
      varying vec2 coord;
      void main() {
        coord = uv * 2. - 1.;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
      }`,
    fragmentShader: `
      uniform float density;
      varying vec2 coord;
      void main() {
        float tint = smoothstep(-.8, .88, coord.y - coord.x * .21);
        vec3 hue = mix(vec3(.026,.85,.67),vec3(.007,.026,.097),tint);
        float sky = smoothstep(.5,.53,coord.y + coord.x*.5);
        float edge = smoothstep(.58,.93,length(coord));
        hue += .16 * sky + vec3(.1,.17,.12)*edge;
        gl_FragColor = vec4(hue, min(1.,density+.32*edge+.13*sky));
        #include <colorspace_fragment>
      }`,
  })
  add(frame, new T.CircleGeometry(radius, 44), optics)
  const glint = add(
    frame,
    new T.TorusGeometry(radius * 0.71, 0.011, 8, 24, 0.92),
    new T.MeshBasicMaterial({ color: 0xe7fff7 }),
    0,
    0,
    0.026,
  )
  glint.rotation.z = 1.77
  return { frame, glint, optics }
}

function scout({ body, head, rear, eyes }) {
  const gold = amber()
  const scope = add(body)
  const { frame, glint, optics } = glass(scope, 0.276, gold, 0.41)
  frame.position.y = 0.49
  block(scope, gold, 0.08, 0.39, 0.082, 0.036, 0, 0.056, 0)
  block(scope, night(), 0.11, 0.34, 0.115, 0.05, 0, -0.037, 0)
  block(scope, gold, 0.12, 0.065, 0.12, 0.027, 0, -0.2, 0)
  const pupil = point()
  return (amount, stroke) => {
    pupil.copy(eyes.position)
    pupil.x -= 0.142
    pupil.applyQuaternion(head.quaternion).add(head.position)
    const angle = -0.42 - 0.21 * amount + stroke * 0.16
    const x = T.MathUtils.lerp(rear.tip.x + 0.137, pupil.x + 0.49 * Math.sin(angle), amount)
    const y = T.MathUtils.lerp(rear.tip.y + 0.076, pupil.y - 0.49 * Math.cos(angle), amount)
    rear.bend(-x, y, 0.91, 0.28, 0.13 + amount * 0.35)
    scope.position.set(x, y, rear.tip.z + 0.057)
    scope.rotation.set(-0.15 * (1 - amount), 0.13 - 0.24 * amount, angle)
    glint.rotation.z = 1.83 + 0.68 * amount + stroke * 0.32
    optics.uniforms.density.value = 0.48 - 0.32 * amount
  }
}

function engineer({ body, head, front, rear, eyes }) {
  const gold = amber(),
    belt = night(),
    steel = metal(0xb7d2ef)
  const goggles = add(head)
  const lenses = [-1, 1].map((side) => {
    const lens = glass(goggles, 0.147, gold, 0.97)
    lens.frame.position.x = side * 0.202
    return lens
  })
  const strap = [
    [-0.8, -0.062, -0.647],
    [-0.772, -0.025, -0.224],
    [-0.627, 0, -0.09],
    [-0.382, 0, 0.008],
  ]
  wire(goggles, belt, 0.049, strap)
  wire(
    goggles,
    gold,
    0.019,
    strap.map(([x, y, z]) => [x, y + 0.006, z + 0.045]),
  )
  wire(goggles, belt, 0.046, [
    [0.38, 0, 0],
    [0.47, 0, -0.228],
    [0.451, 0, -0.61],
  ])
  wire(goggles, gold, 0.026, [
    [-0.06, 0, 0],
    [0, 0.03, 0],
    [0.06, 0, 0],
  ])
  const tool = add(body)
  block(tool, steel, 1.179, 0.138, 0.089, 0.04, -0.035, 0)
  block(tool, belt, 0.69, 0.041, 0.027, 0.012, -0.028, 0, 0.039)
  const jaw = add(tool)
  jaw.position.x = -0.729
  jaw.rotation.z = -0.35
  const fork = new T.Shape()
  fork.moveTo(-0.169, 0.117)
  fork.bezierCurveTo(-0.04, 0.269, 0.182, 0.196, 0.218, 0.011)
  fork.bezierCurveTo(0.223, -0.142, 0.029, -0.263, -0.145, -0.133)
  fork.lineTo(0, -0.084)
  fork.lineTo(0.021, 0.037)
  fork.lineTo(-0.054, 0.112)
  fork.closePath()
  add(
    jaw,
    new T.ExtrudeGeometry(fork, { depth: 0.065, bevelThickness: 0.02, bevelSize: 0.011, bevelSegments: 3 }),
    steel,
    0,
    0,
    -0.046,
  )
  add(tool, new T.TorusGeometry(0.088, 0.043, 10, 26), steel, 0.61, 0, 0)
  return (amount, stroke) => {
    const lower = T.MathUtils.smoothstep(amount, 0.12, 0.92)
    goggles.position.set(
      0.058 + lower * (eyes.position.x - 0.058),
      0.632 - 0.475 * lower,
      0.696 - 0.126 * lower,
    )
    goggles.rotation.set(0.11 * (1 - lower), 0, 0.245 - 0.21 * lower)
    for (const lens of lenses) {
      lens.frame.position.x = Math.sign(lens.frame.position.x) * (0.202 - 0.026 * lower)
      lens.optics.uniforms.density.value = 0.98 - 0.7 * lower
      lens.glint.rotation.z = 1.8 + lower * 0.62 - stroke * 0.18
    }
    const a = -0.248 + 0.225 * amount + 0.228 * stroke
    const y = -0.109 + 0.091 * amount - 0.069 * stroke
    tool.rotation.z = a
    tool.position.set(-0.002, y, 0.967)
    for (const [side, arm] of [
      [-1, rear],
      [1, front],
    ]) {
      arm.bend(0.387 * Math.cos(a), y + side * 0.387 * Math.sin(a), 1.021, 0.32, 0.18 - side * a)
    }
  }
}

function reviewer({ body, head, rear, front, eyes }) {
  const brass = amber(),
    binding = night(),
    pages = metal(0xf6f7ff)
  const specs = add(head)
  for (const side of [-1, 1]) {
    const rim = wire(
      specs,
      brass,
      0.027,
      [
        [-0.111, 0.102, 0],
        [-0.06, 0.148, 0],
        [0.064, 0.148, 0],
        [0.12, 0.094, 0],
        [0.12, -0.085, 0],
        [0.062, -0.139, 0],
        [-0.064, -0.139, 0],
        [-0.121, -0.08, 0],
      ],
      true,
    )
    rim.position.x = side * 0.154
  }
  wire(specs, brass, 0.023, [
    [-0.049, 0.036, 0],
    [0, 0.062, 0],
    [0.049, 0.036, 0],
  ])
  wire(specs, brass, 0.022, [
    [-0.275, 0.075, 0],
    [-0.45, 0.086, -0.045],
    [-0.77, 0.019, -0.16],
    [-0.86, 0.02, -0.38],
  ])
  wire(specs, brass, 0.022, [
    [0.27, 0.074, 0],
    [0.467, 0.15, -0.102],
    [0.51, 0.19, -0.35],
  ])
  const desk = add(body),
    book = add(desk),
    pen = add(desk)
  for (const side of [-1, 1]) {
    const section = add(book)
    section.rotation.z = side * 0.179
    section.rotation.y = side * 0.22
    block(section, binding, 0.541, 0.416, 0.068, 0.025, side * 0.26, 0, 0)
    block(section, pages, 0.479, 0.353, 0.065, 0.028, side * 0.24, 0.021, 0.045)
    if (side > 0) {
      for (let i = 0; i < 3; i++)
        block(
          section,
          binding,
          0.284 - i * 0.036,
          0.022,
          0.015,
          0.007,
          0.235 - i * 0.018,
          0.108 - i * 0.077,
          0.08,
        )
    }
  }
  const check = wire(book, metal(0x009f67), 0.027, [
    [-0.096, 0.082, 0.107],
    [-0.21, -0.018, 0.106],
    [-0.382, 0.18, 0.084],
  ])
  block(pen, brass, 0.066, 0.634, 0.069, 0.024, 0, 0.368, 0)
  add(pen, new T.ConeGeometry(0.034, 0.094, 12), binding, 0, 0.046, 0).rotation.z = Math.PI
  const quill = new T.Shape()
  quill.moveTo(0, 0)
  quill.bezierCurveTo(-0.141, 0.075, -0.126, 0.229, -0.053, 0.454)
  quill.bezierCurveTo(0.104, 0.289, 0.161, 0.118, 0, 0)
  add(
    pen,
    new T.ExtrudeGeometry(quill, { depth: 0.022, bevelSegments: 2, bevelThickness: 0.008, bevelSize: 0.006 }),
    metal(0x56cace),
    0,
    0.64,
    0,
  )
  wire(pen, pages, 0.009, [
    [0, 0.648, 0.028],
    [0.014, 0.823, 0.03],
    [-0.033, 1.022, 0.032],
  ])
  const tip = point()
  return (amount, stroke, writing, suspended) => {
    specs.position.set(
      0.103 + (eyes.position.x - 0.103) * 0.56,
      0.149 + 0.28 * (eyes.position.y - 0.148),
      0.436,
    )
    specs.rotation.z = 0.034 - 0.048 * stroke
    desk.visible = !suspended
    if (suspended) return
    const y = -0.172 + 0.12 * amount
    desk.position.set(0.04, y, 0.936)
    book.rotation.x = -0.167 + 0.112 * amount
    const trace = T.MathUtils.smoothstep(writing, 0.11, 0.77)
    const dip = T.MathUtils.smoothstep(writing, 0.02, 0.17) * (1 - T.MathUtils.smoothstep(writing, 0.78, 1))
    tip.set(-0.32 - 0.05 * amount, 0.124 + stroke * 0.071, 0.164)
    tip.x = T.MathUtils.lerp(tip.x, -0.096 - 0.286 * trace, dip)
    tip.y = T.MathUtils.lerp(
      tip.y,
      0.082 - Math.min(1, trace * 2.5) * 0.1 + Math.max(0, (trace - 0.4) / 0.6) * 0.198,
      dip,
    )
    const index = check.geometry.index
    check.geometry.setDrawRange(
      0,
      writing > 0 && writing < 0.8 ? Math.floor((index.count * trace) / 3) * 3 : index.count,
    )
    const angle = 0.694 + 0.21 * stroke + 0.26 * dip
    pen.position.copy(tip)
    pen.rotation.z = angle
    const grip = 0.457
    rear.bend(
      -(desk.position.x + tip.x - grip * Math.sin(angle)),
      y + tip.y + grip * Math.cos(angle),
      1.156,
      0.21,
      0.19,
    )
    front.bend(0.491, y + 0.039, 1.005, 0.197, 0.143)
  }
}

export function outfit([mika, iris, orion]) {
  mika.pose = engineer(mika)
  iris.pose = reviewer(iris)
  orion.pose = scout(orion)
}
