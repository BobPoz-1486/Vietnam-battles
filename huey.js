/* =====================================================================
   THE HUEY (UH-1D), its crew, and the rifles. The Huey stands on its skids at y = 0, looks toward +z, and its rotor turns round x = 0, z = 0.
   ===================================================================== */
const ZY = new THREE.Matrix4().set(1, 0, 0, 0, 0, 0, 1, 0, 0, 1, 0, 0, 0, 0, 0, 1); // rings go along z: [z, half width, half height, x, y]
const OD = '#50563c';
const skinP = (hex = OD, o = {}) => { const c = rgb(hex), r = rgb('#8a5236'), dk = rgb('#23241c'); return (x, y, z) => { // painted aluminium: panel lines, rivets, red dust low down, soot behind the exhaust
  let q = mul(c, 0.9 + 0.16 * noise(x * 3 + 2, y * 3, z * 2) + 0.07 * noise(x * 40, y * 40, z * 40)); const d = step(1.5, 0.45, y) * (0.25 + 0.5 * noise(x * 5, y * 6, z * 4)); q = blend(q, r, d * (o.dust ?? 0.55)); if (z < -2 && y > 1.6) q = blend(q, dk, 0.45 * step(-7, -2.4, z) * noise(x * 4, y * 4, z * 1.5)); return q; }; };
const sbox = (w, h, d, s = 0.22) => new THREE.BoxGeometry(w, h, d, Math.max(1, Math.round(w / s)), Math.max(1, Math.round(h / s)), Math.max(1, Math.round(d / s)));
const bar3 = (B, a, b, r, col, seg = 8) => { const p = V(...a), q = V(...b), d = q.clone().sub(p), l = d.length(); B.add(rod(r, l, seg), col, new THREE.Matrix4().compose(p.add(q).multiplyScalar(0.5), new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), d.normalize()), V(1, 1, 1))); };
const strip = (B, a, b, w, t, col, n = 5) => { const P = []; for (let i = 0; i <= n; i++) { const k = i / n; P.push([mix(a[0], b[0], k), mix(a[1], b[1], k), mix(a[2], b[2], k), a[3], a[4], a[5]]); } ribbon(P, w, t, col, B); ribbon(P.map(p => [p[0], p[1], p[2], -p[3], -p[4], -p[5]]), w, t, col, B); };
function quad(B, a, b, c, d, col, n = 8, m = 5, bulge = 0) { // a curved sheet between four corners
  const P = [], I = [], A = V(...a), Bb = V(...b), C = V(...c), D = V(...d), nn = Bb.clone().sub(A).cross(D.clone().sub(A)).normalize(); for (let j = 0; j <= m; j++) for (let i = 0; i <= n; i++) { const u = i / n, v = j / m, p = A.clone().lerp(Bb, u).lerp(D.clone().lerp(C, u), v).addScaledVector(nn, bulge * 4 * u * (1 - u) * (0.5 + 0.5 * 4 * v * (1 - v))); P.push(p.x, p.y, p.z); }
  for (let j = 0; j < m; j++) for (let i = 0; i < n; i++) { const k = j * (n + 1) + i; I.push(k, k + 1, k + n + 1, k + 1, k + n + 2, k + n + 1); } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setIndex(I); return B.add(g, col); }
