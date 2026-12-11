/**
 * Original procedural molar — no external model, zero download bytes.
 *
 * The tooth is described as a signed distance field (SDF): a rounded crown with
 * four cusps and occlusal fissures, a cervical constriction, and two tapered,
 * slightly curved roots, all blended with smooth unions. The field is meshed
 * with Surface Nets, vertices are projected onto the exact surface and normals
 * come from the analytic field gradient, which gives a flawless porcelain finish.
 *
 * Pure module (no DOM, no three.js) so it can run inside a Web Worker.
 */

export interface ToothMeshData {
  positions: Float32Array
  normals: Float32Array
  indices: Uint32Array
}

// ── SDF primitives (scalar math for speed) ─────────────────────────────────

const len3 = (x: number, y: number, z: number) => Math.sqrt(x * x + y * y + z * z)
const smin = (a: number, b: number, k: number) => {
  const h = Math.max(k - Math.abs(a - b), 0) / k
  return Math.min(a, b) - h * h * k * 0.25
}
const smax = (a: number, b: number, k: number) => -smin(-a, -b, k)
const clamp01 = (x: number) => (x < 0 ? 0 : x > 1 ? 1 : x)
const smoothstep = (e0: number, e1: number, x: number) => {
  const t = clamp01((x - e0) / (e1 - e0))
  return t * t * (3 - 2 * t)
}

function sdEllipsoid(x: number, y: number, z: number, rx: number, ry: number, rz: number) {
  const k0 = len3(x / rx, y / ry, z / rz)
  const k1 = len3(x / (rx * rx), y / (ry * ry), z / (rz * rz))
  return k1 === 0 ? -Math.min(rx, ry, rz) : (k0 * (k0 - 1)) / k1
}

function sdRoundBox(x: number, y: number, z: number, bx: number, by: number, bz: number, r: number) {
  const qx = Math.abs(x) - bx
  const qy = Math.abs(y) - by
  const qz = Math.abs(z) - bz
  const ox = Math.max(qx, 0)
  const oy = Math.max(qy, 0)
  const oz = Math.max(qz, 0)
  return len3(ox, oy, oz) + Math.min(Math.max(qx, qy, qz), 0) - r
}

/** Inigo Quilez's exact round cone between a (radius r1) and b (radius r2). */
function sdRoundCone(
  px: number, py: number, pz: number,
  ax: number, ay: number, az: number,
  bx: number, by: number, bz: number,
  r1: number, r2: number,
) {
  const bax = bx - ax, bay = by - ay, baz = bz - az
  const l2 = bax * bax + bay * bay + baz * baz
  const rr = r1 - r2
  const a2 = l2 - rr * rr
  const il2 = 1 / l2
  const pax = px - ax, pay = py - ay, paz = pz - az
  const y = pax * bax + pay * bay + paz * baz
  const z = y - l2
  const xvx = pax * l2 - bax * y, xvy = pay * l2 - bay * y, xvz = paz * l2 - baz * y
  const x2 = xvx * xvx + xvy * xvy + xvz * xvz
  const y2 = y * y * l2
  const z2 = z * z * l2
  const k = Math.sign(rr) * rr * rr * x2
  if (Math.sign(z) * a2 * z2 > k) return Math.sqrt(x2 + z2) * il2 - r2
  if (Math.sign(y) * a2 * y2 < k) return Math.sqrt(x2 + y2) * il2 - r1
  return (Math.sqrt(x2 * a2 * il2) + y * rr) * il2 - r1
}

function sdCapsule(
  px: number, py: number, pz: number,
  ax: number, ay: number, az: number,
  bx: number, by: number, bz: number,
  r: number,
) {
  const pax = px - ax, pay = py - ay, paz = pz - az
  const bax = bx - ax, bay = by - ay, baz = bz - az
  const h = clamp01((pax * bax + pay * bay + paz * baz) / (bax * bax + bay * bay + baz * baz))
  return len3(pax - bax * h, pay - bay * h, paz - baz * h) - r
}

// ── The molar ─────────────────────────────────────────────────────────────

