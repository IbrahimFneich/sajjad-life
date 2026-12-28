// البقيع: «فلم تلبث أن خرجت حتّى أتت القبر فضربت بجرانها ورغت وهملت عيناها … وإن كان ليخرج عليها إلى مكّة فيعلّق
// السوط على الرحل فما يقرعها حتّى يدخل المدينة» (al-Kafi 1:468 h.4). A pinhole camera over al-Baqi' in metres, keyed
// on p, looking south: x west (right), y up, z south (away). 95 AH: low earth mounds, gharqad bushes, no dome, no wall,
// no building in the cemetery; the last houses of Medina and their palms on the right (west), the lane between them;
// the first light in the east on the left. His grave is a fresh, wetted mound among older ones; no body, no shroud,
// no burial is drawn and no grave carries a name. His she-camel comes out of the lane, walks to the grave, kneels
// (fore knees, then hind), and lays the underside of her neck along the mound; her breath in the cold air, a glint of
// tears. Muhammad b. 'Ali (al-Baqir, Holy.draw who 'baqir') comes from the lane and stands by her head, a sleeve held
// out to her; she stays down. The camera goes in to the glint, the light fills the frame, and the memory opens: the
// road to Mecca in warm daylight, he (Holy.draw who 'sajjad', seated) on her saddle, the whip hanging from the saddle's
// front post, swinging only with her walk, never raised, until the palms of Medina come up ahead. The light fills the
// frame again and al-Baqi' returns in the sunrise: she has not moved; the camera draws back.
//   -.05–.06 al-Baqi' before the light        .06–.27 she comes out of the lane to the grave (head lowered .24–.28)
//   .275–.36 she kneels       .34–.41 the neck down on the mound (dust)      .41–.48 her breath; .43– the tears
//   .44–.54  al-Baqir walks in, .52–.6 his sleeve to her      .56–.615 in to the glint      .615–.87 the memory
//   .87–1.05 sunrise at the grave, the camera draws back
// Captions: .3–.445 «حتّى أتت القبر…», .45–.575 «فأُتي محمّد بن عليٍّ… فلم تفعل», .645–.855 «وإن كان ليخرج عليها…».
// Everything follows from p; t only moves cloth, the haze and the glint.
// Invented: the layout of the cemetery, about 150 graves, 26 gharqad bushes, the houses and palms, the lane, the stones
// at his grave and the wetted earth, the halter, the dust, the breath, the place she kneels, where al-Baqir stands and
// his gesture, the rahl's shape and blanket, the whip's look, the acacias, hills and far caravan on the road.
(() => {
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const lerp = (a, b, k) => a + (b - a) * k;
const bell = (k) => Math.sin(clamp(k) * Math.PI);
const L3 = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)];
const L2 = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k)];
const rgb = (c, a = 1) => `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},${a})`;
const mk = (w, h) => { const c = document.createElement('canvas'); c.width = Math.max(1, Math.ceil(w)); c.height = Math.max(1, Math.ceil(h)); return c; };
const keyed = (K, p) => { // [[p, v...]...]: smooth between keys; a value may be a number or an [r,g,b]
  if (p <= K[0][0]) return K[0].slice(1);
  for (let i = 1; i < K.length; i++) if (p < K[i][0]) { const A = K[i - 1], B = K[i], k = smooth((p - A[0]) / (B[0] - A[0])); return A.slice(1).map((v, j) => (Array.isArray(v) ? L3(v, B[j + 1], k) : lerp(v, B[j + 1], k))); }
  return K[K.length - 1].slice(1);
};
const walkK = (k) => k - Math.sin(TAU * k) / TAU; // eases in and out, steady between
function glow(g, x, y, r, c, a) {
  if (r <= 0 || a <= 0) return;
  const q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, rgb(c, a)); q.addColorStop(1, rgb(c, 0));
  g.fillStyle = q; g.fillRect(x - r, y - r, r * 2, r * 2);
}
// a closed smooth outline through the midpoints of a control polygon
function blob(g, P) {
  const n = P.length; let a = P[n - 1], b = P[0];
  g.moveTo((a[0] + b[0]) / 2, (a[1] + b[1]) / 2);
  for (let i = 0; i < n; i++) { a = P[i]; b = P[(i + 1) % n]; g.quadraticCurveTo(a[0], a[1], (a[0] + b[0]) / 2, (a[1] + b[1]) / 2); }
  g.closePath();
}
// a smooth tube through P (Catmull-Rom), half-width W[i] at P[i], round ends
function tube(g, P, W) {
  const S = [], SW = [], n = P.length;
  for (let i = 0; i < n - 1; i++) {
    const a = P[Math.max(0, i - 1)], b = P[i], c = P[i + 1], d = P[Math.min(n - 1, i + 2)];
    for (let k = 0; k < 6; k++) {
      const u = k / 6, u2 = u * u, u3 = u2 * u, f = (A, B, C, D) => .5 * (2 * B + (-A + C) * u + (2 * A - 5 * B + 4 * C - D) * u2 + (-A + 3 * B - 3 * C + D) * u3);
      S.push([f(a[0], b[0], c[0], d[0]), f(a[1], b[1], c[1], d[1])]); SW.push(lerp(W[i], W[i + 1], u));
    }
  }
  S.push(P[n - 1]); SW.push(W[n - 1]);
  const A = [], B = [], m = S.length;
  for (let i = 0; i < m; i++) {
    const p0 = S[Math.max(0, i - 1)], p1 = S[Math.min(m - 1, i + 1)], dx = p1[0] - p0[0], dy = p1[1] - p0[1], l = Math.hypot(dx, dy) || 1;
    A.push([S[i][0] - dy / l * SW[i], S[i][1] + dx / l * SW[i]]); B.push([S[i][0] + dy / l * SW[i], S[i][1] - dx / l * SW[i]]);
  }
  g.moveTo(A[0][0], A[0][1]); for (let i = 1; i < m; i++) g.lineTo(A[i][0], A[i][1]);
  g.arc(S[m - 1][0], S[m - 1][1], SW[m - 1], Math.atan2(A[m - 1][1] - S[m - 1][1], A[m - 1][0] - S[m - 1][0]), Math.atan2(B[m - 1][1] - S[m - 1][1], B[m - 1][0] - S[m - 1][0]), true);
  for (let i = m - 1; i >= 0; i--) g.lineTo(B[i][0], B[i][1]);
  g.arc(S[0][0], S[0][1], SW[0], Math.atan2(B[0][1] - S[0][1], B[0][0] - S[0][0]), Math.atan2(A[0][1] - S[0][1], A[0][0] - S[0][0]), true);
  g.closePath();
}
// two bones from root r to foot f; s = +1 bends the joint back (a hock), -1 forward (a camel's fore knee)
function ik(r, f, L1, L2, s) {
  const dx = f[0] - r[0], dy = f[1] - r[1], d0 = Math.hypot(dx, dy) || 1e-6, d = clamp(d0, Math.abs(L1 - L2) + 1e-4, L1 + L2 - 1e-4);
  const a = (L1 * L1 - L2 * L2 + d * d) / (2 * d), h = Math.sqrt(Math.max(0, L1 * L1 - a * a)), ux = dx / d0, uy = dy / d0;
  return [r[0] + ux * a - s * uy * h, r[1] + uy * a + s * ux * h];
}