function huey(far) {
  const B = new Piece(), c = skinP(), inn = skinP('#55584a', { dust: 0.8 }), dk = metal('#23241f', 0.2), blk = metal('#1a1b1a', 0.15), seg = far ? 12 : 30, fine = far ? 1 : 3, cloth1 = cloth('#6a5a3e', { dust: ASH, dirt: 0.5 });
  const glassy = (x, y, z) => { const ax = Math.abs(x); if (z > 3.12 && y < 0.93 && ax > 0.14 && ax < 0.74 && y < 0.93 - (ax - 0.4) * 0.1 && y > 0.62) return mul(rgb('#27343a'), 0.8 + 0.6 * step(0.6, 0.95, y)); if (Math.abs(ax - 0.14) < 0.02 && z > 3.2 && y < 0.95) return rgb('#2c2f24'); return c(x, y, z); };
  // nose
  B.add(loft(finer([[3.05, 1.17, 0.41, 0, 0.925], [3.25, 1.1, 0.41, 0, 0.915], [3.55, 0.95, 0.38, 0, 0.9], [3.82, 0.72, 0.32, 0, 0.88], [3.98, 0.47, 0.23, 0, 0.87], [4.06, 0.2, 0.1, 0, 0.87], [4.075, 0.02, 0.02, 0, 0.87]], far ? 1 : 4), far ? 14 : 44, { p: 2.9, open: true }), glassy, ZY);
  if (!far) { B.add(ball(0.07, 0.07, 0.05, 12, 8), '#c9c4ae', at(0, 0.62, 3.78)); B.add(soft(0.32, 0.03, 0.02), blk, at(0, 1.02, 4.07)); bar3(B, [0.3, 1.2, 3.72], [0.3, 1.25, 4.25], 0.012, dk); }
  // floor, sills, belly
  B.add(sbox(2.42, 0.1, 5.0), inn, at(0, 0.7, 0.55)); B.add(loft(finer([[3.0, 1.18, 0.12, 0, 0.6], [1.5, 1.2, 0.13, 0, 0.59], [0, 1.2, 0.13, 0, 0.59], [-1.7, 1.15, 0.13, 0, 0.6]], 5), seg, { p: 3.5 }), c, ZY);
  if (!far) for (let k = 0; k < 9; k++) B.add(box(2.1, 0.006, 0.02), '#3a3c30', at(0, 0.753, 1.3 - k * 0.27));
  // roof with a greenhouse window over each pilot
  B.add(sbox(2.3, 0.1, 3.3), inn, at(0, 2.17, -0.05)); B.add(loft(finer([[1.62, 1.12, 0.07, 0, 2.22], [0.5, 1.2, 0.1, 0, 2.22], [-1.6, 1.18, 0.1, 0, 2.22]], 5), seg, { p: 4 }), c, ZY);
  for (const s of [-1, 0, 1]) B.add(sbox(s ? 0.16 : 0.24, 0.07, 1.15), c, at(s * 1.03, 2.18, 2.12)); B.add(sbox(2.2, 0.05, 0.07), c, at(0, 2.19, 2.7));
  // window posts and pilots' doors
  strip(B, [0, 1.3, 3.56, 0, 0.6, 0.8], [0, 2.18, 2.74, 0, 0.6, 0.8], 0.075, 0.03, c);
  for (const s of [-1, 1]) {
    strip(B, [s * 1.1, 1.28, 2.98, s, 0.3, 0.5], [s * 1.04, 2.17, 2.68, s, 0.3, 0.5], 0.09, 0.03, c); strip(B, [s * 1.2, 0.6, 1.55, s, 0.1, 0], [s * 1.12, 2.17, 1.55, s, 0.1, 0], 0.13, 0.03, c);
    B.add(sbox(0.05, 0.76, 1.52, 0.15), c, at(s * 1.185, 0.93, 2.3));
    B.add(sbox(0.06, 0.05, 1.4), c, at(s * 1.17, 1.31, 2.27)); B.add(sbox(0.06, 0.06, 1.1), c, at(s * 1.09, 2.13, 2.1)); strip(B, [s * 1.18, 1.3, 2.35, s, 0.1, 0], [s * 1.1, 2.15, 2.35, s, 0.1, 0], 0.035, 0.02, c);
    B.add(sbox(0.06, 0.16, 2.9), c, at(s * 1.18, 2.12, 0.05)); // the rail over the big door
    // the big door, slid back out of the way
    B.add(sbox(0.05, 1.4, 1.55), c, at(s * 1.27, 1.4, -1.95)); if (!far) for (const z of [-1.55, -2.3]) { B.add(soft(0.02, 0.5, 0.52, 0.3), '#1d2628', at(s * 1.297, 1.68, z)); B.add(sbox(0.012, 0.56, 0.58), c, at(s * 1.292, 1.68, z)); }
    // skids
    const sk = metal('#2f3126', 0.35); rope([[s * 1.28, 0.05, -2.3], [s * 1.28, 0.045, -1], [s * 1.28, 0.045, 1], [s * 1.28, 0.05, 2], [s * 1.28, 0.12, 2.45], [s * 1.28, 0.3, 2.75]], 0.045, far ? 5 : 9, sk, B);
    for (const z of [-1.25, 1.2]) rope([[0, 0.5, z], [s * 0.6, 0.5, z], [s * 0.95, 0.42, z], [s * 1.18, 0.22, z], [s * 1.28, 0.06, z]], 0.042, far ? 5 : 8, sk, B); B.add(sbox(0.16, 0.02, 1.6), sk, at(s * 1.27, 0.38, 0.35)); for (const z of [-0.35, 1.05]) bar3(B, [s * 1.27, 0.38, z], [s * 1.15, 0.56, z], 0.018, sk);
  }
  // behind the cabin: wall, gearbox housing, then the body narrowing to the tail
  B.add(sbox(2.2, 1.4, 0.06), inn, at(0, 1.43, -1.18)); B.add(sbox(0.85, 1.4, 1.0), inn, at(0, 1.43, -0.66));
  B.add(loft(finer([[-1.15, 1.2, 0.83, 0, 1.38], [-1.7, 1.18, 0.82, 0, 1.4], [-2.4, 0.98, 0.72, 0, 1.5], [-3.0, 0.62, 0.55, 0, 1.6], [-3.6, 0.4, 0.42, 0, 1.68], [-5, 0.32, 0.34, 0, 1.76], [-7, 0.23, 0.26, 0, 1.87], [-8.4, 0.16, 0.2, 0, 1.97], [-8.6, 0.05, 0.08, 0, 1.99]], far ? 1 : 4), seg, { p: 3 }), c, ZY);
  // engine housing and exhaust
  B.add(loft(finer([[1.2, 0.18, 0.05, 0, 2.32], [0.85, 0.42, 0.18, 0, 2.42], [0.35, 0.52, 0.34, 0, 2.58], [-0.6, 0.55, 0.4, 0, 2.63], [-1.6, 0.5, 0.38, 0, 2.6], [-2.3, 0.38, 0.32, 0, 2.52], [-2.75, 0.27, 0.27, 0, 2.5]], far ? 1 : 3), seg, { p: 2.5 }), (x, y, z) => { if (z < 0.2 && z > -0.35 && Math.abs(x) > 0.4 && y > 2.4 && y < 2.8) return mul(rgb('#1b1c18'), 0.7 + 0.5 * ((y * 22) % 1)); return c(x, y, z); }, ZY);
  B.add(loft([[-2.7, 0.25, 0.25, 0, 2.52], [-3.15, 0.27, 0.27, 0, 2.58], [-3.17, 0.25, 0.25, 0, 2.58], [-2.72, 0.2, 0.2, 0, 2.52]], far ? 10 : 20, {}), metal('#5a4a3c', 0.5), ZY);
  // mast
  B.add(rod(0.075, 0.9, 12), dk, at(0, 3.35, 0)); B.add(loft([[2.9, 0.26, 0.26], [3.05, 0.16, 0.16], [3.1, 0.1, 0.1]], 14), dk); B.add(rod(0.16, 0.05, 12), dk, at(0, 3.2, 0));
  // tail: fin, little wings, skid
  { const f = [[-7.9, 1.95, 0.075], [-8.95, 3.75, 0.05]]; quad(B, [0.05, 1.95, -7.75], [0.05, 1.95, -8.72], [0.03, 3.85, -9.3], [0.03, 3.85, -8.72], c, 5, 8); quad(B, [-0.05, 1.95, -7.75], [-0.05, 1.95, -8.72], [-0.03, 3.85, -9.3], [-0.03, 3.85, -8.72], c, 5, 8); strip(B, [0, 1.95, -7.74, 0, 0.3, 1], [0, 3.87, -8.71, 0, 0.3, 1], 0.1, 0.02, c, 8); strip(B, [0, 1.95, -8.73, 0, -0.3, -1], [0, 3.87, -9.31, 0, -0.3, -1], 0.1, 0.02, c, 8); strip(B, [0, 3.86, -8.7, 0, 1, 0], [0, 3.86, -9.32, 0, 1, 0], 0.08, 0.02, c); }
  B.add(sbox(2.7, 0.05, 0.62), c, at(0, 1.86, -6.2)); bar3(B, [0, 1.75, -8.2], [0, 1.15, -9.0], 0.022, dk); B.add(rod(0.05, 0.3, 8), dk, at(0.17, 3.7, -8.95, 0, 0, Math.PI / 2));
  if (far) return B;
  // ---- inside ----
  const seat = (x, z) => { const ar = metal('#3b3e33', 0.3); B.add(soft(0.5, 0.1, 0.5, 0.3), cloth1, at(x, 1.1, z)); B.add(soft(0.5, 0.72, 0.09, 0.3), cloth1, at(x, 1.46, z - 0.27, -0.12)); B.add(sbox(0.56, 0.74, 0.03), ar, at(x, 1.46, z - 0.335, -0.12)); for (const s of [-1, 1]) B.add(sbox(0.025, 0.36, 0.5), ar, at(x + s * 0.29, 1.2, z - 0.02)); B.add(sbox(0.42, 0.32, 0.42), dk, at(x, 0.9, z)); };
  seat(-0.56, 2.0); seat(0.56, 2.0);
  B.add(sbox(0.36, 0.42, 1.05), blk, at(0, 0.98, 2.55)); for (let k = 0; k < 7; k++) for (const s of [-1, 1]) { B.add(box(0.13, 0.012, 0.1), '#2b2c2a', at(s * 0.08, 1.195, 2.14 + k * 0.125)); for (let q = 0; q < 3; q++) B.add(rod(0.011, 0.02, 6), q ? '#77756a' : '#a5402e', at(s * 0.08 - 0.04 + q * 0.04, 1.21, 2.14 + k * 0.125)); } // radios
  B.add(soft(1.98, 0.44, 0.22, 0.2), blk, at(0, 1.2, 3.14)); B.add(soft(2.06, 0.035, 0.4, 0.4), blk, at(0, 1.43, 3.1)); // instrument panel (its dials are drawn by the page)
  for (const s of [-1, 1]) { const x = s * 0.56; for (const p of [-1, 1]) { B.add(sbox(0.11, 0.14, 0.02), dk, at(x + p * 0.13, 0.93, 2.92, -0.4)); bar3(B, [x + p * 0.13, 0.76, 3.0], [x + p * 0.13, 0.92, 2.93], 0.012, dk); } }
  B.add(sbox(0.5, 0.05, 1.0), blk, at(0, 2.11, 2.0)); for (let k = 0; k < 14; k++) B.add(rod(0.01, 0.03, 6), k % 5 ? '#8a887c' : '#a8442f', at(-0.17 + (k % 5) * 0.085, 2.075, 1.65 + Math.floor(k / 5) * 0.17)); // switches overhead
  // troop seats: red-brown canvas on tubes
  for (const s of [-1, 1]) { B.add(sbox(0.42, 0.03, 0.62), cloth1, at(s * 0.72, 1.16, -0.84)); B.add(sbox(0.6, 0.55, 0.03), cloth1, at(s * 0.76, 1.55, -1.13)); for (const z of [-0.55, -1.12]) bar3(B, [s * 0.52, 0.75, z], [s * 0.52, 1.16, z], 0.012, dk); }
  B.add(sbox(2.0, 0.03, 0.4), cloth1, at(0, 1.16, 1.28)); B.add(sbox(2.0, 0.5, 0.025), cloth1, at(0, 1.5, 1.48)); for (const x of [-0.98, 0, 0.98]) for (const z of [1.1, 1.47]) bar3(B, [x, 0.75, z], [x, 1.16, z], 0.012, dk);
  B.add(new THREE.TorusGeometry(0.05, 0.011, 6, 14), dk, at(-0.98, 2.02, 0.6, 0, Math.PI / 2)); B.add(new THREE.TorusGeometry(0.05, 0.011, 6, 14), dk, at(0.98, 2.02, 0.6, 0, Math.PI / 2));
  B.add(soft(0.3, 0.2, 0.44, 0.15), cloth('#4e5236', {}), at(0.3, 0.86, 0.1, 0, 0.3)); B.add(soft(0.3, 0.2, 0.44, 0.15), cloth('#55583a', {}), at(-0.12, 0.86, -0.02, 0, -0.15)); // ammunition boxes on the floor
  for (const s of [-1, 1]) { bar3(B, [s * 1.12, 0.76, -0.62], [s * 1.2, 1.38, -0.62], 0.025, dk); B.add(soft(0.12, 0.2, 0.26, 0.15), cloth('#4e5236', {}), at(s * 1.06, 1.2, -0.5)); }
  return B;
}
function hueyGlass() { // windscreen, door windows, green roof windows
  const B = new Piece(), g = '#8fa5a6'; for (const s of [-1, 1]) { quad(B, [s * 0.04, 1.31, 3.55], [s * 1.08, 1.29, 2.99], [s * 1.02, 2.15, 2.69], [s * 0.04, 2.16, 2.76], g, 10, 8, s * 0.07); quad(B, [s * 1.18, 1.32, 1.62], [s * 1.18, 1.32, 2.93], [s * 1.08, 2.12, 2.66], [s * 1.08, 2.12, 1.62], g, 6, 5); quad(B, [s * 0.13, 2.19, 1.6], [s * 0.95, 2.19, 1.6], [s * 0.95, 2.19, 2.64], [s * 0.13, 2.19, 2.64], '#4f7a4e', 4, 4); } return B; }