/** Signed distance to the tooth surface (negative inside). */
export function toothSDF(x: number, y: number, z: number): number {
  // Cheap bound: outside a generous ellipsoid the exact value is not needed
  // (only the sign and near-surface values matter to the mesher).
  const bound = sdEllipsoid(x, y + 0.2, z, 1.32, 1.9, 1.22)
  if (bound > 0.15) return bound

  // Crown: blend of an ellipsoid and a rounded box → a soft, slightly boxy molar crown,
  // widest at its height of contour and tapering towards the neck.
  const taper = 1 - 0.1 * smoothstep(0.55, 0.05, y)
  const cx = x / taper
  const cz = z / taper
  const crownE = sdEllipsoid(cx, y - 0.58, cz, 0.98, 0.56, 0.86)
  const crownB = sdRoundBox(cx, y - 0.58, cz, 0.56, 0.2, 0.46, 0.38)
  let d = 0.5 * crownE + 0.5 * crownB

  // Four cusps.
  const cuspY = 0.97
  d = smin(d, sdEllipsoid(x - 0.43, y - cuspY, z - 0.37, 0.4, 0.3, 0.37), 0.2)
  d = smin(d, sdEllipsoid(x + 0.43, y - cuspY, z - 0.37, 0.4, 0.3, 0.37), 0.2)
  d = smin(d, sdEllipsoid(x - 0.43, y - cuspY + 0.03, z + 0.37, 0.4, 0.29, 0.37), 0.2)
  d = smin(d, sdEllipsoid(x + 0.43, y - cuspY + 0.03, z + 0.37, 0.4, 0.29, 0.37), 0.2)

  // Occlusal anatomy: central pit and the two crossing fissures.
  const top = 1.2
  d = smax(d, -sdEllipsoid(x, y - top + 0.02, z, 0.22, 0.12, 0.2), 0.14)
  d = smax(d, -sdCapsule(x, y, z, -0.62, top, 0, 0.62, top, 0, 0.07), 0.13)
  d = smax(d, -sdCapsule(x, y, z, 0, top, -0.56, 0, top, 0.56, 0.065), 0.13)

  // Cervical neck (root trunk): an elliptic column slightly narrower than the crown.
  const trunk = sdEllipsoid(x, y + 0.1, z, 0.74, 0.62, 0.64)
  d = smin(d, trunk, 0.32)

  // Two roots, flattened mesio-distally, diverging then curving back at the apex.
  const side = x >= 0 ? 1 : -1
  const curve = 0.16 * smoothstep(-0.7, -1.65, y)
  const rx = x - side * -curve
  const rz = z / 1.32
  const root = sdRoundCone(rx, y, rz, side * 0.4, -0.15, 0, side * 0.55, -1.42, 0.02, 0.36, 0.1) * 0.9
  d = smin(d, root, 0.36)

  return d
}

// ── Surface Nets mesher ───────────────────────────────────────────────────

const BOUNDS = { min: [-1.25, -1.85, -1.05], max: [1.25, 1.42, 1.05] } as const

/** Forward-difference gradient; `d` is the field value at (x, y, z). */
function gradient(x: number, y: number, z: number, d: number, out: number[]) {
  const e = 0.001
  const gx = toothSDF(x + e, y, z) - d
  const gy = toothSDF(x, y + e, z) - d
  const gz = toothSDF(x, y, z + e) - d
  const l = len3(gx, gy, gz) || 1
  out[0] = gx / l
  out[1] = gy / l
  out[2] = gz / l
}

/**
 * Build the tooth mesh. `cell` is the grid spacing: 0.04 is a good balance
 * (≈ 10–14k vertices). The result is centred and scaled to ~2.6 units high.
 */