// ---------- the she-camel: side view, faces +x, ground y = 0, units of her shoulder height (about 1.9 m) ----------
// o: ph gait phase (cycles), amp 0 still .. 1 walking, kneel 0..1 (fore knees first, then hind), neck 0 carried .. 1
// laid along the ground at height bed, tear 0..1, halter, rahl (the saddle). The head is a blob: no eye, no face.
const BODY = [[-.5, -.58], [-.57, -.74], [-.53, -.9], [-.41, -.98], [-.23, -1.08], [-.06, -1.23], [.1, -1.21], [.22, -1.06], [.34, -.98], [.48, -.92], [.53, -.78], [.45, -.6], [.3, -.54], [.1, -.58], [-.18, -.56], [-.38, -.55]];
const HEAD = [[-.035, -.035], [-.045, -.075], [-.005, -.068], [.02, -.07], [.12, -.066], [.22, -.054], [.29, -.03], [.33, .01], [.33, .05], [.29, .07], [.22, .07], [.15, .078], [.07, .075], [.0, .055]];
const FR0 = [.3, -.62], HR0 = [-.36, -.66];
function camel(g, X, Y, U, dir, o, C) {
  const amp = o.amp || 0, kn = o.kneel || 0, nk = o.neck || 0, bed = o.bed || 0;
  const kF = smooth(seg(kn, 0, .55)), kH = smooth(seg(kn, .42, 1)), bob = .014 * amp * Math.cos(o.ph * TAU * 2);
  const FR = [.3, lerp(-.62 + bob, -.13, kF)], HR = [-.36 + .02 * kH, lerp(-.66 + bob - .04 * kF * (1 - kH), -.12, kH)];
  const rot = Math.atan2(FR[1] - HR[1], FR[0] - HR[0]) - Math.atan2(FR0[1] - HR0[1], FR0[0] - HR0[0]), cr = Math.cos(rot), sr = Math.sin(rot);
  const T = ([x, y]) => { const dx = x - HR0[0], dy = y - HR0[1]; return [HR[0] + dx * cr - dy * sr, HR[1] + dx * sr + dy * cr]; };
  const far = [], near = [], parts = [], np = (arr) => { const q = new Path2D(); arr.push(q); return q; };
  for (const fr of [1, 0]) for (const fore of [1, 0]) { // legs: a pacer, the two legs of a side together
    const u = o.ph + (fr ? .5 : 0) + (fore ? 0 : .05), c = Math.cos(u * TAU), s = Math.sin(u * TAU), lift = .08 * amp * Math.max(0, s), sh = fr ? .035 : 0;
    const rootS = fore ? [FR0[0], FR0[1] + bob] : [HR0[0], HR0[1] + bob], foot = [(fore ? .3 : -.38) - .17 * amp * c + sh, -lift];
    const kneeS = ik(rootS, foot, fore ? .31 : .36, fore ? .335 : .34, fore ? -1 : 1), k = fore ? kF : kH;
    const knee = L2(kneeS, fore ? [.45, -.045] : [-.5, -.05], k), ft = L2(foot, fore ? [.17, -.025] : [-.2, -.025], k), rt = fore ? FR : HR;
    const arr = fr ? far : near, r0 = [rt[0] + sh, rt[1] - .1], r1 = [rt[0] + sh, rt[1]];
    tube(np(arr), [r0, r1, [knee[0] + sh, knee[1]], [ft[0] + sh, ft[1]]], fore ? [.075, .055, .036, .026] : [.1, .07, .04, .027]);
    np(arr).ellipse(ft[0] + sh + .015, ft[1] - .012, .05, .018, 0, 0, TAU); // the pad
  }
  const body = np(parts); blob(body, BODY.map(T));
  const N0 = T([.4, -.92]), Nb = T([.27, -.92]), hb = .01 * amp * Math.sin(o.ph * TAU * 2 + 1);
  const car = [[.22, .13], [.4, .0], [.47, -.28 + hb]], low = [[.66, -.33 + bed * .3], [.92, -(bed + .072)], [1.13, -(bed + .062)]];
  const N = [Nb, N0, ...car.map((c, i) => L2([N0[0] + c[0], N0[1] + c[1]], low[i], nk))];
  tube(np(parts), N, [.16, .14, .095, .075, .062]);
  const ha = lerp(.2, .05, nk) + (o.lift || 0), ca = Math.cos(ha), sa = Math.sin(ha), poll = N[4];
  const hp = ([u, v]) => [poll[0] + u * ca - v * sa, poll[1] + u * sa + v * ca];
  blob(np(parts), HEAD.map(hp));
  tube(np(parts), [T([-.5, -.88]), T([-.56, -.74]), T([-.545, -.6])], [.022, .018, .012]); // the tail
  const fill = (arr) => arr.forEach((q) => g.fill(q));
  g.save(); g.translate(X, Y); g.scale(U * dir, U);
  if (C.rim) { g.save(); g.translate(C.rx / (U * dir), C.ry / U); g.fillStyle = C.rim; fill(far); fill(parts); fill(near); g.restore(); }
  g.fillStyle = C.far; fill(far);
  let q = g.createLinearGradient(0, -1.2, 0, -.05); q.addColorStop(0, C.top); q.addColorStop(1, C.bot); g.fillStyle = q; fill(parts); fill(near);
  if (C.lc) for (const pt of parts) { // the light from ahead and above: warm on the face of her, dark behind and below
    g.save(); g.clip(pt); q = g.createLinearGradient(.75, -1.35, -.45, -.25); q.addColorStop(0, rgb(C.lc, C.la)); q.addColorStop(.45, rgb(C.lc, 0)); q.addColorStop(1, 'rgba(0,0,0,.22)'); g.fillStyle = q; g.fillRect(-1, -1.6, 3, 1.7); g.restore();
  }
  g.save(); g.clip(body); // the belly in shadow, the hump catching the light
  q = g.createLinearGradient(0, -.9, 0, -.4); q.addColorStop(0, 'rgba(0,0,0,0)'); q.addColorStop(1, `rgba(0,0,0,${C.belly})`); g.fillStyle = q; g.fillRect(-1, -1.4, 3, 1.4);
  const hm = T([.03, -1.1]); q = g.createRadialGradient(hm[0] + .1, hm[1] - .05, 0, hm[0] + .1, hm[1] - .05, .45); q.addColorStop(0, C.hi); q.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = q; g.fillRect(-1, -1.5, 3, 1.6);
  g.restore();
  if (o.halter) { // a rope halter round the muzzle, its lead hanging to the ground
    const a = hp([.22, -.05]), b = hp([.24, .075]), e = hp([.26, .07]);
    g.strokeStyle = C.rope; g.lineWidth = Math.max(.9, U * .007) / U; g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]);
    const gy = Math.min(-.005, -(bed * nk)), lx = e[0] - .18 - .1 * amp * Math.sin(o.ph * TAU);
    g.moveTo(e[0], e[1]); g.quadraticCurveTo(e[0] - .02, gy + (e[1] - gy) * .2, lx, gy); g.lineTo(lx - .14, gy + .002); g.stroke();
  }
  if (o.rahl) { // the saddle: a woven blanket over the hump, the seat pad
    const bl = new Path2D(); blob(bl, [[-.31, -.98], [-.3, -1.1], [-.12, -1.22], [.08, -1.22], [.25, -1.1], [.31, -.97], [.25, -.8], [-.25, -.82]].map(T));
    g.fillStyle = C.cloth; g.fill(bl);
    g.save(); g.clip(bl); g.strokeStyle = C.stripe; g.lineWidth = .022;
    for (const yy of [-.86, -.92]) { const a = T([-.4, yy]), b = T([.4, yy - .01]); g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); g.stroke(); }
    g.restore();
    const pd = new Path2D(); blob(pd, [[-.22, -1.16], [-.14, -1.25], [.12, -1.25], [.2, -1.15], [0, -1.12]].map(T)); g.fillStyle = C.pad; g.fill(pd);
  }
  g.restore();
  const sc = ([x, y]) => [X + x * U * dir, Y + y * U];
  return { sc, T, hp, poll: sc(poll), eye: sc(hp([.085, -.022])), muzzle: sc(hp([.33, .03])), throat: sc(N[3]), seat: sc(T([-.01, -1.2])), U, ph: o.ph, amp };
}
// the rahl's two posts and the whip that hangs from the front one (drawn after the rider, in front of him)
function rahlFront(g, cm, dir, C, t) {
  const { T, sc, U, ph, amp } = cm;
  const post = (a, b) => { const A = sc(T(a)), B = sc(T(b)); g.beginPath(); g.moveTo(A[0], A[1]); g.lineTo(B[0], B[1]); g.stroke(); };
  g.lineCap = 'round'; g.strokeStyle = C.wood; g.lineWidth = Math.max(1.4, U * .032); post([-.2, -1.16], [-.25, -1.31]); post([.19, -1.14], [.24, -1.31]);
  g.strokeStyle = C.woodHi; g.lineWidth = Math.max(.6, U * .009); post([.2, -1.15], [.245, -1.3]);
  // the whip: a loop on the post, the stick, the lash; it swings with her walk and nothing else
  const A = sc(T([.24, -1.28])), sw = .11 * amp * Math.sin(ph * TAU * 2 + .7) + .012 * Math.sin(t * 1.3), sw2 = sw * 1.7 + .08 * amp * Math.sin(ph * TAU * 2 - .4);
  const L1 = U * .26, L2 = U * .32, B = [A[0] + Math.sin(sw) * L1 * dir, A[1] + U * .045 + Math.cos(sw) * L1], E = [B[0] + Math.sin(sw2 + .05) * L2 * dir, B[1] + Math.cos(sw2 + .05) * L2];
  g.strokeStyle = C.thong; g.lineWidth = Math.max(1, U * .009); g.beginPath(); g.ellipse(A[0], A[1] + U * .022, U * .02, U * .03, 0, 0, TAU); g.stroke(); // the loop on the post
  g.strokeStyle = C.stick; g.lineWidth = Math.max(2, U * .024); g.beginPath(); g.moveTo(A[0], A[1] + U * .045); g.lineTo(B[0], B[1]); g.stroke(); // the stick
  g.strokeStyle = C.woodHi; g.lineWidth = Math.max(.6, U * .007); g.beginPath(); g.moveTo(A[0] - U * .006 * dir, A[1] + U * .055); g.lineTo(lerp(A[0], B[0], .92) - U * .006 * dir, lerp(A[1] + U * .045, B[1], .92)); g.stroke();
  const M = [lerp(B[0], E[0], .5) + U * .025 * dir, lerp(B[1], E[1], .5)]; // the plaited lash, tapering
  for (const [w, c] of [[.016, C.thong], [.007, C.woodHi]]) { g.strokeStyle = c; g.lineWidth = Math.max(.6, U * w); g.beginPath(); g.moveTo(B[0], B[1]); g.quadraticCurveTo(M[0], M[1], E[0], E[1]); g.stroke(); }
  g.strokeStyle = C.thong; g.lineWidth = Math.max(.6, U * .006); g.beginPath(); for (let i = 1; i < 6; i++) { const k = i / 6, x = (1 - k) * (1 - k) * B[0] + 2 * k * (1 - k) * M[0] + k * k * E[0], y = (1 - k) * (1 - k) * B[1] + 2 * k * (1 - k) * M[1] + k * k * E[1], r = U * .012 * (1 - k * .5); g.moveTo(x - r, y - r * .6); g.lineTo(x + r, y + r * .6); } g.stroke();
  return { A, B, E };
}
// a small star of light, for the tear
function glint(g, x, y, r, a, t) {
  if (a <= 0) return;
  g.save(); g.globalCompositeOperation = 'lighter';
  glow(g, x, y, r * 4, [255, 236, 210], .35 * a);
  const k = r * (2.2 + .5 * Math.sin(t * 2.3));
  g.strokeStyle = `rgba(255,248,236,${(.8 * a).toFixed(3)})`; g.lineWidth = Math.max(.7, r * .25);
  g.beginPath(); g.moveTo(x - k, y); g.lineTo(x + k, y); g.moveTo(x, y - k * .8); g.lineTo(x, y + k * .8); g.stroke();
  g.restore();
}
// a palm (the jirab painter): a curved trunk, a crown of fronds
function palm(g, x, y, s, bend, col) {
  const tx = x + bend * s * .28, ty = y - s, b0 = Math.max(.6, s * .03), b1 = Math.max(.4, s * .015);
  g.fillStyle = col; g.beginPath();
  g.moveTo(x - b0, y); g.quadraticCurveTo(x + bend * s * .04 - b0, y - s * .5, tx - b1, ty); g.lineTo(tx + b1, ty); g.quadraticCurveTo(x + bend * s * .04 + b0, y - s * .5, x + b0, y); g.fill();
  for (let i = 0; i < 9; i++) {
    const a = -Math.PI * (.06 + .88 * i / 8) + bend * .3, L = s * (.3 + .07 * Math.sin(i * 2.3 + x * .01)), ca = Math.cos(a), sa = Math.sin(a);
    const ex = tx + ca * L + bend * L * .25, ey = ty + sa * L * .5 + L * .42 * ca * ca, cx = tx + ca * L * .55 + bend * L * .12, cy = ty + sa * L * .55 - L * .14, w = L * .075;
    g.beginPath(); g.moveTo(tx, ty); g.quadraticCurveTo(cx, cy - w, ex, ey); g.quadraticCurveTo(cx, cy + w, tx, ty); g.fill();
  }
}
// an acacia of the Hijaz: a short forked trunk, a flat wide crown
function acacia(g, x, y, s, col, lit) {
  g.strokeStyle = col; g.lineCap = 'round'; g.lineWidth = Math.max(.8, s * .05);
  g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + s * .05, y - s * .3, x - s * .2, y - s * .62); g.moveTo(x + s * .02, y - s * .25); g.quadraticCurveTo(x + s * .15, y - s * .45, x + s * .32, y - s * .6); g.stroke();
  g.fillStyle = col; g.beginPath(); g.ellipse(x + s * .05, y - s * .7, s * .62, s * .13, 0, 0, TAU); g.ellipse(x - s * .25, y - s * .66, s * .3, s * .1, 0, 0, TAU); g.ellipse(x + s * .38, y - s * .67, s * .28, s * .09, 0, 0, TAU); g.fill();
  if (lit) { g.fillStyle = lit; g.beginPath(); g.ellipse(x + s * .05, y - s * .76, s * .5, s * .06, 0, 0, TAU); g.fill(); }
}
const ridge = (X, seed, a) => { let v = 0; for (let i = 1; i <= 5; i++) v += Math.sin(X * .0021 * i * (1 + seed * .13) + seed * i * 1.7) / i; return a * (.55 + .35 * v); };