function rotor() { const B = new Piece(), b = metal('#2c2e29', 0.2), tip = rgb('#a08a35'); for (const s of [-1, 1]) B.add(new THREE.BoxGeometry(0.53, 0.05, 6.5, 2, 1, 24), (x, y, z) => Math.abs(z * s + s * s * 0) > 99 ? tip : mul(rgb('#2c2e29'), 0.8 + 0.4 * noise(x * 6, 1, z * 2)), at(0, 0, s * 4.05)); B.add(sbox(0.3, 0.16, 1.9), b); B.add(rod(0.12, 0.35, 12), b); for (const s of [-1, 1]) { B.add(rod(0.025, 2.2, 8), b, at(0, 0.22, 0, 0, 0, Math.PI / 2)); B.add(ball(0.09, 0.07, 0.14, 10, 6), b, at(s * 1.1, 0.22, 0)); } return B; }
function tailRotor() { const B = new Piece(), b = metal('#33352f', 0.3); B.add(sbox(0.03, 2.5, 0.2), (x, y, z) => Math.abs(y) > 1.1 ? rgb('#b39a35') : b(x, y, z)); B.add(rod(0.06, 0.16, 10), b, at(0, 0, 0, 0, 0, Math.PI / 2)); return B; }
function stick() { const B = new Piece(), b = metal('#1c1d1c', 0.25); rope([[0, 0, 0], [0, 0.18, 0.05], [0, 0.4, 0.02], [0, 0.52, -0.05]], 0.015, 8, b, B); B.add(soft(0.045, 0.15, 0.05, 0.35), b, at(0, 0.58, -0.07, -0.2)); B.add(rod(0.009, 0.02, 6), '#a5402e', at(0.0, 0.665, -0.07)); return B; }
function m60() { // muzzle at -z, top at y = 0
  const B = gun(), { st } = B, p = metal('#26271f', 0.15); B.bar(0.012, -0.72, -0.1, -0.035); B.bar(0.02, -0.76, -0.66, -0.035); B.bar(0.014, -0.45, -0.12, -0.075); B.bx(0.055, 0.075, 0.3, 0, -0.045, -0.24, p); B.bx(0.062, 0.085, 0.36, 0, -0.045, 0.09); B.bx(0.07, 0.03, 0.2, 0, 0.005, 0.03); B.bx(0.045, 0.1, 0.22, 0, -0.06, 0.38, p); B.bx(0.032, 0.1, 0.045, 0, -0.13, 0.2, p, 0.3); B.bx(0.012, 0.05, 0.02, 0, 0.02, -0.62); for (let k = 0; k < 14; k++) B.add(rod(0.006, 0.07, 6), '#a8883c', at(0.06 + k * 0.017, -0.05 - 0.0019 * k * k, 0.02, alongZ)); return B; }