export function buildToothMesh(cell = 0.04): ToothMeshData {
  const [x0, y0, z0] = BOUNDS.min
  const nx = Math.ceil((BOUNDS.max[0] - x0) / cell) + 1
  const ny = Math.ceil((BOUNDS.max[1] - y0) / cell) + 1
  const nz = Math.ceil((BOUNDS.max[2] - z0) / cell) + 1

  // 1. Sample the field — narrow band only.
  // A coarse pass (every S cells) tells which fine samples are far from the
  // surface: there the distance bound guarantees the sign, so the coarse value
  // is reused and only the band around the surface is evaluated exactly.
  const S = 3
  const cx = Math.ceil(nx / S) + 1, cy = Math.ceil(ny / S) + 1, cz = Math.ceil(nz / S) + 1
  const coarse = new Float32Array(cx * cy * cz)
  for (let k = 0; k < cz; k++)
    for (let j = 0; j < cy; j++)
      for (let i = 0; i < cx; i++)
        coarse[i + cx * (j + cy * k)] = toothSDF(x0 + i * S * cell, y0 + j * S * cell, z0 + k * S * cell)
  const band = cell * (S * 0.87 + 2)
  const field = new Float32Array(nx * ny * nz)
  for (let k = 0; k < nz; k++) {
    const z = z0 + k * cell
    const ck = Math.round(k / S)
    for (let j = 0; j < ny; j++) {
      const y = y0 + j * cell
      const cj = Math.round(j / S)
      const row = nx * (j + ny * k)
      for (let i = 0; i < nx; i++) {
        const c = coarse[Math.round(i / S) + cx * (cj + cy * ck)]
        field[row + i] = Math.abs(c) > band ? c : toothSDF(x0 + i * cell, y, z)
      }
    }
  }
  const at = (i: number, j: number, k: number) => field[i + nx * (j + ny * k)]

  // 2. One vertex per cell crossing the surface (mean of edge crossings).
  const cellVertex = new Int32Array(nx * ny * nz).fill(-1)
  const pos: number[] = []
  const corner = new Float32Array(8)
  const OFFSETS = [
    [0, 0, 0], [1, 0, 0], [0, 1, 0], [1, 1, 0],
    [0, 0, 1], [1, 0, 1], [0, 1, 1], [1, 1, 1],
  ]
  const EDGES = [
    [0, 1], [2, 3], [4, 5], [6, 7],
    [0, 2], [1, 3], [4, 6], [5, 7],
    [0, 4], [1, 5], [2, 6], [3, 7],
  ]
  for (let k = 0; k < nz - 1; k++)
    for (let j = 0; j < ny - 1; j++)
      for (let i = 0; i < nx - 1; i++) {
        let mask = 0
        for (let c = 0; c < 8; c++) {
          const o = OFFSETS[c]
          corner[c] = at(i + o[0], j + o[1], k + o[2])
          if (corner[c] < 0) mask |= 1 << c
        }
        if (mask === 0 || mask === 255) continue
        let sx = 0, sy = 0, sz = 0, n = 0
        for (const [a, b] of EDGES) {
          const va = corner[a], vb = corner[b]
          if (va < 0 === vb < 0) continue
          const t = va / (va - vb)
          const oa = OFFSETS[a], ob = OFFSETS[b]
          sx += oa[0] + t * (ob[0] - oa[0])
          sy += oa[1] + t * (ob[1] - oa[1])
          sz += oa[2] + t * (ob[2] - oa[2])
          n++
        }
        cellVertex[i + nx * (j + ny * k)] = pos.length / 3
        pos.push(x0 + (i + sx / n) * cell, y0 + (j + sy / n) * cell, z0 + (k + sz / n) * cell)
      }

  // 3. Quads around each grid edge with a sign change.
  const idx: number[] = []
  const cv = (i: number, j: number, k: number) => cellVertex[i + nx * (j + ny * k)]
  const quad = (a: number, b: number, c: number, d: number, flip: boolean) => {
    if (a < 0 || b < 0 || c < 0 || d < 0) return
    if (flip) idx.push(a, c, b, a, d, c)
    else idx.push(a, b, c, a, c, d)
  }
  for (let k = 1; k < nz - 1; k++)
    for (let j = 1; j < ny - 1; j++)
      for (let i = 1; i < nx - 1; i++) {
        const inside = at(i, j, k) < 0
        if (inside !== at(i + 1, j, k) < 0)
          quad(cv(i, j - 1, k - 1), cv(i, j, k - 1), cv(i, j, k), cv(i, j - 1, k), !inside)
        if (inside !== at(i, j + 1, k) < 0)
          quad(cv(i - 1, j, k - 1), cv(i - 1, j, k), cv(i, j, k), cv(i, j, k - 1), !inside)
        if (inside !== at(i, j, k + 1) < 0)
          quad(cv(i - 1, j - 1, k), cv(i, j - 1, k), cv(i, j, k), cv(i - 1, j, k), !inside)
      }

  // 4. Project vertices onto the exact surface; normals from the field gradient.
  const vertexCount = pos.length / 3
  const positions = new Float32Array(pos.length)
  const normals = new Float32Array(pos.length)
  const g = [0, 0, 0]
  // Centre vertically and scale to a pleasant size.
  const centreY = (BOUNDS.max[1] + BOUNDS.min[1]) / 2 + 0.1
  const scale = 0.92
  for (let v = 0; v < vertexCount; v++) {
    let x = pos[v * 3], y = pos[v * 3 + 1], z = pos[v * 3 + 2]
    const dist = toothSDF(x, y, z)
    gradient(x, y, z, dist, g)
    x -= dist * g[0]
    y -= dist * g[1]
    z -= dist * g[2]
    gradient(x, y, z, toothSDF(x, y, z), g)
    positions[v * 3] = x * scale
    positions[v * 3 + 1] = (y - centreY) * scale
    positions[v * 3 + 2] = z * scale
    normals[v * 3] = g[0]
    normals[v * 3 + 1] = g[1]
    normals[v * 3 + 2] = g[2]
  }

  // 5. Make winding agree with the outward normal (robust to axis conventions).
  const indices = new Uint32Array(idx)
  for (let t = 0; t < indices.length; t += 3) {
    const a = indices[t] * 3, b = indices[t + 1] * 3, c = indices[t + 2] * 3
    const e1x = positions[b] - positions[a], e1y = positions[b + 1] - positions[a + 1], e1z = positions[b + 2] - positions[a + 2]
    const e2x = positions[c] - positions[a], e2y = positions[c + 1] - positions[a + 1], e2z = positions[c + 2] - positions[a + 2]
    const fx = e1y * e2z - e1z * e2y
    const fy = e1z * e2x - e1x * e2z
    const fz = e1x * e2y - e1y * e2x
    const dot = fx * (normals[a] + normals[b] + normals[c]) + fy * (normals[a + 1] + normals[b + 1] + normals[c + 1]) + fz * (normals[a + 2] + normals[b + 2] + normals[c + 2])
    if (dot < 0) {
      indices[t + 1] = c / 3
      indices[t + 2] = b / 3
    }
  }

  return { positions, normals, indices }
}
