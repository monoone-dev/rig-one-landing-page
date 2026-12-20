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
  const brass = metal(0xca9256),
    ink = metal(0x687889),
    spine = metal(0x275363),
    pages = metal(0xfff9ea)
  const specs = add(head)
  for (const side of [-1, 1]) {
    const rim = add(specs, new T.TorusGeometry(0.137, 0.013, 8, 48), brass, side * 0.161, 0, 0)
    rim.scale.y = 0.88
    const lens = add(
      specs,
      new T.CircleGeometry(0.132, 44),
      new T.MeshBasicMaterial({ color: 0xd2fbff, transparent: true, opacity: 0.071, depthWrite: false }),
      side * 0.161,
      0,
      -0.003,
    )
    lens.scale.y = 0.87
  }
  wire(specs, brass, 0.012, [
    [-0.031, 0.031, 0],
    [0, 0.047, 0.008],
    [0.031, 0.031, 0],
  ])
  wire(specs, brass, 0.011, [
    [-0.287, 0.035, 0],
    [-0.48, 0.062, -0.048],
    [-0.77, 0.082, -0.16],
    [-0.86, 0.05, -0.38],
  ])
  wire(specs, brass, 0.011, [
    [0.287, 0.035, 0],
    [0.465, 0.082, -0.116],
    [0.51, 0.121, -0.35],
  ])
  const desk = add(body),
    book = add(desk),
    pen = add(desk)
  const leaf = add(book)
  for (const side of [-1, 1]) {
    const section = side === -1 ? leaf : add(book)
    section.rotation.z = side * 0.135
    section.rotation.y = side * 0.165
    block(section, spine, 0.51, 0.367, 0.047, 0.018, side * 0.248, 0, 0)
    block(section, pages, 0.474, 0.331, 0.062, 0.017, side * 0.238, 0.011, 0.043)
    if (side > 0) {
      for (let i = 0; i < 4; i++)
        block(
          section,
          ink,
          [0.219, 0.296, 0.243, 0.178][i],
          0.012,
          0.008,
          0.004,
          [0.172, 0.21, 0.184, 0.151][i],
          0.104 - i * 0.057,
          0.076,
        )
    }
  }
  block(book, spine, 0.053, 0.351, 0.059, 0.026, 0, 0, -0.006)
  const check = wire(leaf, metal(0x228870), 0.016, [
    [-0.146, 0.023, 0.081],
    [-0.216, -0.036, 0.081],
    [-0.346, 0.098, 0.081],
  ])
  add(pen, new T.CylinderGeometry(0.024, 0.017, 0.477, 12), spine, 0, 0.294, 0)
  add(pen, new T.ConeGeometry(0.021, 0.079, 12), brass, 0, 0.039, 0).rotation.z = Math.PI
  add(pen, new T.CylinderGeometry(0.028, 0.027, 0.052, 12), brass, 0, 0.523, 0)
  const quill = new T.Shape()
  quill.moveTo(0, 0)
  quill.bezierCurveTo(-0.109, 0.098, -0.069, 0.218, 0.045, 0.386)
  quill.bezierCurveTo(0.066, 0.258, 0.103, 0.196, 0.056, 0.119)
  quill.lineTo(0.031, 0.102)
  quill.lineTo(0.059, 0.103)
  quill.quadraticCurveTo(0.044, 0.038, 0, 0)
  add(
    pen,
    new T.ExtrudeGeometry(quill, { depth: 0.013, bevelSegments: 2, bevelThickness: 0.005, bevelSize: 0.004 }),
    metal(0x8dd5c8),
    0,
    0.538,
    0,
  )
  wire(pen, pages, 0.006, [
    [0, 0.544, 0.021],
    [-0.009, 0.697, 0.022],
    [0.022, 0.864, 0.021],
  ])
  const tip = point(),
    rest = point(-0.372, 0.144, 0.104)
  return (amount, stroke, writing, suspended) => {
    specs.position.set(
      0.103 + (eyes.position.x - 0.103) * 0.64,
      0.151 + 0.65 * (eyes.position.y - 0.148),
      0.4,
    )
    specs.rotation.z = 0.041 - 0.036 * stroke
    desk.visible = !suspended
    if (suspended) return
    const y = -0.155 + 0.083 * amount
    desk.position.set(0.049, y, 0.936)
    book.rotation.x = -0.173 + 0.141 * amount
    const trace = T.MathUtils.smoothstep(writing, 0.17, 0.74)
    const dip = T.MathUtils.smoothstep(writing, 0.016, 0.166) * (1 - T.MathUtils.smoothstep(writing, 0.75, 0.995))
    const path = check.geometry.parameters.path
    path.getPointAt(trace, tip)
    tip.applyEuler(leaf.rotation).applyEuler(book.rotation)
    tip.lerp(rest, 1 - dip)
    const count = check.geometry.index.count
    const progress = writing <= 0 || writing >= 0.74 ? 1 : trace
    check.geometry.setDrawRange(0, Math.floor((count * progress) / 3) * 3)
    const angle = 0.88 + 0.099 * stroke + 0.173 * dip
    pen.position.copy(tip)
    pen.rotation.z = angle
    const grip = 0.297
    rear.bend(
      -(desk.position.x + tip.x - grip * Math.sin(angle)),
      y + tip.y + grip * Math.cos(angle),
      1.095,
      0.265,
      0.152,
      0.74,
    )
    front.bend(0.487, y + 0.039, 1.021, 0.207, 0.162, 0.79)
  }
}

export function outfit([mika, iris, orion]) {
  mika.pose = engineer(mika)
  iris.pose = reviewer(iris)
  orion.pose = scout(orion)
}