function m16() {
  const B = gun(), { st } = B, p = metal('#191a19', 0.12), al = metal('#2b2c2c', 0.2); B.bar(0.0085, -0.56, -0.1, -0.035); B.bar(0.0115, -0.6, -0.55, -0.035); B.add(loft(finer([[-0.42, 0.018, 0.024], [-0.4, 0.024, 0.03], [-0.13, 0.031, 0.039], [-0.11, 0.028, 0.036]], 3), 12, { p: 1.5 }), p, new THREE.Matrix4().set(1, 0, 0, 0, 0, 0, 1, -0.035, 0, 1, 0, 0, 0, 0, 0, 1)); // the three-sided handguard
  B.bx(0.036, 0.055, 0.21, 0, -0.045, 0.0, al); B.bx(0.03, 0.04, 0.16, 0, -0.085, 0.03, al); B.bx(0.012, 0.013, 0.15, 0, 0.034, 0.0, al); B.bx(0.014, 0.045, 0.016, 0, 0.008, -0.075, al); B.bx(0.02, 0.05, 0.03, 0, 0.012, 0.075, al); // carrying handle
  B.bx(0.022, 0.05, 0.018, 0, -0.008, -0.425); B.bx(0.0035, 0.04, 0.006, 0, 0.03, -0.425); for (const s of [-1, 1]) { B.bx(0.004, 0.03, 0.014, s * 0.011, 0.034, -0.425); B.bx(0.004, 0.022, 0.024, s * 0.013, 0.046, 0.075, al); } B.bx(0.022, 0.125, 0.06, 0, -0.155, -0.035, al, 0.2); B.bx(0.026, 0.095, 0.04, 0, -0.135, 0.13, p, 0.35); B.bx(0.004, 0.006, 0.06, 0, -0.12, 0.075); B.bx(0.004, 0.028, 0.006, 0, -0.1, 0.075);
  B.add(loft(finer([[0.1, 0.016, 0.02, 0, -0.045], [0.2, 0.018, 0.03, 0, -0.055], [0.33, 0.02, 0.052, 0, -0.075], [0.35, 0.018, 0.05, 0, -0.077]], 3), 12, { p: 3 }), p, ZY); return B; }