// ---------- al-Baqi' (metres) ----------
const R = rng(9595);
const GRV = { x: -1.6, z: 9.5, L: 2.1, w: .8, h: .36 }; // his grave
const OLD = { x: -1.3, z: 11.35, L: 2.0, w: .76, h: .2, tone: .4, st: true, lean: .1 }; // an older grave beside it
const CAM0 = .95; // where she kneels: the camel's middle, just west of the grave's head end
const GRAVES = [];
for (let i = 0; i < 2000 && GRAVES.length < 150; i++) {
  const z = 2.5 + Math.pow(R(), 1.15) * 75, x = (R() - .5) * (10 + z * 1.7) - 3;
  if (x > 5 + Math.max(0, z - 20) * .35) continue; // the town's edge
  if (Math.abs(z - 9.7) < 1.5 && x > -3.6) continue; // her way and his grave
  if (Math.abs(z - OLD.z) < .95 && Math.abs(x - OLD.x) < 2.4) continue;
  if (z < 7 && x > -1 && x < 6) continue; // the camera's way in
  if (GRAVES.some((o) => Math.abs(o.z - z) < .95 + z * .004 && Math.abs(o.x - x) < 2.3)) continue;
  GRAVES.push({ x, z, L: 1.7 + R() * .5, w: .6 + R() * .2, h: .08 + R() * .14, st: R() < .45, lean: (R() - .5) * .5, tone: R() });
}
const BUSH = [];
for (let i = 0; i < 400 && BUSH.length < 26; i++) {
  const z = 4 + R() * 60, x = (R() - .5) * (12 + z * 1.6) - 4;
  if (x > 4.5 || (Math.abs(z - 9.7) < 2 && x > -4) || GRAVES.some((o) => Math.abs(o.z - z) < .8 && Math.abs(o.x - x) < 1.6)) continue;
  BUSH.push({ x, z, r: .5 + R() * .7, h: .7 + R() * .8, seed: R() * 1000 });
}
const PEB = Array.from({ length: 320 }, () => ({ x: (R() - .5) * 60 - 2, z: 2 + R() * 60, s: .03 + R() * .08, tuft: R() < .25, k: R() }));
const BLOCKS = [[7.2, 15, 5.2, 8.7, 3.2], [6.9, 16, 10.6, 17.5, 3.7], [7.4, 18, 19.5, 27, 3.1], [9, 20, 29, 38, 3.5]]; // the last houses: x0 x1 z0 z1 height
const TPALMS = Array.from({ length: 34 }, (_, i) => ({ x: 9 + R() * 30, z: 9 + i * 2.6 + R() * 2, h: 7 + R() * 6, b: (R() - .5) * .5 }));
const GROVE = Array.from({ length: 70 }, () => ({ x: -140 + R() * 150, z: 140 + R() * 220, h: 9 + R() * 6, b: (R() - .5) * .4 }));
const STARS = Array.from({ length: 160 }, () => ({ x: R(), y: Math.pow(R(), 1.3), r: .4 + R() * .9, a: .25 + R() * .5, ph: R() * TAU }));

