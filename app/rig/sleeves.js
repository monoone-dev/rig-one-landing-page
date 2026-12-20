// Sweep a rounded ribbon along the shoulder, elbow and wrist. Positions and
// normals share one dynamic buffer, including the rounded tip of each sleeve.
export function sleeve(T, parent, coat, back = false) {
  const rings = 40,
    sides = 24,
    geo = new T.BufferGeometry()
  const position = new T.BufferAttribute(new Float32Array((rings + 1) * sides * 3), 3)
  position.setUsage(T.DynamicDrawUsage)
  const indices = [],
    cross = []
  for (let n = 0; n < sides; n++) {
    const a = (2 * Math.PI * n) / sides
    const rounded = (x) => Math.sign(x) * Math.abs(x) ** 0.51
    cross.push([rounded(Math.cos(a)), rounded(Math.sin(a))])
    for (let i = 0; i < rings; i++) {
      const a = i * sides + n,
        b = i * sides + ((n + 1) % sides)
      indices.push(a, b, a + sides, b, b + sides, a + sides)
    }
  }
  geo.setAttribute('position', position)
  const uv = []
  for (let i = 0; i <= rings; i++)
    for (let j = 0; j < sides; j++)
      uv.push((i / rings) * (back ? 1.12 : 1.75), 0.36 * cross[j][0] + 0.1 * cross[j][1])
  geo.setAttribute('uv', new T.Float32BufferAttribute(uv, 2))
  geo.setIndex(indices)
  const mesh = new T.Mesh(geo, coat)
  mesh.frustumCulled = false
  parent.add(mesh)
  const v = (...p) => new T.Vector3(...p)
  const tip = v(),
    center = v(),
    tangent = v(),
    width = v(),
    normal = v()
  const curve = new T.CubicBezierCurve3(back ? v(-0.32, 0.08, 0.04) : v(0.29, 0.06, -0.06), v(), v(), tip)
  const reference = v()
  // Rounded mitts with a separate thumb on the inside of each wrist.
  const palm = new T.Group()
  parent.add(palm)
  const oval = new T.SphereGeometry(1, 28, 20)
  for (const thumb of [false, true]) {
    const part = new T.Mesh(oval, coat)
    if (thumb) {
      part.scale.set(0.074, 0.1, 0.079)
      part.position.set(back ? 0.12 : -0.12, -0.015, 0.057)
      part.rotation.z = back ? -0.42 : 0.42
    } else part.scale.set(0.149, 0.177, 0.125)
    palm.add(part)
  }
  function bend(x, y, z, curl, twist, grip = 1) {
    const side = back ? -1 : 1
    tip.set(side * x, y, z)
    curve.v1.set(side * 0.58, z > 0.8 ? 0.12 : -0.16 + curl * 0.3, z > 0.8 ? 1.13 : 0.03)
    curve.v2.set(side * (x + 0.08), y - 0.39 + curl * 0.65, z > 0.8 ? z : z - 0.26)
    palm.position.copy(tip)
    palm.scale.setScalar(grip)
    palm.rotation.set(-0.19 + y * 0.26, side * (-0.16 + 0.25 * twist), -side * (twist + 0.26))
    for (let i = 0; i <= rings; i++) {
      const t = i / rings
      curve.getPoint(t, center)
      curve.getTangent(t, tangent)
      const angle = twist * t + 0.12
      reference.set(0.06, Math.sin(angle), Math.cos(angle))
      normal.crossVectors(tangent, reference).normalize()
      width.crossVectors(normal, tangent).normalize()
      const cap = Math.min(1, (1 - t) * 9)
      const bevel = 0.035 + 0.965 * Math.sqrt(cap * (2 - cap))
      const taper = 1 + (grip - 1) * t
      const halfWidth = bevel * taper * (0.145 + 0.027 * Math.sin(Math.PI * t) - 0.036 * t)
      const halfThickness = 0.093 * bevel * taper
      for (let j = 0; j < sides; j++) {
        const w = cross[j][0] * halfWidth,
          h = cross[j][1] * halfThickness
        position.setXYZ(
          i * sides + j,
          center.x + w * width.x + h * normal.x,
          center.y + w * width.y + h * normal.y,
          center.z + w * width.z + h * normal.z,
        )
      }
    }
    position.needsUpdate = true
    geo.computeVertexNormals()
  }
  return { mesh, bend, tip }
}