function airman(i) { // a pilot or door gunner: flight helmet with a dark visor, armour plate
  const B = new Piece(), F = { skin: ['#c08a68', '#a8714e'][i], hair: '#3a2a1c', lips: '#9a5748', stubble: 0.4, eye: '#33404a' }, cl = cloth('#5a5f3e', { dust: ASH, dirt: 0.3, low: [0.72, 1.7] }); head(B, F); torso(B, cl, { onePocket: true, button: '#33312a' }); const h = metal('#4a5038', 0.25);
  B.add(ball(0.118, 0.13, 0.14, 24, 14), (x, y, z) => h(x, y, z), at(0, 1.655, -0.014)); for (const s of [-1, 1]) B.add(ball(0.05, 0.075, 0.06, 12, 8), h, at(s * 0.09, 1.585, -0.01)); B.add(ball(0.099, 0.05, 0.115, 20, 8), metal('#15191a', 0.02), at(0, 1.638, 0.022)); rope([[0.08, 1.56, 0.03], [0.06, 1.545, 0.09], [0.015, 1.552, 0.112]], 0.005, 6, '#1a1a1a', B);
  B.add(soft(0.31, 0.36, 0.05, 0.3, 14), cloth('#5d6146', { dirt: 0.3, dust: ASH }), at(0, 1.2, 0.125)); for (const s of [-1, 1]) ribbon([[1.0], [1.12], [1.25], [1.36]].map(([y]) => onBody(s * 0.12, y, 1, 0.055)), 0.04, 0.004, cloth('#7b7a5c'), B); belt(B, cloth(KHAKI), 0.925, 0.965); return B; }