// ---------- the road (memory, metres: x west along the road, z away) ----------
const RM = rng(6262);
const ACA = Array.from({ length: 46 }, () => ({ x: -170 + RM() * 230, z: 18 + RM() * 150, s: 3 + RM() * 3 }));
const ROCK = Array.from({ length: 60 }, () => ({ x: -170 + RM() * 230, z: 11 + RM() * 60, s: .4 + RM() * 1.6, k: RM() }));
const STONE = Array.from({ length: 140 }, () => ({ x: -170 + RM() * 230, z: 2.5 + RM() * 9, s: .05 + RM() * .16, k: RM() }));
const MPALM = Array.from({ length: 40 }, (_, i) => ({ x: (i < 16 ? 6 + RM() * 40 : -57 - RM() * 60), z: 14 + RM() * 60, h: 7 + RM() * 6, b: (RM() - .5) * .5 }));
const MHOUSE = Array.from({ length: 9 }, (_, i) => ({ x: -62 - i * 5.5 - RM() * 3, z: 28 + RM() * 18, w: 4 + RM() * 4, h: 3 + RM() * 1.5 }));
const ROADZ = 8; // she walks along z = 8

// light keys for the present: pre-dawn, dawn, sunrise
const SKY = [
  { top: [10, 10, 26], mid: [34, 28, 58], hor: [78, 58, 88], east: [150, 96, 120], ea: .35, mtn: [26, 22, 38], harra: [16, 14, 24] },
  { top: [34, 36, 74], mid: [98, 80, 124], hor: [214, 150, 128], east: [255, 156, 100], ea: .55, mtn: [64, 52, 76], harra: [40, 32, 46] },
  { top: [74, 96, 146], mid: [176, 150, 162], hor: [255, 210, 160], east: [255, 196, 126], ea: .8, mtn: [118, 96, 112], harra: [76, 60, 66] },
];