/* ---------- The People's Army of Vietnam: green cotton uniform, sun helmet, chest rig for the AK's magazines, canvas shoes ---------- */
const PAV = '#66683f';
function pavn(i) {
  const B = new Piece(), F = [{ skin: '#bb8b60', hair: '#14100e', lips: '#935546', stubble: 0.15, nose: 0.85, eye: '#241910' }, { skin: '#a87750', hair: '#120e0c', lips: '#84493a', stubble: 0.35, nose: 0.92, jaw: 1.05, eye: '#20160e' }, { skin: '#b5845a', hair: '#15110f', lips: '#8f5142', stubble: 0.1, nose: 0.88, eye: '#241910' }][i], cl = cloth([PAV, '#6f6a48', '#5d6340'][i], { dust: ASH, dirt: 0.7, low: [0.72, 1.7] }), web = cloth('#7a7350', { dust: ASH, dirt: 0.5 }), hel = cloth('#6b6a45', { dust: ASH, dirt: 0.3 });
  head(B, F); torso(B, cl, { flaps: true, button: '#4c4a33' });
  if (i < 2) { B.add(loft(finer([[1.632, 0.146, 0.176, 0, -0.008], [1.64, 0.154, 0.184, 0, -0.008], [1.652, 0.138, 0.166, 0, -0.008], [1.668, 0.113, 0.137, 0, -0.008], [1.705, 0.108, 0.131, 0, -0.008], [1.745, 0.091, 0.112, 0, -0.008], [1.776, 0.056, 0.07, 0, -0.008], [1.788, 0.012, 0.014, 0, -0.008]], 3), 28), (x, y, z) => mul(hel(x, y, z), y > 1.664 && y < 1.68 ? 0.72 : 1)); B.add(ball(0.012, 0.012, 0.006, 8, 5), '#9b3527', at(0, 1.7, 0.124)); rope([[0.074, 1.6, 0.03], [0.055, 1.55, 0.07], [0, 1.492, 0.096], [-0.055, 1.55, 0.07], [-0.074, 1.6, 0.03]], 0.0035, 5, '#4c3a26', B); }
  else { B.add(ball(0.088, 0.078, 0.108, 22, 12), hel, at(0, 1.69, -0.008)); B.add(loft([[1.648, 0.13, 0.152], [1.655, 0.133, 0.156], [1.668, 0.088, 0.108]], 24, {}), hel); } // a soft hat
  belt(B, web, 0.925, 0.965); B.add(box(0.045, 0.04, 0.008), '#8a7f5c', at(0, 0.945, ringAt(0.945)[2] + 0.012));
  for (let k = -1; k < 2; k++) { const q = onBody(k * 0.082, 1.13, 1, 0.03); B.add(soft(0.074, 0.19, 0.045, 0.3, 10), web, at(q[0], q[1], q[2], 0.04, k * 0.3)); B.add(soft(0.076, 0.06, 0.05, 0.3, 10), web, at(q[0], q[1] + 0.07, q[2] + 0.002, 0.04, k * 0.3)); B.add(rod(0.006, 0.016, 6, 0.006), '#cfc39a', at(q[0], q[1] + 0.035, q[2] + 0.03, alongZ)); }
  for (const s of [-1, 1]) ribbon([1.2, 1.28, 1.36].map(y => onBody(s * 0.1, y, 1, 0.01)).concat([[s * 0.104, 1.424, 0, s * 0.3, 1, 0]]).concat([1.36, 1.28, 1.2].map(y => onBody(s * 0.08, y, -1, 0.01))), 0.028, 0.004, web, B);
  B.add(soft(0.27, 0.3, 0.11, 0.35, 16), cloth('#5c5b3c', { dust: ASH, dirt: 0.6 }), at(0, 1.22, -0.18)); if (i !== 1) B.add(rod(0.05, 0.33, 12), cloth('#4d5a3a', { dirt: 0.4 }), at(0, 1.4, -0.175, 0, 0, Math.PI / 2)); // pack and rolled hammock
  { const p = onBelt(-1.95, 0.845, 0.05), m = at(p[0], p[1], p[2], 0, -1.95); B.add(ball(0.056, 0.095, 0.035, 12, 8), metal('#55573a', 0.3), m); } return B;
}
const pavArm = () => { const B = new Piece(); sleeve(JOINT.arm, 14, 0.012, B, cloth(PAV, { dust: ASH, dirt: 0.5 }), { bunch: -0.28 }); return B; };
const pavThigh = () => { const B = new Piece(); sleeve(JOINT.thigh, 16, 0.014, B, cloth(PAV, { dust: ASH, dirt: 0.75 }), { bunch: -0.42 }); return B; };
function pavShin() { const B = new Piece(); sleeve([[0.07, 0.024, 0.026], [0.055, 0.056, 0.06], [0.01, 0.068, 0.072], [-0.08, 0.069, 0.074, 0, -0.004], [-0.2, 0.066, 0.07, 0, -0.005], [-0.31, 0.06, 0.066, 0, 0], [-0.35, 0.056, 0.064, 0, 0.004], [-0.355, 0.04, 0.05, 0, 0.004]], 16, 0.014, B, cloth(PAV, { dust: ASH, dirt: 1, low: [-0.4, 0.1] }), { bunch: -0.28 }); boot(B, cloth('#4f5638', { dust: ASH, dirt: 0.5 }), '#1f1814'); return B; }
function ak47() { // muzzle at -z, top at y = 0
  const B = gun(), { st } = B, w = wood('#8a4f28'); B.bar(0.0085, -0.42, -0.1, -0.035); B.bar(0.009, -0.4, -0.12, -0.012); B.bar(0.012, -0.44, -0.41, -0.035); B.bx(0.01, 0.05, 0.014, 0, -0.012, -0.4); B.bx(0.034, 0.052, 0.24, 0, -0.045, 0.02); B.bx(0.03, 0.024, 0.2, 0, -0.012, 0.04); B.bx(0.016, 0.022, 0.05, 0, 0.004, -0.085); B.bx(0.04, 0.042, 0.13, 0, -0.045, -0.19, w); B.bx(0.032, 0.026, 0.12, 0, -0.01, -0.19, w);
  rope([[0, -0.07, -0.045], [0, -0.13, -0.058], [0, -0.19, -0.088], [0, -0.235, -0.128]], 0.019, 6, st, B); B.bx(0.026, 0.095, 0.036, 0, -0.125, 0.125, w, 0.35); B.add(loft(finer([[0.14, 0.015, 0.02, 0, -0.048], [0.24, 0.017, 0.032, 0, -0.068], [0.36, 0.019, 0.055, 0, -0.095], [0.375, 0.017, 0.05, 0, -0.096]], 3), 12, { p: 3 }), w, ZY); return B; }
function m79() { // the short, fat grenade launcher
  const B = gun(), { st } = B, w = wood('#6b4427'), al = metal('#3a3b3a', 0.25); B.bar(0.0245, -0.36, 0, -0.035, 0, al, 0.0245, 16); B.bar(0.0265, -0.365, -0.35, -0.035, 0, al, 0.0265, 16); B.add(rod(0.02, 0.004, 14), '#0b0b0b', at(0, -0.035, -0.367, alongZ)); B.bx(0.044, 0.07, 0.11, 0, -0.045, 0.045); B.add(loft(finer([[-0.24, 0.024, 0.018, 0, -0.07], [-0.12, 0.029, 0.024, 0, -0.072], [-0.02, 0.026, 0.022, 0, -0.072]], 3), 12, { p: 2.6 }), w, ZY); B.bx(0.012, 0.03, 0.006, 0, 0.0, -0.34); B.bx(0.03, 0.045, 0.008, 0, 0.012, -0.12);
  B.add(loft(finer([[0.08, 0.018, 0.03, 0, -0.06], [0.16, 0.019, 0.028, 0, -0.085], [0.3, 0.021, 0.052, 0, -0.1], [0.4, 0.02, 0.06, 0, -0.105]], 3), 14, { p: 2.8 }), w, ZY); B.bx(0.042, 0.13, 0.02, 0, -0.105, 0.41, '#241d1a'); B.bx(0.005, 0.02, 0.006, 0, -0.1, 0.07); return B; }