S.baqi = {
  init(el, st) { st.cv = el.querySelector('.cv'); st.g = st.cv.getContext('2d'); },
  frame(p, t, el, st) {
    const cv = st.cv; fit(cv);
    const W = cv.clientWidth, H = cv.clientHeight; if (W < 2 || H < 2) return;
    const g = st.g, d = cv.width / W, wide = W >= 820;
    g.setTransform(d, 0, 0, d, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; g.lineCap = 'round'; g.lineJoin = 'round';
    const F = wide ? H * 1.12 : Math.min(H * 1.1, W * 1.5);
    const mem = p >= .615 && p < .87;
    let tearAt = null;
    if (!mem) tearAt = present(g, W, H, F, p, t, wide, st);
    else memory(g, W, H, F, p, t, wide);
    // the light that carries into the memory and out of it
    const bl = Math.max(bell(seg(p, .585, .645)), bell(seg(p, .845, .895)));
    if (tearAt && p < .615) { const k = seg(p, .555, .615); g.globalCompositeOperation = 'lighter'; glow(g, tearAt[0], tearAt[1], Math.max(W, H) * (.04 + 1.3 * k * k), [255, 226, 180], .9 * k); g.globalCompositeOperation = 'source-over'; }
    if (bl > 0) { g.fillStyle = `rgba(255,240,214,${Math.min(1, bl * 1.12).toFixed(3)})`; g.fillRect(0, 0, W, H); }
  },
};

function present(g, W, H, F, p, t, wide, st) {
  const HY = wide ? H * .47 : H * .6, AX = wide ? W * .4 : W * .5;
  const Lp = keyed([[-.05, .1], [.3, .38], [.6, .55], [.86, .58], [.9, .8], [1.05, 1]], p)[0];
  const sun = smooth(seg(p, .88, 1.02)); // the sun's light on the ground (from the left, low)
  const [cx, cz, cy] = keyed(wide
    ? [[-.05, 1.4, -3.6, 1.7], [.06, 2, -2.8, 1.65], [.18, 2, -.6, 1.6], [.3, .5, 1.6, 1.55], [.42, -.5, 3.4, 1.5], [.5, -.2, 2.4, 1.55], [.56, -.6, 2.9, 1.5], [.615, -1.45, 6.6, 1.2], [.87, -.4, 3, 1.5], [1.05, .7, -1.2, 1.6]]
    : [[-.05, 3, -3.4, 1.7], [.06, 4.4, -1.8, 1.65], [.18, 2.9, .2, 1.6], [.3, -.1, .8, 1.55], [.42, -.5, 1.6, 1.5], [.5, -.6, 1.2, 1.55], [.56, -.7, 1.6, 1.5], [.615, -1.4, 6.3, 1.2], [.87, -.5, 1.2, 1.5], [1.05, -.2, -1.6, 1.65]], p);
  const P = (x, y, z) => { const dz = z - cz; if (dz < .25) return null; const s = F / dz; return [AX + (x - cx) * s, HY + (cy - y) * s, s]; };
  // ----- the sky, cached per size: three lights, crossfaded -----
  const key = `${W}x${H}x${wide}`;
  if (st.key !== key) {
    st.key = key; const dd = Math.min(2, devicePixelRatio || 1);
    st.sky = SKY.map((S0, n) => {
      const c = mk(W * dd, (HY + H * .06) * dd), q = c.getContext('2d'), r = rng(31 + n); q.scale(dd, dd);
      let gr = q.createLinearGradient(0, 0, 0, HY); gr.addColorStop(0, rgb(S0.top)); gr.addColorStop(.55, rgb(S0.mid)); gr.addColorStop(1, rgb(S0.hor));
      q.fillStyle = gr; q.fillRect(0, 0, W, HY + H * .06);
      q.save(); q.translate(-W * .08, HY); q.scale(1, .42); gr = q.createRadialGradient(0, 0, 0, 0, 0, W * 1.1); gr.addColorStop(0, rgb(S0.east, S0.ea)); gr.addColorStop(.5, rgb(S0.east, S0.ea * .35)); gr.addColorStop(1, rgb(S0.east, 0)); q.fillStyle = gr; q.fillRect(-W * 1.2, -W * 2.4, W * 2.6, W * 2.6); q.restore();
      for (let k = 0; k < 9; k++) { // strata of cloud, lit from below in the east
        const x = r() * W, y = HY * (.18 + r() * .55), rx = W * (.1 + r() * .25), ry = HY * (.01 + r() * .018), e = 1 - x / W;
        q.save(); q.translate(x, y); q.scale(rx, ry); gr = q.createRadialGradient(0, 0, 0, 0, 0, 1);
        const cc = n === 0 ? [40, 32, 62] : L3(S0.mid, S0.east, .55 * e + .2); gr.addColorStop(0, rgb(cc, n === 0 ? .5 : .45)); gr.addColorStop(1, rgb(cc, 0));
        q.fillStyle = gr; q.beginPath(); q.arc(0, 0, 1, 0, TAU); q.fill(); q.restore();
      }
      // Jabal 'Ayr far to the south, the harra low in the east, both on the horizon
      q.fillStyle = rgb(L3(S0.mtn, S0.hor, .35)); q.beginPath(); q.moveTo(0, HY);
      for (let x = 0; x <= W; x += 4) { const u = x / W, hh = H * (.028 * Math.exp(-((u - .58) ** 2) / .03) + .006 + .004 * Math.sin(u * 31) * Math.sin(u * 7)); q.lineTo(x, HY - hh); }
      q.lineTo(W, HY); q.closePath(); q.fill();
      q.fillStyle = rgb(S0.harra); q.beginPath(); q.moveTo(0, HY);
      for (let x = 0; x <= W * .45; x += 4) { const u = x / W; q.lineTo(x, HY - H * (.012 + .004 * Math.sin(u * 40)) * (1 - smooth(clamp(u / .45)))); }
      q.lineTo(W * .45, HY); q.closePath(); q.fill();
      gr = q.createLinearGradient(0, HY - H * .05, 0, HY + H * .06); gr.addColorStop(0, rgb(S0.hor, 0)); gr.addColorStop(.6, rgb(S0.hor, .45)); gr.addColorStop(1, rgb(S0.hor, 0)); q.fillStyle = gr; q.fillRect(0, HY - H * .05, W, H * .11);
      return c;
    });
  }
  g.drawImage(st.sky[0], 0, 0, W, HY + H * .06);
  const a1 = seg(Lp, 0, .5), a2 = seg(Lp, .5, 1);
  if (a1 > 0) { g.globalAlpha = a1; g.drawImage(st.sky[1], 0, 0, W, HY + H * .06); }
  if (a2 > 0) { g.globalAlpha = a2; g.drawImage(st.sky[2], 0, 0, W, HY + H * .06); }
  g.globalAlpha = 1;
  for (const s of STARS) { const a = s.a * (1 - Lp * 1.6) * (.7 + .3 * Math.sin(t * 1.3 + s.ph)) * (1 - s.y); if (a > .02) { g.fillStyle = `rgba(232,228,246,${a.toFixed(3)})`; g.fillRect(s.x * W, s.y * HY * .75, s.r, s.r); } }
  const cur = (k) => (Lp < .5 ? L3(SKY[0][k], SKY[1][k], Lp * 2) : L3(SKY[1][k], SKY[2][k], (Lp - .5) * 2));
  const hor = cur('hor'), east = cur('east'), haze = L3(cur('mid'), hor, .5);
  const fogK = (z) => clamp((z - 7) / 85) * .78, fog = (c, z) => L3(c, haze, fogK(z));
  // ----- the far groves of the 'Awali (south-east) and the town's palms -----
  for (const o of GROVE) { const A = P(o.x, 0, o.z); if (!A || A[0] < -60 || A[0] > W + 60) continue; palm(g, A[0], A[1], o.h * A[2], o.b, rgb(L3(fog(L3([22, 20, 30], [60, 62, 52], Lp), o.z), haze, .25))); }
  // ----- the ground -----
  const gc0 = L3([40, 36, 52], [178, 146, 112], Lp), gc1 = L3([18, 16, 24], [104, 80, 62], Lp);
  let q = g.createLinearGradient(0, HY, 0, H); q.addColorStop(0, rgb(L3(gc0, hor, .45))); q.addColorStop(.25, rgb(gc0)); q.addColorStop(1, rgb(gc1)); g.fillStyle = q; g.fillRect(0, HY, W, H - HY);
  q = g.createLinearGradient(0, 0, W, 0); q.addColorStop(0, rgb(east, .16 + .12 * Lp)); q.addColorStop(.5, rgb(east, 0)); g.fillStyle = q; g.fillRect(0, HY, W, H - HY); // the east brightens the ground on the left
  for (const [z, k] of [[13, .5], [19, -.4], [28, .6], [44, -.5], [70, .4]]) { // low swells of the ground: a lit crest, a shaded hollow
    const A = P(cx, 0, z); if (!A || A[1] > H) continue; const hh = Math.max(3, 2.2 * A[2] * .12 + 4);
    q = g.createLinearGradient(0, A[1] - hh, 0, A[1] + hh); const c = k > 0 ? L3(hor, east, .3) : [10, 8, 14], a = Math.abs(k) * (k > 0 ? .1 + .1 * Lp : .12);
    q.addColorStop(0, rgb(c, 0)); q.addColorStop(.5, rgb(c, a)); q.addColorStop(1, rgb(c, 0)); g.fillStyle = q; g.fillRect(0, A[1] - hh, W, hh * 2);
  }
  st.pat = st.pat || g.createPattern(grainTile(), 'repeat');
  g.save(); g.globalCompositeOperation = 'overlay'; g.globalAlpha = .22; g.fillStyle = st.pat; g.fillRect(0, HY, W, H - HY); g.restore();
  for (const o of PEB) {
    const A = P(o.x, 0, o.z); if (!A || A[0] < -10 || A[0] > W + 10 || A[1] > H + 10) continue; const r = Math.min(o.s * A[2], 7); if (r < .4) continue;
    if (o.tuft) { g.strokeStyle = rgb(fog(L3([30, 30, 30], [120, 108, 70], Lp), o.z), .8); g.lineWidth = Math.max(.6, r * .25); g.beginPath(); for (let k = -2; k <= 2; k++) { g.moveTo(A[0] + k * r * .3, A[1]); g.lineTo(A[0] + k * r * .7, A[1] - r * (1.6 - Math.abs(k) * .3)); } g.stroke(); }
    else { g.fillStyle = rgb(fog(L3(gc1, [210, 190, 160], .3 + o.k * .4), o.z), .7); g.beginPath(); g.ellipse(A[0], A[1], r, r * .45, 0, 0, TAU); g.fill(); }
  }
  // ----- items, far to near -----
  const items = [];
  const shadow = (A, rx, ry, len) => { if (sun <= 0) return; g.fillStyle = `rgba(20,12,16,${(.28 * sun).toFixed(3)})`; g.beginPath(); g.ellipse(A[0] + rx * .2 + len * .5 * sun, A[1] + ry * .2, rx + len * .5 * sun, ry * 1.1, 0, 0, TAU); g.fill(); };
  const mound = (o, col, fresh) => {
    const A = P(o.x, 0, o.z); if (!A) return; const [x, y, s] = A, rx = o.L / 2 * s; if (x + rx < -20 || x - rx > W + 20 || rx < .5) return;
    const Fz = P(o.x, 0, o.z - o.w / 2), Bz = P(o.x, 0, o.z + o.w / 2), ryF = Fz ? Fz[1] - y : rx * .2, ryB = y - Bz[1], hs = o.h * s + ryB;
    shadow(A, rx, ryF, hs * 3.2);
    const c = fog(col, o.z), path = new Path2D();
    path.moveTo(x - rx, y); path.bezierCurveTo(x - rx * .72, y - hs * 1.3, x + rx * .72, y - hs * 1.3, x + rx, y); path.bezierCurveTo(x + rx * .8, y + ryF * 1.25, x - rx * .8, y + ryF * 1.25, x - rx, y);
    let q2 = g.createLinearGradient(0, y - hs, 0, y + ryF); q2.addColorStop(0, rgb(L3(c, hor, .18 + .15 * Lp))); q2.addColorStop(1, rgb(L3(c, [10, 8, 12], .35))); g.fillStyle = q2; g.fill(path);
    q2 = g.createLinearGradient(x - rx, 0, x + rx, 0); q2.addColorStop(0, rgb(east, .1 + .3 * Lp * (1 - fogK(o.z)))); q2.addColorStop(.55, rgb(east, 0)); q2.addColorStop(1, `rgba(0,0,0,${(.18 * (1 - fogK(o.z))).toFixed(3)})`); g.fillStyle = q2; g.fill(path);
    g.strokeStyle = rgb(L3(c, east, .55), .5 * (1 - fogK(o.z)) * (.4 + Lp)); g.lineWidth = Math.max(.6, s * .02);
    g.beginPath(); g.moveTo(x - rx * .96, y - hs * .08); g.bezierCurveTo(x - rx * .7, y - hs * 1.24, x - rx * .1, y - hs * .99, x + rx * .15, y - hs * .97); g.stroke();
    if (fresh) { // turned earth, wetted: darker grains and a damp sheen along the top
      const rr = rng(77); g.save(); g.clip(path);
      for (let k = 0; k < 70; k++) { const u = rr() * 2 - 1, v = rr(); g.fillStyle = rr() < .5 ? 'rgba(20,12,10,.35)' : rgb(L3(c, [230, 200, 170], .4), .35); g.fillRect(x + u * rx, y - hs * (1 - u * u) * v * 1.05, Math.max(.8, s * .03), Math.max(.8, s * .02)); }
      q2 = g.createLinearGradient(0, y - hs, 0, y); q2.addColorStop(0, rgb(L3(hor, [255, 255, 255], .3), .1 + .12 * Lp)); q2.addColorStop(.4, 'rgba(255,255,255,0)'); g.fillStyle = q2; g.fillRect(x - rx, y - hs * 1.1, rx * 2, hs);
      g.restore();
    }
    if (o.st) for (const e of [-1, 1]) { // stones at the head and the foot
      const S2 = P(o.x + e * o.L * .5, 0, o.z); if (!S2) continue; const w = .22 * S2[2], h2 = (fresh ? .24 : .16) * S2[2], ln = (o.lean || 0) * e * .5;
      g.fillStyle = rgb(fog(L3([46, 42, 50], [124, 110, 98], Lp), o.z)); g.beginPath(); g.moveTo(S2[0] - w / 2, S2[1] + w * .08); g.lineTo(S2[0] - w * .46 + ln * h2, S2[1] - h2 * .8); g.quadraticCurveTo(S2[0] + ln * h2, S2[1] - h2 * 1.15, S2[0] + w * .42 + ln * h2, S2[1] - h2 * .85); g.lineTo(S2[0] + w / 2, S2[1] + w * .08); g.closePath(); g.fill();
      g.fillStyle = rgb(east, .3 * Lp * (1 - fogK(o.z))); g.beginPath(); g.ellipse(S2[0] - w * .25 + ln * h2, S2[1] - h2 * .6, w * .14, h2 * .32, 0, 0, TAU); g.fill();
    }
  };
  for (const o of GRAVES) items.push([o.z, () => mound(o, L3(L3([66, 58, 70], [196, 172, 140], Lp), L3([56, 50, 60], [160, 138, 112], Lp), o.tone), false)]);
  items.push([OLD.z, () => mound(OLD, L3([60, 54, 64], [184, 160, 130], Lp), false)]);
  items.push([GRV.z + .02, () => mound({ ...GRV, st: true, lean: 0 }, L3([40, 28, 30], [120, 80, 58], Lp), true)]);
  for (const o of BUSH) items.push([o.z, () => { // gharqad: a low thorny clump
    const A = P(o.x, 0, o.z); if (!A) return; const r = o.r * A[2], h2 = o.h * A[2]; if (r < .6 || A[0] + r < 0 || A[0] - r > W) return;
    shadow(A, r, r * .2, h2 * 2.5);
    const rr = rng(o.seed | 0), c = fog(L3([30, 32, 36], [84, 92, 70], Lp), o.z), c2 = fog(L3([46, 46, 54], [128, 132, 96], Lp), o.z);
    g.strokeStyle = rgb(L3(c, [0, 0, 0], .2)); g.lineWidth = Math.max(.5, r * .035); g.beginPath(); // the woody stems, splayed
    for (let k = 0; k < 11; k++) { const a = -Math.PI * (.12 + .76 * rr()), L = r * (.6 + rr() * .6); g.moveTo(A[0] + (rr() - .5) * r * .3, A[1]); g.quadraticCurveTo(A[0] + Math.cos(a) * L * .4, A[1] - h2 * .3, A[0] + Math.cos(a) * L, A[1] - h2 * (.35 + .6 * -Math.sin(a))); } g.stroke();
    for (let k = 0; k < 12; k++) { // small-leaved clumps, darker below, lit on top toward the east
      const bx = A[0] + (rr() - .5) * r * 1.7, by = A[1] - h2 * (.3 + rr() * .62), br = r * (.18 + rr() * .2);
      g.fillStyle = rgb(L3(c, c2, clamp((A[1] - by) / h2) * .7), .9); g.beginPath(); g.ellipse(bx, by, br, br * .7, 0, 0, TAU); g.fill();
      g.fillStyle = rgb(L3(c2, east, .35), .35 * (1 - fogK(o.z))); g.beginPath(); g.ellipse(bx - br * .3, by - br * .3, br * .5, br * .3, 0, 0, TAU); g.fill();
    }
  }]);
  // the last houses of Medina: mud walls, a parapet, a small door or window
  for (const [x0, x1, z0, z1, hh] of BLOCKS) items.push([z0, () => {
    const a = P(x0, 0, z0), b = P(x1, 0, z0), c = P(x1, hh, z0), e = P(x0, hh, z0), f = P(x0, 0, z1), h2 = P(x0, hh, z1); if (!a || !c) return;
    const wall = fog(L3([30, 26, 36], [150, 118, 92], Lp), z0), rr = rng(Math.round(x0 * 100 + z0));
    const face = (pts, base, along) => { // a plastered face: light from the top, mud courses, patches of newer plaster
      const path = new Path2D(); pts.forEach(([X, Y], i) => (i ? path.lineTo(X, Y) : path.moveTo(X, Y))); path.closePath();
      const top = Math.min(...pts.map((v) => v[1])), bot = Math.max(...pts.map((v) => v[1]));
      let q2 = g.createLinearGradient(0, top, 0, bot); q2.addColorStop(0, rgb(L3(base, hor, .12))); q2.addColorStop(1, rgb(L3(base, [6, 5, 8], .35))); g.fillStyle = q2; g.fill(path);
      g.save(); g.clip(path); g.lineWidth = 1;
      for (let y = .4; y < hh - .2; y += .42) { const u = along(0, y), v = along(1, y); if (!u || !v) continue; g.strokeStyle = 'rgba(0,0,0,.1)'; g.beginPath(); g.moveTo(u[0], u[1]); g.lineTo(v[0], v[1]); g.stroke(); }
      for (let k = 0; k < 7; k++) { const u = along(rr(), .3 + rr() * (hh - .6)); if (!u) continue; const rw = (.4 + rr() * .9) * u[2], rh = (.2 + rr() * .4) * u[2]; glow(g, u[0], u[1], Math.max(rw, rh), rr() < .5 ? [255, 236, 210] : [0, 0, 0], rr() < .5 ? .06 : .1); }
      for (let k = .06; k < 1; k += .09) { const u = along(k, hh - .35); if (u) { g.fillStyle = 'rgba(20,12,8,.55)'; g.fillRect(u[0] - .05 * u[2], u[1], .1 * u[2], .1 * u[2]); } } // beam ends
      g.restore();
    };
    if (f && h2 && cx < x0) { // the east face, toward the light
      face([a, f, h2, e], L3(wall, east, .3 * Lp), (k, y) => P(x0, y, lerp(z0, z1, k)));
      const dz = P(x0, 0, lerp(z0, z1, .55)), dz2 = P(x0, 0, lerp(z0, z1, .55) + 1), dt = P(x0, 2, lerp(z0, z1, .55)); // a door
      if (dz && dz2 && dt) { g.fillStyle = 'rgba(14,9,8,.85)'; g.beginPath(); g.moveTo(dz[0], dz[1]); g.lineTo(dz2[0], dz2[1]); g.lineTo(dz2[0], dz2[1] - (dz[1] - dt[1]) * dz2[2] / dz[2]); g.lineTo(dt[0], dt[1]); g.closePath(); g.fill(); }
    }
    face([a, b, c, e], L3(wall, [8, 6, 10], .3), (k, y) => P(lerp(x0, x1, k), y, z0));
    g.fillStyle = rgb(L3(wall, hor, .35), .85); g.fillRect(e[0], e[1] - 2, c[0] - e[0], 2);
    if (f && h2 && cx < x0) { g.strokeStyle = rgb(L3(wall, east, .5), .7); g.lineWidth = 1.5; g.beginPath(); g.moveTo(e[0], e[1]); g.lineTo(h2[0], h2[1]); g.stroke(); }
    const wn = P(lerp(x0, x1, .3), 2.1, z0); if (wn) { g.fillStyle = 'rgba(6,5,8,.7)'; g.fillRect(wn[0], wn[1], .5 * wn[2], .45 * wn[2]); }
  }]);
  for (const o of TPALMS) items.push([o.z + .5, () => { const A = P(o.x, 0, o.z); if (!A || A[0] < -80 || A[0] > W + 120) return; palm(g, A[0], A[1], o.h * A[2], o.b, rgb(fog(L3([16, 16, 22], [64, 66, 50], Lp), o.z))); }]);
  // ----- her: out of the lane, to the grave, down; the neck along the mound -----
  const wk = walkK(seg(p, .06, .27)), cxw = lerp(10.6, CAM0, wk), amp = smooth(seg(p, .06, .085)) * (1 - smooth(seg(p, .245, .275)));
  const neck = .28 * smooth(seg(p, .235, .28)) * (1 - smooth(seg(p, .29, .32))) + smooth(seg(p, .34, .41));
  const kneel = seg(p, .275, .36), tear = smooth(seg(p, .43, .5)), lift = -.05 * bell(seg(p, .41, .44)) - .04 * bell(seg(p, .44, .47));
  const LC = Lp;
  const C = {
    top: rgb(L3([84, 70, 74], [204, 160, 112], LC)), bot: rgb(L3([40, 32, 38], [128, 94, 64], LC)), far: rgb(L3([26, 21, 28], [92, 68, 48], LC)),
    rim: rgb(L3([170, 124, 140], [255, 210, 156], LC), .45 + .5 * LC), rx: -(1.5 + 3 * LC), ry: -(1 + 1.5 * LC), belly: .3, lc: L3([200, 140, 150], [255, 178, 112], LC), la: .12 + .28 * LC, hi: rgb([255, 214, 160], .1 + .2 * LC), line: rgb([0, 0, 0], .18), rope: rgb(L3([40, 32, 30], [96, 70, 50], LC)),
  };
  let tearAt = null;
  items.push([GRV.z - .01, () => {
    const A = P(cxw, 0, GRV.z); if (!A) return; const U = 1.9 * A[2];
    shadow(A, U * .55, U * .05, U * 1.2);
    const bed = GRV.h / 1.9 * .95;
    const cm = camel(g, A[0], A[1], U, -1, { ph: (10.6 - cxw) / 2.3, amp, kneel, neck, bed, lift, halter: true }, C);
    if (p > .395 && p < .5) { // the dust where her neck came down
      const k = seg(p, .395, .48), th = cm.throat;
      for (let i = 0; i < 9; i++) { const a = -Math.PI * (.1 + .8 * i / 8), r = U * (.04 + .22 * k) * (.7 + .3 * Math.sin(i * 3.1)); glow(g, th[0] + Math.cos(a) * r * 1.6, th[1] + U * .02 + Math.sin(a) * r * .5, U * (.05 + .1 * k), L3([150, 120, 96], hor, .3), .22 * (1 - k)); }
    }
    for (const [p0, dur] of [[.41, .035], [.435, .035], [.46, .04]]) { // her breath as she groans, in the cold air
      const k = seg(p, p0, p0 + dur); if (k <= 0 || k >= 1) continue; const m = cm.muzzle;
      for (let i = 0; i < 4; i++) glow(g, m[0] - U * (.05 + .3 * k) - i * U * .04 * k, m[1] - U * (.03 + .12 * k) - i * U * .02, U * (.04 + .12 * k) * (1 + i * .3), L3([220, 214, 230], hor, .3), .2 * (1 - k));
    }
    if (tear > 0) { // her tears: a wet line from the eye catching the light, and a glint
      const e = cm.eye, f = cm.sc(cm.hp([.1, .03])), f2 = cm.sc(cm.hp([.105, .005 + .035 * tear]));
      g.strokeStyle = `rgba(255,236,214,${(.4 * tear).toFixed(3)})`; g.lineWidth = Math.max(.7, U * .005); g.beginPath(); g.moveTo(e[0], e[1]); g.quadraticCurveTo(f[0], e[1] + (f[1] - e[1]) * .4, f2[0], f2[1]); g.stroke();
      glint(g, e[0], e[1], Math.max(1.4, U * .012), tear * (.75 + .25 * Math.sin(t * 2.1)), t);
      tearAt = e;
    }
  }]);
  // ----- al-Baqir: from the lane to her head, beyond the grave -----
  const bk = walkK(seg(p, .44, .54)), bx = lerp(9.6, -2.05, bk), bz = lerp(10.2, 10.35, bk), bOn = p > .44;
  if (bOn) items.push([bz, () => {
    const A = P(bx, 0, bz); if (!A || !window.Holy) return; const h = 1.75 * A[2];
    shadow(A, h * .12, h * .02, h * .6);
    const reach = smooth(seg(p, .52, .58)) * (1 - .4 * smooth(seg(p, .9, 1)));
    const walking = p < .54;
    Holy.draw(g, { who: 'baqir', pose: walking ? 'walk' : 'stand', x: A[0], y: A[1], h, t, phase: (9.6 - bx) / 1.5, amb: .28 + .6 * Lp, flip: walking, arms: reach > .02 ? [[.08 + .4 * reach, -.5 + .2 * reach]] : undefined });
  }]);
  items.sort((a, b) => b[0] - a[0]).forEach((it) => it[1]());
  // ----- ground mist at first light; the near dark -----
  q = g.createLinearGradient(0, HY - H * .02, 0, HY + H * .18); q.addColorStop(0, rgb(hor, 0)); q.addColorStop(.35, rgb(L3(hor, [230, 220, 240], .3), .22 * (1 - .6 * sun))); q.addColorStop(1, rgb(hor, 0)); g.fillStyle = q; g.fillRect(0, HY - H * .02, W, H * .2);
  if (sun > 0) { g.globalCompositeOperation = 'lighter'; q = g.createLinearGradient(0, 0, W * .7, 0); q.addColorStop(0, rgb([255, 190, 120], .18 * sun)); q.addColorStop(1, rgb([255, 190, 120], 0)); g.fillStyle = q; g.fillRect(0, 0, W, H); g.globalCompositeOperation = 'source-over'; }
  // labels: the place, while the light comes
  const la = smooth(seg(p, -.02, .05)) * (1 - smooth(seg(p, .17, .22)));
  if (la > 0) {
    const lab = (s, wx, wy, wz) => { const A = P(wx, wy, wz); if (!A) return; const fs = Math.round(clamp(W * .012, 12, 16)); g.font = `500 ${fs}px ${FONT.ui}`; g.textAlign = 'center'; g.textBaseline = 'bottom'; g.direction = enDir(); g.lineWidth = 3; g.strokeStyle = `rgba(10,8,14,${(.6 * la).toFixed(3)})`; const s2 = enTr(s); g.strokeText(s2, A[0], A[1]); g.fillStyle = `rgba(232,222,246,${(.85 * la).toFixed(3)})`; g.fillText(s2, A[0], A[1]); };
    lab('البقيع', -3.5, 2.4, 24); lab('المدينة', 11, 5.2, 14);
  }
  q = g.createRadialGradient(W * .42, H * .55, H * .25, W * .42, H * .55, Math.max(W, H) * .85); q.addColorStop(0, 'rgba(4,3,8,0)'); q.addColorStop(1, `rgba(4,3,8,${(.5 - .28 * Lp).toFixed(3)})`); g.fillStyle = q; g.fillRect(0, 0, W, H);
  return tearAt;
}

function memory(g, W, H, F, p, t, wide) {
  const m = seg(p, .615, .87), dist = 66 * m, x = -dist; // she walks west along the road
  const [ox, cz, cy, HYk] = keyed(wide ? [[0, 1.6, -1, 1.5, .5], [.3, .8, 2.6, 2.1, .46], [.62, .6, 2.8, 2.15, .46], [.86, 2.2, -1.6, 1.5, .5], [1, 3, -3, 1.5, .5]]
    : [[0, -.8, -1.2, 1.5, .5], [.3, -.6, 1.4, 1.9, .47], [.62, -.6, 1.6, 1.9, .47], [.86, -.4, -1.6, 1.5, .5], [1, -.2, -3, 1.5, .5]], m);
  const HY = H * (wide ? HYk : HYk + .1), AX = wide ? W * .38 : W * .5, camx = x + ox;
  const P = (X, Y, Z) => { const dz = Z - cz; if (dz < .25) return null; const s = F / dz; return [AX + (X - camx) * s, HY + (cy - Y) * s, s]; };
  // the day goes from morning to the gold of the afternoon
  const [top, hor, sunA, lite] = keyed([[0, [128, 140, 160], [240, 214, 176], .6, [255, 240, 214]], [.5, [138, 140, 152], [246, 220, 182], .7, [255, 244, 222]], [1, [140, 116, 118], [250, 196, 140], .85, [255, 218, 168]]], m);
  let q = g.createLinearGradient(0, 0, 0, HY); q.addColorStop(0, rgb(top)); q.addColorStop(1, rgb(hor)); g.fillStyle = q; g.fillRect(0, 0, W, HY + 2);
  const sx = W * lerp(.62, .1, m), sy = HY * lerp(.16, .6, m); g.globalCompositeOperation = 'lighter'; glow(g, sx, sy, W * .3, lite, .2 * sunA); glow(g, sx, sy, W * .018, [255, 250, 236], .4); g.globalCompositeOperation = 'source-over';
  // the hills of the Hijaz, three bands
  [[4200, 0, 260, [150, 150, 176], .55], [2200, 1, 170, [128, 116, 132], .42], [900, 2, 70, [120, 96, 88], .28]].forEach(([z, sd, a, col, hz]) => {
    g.fillStyle = rgb(L3(col, hor, hz)); g.beginPath(); g.moveTo(0, H);
    for (let sx2 = 0; sx2 <= W + 6; sx2 += 6) { const X = camx + (sx2 - AX) * (z - cz) / F, yv = Math.max(0, ridge(X, sd, a)), A = P(X, yv, z); g.lineTo(sx2, A ? A[1] : HY); }
    g.lineTo(W, H); g.closePath(); g.fill();
  });
  q = g.createLinearGradient(0, HY - H * .08, 0, HY + H * .02); q.addColorStop(0, rgb(hor, 0)); q.addColorStop(1, rgb(hor, .55)); g.fillStyle = q; g.fillRect(0, HY - H * .08, W, H * .1);
  // the ground and the road
  q = g.createLinearGradient(0, HY, 0, H); q.addColorStop(0, rgb(L3([196, 168, 128], hor, .4))); q.addColorStop(1, rgb([150, 116, 80])); g.fillStyle = q; g.fillRect(0, HY, W, H - HY);
  g.save(); g.globalCompositeOperation = 'overlay'; g.globalAlpha = .2; g.fillStyle = g.createPattern(grainTile(), 'repeat'); g.fillRect(0, HY, W, H - HY); g.restore();
  const r0 = P(camx, 0, ROADZ + 1.8), r1 = P(camx, 0, ROADZ - 1.4);
  if (r0 && r1) { q = g.createLinearGradient(0, r0[1], 0, r1[1]); q.addColorStop(0, 'rgba(232,212,176,.0)'); q.addColorStop(.3, 'rgba(232,212,176,.5)'); q.addColorStop(.7, 'rgba(232,212,176,.45)'); q.addColorStop(1, 'rgba(232,212,176,0)'); g.fillStyle = q; g.fillRect(0, r0[1], W, r1[1] - r0[1]);
    g.strokeStyle = 'rgba(150,118,84,.35)'; g.lineWidth = 1; for (const zz of [ROADZ - .5, ROADZ + .45]) { const A = P(camx, 0, zz); if (A) { g.beginPath(); for (let sx2 = 0; sx2 < W; sx2 += 14) { const ww = (Math.sin((sx2 / A[2] + camx) * 1.7) > -.2) ? 9 : 0; if (ww) { g.moveTo(sx2, A[1]); g.lineTo(sx2 + ww, A[1]); } } g.stroke(); } } }
  const items = [];
  for (const o of ACA) items.push([o.z, () => { const A = P(o.x, 0, o.z); if (!A || A[0] < -60 || A[0] > W + 60) return; const fz = clamp(o.z / 180) * .6; acacia(g, A[0], A[1], o.s * A[2], rgb(L3([70, 64, 44], hor, fz)), rgb(L3([150, 140, 90], hor, fz), .5)); }]);
  for (const o of ROCK) items.push([o.z, () => { const A = P(o.x, 0, o.z); if (!A || A[0] < -40 || A[0] > W + 40) return; const r = o.s * A[2], c = L3(L3([96, 70, 56], [140, 112, 86], o.k), hor, clamp(o.z / 80) * .5); g.fillStyle = rgb(c); g.beginPath(); g.ellipse(A[0], A[1] - r * .25, r, r * .5, 0, Math.PI, 0); g.closePath(); g.fill(); g.fillStyle = rgb(L3(c, lite, .3), .6); g.beginPath(); g.ellipse(A[0] - r * .3, A[1] - r * .45, r * .45, r * .15, 0, 0, TAU); g.fill(); }]);
  for (const o of MPALM) items.push([o.z, () => { const A = P(o.x, 0, o.z); if (!A || A[0] < -80 || A[0] > W + 80) return; palm(g, A[0], A[1], o.h * A[2], o.b, rgb(L3([60, 70, 46], hor, clamp(o.z / 90) * .5))); }]);
  for (const o of MHOUSE) items.push([o.z, () => { const A = P(o.x, 0, o.z), B = P(o.x + o.w, o.h, o.z); if (!A || !B || B[0] < -20 || A[0] > W + 20) return; g.fillStyle = rgb(L3([176, 140, 104], hor, .35)); g.fillRect(A[0], B[1], B[0] - A[0], A[1] - B[1]); g.fillStyle = 'rgba(70,50,36,.35)'; g.fillRect(A[0], B[1], B[0] - A[0], 2); }]);
  for (let i = 0; i < 7; i++) items.push([140, () => { // pilgrims far ahead on the road
    const wx = x - 34 - i * 7 + Math.sin(i * 2.1) * 2, A = P(wx, 0, 140); if (!A || A[0] < -20 || A[0] > W + 20) return;
    camel(g, A[0], A[1], 1.9 * A[2], -1, { ph: dist / 2.3 + i * .37, amp: 1, rahl: false }, { top: rgb(L3([120, 96, 76], hor, .55)), bot: rgb(L3([110, 86, 70], hor, .55)), far: rgb(L3([110, 90, 74], hor, .6)), belly: 0, hi: 'rgba(0,0,0,0)', line: 'rgba(0,0,0,0)' });
    g.fillStyle = rgb(L3([90, 76, 70], hor, .5)); const sA = P(wx - .05, 2.35, 140); if (sA) { g.beginPath(); g.ellipse(sA[0], sA[1], .22 * A[2], .42 * A[2], 0, 0, TAU); g.fill(); }
  }]);
  // her, and him on her saddle
  items.push([ROADZ, () => {
    const A = P(x, 0, ROADZ); if (!A) return; const U = 1.9 * A[2];
    g.fillStyle = 'rgba(80,56,36,.25)'; g.beginPath(); g.ellipse(A[0] + U * .1, A[1] + U * .01, U * .7, U * .05, 0, 0, TAU); g.fill();
    const C = { top: rgb([214, 172, 120]), bot: rgb([150, 110, 74]), far: rgb([122, 90, 62]), rim: rgb(lite, .7), rx: -2, ry: -1.6, belly: .3, lc: [255, 236, 200], la: .3, hi: rgb([255, 236, 200], .25), line: 'rgba(60,40,24,.25)', cloth: rgb([120, 38, 32]), stripe: rgb([206, 160, 84], .8), pad: rgb([70, 46, 34]), wood: rgb([78, 52, 34]), woodHi: rgb([190, 150, 100], .6), stick: rgb([64, 42, 26]), thong: rgb([40, 26, 18]) };
    const cm = camel(g, A[0], A[1], U, -1, { ph: dist / 2.3, amp: 1, rahl: true }, C);
    if (window.Holy) Holy.draw(g, { who: 'sajjad', pose: 'sit', x: cm.seat[0], y: cm.seat[1], h: U * .95, t, amb: 1 });
    rahlFront(g, cm, -1, C, t);
  }]);
  for (const o of STONE) items.push([o.z, () => { const A = P(o.x, 0, o.z); if (!A || A[0] < -10 || A[0] > W + 10 || A[1] > H + 10) return; const r = o.s * A[2]; g.fillStyle = rgb(L3([110, 84, 62], [170, 140, 104], o.k)); g.beginPath(); g.ellipse(A[0], A[1], r, r * .4, 0, 0, TAU); g.fill(); }]);
  items.sort((a, b) => b[0] - a[0]).forEach((it) => it[1]());
  // labels: the road; then Medina ahead
  const lab = (s, X, Y, Z, a) => { if (a <= .01) return; const A = P(X, Y, Z); if (!A) return; const fs = Math.round(clamp(W * .012, 12, 16)); g.font = `500 ${fs}px ${FONT.ui}`; g.textAlign = 'center'; g.textBaseline = 'bottom'; g.direction = enDir(); const s2 = enTr(s); g.lineWidth = 3; g.strokeStyle = `rgba(60,40,24,${(.5 * a).toFixed(3)})`; g.strokeText(s2, A[0], A[1]); g.fillStyle = `rgba(255,246,228,${(.92 * a).toFixed(3)})`; g.fillText(s2, A[0], A[1]); };
  { const a = smooth(seg(m, .03, .1)) * (1 - smooth(seg(m, .3, .38))); if (a > .01) { // the road's name, in the open sky clear of him and the caption
    const fs = Math.round(clamp(W * .012, 12, 16)), s2 = enTr('طريق مكّة'), lx = W * (wide ? .1 : .25), ly = H * (wide ? .2 : .3);
    g.font = `500 ${fs}px ${FONT.ui}`; g.textAlign = 'center'; g.textBaseline = 'bottom'; g.direction = enDir(); g.lineWidth = 3; g.strokeStyle = `rgba(60,40,24,${(.5 * a).toFixed(3)})`; g.strokeText(s2, lx, ly); g.fillStyle = `rgba(255,246,228,${(.92 * a).toFixed(3)})`; g.fillText(s2, lx, ly); } }
  lab('المدينة', -66, 9.5, 36, smooth(seg(m, .78, .86)));
  // the grade of memory: warm, soft at the edges
  g.fillStyle = 'rgba(255,224,170,.1)'; g.fillRect(0, 0, W, H);
  q = g.createRadialGradient(AX, H * .55, H * .28, AX, H * .55, Math.max(W, H) * .8); q.addColorStop(0, 'rgba(60,36,20,0)'); q.addColorStop(1, 'rgba(60,36,20,.62)'); g.fillStyle = q; g.fillRect(0, 0, W, H);
}
})();