function frag() { const B = new Piece(); B.add(ball(0.03, 0.038, 0.03, 14, 10), metal('#4a5034', 0.2)); B.add(rod(0.012, 0.03, 8), '#6a6a60', at(0, 0.045, 0)); B.add(box(0.01, 0.06, 0.004), '#70705f', at(0.018, 0.03, 0.02, 0.2, 0.6)); return B; }
function crates() { const B = new Piece(), w = wood('#7a6a45'), g = cloth('#535a38', { dust: ASH, dirt: 0.6 }); for (const [x, y, z, r] of [[0, 0.17, 0, 0.1], [0.62, 0.17, 0.08, -0.15], [0.25, 0.51, 0.02, 0.4]]) { B.add(sbox(0.56, 0.32, 0.36, 0.12), w, at(x, y, z, 0, r)); for (const s of [-1, 1]) B.add(box(0.03, 0.34, 0.38), '#5b4e33', at(x + s * 0.2 * Math.cos(r), y, z - s * 0.2 * Math.sin(r), 0, r)); } for (let k = 0; k < 4; k++) B.add(soft(0.14, 0.19, 0.3, 0.12), g, at(-0.55 - (k % 2) * 0.17, 0.095 + Math.floor(k / 2) * 0.19, 0.1, 0, 0.1)); return B; }
/* ---------- The dug-in machine gun (opens to +z) and the A-1 Skyraider (nose to +z) ---------- */
function bunker() {
  const B = new Piece(), w = wood('#6a4c30'), e = cloth('#8a4f33', { dust: ASH, dirt: 0.5 }), L = (y, z, l, r = 0.11) => B.add(rod(r, l, 9), w, at(0, y, z, 0, 0, Math.PI / 2));
  for (const y of [0.1, 0.31, 0.52, 0.73]) L(y, 1.15, 2.9); L(1.2, 1.2, 2.9, 0.12); // front wall, a firing slit, a lintel
  for (const s of [-1, 1]) { for (const y of [0.1, 0.31, 0.52, 0.73, 0.94, 1.15]) B.add(rod(0.11, 2.1, 9), w, at(s * 1.36, y, 0.15, alongZ)); B.add(rod(0.1, 1.3, 8), w, at(s * 1.25, 0.65, -0.8)); B.add(soft(0.9, 1.1, 2.6, 0.45, 14), e, at(s * 1.75, 0.35, 0.3, 0, s * 0.1, -s * 0.35)); }
  for (let k = 0; k < 11; k++) B.add(rod(0.1, 3.1, 8), w, at(0, 1.4, -0.85 + k * 0.215, 0, 0, Math.PI / 2)); B.add(soft(3.3, 0.36, 2.5, 0.45, 18), e, at(0, 1.62, 0.2)); B.add(soft(2.3, 0.34, 1.7, 0.45, 16), e, at(0.1, 1.84, 0.1)); B.add(soft(2.6, 0.62, 0.8, 0.45, 16), e, at(0, 0.18, 1.55)); 
  const st = metal('#2d2e31', 0.35); B.add(rod(0.016, 0.85, 8), st, at(0, 0.98, 1.35, alongZ)); B.add(rod(0.026, 0.25, 8), st, at(0, 0.98, 1.05, alongZ)); for (let k = 0; k < 26; k++) { const a = k * 2.4, s = k % 2 ? 1 : -1; B.add(ball(0.12, 0.03, 0.22, 6, 3), '#5f7434', at(s * (0.3 + (k % 7) * 0.2), 2.0 - (k % 7) * 0.03, 0.95 - (k % 5) * 0.4, 0.5, a, 0.4 * s)); } return B;
}
function skyraider() {
  const B = new Piece(), top = cloth('#b9bcb6', { dirt: 0.25 }), low = cloth('#dcdcd2', { dirt: 0.3 }), dk = '#26282a', c = (x, y, z) => y > -0.1 ? top(x, y, z) : low(x, y, z);
  B.add(loft(finer([[-6.2, 0.1, 0.16, 0, 0.3], [-4.6, 0.3, 0.5, 0, 0.2], [-2, 0.52, 0.85, 0, 0.05], [0, 0.66, 1.0, 0, 0], [2.4, 0.72, 0.92, 0, -0.05], [3.3, 0.74, 0.78, 0, -0.1], [4.6, 0.72, 0.74, 0, -0.1], [4.75, 0.6, 0.62, 0, -0.1]], 2), 20, { p: 2.2 }), c, ZY); B.add(rod(0.58, 0.05, 18), dk, at(0, -0.1, 4.76, alongZ)); B.add(ball(0.2, 0.2, 0.35, 10, 6), dk, at(0, -0.1, 4.95));
  B.add(loft(finer([[-0.9, 0.1, 0.1, 0, 0.95], [-0.2, 0.34, 0.42, 0, 1.0], [0.9, 0.36, 0.45, 0, 0.98], [1.7, 0.2, 0.12, 0, 0.92]], 2), 12), '#4a6a7a', ZY);
  for (const s of [-1, 1]) { B.add(loft(finer([[0, 0.13, 1.5, 0, 0], [5.2, 0.09, 1.1, 0, -0.1], [7.4, 0.05, 0.75, 0, -0.15], [7.6, 0.01, 0.4, 0, -0.15]], 2), 16), (x, y, z) => y > -0.42 ? top(x, y, z) : low(x, y, z), at(s * 0.4, -0.42, 0.9, 0, 0, -s * (Math.PI / 2 - 0.1))); B.add(loft([[0, 0.06, 0.7], [2.3, 0.04, 0.45], [2.4, 0.01, 0.2]], 12), top, at(s * 0.1, 0.45, -5.3, 0, 0, -s * Math.PI / 2)); for (const x of [2.1, 3.1, 4.1, 5.1]) { B.add(loft(finer([[-1.0, 0.03, 0.03], [-0.6, 0.15, 0.15], [0.5, 0.17, 0.17], [1.0, 0.03, 0.03]], 2), 9), '#4a5034', new THREE.Matrix4().makeTranslation(s * x, -0.62 + x * 0.09, 1.1).multiply(ZY)); } B.add(new THREE.CircleGeometry(0.42, 20).rotateX(-Math.PI / 2), '#2c3f6b', at(s * 5.4, 0.23, 0.9, 0, 0, s * 0.1)); }
  B.add(loft([[0.2, 0.08, 1.0, 0, -5.3], [1.4, 0.06, 0.75, 0, -5.6], [2.2, 0.03, 0.4, 0, -5.8]], 12), top); B.add(loft([[0.95, 0.075, 0.8, 0, -5.46], [1.35, 0.068, 0.78, 0, -5.58]], 12), '#c9a233'); return B;
}
const MAKE = {
  gi0: [() => marine(0), 0.16], gi1: [() => marine(1), 0.16], gi2: [() => marine(2), 0.16], gi3: [() => marine(3), 0.16], us_arm: [() => arm(1), 0.05], us_fore: [() => fore(1), 0.05], us_thigh: [() => thigh(1), 0.05], us_shin: [() => shin(1), 0.06],
  nv0: [() => pavn(0), 0.16], nv1: [() => pavn(1), 0.16], nv2: [() => pavn(2), 0.16], nv_arm: [pavArm, 0.05], nv_fore: [() => fore(0), 0.05], nv_thigh: [pavThigh, 0.05], nv_shin: [pavShin, 0.06], ak47: [ak47, 0.05], m79: [m79, 0.05], frag: [frag, 0.02], crates: [crates, 0.3], bunker: [bunker, 0.5], a1: [skyraider, 0.5],
  air0: [() => airman(0), 0.16], air1: [() => airman(1), 0.16], huey: [() => huey(false), 0.9], huey_far: [() => huey(true), 0.9], huey_glass: [() => hueyGlass(), 0.01], rotor: [() => rotor(), 0.2], tail_rotor: [() => tailRotor(), 0.1], stick: [() => stick(), 0.05], m60: [() => m60(), 0.05], m16: [() => m16(), 0.05],
};
const MID = { nv0: 0.038, nv1: 0.038, nv2: 0.038, nv_arm: 0.042, nv_fore: 0.036, nv_thigh: 0.046, nv_shin: 0.042, gi0: 0.038, gi1: 0.038, gi2: 0.038, gi3: 0.038, us_arm: 0.042, us_fore: 0.036, us_thigh: 0.046, us_shin: 0.042, air0: 0.038, air1: 0.038 };
