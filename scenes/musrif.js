// مسرف: al-Harra. «وكان ممّا حُفظ عنه من الدعاء حين بلغه توجّه مسرف بن عقبة إلى المدينة» (al-Irshad 2:151) … «فقدم مسرف
// بن عقبة المدينة، وكان يقال: لا يريد غير عليّ بن الحسين، فسلم منه وأكرمه» (2:152).
// A pinhole camera in metres (x south, y up, z east) over a heightfield painted as depth bands by terrainRaster (core.js);
// the camera may turn (yaw) and look down (pitch). Medina at dusk, looking east over the palms: the black lava field (the
// Harra) rising to its cinder cones, Musrif's army winding over it toward the town under its dust. The camera comes down
// into his courtyard at the east edge of the town, where he prays by a lamp (Holy.draw, who 'sajjad'). The riders come out
// of the palms, turn into the lane, and their lances and heads pass along the top of his wall; night; dawn comes up over
// the Harra and through the cracks of his barred door; a dip to dark, then the lane at sunrise: the hoofprints run past
// his door, which stands shut and whole. No sack, no fighting, no fire but his lamp; the riders are faceless (S.husam.H).
// Everything follows from p; t only flickers the lamp, sways the palms, moves the riders' legs and the dust.
//   -.05–.12 over the palms, the Harra at dusk, the column and its dust (label -.04–.14)    .12–.31 down into the courtyard
//   .18–.3 the lamp is lit    him: stands, hands raised, to .4; ruku .4–.445; sujud .445–.68; sits, hands raised, .68–.82;
//   stands .82–.9    the column: the edge of the lava ~.40, out of the palms ~.45, in the lane .49, the tail gone .67;
//   lane dust .47–.78    .68–.79 night    .79–.9 dawn ahead, light in the door's cracks from ~.84    .885–.915 dip to dark
//   .9– the lane at sunrise: hoofprints past his door, the door shut and lit; the lamp dims .9–1.02
// Invented: the house, its courtyard, the room, the palm in it, the lamp, the mat, the door's bar, rings and nails; the
// lane, 18 boxes of houses and walls, the field wall, up to 150 grove palms; the Harra's shape, 8 cones, the far ridge,
// 1800 boulders; the hour (dusk to dawn) and the route; 110 ranks of three riders (330), their horses, lances, shields;
// the dust; ~480 hoofprints.
(() => {
const R = rng(6363);
const lerpA = (a, b, k) => a.map((v, i) => v + (b[i] - v) * k);
const rgb = (c, a = 1) => `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},${a})`;
function glow(g, x, y, r, col, a) {
  if (r <= 0 || a <= 0) return;
  const q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, `rgba(${col},${a})`); q.addColorStop(1, `rgba(${col},0)`);
  g.fillStyle = q; g.fillRect(x - r, y - r, 2 * r, 2 * r);
}
const keyAt = (K, p) => { let i = 1; while (i < K.length - 1 && p > K[i][0]) i++; const A = K[i - 1], B = K[i]; return [A, B, c01((p - A[0]) / (B[0] - A[0]))]; };

// ---------- the route: over the Harra from the north-east, through the palms, along the lane past his gate ----------
const PATH = [[-900, 3400], [-300, 1900], [-60, 900], [-20, 420], [-10, 205], [-18, 70], [-50, 32], [-57, 21], [-58, 15], [1400, 15]];
const SEG = []; let PLEN = 0;
for (let i = 1; i < PATH.length; i++) { const l = Math.hypot(PATH[i][0] - PATH[i - 1][0], PATH[i][1] - PATH[i - 1][1]); SEG.push([PLEN, l]); PLEN += l; }
function at(s) {
  let i = 0; while (i < SEG.length - 1 && s > SEG[i][0] + SEG[i][1]) i++;
  const [s0, l] = SEG[i], A = PATH[i], B = PATH[i + 1], dx = (B[0] - A[0]) / l, dz = (B[1] - A[1]) / l, u = s - s0;
  return [A[0] + dx * u, A[1] + dz * u, dx, dz];
}
const S_LANE = SEG[SEG.length - 1][0] + 38; // the lane at x = -20, the left edge of the view from his courtyard
const RANKS = 110, GAP = 4.2, LCOL = (RANKS - 1) * GAP, VEL = (LCOL + 40) / .18; // the head at x -20 at .49, the tail past x 20 at .67
const sHead = (p) => S_LANE + (Math.max(p, .38) - .49) * VEL - Math.max(0, .38 - p) * VEL * .45;
const RIDERS = [];
for (let r = 0; r < RANKS; r++) for (let f = 0; f < 3; f++) RIDERS.push({ back: r * GAP + (R() - .5) * .9, off: (f - 1) * 1.6 + (R() - .5) * .3, fam: (R() * 4) | 0, spear: R() < .8 ? 1 : 3, shield: R() < .25, ph: R() * TAU });

// ---------- the land ----------
const CONES = [[-2600, 5600, 150, 700], [700, 7200, 200, 850], [3000, 4600, 110, 520], [-5600, 8200, 230, 1050], [-1100, 9800, 170, 900], [5400, 9200, 210, 950], [-3700, 3800, 80, 400], [1900, 3100, 55, 300]];
const zf = (x) => 210 + 30 * Math.sin(x * .011 + .6) + 16 * Math.sin(x * .029 + 2.1); // the front of the lava
function height(x, z) {
  const e = z - zf(x);
  if (e < -14) return 0;
  let h = 3.2 * smooth(c01((e + 14) / 34)) + Math.max(0, e) * .004;
  h += smooth(c01((e + 6) / 40)) * (1.5 * Math.sin(x * .043 + z * .029) * Math.sin(z * .067 - x * .021) + .7 * Math.sin(x * .12 + z * .1) + 2.6 * Math.sin(x * .0093 - z * .0151 + 1.3) + 1.2 * Math.sin(x * .021 + z * .035) + 2.4 * Math.sin(x * .036 - z * .044 + .8) * Math.sin(z * .017 + x * .009));
  for (const [cx, cz, ch, cr] of CONES) {
    const ax = Math.abs(x - cx), az = Math.abs(z - cz); if (ax > cr * 1.3 || az > cr * 1.3) continue;
    const r = Math.hypot(ax, az) / cr; if (r < 1.25) h += ch * (r < .2 ? 1 - .28 * (1 - r / .2) ** 2 : (1 - c01((r - .2) / 1.05)) ** 1.6);
  }
  return h + 300 * smooth(c01((z - 11000) / 5000)) * (.55 + .45 * Math.sin(x * .00041 + .7));
}
const COURT = [160, 132, 102], LANE = [174, 148, 114], TOWN = [150, 124, 96];
function albedo(x, z) {
  if (z < 12.5 && z > -18 && x > -9.5 && x < 9.5) return COURT;
  if (z >= 12.5 && z <= 17.5) return LANE;
  const e = z - zf(x);
  if (e < -14) return z > 18 ? lerpA([112, 96, 72], [88, 82, 60], .5 + .5 * Math.sin(x * .07 + z * .05)) : TOWN;
  const b = smooth(c01((e + 14) / 10)), v = .5 + .5 * Math.sin(x * .031 + z * .017) * Math.sin(z * .023 - x * .011);
  const pat = c01((Math.sin(x * .004 + z * .006) * Math.sin(z * .0031 - x * .0021) - .68) * 5); // old sand in the hollows
  return lerpA([88, 82, 60], lerpA(lerpA([30, 29, 34], [50, 44, 44], v), [118, 98, 78], pat * .6), b);
}

// ---------- what stands: houses (x0 x1 z0 z1 h), the palms, the hoofprints ----------
const HOUSES = [
  [-18, -9.5, -18, 12, 3.4], [-30, -18, -16, 12, 3], [-44, -30, -14, 12, 3.8], [-60, -44, -16, 12, 3.2], [-80, -60, -14, 12, 3.6], [-100, -80, -12, 12, 3.1],
  [9.5, 18, -18, 12, 2.5], [18, 30, -16, 12, 3.6], [30, 42, -14, 12, 3.1], [42, 60, -16, 12, 3.9],
  [-9.5, -5.5, -18, 1, 3.1], // his room, on the north side of the courtyard
  [-40, -14, 17.5, 27, 3.4], [-90, -62, 17.5, 28, 3.8], [-120, -92, 17.5, 26, 3.2], [12, 30, 17.5, 26, 3.6], [30, 48, 17.5, 27, 3], [48, 70, 17.5, 28, 4],
  [-14, 5, 19, 19.4, .8], // a field wall across the lane, the palms beyond
].map((b, i) => [...b, R(), i === 10]);
const WALLS = [[-9.5, -1.15, 12, 12.5, 1.7], [1.15, 9.5, 12, 12.5, 1.7], [-1.15, -.8, 11.95, 12.55, 2.45], [.8, 1.15, 11.95, 12.55, 2.45]];
const PALMS = [[-7.6, 10.2, 8.6, .1]];
for (let i = 0; i < 150; i++) { const z = 28 + R() ** 1.3 * 175, x = (R() - .5) * 380; if ((Math.abs(x + 25) < 6 && z < 80) || (Math.abs(x) < 13 && z < 66)) continue; PALMS.push([x, z, 7 + R() * 6, R()]); }
const HOOF = [];
for (let x = -80; x < 80; x += .55) for (const z0 of [13.4, 15, 16.6]) if (R() < .55) HOOF.push([x + (R() - .5) * .3, z0 + (R() - .5) * .7, .8 + R() * .4, R()]);
const ROCKS = Array.from({ length: 1800 }, () => { const x = (R() - .5) * 1100, z = 0; return [x, 0, R() * 2.6 + .6, R()]; }).map((r) => { r[1] = zf(r[0]) + 6 + R() ** 1.6 * 1300; return r; });
const STARS = Array.from({ length: 280 }, () => [(R() - .5) * 3.4, .02 + R() ** 1.3 * 1.3, .3 + R() * 1, R() * TAU]);
const HIM = [-2.2, 4], LAMP = [-3.3, .2, 4.9];

// ---------- the light: dusk behind the camera, night, dawn ahead ----------
// [p, sky top, upper, belt (the pink of the anti-twilight), earth shadow, horizon, ambient]
const LK = [
  [-.05, [74, 98, 152], [146, 144, 184], [236, 178, 168], [126, 128, 164], [196, 172, 170], [168, 150, 160]],
  [.2, [56, 74, 128], [118, 110, 160], [204, 144, 154], [88, 90, 128], [148, 126, 142], [124, 112, 138]],
  [.38, [30, 38, 80], [58, 56, 102], [100, 78, 116], [50, 52, 86], [70, 64, 92], [66, 64, 98]],
  [.55, [14, 18, 44], [28, 30, 62], [48, 40, 70], [30, 32, 56], [38, 36, 60], [38, 40, 66]],
  [.7, [5, 7, 18], [9, 11, 26], [13, 13, 30], [12, 14, 30], [17, 17, 34], [18, 20, 36]],
  [.79, [5, 7, 18], [9, 11, 26], [13, 13, 30], [12, 14, 30], [17, 17, 34], [18, 20, 36]],
  [.86, [24, 30, 64], [64, 60, 108], [156, 114, 142], [204, 136, 124], [238, 170, 124], [80, 74, 104]],
  [.95, [76, 110, 166], [156, 166, 200], [238, 204, 192], [252, 210, 156], [255, 224, 176], [176, 162, 168]],
  [1.05, [92, 130, 184], [176, 190, 214], [232, 218, 204], [246, 228, 194], [250, 236, 210], [206, 200, 198]],
];
const EL = [[-.05, .07], [.2, 0], [.38, -.08], [.55, -.15], [.68, -.3], [.79, -.3], [.84, -.14], [.9, -.04], [.96, .02], [1.05, .07]];
function lightAt(p) {
  const [A, B, k0] = keyAt(LK, p), k = smooth(k0), L = {};
  ['top', 'up', 'belt', 'shad', 'hor', 'amb'].forEach((n, i) => { L[n] = lerpA(A[i + 1], B[i + 1], k); });
  const [a, b, j] = keyAt(EL, p), el = mix(a[1], b[1], smooth(j)), ce = Math.cos(el), dawn = p > .75;
  L.el = el; L.sun = [-.26 * ce, Math.sin(el), (dawn ? .966 : -.966) * ce]; L.dawn = dawn;
  L.sunC = lerpA([255, 140, 90], [255, 236, 200], c01(el * 8)); L.sunK = c01(el * 14 + .3);
  L.night = c01((-el - .1) * 5); L.lamp = smooth(seg(p, .18, .3)) * (1 - .75 * smooth(seg(p, .9, 1.02)));
  return L;
}
// ---------- the camera: [p, x, y, z, yaw, pitch, focal (× base), horizon row, centre column] ----------
const CAMD = [
  [-.05, -20, 26, 40, 0, .04, 2.9, .58, .42], [.12, -21, 25, 44, 0, .045, 3.05, .58, .42],
  [.31, -.6, 2.8, -5.6, 0, 0, 1.05, .42, .4], [.9, -.4, 2.7, -4.2, 0, -.01, 1.12, .42, .4],
  [.9001, 11.6, 1.75, 15.4, -1.36, .03, 1.1, .5, .5], [1.05, 10.2, 1.7, 15.4, -1.36, .02, 1.15, .5, .5],
];
const CAMM = [
  [-.05, -22, 26, 30, 0, .03, 2.1, .68, .5], [.12, -23, 25, 34, 0, .035, 2.2, .68, .5],
  [.31, -1.6, 2.8, -1.4, 0, 0, 1, .6, .5], [.9, -1.5, 2.7, -.6, 0, -.01, 1.05, .6, .5],
  [.9001, 11.4, 1.75, 15.4, -1.62, .03, 1, .66, .5], [1.05, 10, 1.7, 15.4, -1.62, .02, 1.06, .66, .5],
];
// his prayer: [until p, pose, arms]
const PRAY = [[.4, 'stand', [[-.15, -.66], [.15, -.66]]], [.445, 'ruku'], [.68, 'sujud'], [.82, 'sit', [[-.17, -.44], [.17, -.44]]], [.9, 'stand'], [9, 'sit']];
const HORSE = [[[92, 58, 38], [36, 22, 14]], [[138, 90, 56], [58, 36, 22]], [[58, 48, 44], [20, 16, 16]], [[154, 94, 52], [70, 40, 26]]];
const CLOAK = [[[74, 62, 54], [30, 24, 20]], [[96, 84, 70], [44, 36, 30]], [[60, 50, 46], [24, 20, 18]], [[96, 52, 40], [44, 24, 18]]];

S.musrif = {
  init(el, st) { st.cv = el.querySelector('.cv'); st.g = st.cv.getContext('2d'); },
  frame(p, t, el, st) {
    const H = S.husam && S.husam.H; if (!H) return;
    const cv = st.cv; fit(cv);
    const W = cv.clientWidth, Hh = cv.clientHeight; if (W < 2 || Hh < 2) return;
    const g = st.g, d = cv.width / W, phone = W <= 640;
    g.setTransform(d, 0, 0, d, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; g.lineCap = 'round'; g.lineJoin = 'round';
    if (!st.TX) {
      st.NS = 62; st.NK = 96; st.TX = new Float32Array(st.NS * (st.NK + 1)); st.TY = new Float32Array(st.NS * (st.NK + 1)); st.TC = new Float32Array(st.NS * (st.NK / 2 + 1) * 3);
      const tones = (lit, rim) => [0, 1, 2, 3].map((f) => ({ horse: HORSE[f].map((c) => rgb(lerpA(c, [20, 18, 24], 1 - lit))), far: rgb(lerpA(HORSE[f][1], [10, 9, 12], .5)), man: CLOAK[f].map((c) => rgb(lerpA(c, [16, 15, 20], 1 - lit))), rim, ry: -.03 }));
      const poses = [0, 1, 2, 3].map((i) => ({ gait: 1, ph: i * Math.PI / 2, neck: .12, spear: i === 3 ? 3 : 1 }));
      st.spr = [tones(.7, 'rgba(255,206,160,.8)'), tones(.2, 'rgba(150,146,190,.4)')].map((T) => T.map((C) => H.sprites(poses, [C], 1)[0]));
      st.puff = (() => { const c = document.createElement('canvas'); c.width = c.height = 64; const q = c.getContext('2d'), r = q.createRadialGradient(32, 32, 0, 32, 32, 32); r.addColorStop(0, 'rgba(255,255,255,.55)'); r.addColorStop(.55, 'rgba(255,255,255,.22)'); r.addColorStop(1, 'rgba(255,255,255,0)'); q.fillStyle = r; q.fillRect(0, 0, 64, 64); return c; })();
      st.tint = document.createElement('canvas'); st.tint.width = st.tint.height = 64; st.tintK = '';
    }
    const L = lightAt(p), sun = L.sun, amb = L.amb, skH = L.hor;
    // ----- the camera -----
    const [A, B, k0] = keyAt(phone ? CAMM : CAMD, p), kc = ease.io(k0), C8 = A.slice(1).map((v, i) => mix(v, B[i + 1], kc));
    const [EX, EY, EZ, yaw, pitch, Fm, cyF, cxF] = C8;
    const F = (phone ? W * 1.15 : Math.min(Hh, W * .72)) * Fm, CX = W * cxF, CY = Hh * cyF;
    const sy = Math.sin(yaw), cy = Math.cos(yaw), sp = Math.sin(pitch), cp = Math.cos(pitch);
    const f0 = sy * cp, f1 = -sp, f2 = cy * cp, u0 = sy * sp, u1 = cp, u2 = cy * sp;
    let PX = 0, PY = 0, PS = 0, PZ = 0;
    const pj = (x, y, z) => { const dx = x - EX, dy = y - EY, dz = z - EZ, zc = dx * f0 + dy * f1 + dz * f2; if (zc < .3) return false; PZ = zc; PS = F / zc; PX = CX + (dx * cy - dz * sy) * PS; PY = CY - (dx * u0 + dy * u1 + dz * u2) * PS; return true; };
    const dirP = (v) => { const zc = v[0] * f0 + v[1] * f1 + v[2] * f2; if (zc < .02) return null; return [CX + (v[0] * cy - v[2] * sy) / zc * F, CY - (v[0] * u0 + v[1] * u1 + v[2] * u2) / zc * F]; };
    const cam3 = (x, y, z) => { const dx = x - EX, dy = y - EY, dz = z - EZ; return [dx * cy - dz * sy, dx * u0 + dy * u1 + dz * u2, dx * f0 + dy * f1 + dz * f2]; };
    const poly = (P3) => { // world polygon → screen, clipped to the near plane
      const Cc = P3.map((v) => cam3(...v)), out = [], N = .3;
      for (let i = 0; i < Cc.length; i++) {
        const a = Cc[i], b = Cc[(i + 1) % Cc.length], ia = a[2] >= N, ib = b[2] >= N;
        if (ia) out.push(a);
        if (ia !== ib) { const k = (N - a[2]) / (b[2] - a[2]); out.push([a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, N]); }
      }
      return out.length < 3 ? null : out.map(([xc, yc, zc]) => [CX + xc * F / zc, CY - yc * F / zc]);
    };
    const dist = (x, y, z) => (x - EX) * f0 + (y - EY) * f1 + (z - EZ) * f2;
    // ----- the sky, by elevation above the horizon -----
    const Ya = (a) => CY - F * Math.tan(Math.min(1.45, a + pitch));
    const yT = Ya(1.25), yH = Ya(0), span = yH - yT, at01 = (y) => c01((y - yT) / span);
    let q = g.createLinearGradient(0, yT, 0, yH);
    q.addColorStop(0, rgb(L.top)); q.addColorStop(at01(Ya(.36)), rgb(L.up)); q.addColorStop(at01(Ya(.12)), rgb(L.belt)); q.addColorStop(at01(Ya(.045)), rgb(L.shad)); q.addColorStop(1, rgb(L.hor));
    g.fillStyle = q; g.fillRect(0, 0, W, Hh);
    const starA = c01((-L.el - .14) * 6);
    if (starA > 0) for (const [az, e, s, ph] of STARS) { const ce = Math.cos(e), v = dirP([Math.sin(az) * ce, Math.sin(e), Math.cos(az) * ce]); if (!v || v[0] < 0 || v[0] > W || v[1] < 0 || v[1] > yH) continue; g.fillStyle = `rgba(232,234,250,${(starA * (.3 + .55 * s) * (.75 + .25 * Math.sin(t * 1.2 + ph)) * c01((yH - v[1]) / (Hh * .25))).toFixed(3)})`; g.fillRect(v[0], v[1], s * 1.3, s * 1.3); }
    if (L.dawn && L.el > -.3) { // the dawn ahead: a glow on the horizon where the sun will come up, then the sun
      const v = dirP(sun) || [CX + Math.sign(sun[0] * cy - sun[2] * sy) * W, yH], x = Math.max(-W * .4, Math.min(W * 1.4, v[0])), y = Math.min(v[1], yH + Hh * .02);
      g.globalCompositeOperation = 'lighter';
      g.save(); g.translate(x, yH); g.scale(1, .42); glow(g, 0, 0, Hh * 1.3, '255,170,110', .38 * c01((L.el + .3) * 3.5)); g.restore();
      glow(g, x, y, Hh * .32, '255,214,160', .5 * c01((L.el + .08) * 7));
      g.globalCompositeOperation = 'source-over';
      if (L.el > -.012) { const r = Math.max(5, F * .011); glow(g, x, y, r * 3, '255,236,200', .7); g.fillStyle = '#fff4dc'; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); }
    }
    // ----- the land: depth bands, far to near -----
    const NS = st.NS, NK = st.NK, NC = NK / 2 + 1, TX = st.TX, TY = st.TY, TC = st.TC;
    const dep = pitch + Math.atan((Hh - CY) / F), dMin = dep > .01 ? Math.max(.6, EY / Math.tan(dep) * .72) : 1, dMax = 18000, fogL = 9000;
    const lampC = [255, 166, 88], lk = L.lamp, sunK = L.sunK, sunC = L.sunC;
    for (let i = 0; i < NS; i++) {
      const D = dMin * (dMax / dMin) ** (1 - i / (NS - 1)), zc0 = D * cp + EY * sp, fa = Math.min(.96, 1 - Math.exp(-D / fogL));
      for (let k = 0; k <= NK; k++) {
        const sx = -W * .06 + k * (W * 1.12 / NK), u = (sx - CX) / F * zc0, x = EX + sy * D + cy * u, z = EZ + cy * D - sy * u, h = height(x, z), o = i * (NK + 1) + k;
        if (pj(x, h, z)) { TX[o] = PX; TY[o] = Math.max(-Hh, Math.min(Hh * 3, PY)); } else { TX[o] = sx; TY[o] = Hh * 3; }
        if (k % 2 === 0) {
          let lam = 0, ny = 1;
          if (z > zf(x) + 40) { const e = Math.max(.4, D * .004), gx = (height(x + e, z) - h) / e, gz = (height(x, z + e) - h) / e, nl = Math.hypot(gx, 1, gz); ny = 1 / nl; lam = Math.max(0, (-gx * sun[0] + sun[1] - gz * sun[2]) / nl) * sunK; }
          else lam = Math.max(0, sun[1]) * sunK;
          const al = albedo(x, z), ld = lk > 0 ? Math.hypot(x - LAMP[0], z - LAMP[2]) : 99, lt = ld < 12 && z < 12 ? lk * 2.4 / (1 + ld * ld / 2.6) : 0;
          const n = (i * NC + k / 2) * 3;
          for (let j = 0; j < 3; j++) TC[n + j] = mix(al[j] / 255 * (amb[j] * (.55 + .45 * ny) + sunC[j] * lam * 1.3 + lampC[j] * lt), skH[j], fa);
        }
      }
    }
    terrainRaster(st, g, W, Hh, NS, NK, 2, TX, TY, TC, .08);
    // ----- on the ground: his mat, and after the army the hoofprints in the lane -----
    const shade = (base, n, c) => { // a flat colour under the sky, the sun and the lamp
      const l = Math.max(0, n[0] * sun[0] + n[1] * sun[1] + n[2] * sun[2]) * sunK;
      let lt = 0; if (lk > 0) { const dx = LAMP[0] - c[0], dy = LAMP[1] - c[1], dz = LAMP[2] - c[2], dd = Math.hypot(dx, dy, dz) || 1; lt = lk * 2 * Math.max(.15, (n[0] * dx + n[1] * dy + n[2] * dz) / dd) / (1 + dd * dd / 3); }
      const fz = Math.min(.92, 1 - Math.exp(-Math.max(0, dist(...c)) / fogL));
      return lerpA([0, 1, 2].map((j) => base[j] / 255 * (amb[j] * (.62 + .38 * n[1]) + sunC[j] * l * 1.2 + lampC[j] * lt)), skH, fz);
    };
    const fillP = (P, col) => { if (!P) return null; g.fillStyle = typeof col === 'string' ? col : rgb(col); g.beginPath(); g.moveTo(...P[0]); for (let i = 1; i < P.length; i++) g.lineTo(...P[i]); g.closePath(); g.fill(); return P; };
    { const P = fillP(poly([[HIM[0] - .62, .01, HIM[1] - .45], [HIM[0] - .62, .01, HIM[1] + .45], [HIM[0] + .7, .01, HIM[1] + .45], [HIM[0] + .7, .01, HIM[1] - .45]]), shade([150, 120, 74], [0, 1, 0], [HIM[0], 0, HIM[1]]));
      if (P) { g.strokeStyle = 'rgba(60,40,20,.35)'; g.lineWidth = 1; g.beginPath(); for (let k = 1; k < 9; k++) { const a = poly([[HIM[0] - .62 + k * .147, .012, HIM[1] - .45], [HIM[0] - .62 + k * .147, .012, HIM[1] + .45], [HIM[0] - .62 + k * .147, .012, HIM[1] + .45]]); if (a) { g.moveTo(...a[0]); g.lineTo(...a[1]); } } g.stroke(); } }
    // boulders of the lava, catching the last light on their tops
    if (EY > 6 || EZ > 20) {
      const rc = shade([24, 22, 26], [0, .5, -.86], [EX, 0, EZ + 400]), rt = shade([70, 60, 56], [0, .9, -.4], [EX, 0, EZ + 400]);
      for (const [x, z, sz, v] of ROCKS) {
        const y = height(x, z); if (!pj(x, y, z) || PX < -10 || PX > W + 10 || PY > Hh + 10) continue;
        const rx = sz * PS * .6; if (rx < .7) continue; const ry = rx * (.35 + .3 * v), j = (k) => .75 + .5 * ((v * 7.3 + k * .37) % 1);
        const B = [[-1, 0], [-.9 * j(1), -.4 * j(2)], [-.45, -.85 * j(3)], [.15 * j(4), -.95], [.7, -.55 * j(5)], [1 * j(6), 0]].map(([a, b]) => [PX + a * rx, PY + b * ry]);
        g.fillStyle = rgb(rc); g.beginPath(); g.moveTo(...B[0]); for (let k = 1; k < 6; k++) g.lineTo(...B[k]); g.closePath(); g.fill();
        if (rx > 2) { g.strokeStyle = rgb(rt); g.lineWidth = Math.max(.6, ry * .18); g.beginPath(); g.moveTo(...B[1]); g.lineTo(...B[2]); g.lineTo(...B[3]); g.stroke(); }
      }
    }
    const hoofA = c01((p - .64) / .05);
    if (hoofA > 0) {
      const col = shade([96, 76, 58], [0, 1, 0], [EX, 0, 15]), lip = shade([200, 176, 140], [0, 1, 0], [EX, 0, 15]), lane = shade(LANE, [0, 1, 0], [EX, 0, 15]);
      for (const [x, z, s, r] of HOOF) {
        if (!pj(x, 0, z) || PX < -20 || PX > W + 20 || PZ > 60) continue; const rx = .055 * s * PS, ry = rx * Math.min(.8, (PY - CY) / PS * .9 + .12);
        if (rx < .5 || ry <= 0) continue;
        g.globalAlpha = hoofA * .5; g.fillStyle = rgb(lip); g.beginPath(); g.ellipse(PX, PY - ry * .45, rx * 1.1, ry, 0, Math.PI, TAU); g.fill();
        g.fillStyle = rgb(col); g.beginPath(); g.ellipse(PX, PY, rx, ry, 0, 0, TAU); g.fill();
        g.fillStyle = rgb(lane); g.beginPath(); g.ellipse(PX + rx * .12, PY + ry * .3, rx * .62, ry * .62, 0, 0, TAU); g.fill();
      }
      g.globalAlpha = 1;
    }
    // ----- what stands, far to near -----
    const L3 = [];
    const face = (P3, n, base, mud) => {
      const c = P3.reduce((a, v) => [a[0] + v[0] / P3.length, a[1] + v[1] / P3.length, a[2] + v[2] / P3.length], [0, 0, 0]), P = fillP(poly(P3), shade(base, n, c));
      if (!P || !mud || n[1] !== 0) return P;
      const dd = Math.max(2, dist(...c)), w = Math.min(60, F / dd), hgt = P3[1][1] - P3[0][1], edge = (a, b, col, lw) => { const e = poly([a, b, b]); if (!e) return; g.strokeStyle = col; g.lineWidth = lw; g.beginPath(); g.moveTo(...e[0]); g.lineTo(...e[1]); g.stroke(); };
      g.save(); g.clip();
      if (w * hgt > 50) for (let k = 1; k < 5; k++) { const y = P3[0][1] + hgt * k / 5 + Math.sin(k * 3.1 + c[0]) * .06; edge([P3[0][0], y, P3[0][2]], [P3[3][0], y, P3[3][2]], 'rgba(40,24,14,.1)', Math.max(.6, w * .02)); }
      edge(P3[0], P3[3], 'rgba(20,12,8,.3)', Math.max(1, w * .12));
      g.restore();
      g.lineCap = 'butt'; edge(P3[1], P3[2], rgb(shade(lerpA(base, [235, 214, 180], .25), [0, 1, 0], c)), Math.max(1, w * .05)); g.lineCap = 'round';
      return P;
    };
    const box = (x0, x1, z0, z1, h, base, y0 = 0) => {
      const m = y0 === 0;
      if (EZ < z0) face([[x0, y0, z0], [x0, h, z0], [x1, h, z0], [x1, y0, z0]], [0, 0, -1], base, m);
      if (EZ > z1) face([[x1, y0, z1], [x1, h, z1], [x0, h, z1], [x0, y0, z1]], [0, 0, 1], base, m);
      if (EX < x0) face([[x0, y0, z1], [x0, h, z1], [x0, h, z0], [x0, y0, z0]], [-1, 0, 0], base, m);
      if (EX > x1) face([[x1, y0, z0], [x1, h, z0], [x1, h, z1], [x1, y0, z1]], [1, 0, 0], base, m);
      if (EY > h) { face([[x0, h, z0], [x0, h, z1], [x1, h, z1], [x1, h, z0]], [0, 1, 0], lerpA(base, [200, 176, 140], .15)); }
    };
    const MUD = [178, 146, 110];
    HOUSES.forEach(([x0, x1, z0, z1, h, v, room]) => {
      const cxm = Math.max(x0, Math.min(x1, EX)), czm = Math.max(z0, Math.min(z1, EZ));
      L3.push([dist((x0 + x1) / 2 * .5 + cxm * .5, h / 2, (z0 + z1) / 2 * .5 + czm * .5), () => {
        const base = lerpA(MUD, [150, 120, 92], v);
        box(x0, x1, z0, z1, h, base);
        if (room && EX > x1) { // his room's door, and its dark inside
          fillP(poly([[x1 + .01, 0, -2.4], [x1 + .01, 2, -2.4], [x1 + .01, 2, -1.2], [x1 + .01, 0, -1.2]]), shade([40, 30, 26], [1, 0, 0], [x1, 1, -1.8]));
        }
      }]);
    });
    WALLS.forEach(([x0, x1, z0, z1, h]) => L3.push([dist((x0 + x1) / 2, 1, z0) + .2, () => box(x0, x1, z0, z1, h, MUD)]));
    L3.push([dist(0, 2.2, 12) + .15, () => box(-1.15, 1.15, 11.95, 12.55, 2.45, lerpA(MUD, [120, 90, 64], .3), 2.05)]); // the lintel
    // the door: two leaves of planks; inside, the bar across them; at dawn light in the cracks; outside, the morning on it
    const crack = L.dawn ? c01((L.el + .14) * 6) : 0;
    L3.push([dist(0, 1, 12.25) + .1, () => {
      const wood = [118, 84, 56];
      if (EZ < 12) {
        const P = fillP(poly([[-.8, 0, 11.98], [-.8, 2.05, 11.98], [.8, 2.05, 11.98], [.8, 0, 11.98]]), shade(wood, [0, 0, -1], [0, 1, 11.98]));
        if (!P) return;
        g.strokeStyle = 'rgba(0,0,0,.4)'; g.lineWidth = Math.max(.6, F / dist(0, 1, 12) * .025);
        for (let k = 1; k < 8; k++) { const x = -.8 + k * .2, a = poly([[x, 0, 11.97], [x, 2.05, 11.97], [x, 2.05, 11.97]]); if (a) { g.beginPath(); g.moveTo(...a[0]); g.lineTo(...a[1]); g.stroke(); } }
        if (crack > 0) { // the seam between the leaves and the gap under them
          g.globalCompositeOperation = 'lighter';
          const s = poly([[0, .05, 11.96], [0, 2.0, 11.96], [0, 2.0, 11.96]]), b = poly([[-.78, .02, 11.96], [.78, .02, 11.96], [.78, .02, 11.96]]);
          g.strokeStyle = `rgba(255,206,140,${(.9 * crack).toFixed(3)})`; g.lineWidth = Math.max(1, F / dist(0, 1, 12) * .03);
          if (s) { g.beginPath(); g.moveTo(...s[0]); g.lineTo(...s[1]); g.stroke(); }
          if (b) { g.beginPath(); g.moveTo(...b[0]); g.lineTo(...b[1]); g.stroke(); const m = poly([[0, 0, 11]]); if (m) { g.save(); g.translate(m[0][0], m[0][1]); g.scale(1, .22); glow(g, 0, 0, F / dist(0, 0, 11) * 2.2, '255,190,120', .28 * crack); g.restore(); } }
          g.globalCompositeOperation = 'source-over';
        }
        fillP(poly([[-1.05, 1.0, 11.9], [-1.05, 1.14, 11.9], [1.05, 1.14, 11.9], [1.05, 1.0, 11.9]]), shade([92, 64, 42], [0, 0, -1], [0, 1, 11.9])); // the bar
      } else if (EZ > 12.5) {
        const P = fillP(poly([[.8, 0, 12.52], [.8, 2.05, 12.52], [-.8, 2.05, 12.52], [-.8, 0, 12.52]]), shade(wood, [0, 0, 1], [0, 1, 12.52]));
        if (!P) return;
        g.strokeStyle = 'rgba(30,16,8,.45)'; g.lineWidth = Math.max(.6, F / dist(0, 1, 12.5) * .02);
        for (let k = 1; k < 8; k++) { const x = -.8 + k * .2, a = poly([[x, 0, 12.53], [x, 2.05, 12.53], [x, 2.05, 12.53]]); if (a) { g.beginPath(); g.moveTo(...a[0]); g.lineTo(...a[1]); g.stroke(); } }
        g.fillStyle = 'rgba(30,22,16,.75)';
        for (const yy of [.45, 1.6]) for (let k = 0; k < 8; k++) { if (!pj(-.7 + k * .2, yy, 12.54)) continue; g.beginPath(); g.arc(PX, PY, Math.max(.8, PS * .018), 0, TAU); g.fill(); } // nail heads on the battens
        for (const xx of [-.12, .12]) if (pj(xx, 1.05, 12.54)) { g.strokeStyle = 'rgba(40,30,22,.8)'; g.lineWidth = Math.max(.8, PS * .014); g.beginPath(); g.arc(PX, PY, Math.max(1.5, PS * .045), 0, TAU); g.stroke(); } // the two rings
      }
    }]);
    // palms
    const palm = (x0, y0, s, bend, col) => {
      const tx = x0 + bend * s * .2, ty = y0 - s, b0 = Math.max(.6, s * .028), b1 = Math.max(.4, s * .016);
      g.fillStyle = col; g.beginPath(); g.moveTo(x0 - b0, y0); g.quadraticCurveTo(x0 + bend * s * .04 - b0, y0 - s * .5, tx - b1, ty); g.lineTo(tx + b1, ty); g.quadraticCurveTo(x0 + bend * s * .04 + b0, y0 - s * .5, x0 + b0, y0); g.fill();
      if (s < 6) return;
      for (let i = 0; i < 11; i++) {
        const a = -Math.PI * (.02 + .96 * i / 10) + bend * .3, Lf = s * (.28 + .06 * Math.sin(i * 2.3 + x0 * .01)), ca = Math.cos(a), sa = Math.sin(a);
        const ex = tx + ca * Lf + bend * Lf * .25, ey = ty + sa * Lf * .45 + Lf * .5 * ca * ca, cx = tx + ca * Lf * .55, cyy = ty + sa * Lf * .55 - Lf * .12, w = Lf * .08;
        g.beginPath(); g.moveTo(tx, ty); g.quadraticCurveTo(cx, cyy - w, ex, ey); g.quadraticCurveTo(cx, cyy + w, tx, ty); g.fill();
      }
    };
    const palmBase = lerpA([24, 26, 20], [14, 14, 18], L.night);
    PALMS.forEach(([x, z, h, v]) => L3.push([dist(x, h * .4, z), () => {
      if (!pj(x, 0, z) || PX < -PS * h || PX > W + PS * h) return; const s = h * PS; if (s < 2) return;
      const lit = lerpA(lerpA(palmBase, amb.map((c) => c * .3), .5), sunC.map((c) => c * .25), sunK * .4), fz = Math.min(.85, 1 - Math.exp(-PZ / 2200));
      palm(PX, PY, s, Math.sin(t * .5 + v * 9) * .04 + (v - .5) * .2, rgb(lerpA(lit, skH, fz)));
    }]));
    // the army: far, sprites; near, the horsemen in full
    const sH = sHead(p), farSet = p < .3 ? 0 : 1, nearT = (fam) => {
      const kk = .08 + .14 * c01(1 - L.night), rimA = .55 * c01(1 - L.night * .7), sil = [16, 15, 22];
      return { horse: HORSE[fam].map((c) => rgb(lerpA(sil, c, kk))), far: rgb(lerpA([8, 8, 11], HORSE[fam][1], kk * .5)), man: CLOAK[fam].map((c) => rgb(lerpA(sil, c, kk))), rim: rimA > .03 ? `rgba(${L.belt.map((c) => Math.min(255, c * 1.5 + 70) | 0).join(',')},${rimA.toFixed(3)})` : null, ry: -.03 };
    };
    if (p < .74) RIDERS.forEach((m) => {
      const s = sH - m.back; if (s < 0) return;
      const [x0, z0, dx, dz] = at(s), x = x0 - dz * m.off, z = z0 + dx * m.off, y = height(x, z);
      L3.push([dist(x, y + 1, z), () => {
        if (!pj(x, y, z) || PX < -PS * 4 || PX > W + PS * 4) return;
        const hh = PS * 1.5, dirS = (pj(x + dx * 5, y, z + dz * 5) ? PX : 0); pj(x, y, z); const dir = dirS >= PX ? 1 : -1;
        if (hh < 1.4) { g.fillStyle = 'rgba(30,24,22,.8)'; g.fillRect(PX - .7, PY - 1.6, 1.4, 1.6); return; }
        const ph = m.ph + s / 1.2;
        if (PZ > 70) { g.save(); if (dir < 0) { g.translate(PX, 0); g.scale(-1, 1); g.translate(-PX, 0); } H.stamp(g, st.spr[farSet][m.fam][m.spear === 3 ? 3 : ((ph / Math.PI * 2) & 3) % 3], PX, PY, hh); g.restore(); return; }
        g.globalAlpha = .2 * c01(1 - L.night * .6); g.drawImage(st.tint, PX - dir * hh * 1.2 - hh * 1.3, PY - hh * 1.1, hh * 2.6, hh * 1.3); g.globalAlpha = 1;
        H.draw(g, PX, PY, hh, dir, { gait: 1, ph, neck: .12, spear: m.spear, shield: m.shield, swish: Math.sin(t * .8 + m.ph) * .5, flutter: .4 }, nearT(m.fam), t);
      }]);
    });
    // the dust: over the column on the Harra, rising behind it; in the lane, hanging after it has passed
    const dustC = lerpA(lerpA(lerpA(L.shad, [150, 120, 100], .6), [176, 128, 100], sunK * .6), [44, 42, 58], c01(L.night * 1.3));
    const puff = (x, y, z, r, a, sx = 1) => L3.push([dist(x, y, z) + r * .3, () => { if (!pj(x, y, z)) return; const rr = r * PS; if (rr < 2 || PX < -rr * 2 || PX > W + rr * 2) return; g.globalAlpha = a; g.drawImage(st.tint, PX - rr * sx, PY - rr * .55, rr * 2 * sx, rr * 1.1); g.globalAlpha = 1; }]);
    { const key = dustC.map((c) => c | 0).join(','); if (st.tintK !== key) { st.tintK = key; const q2 = st.tint.getContext('2d'); q2.clearRect(0, 0, 64, 64); q2.drawImage(st.puff, 0, 0); q2.globalCompositeOperation = 'source-in'; q2.fillStyle = `rgb(${key})`; q2.fillRect(0, 0, 64, 64); q2.globalCompositeOperation = 'source-over'; } }
    const dustA = c01(1 - L.night * 1.2);
    if (dustA > 0) for (let i = 0; i < 40; i++) { // lumps of dust along the column and trailing behind it, drifting south on the wind
      const hs = (i * 7919 % 101) / 101, hs2 = (i * 104729 % 97) / 97, s = sH - LCOL - 220 + (i + .5) / 40 * (LCOL + 220); if (s < 0) continue;
      const [x, z, dx, dz] = at(s); if (z < 170) continue;
      const age = c01((sH - s) / (LCOL + 220)), r = 12 + 34 * age + 12 * hs, off = (hs2 - .5) * (14 + 40 * age), drift = age * 70 + Math.sin(t * .15 + i) * 3;
      puff(x - dz * off + drift, height(x, z) + 2 + r * (.25 + .35 * hs2), z + dx * off, r, .14 * dustA * (1 - age * .5) * c01((z - 170) / 60), 1.6 + hs);
    }
    const laneDust = smooth(seg(p, .47, .52)) * (1 - smooth(seg(p, .68, .78)));
    if (laneDust > 0) for (let i = 0; i < 14; i++) { const x = -18 + i * 3 + Math.sin(t * .2 + i) * 1.2, ph2 = seg(p, .47 + i * .006, .7 + i * .006); if (ph2 <= 0 || ph2 >= 1) continue; puff(x, 1.4 + ph2 * 2.6, 15 + Math.sin(i * 1.7) * 1.2, 2.6 + ph2 * 3, .22 * laneDust * Math.sin(ph2 * Math.PI), 1.3); }
    // the lamp: a clay lamp on the ground by his mat
    L3.push([dist(LAMP[0], .1, LAMP[2]), () => {
      if (!pj(LAMP[0], .02, LAMP[2])) return; const s = PS * .16, X = PX, Y = PY;
      g.fillStyle = rgb(shade([120, 80, 52], [0, 1, 0], LAMP)); g.beginPath(); g.ellipse(X, Y - s * .3, s, s * .42, 0, 0, TAU); g.fill();
      g.beginPath(); g.moveTo(X + s * .6, Y - s * .5); g.quadraticCurveTo(X + s * 1.5, Y - s * .55, X + s * 1.6, Y - s * .7); g.lineTo(X + s * 1.1, Y - s * .3); g.fill();
      if (lk > 0) {
        const fl = 1 + .08 * Math.sin(t * 9.1) + .05 * Math.sin(t * 13.7 + 1), fx = X + s * 1.5, fy = Y - s * .75;
        g.globalCompositeOperation = 'lighter'; glow(g, fx, fy - s, PS * 1.6 * fl, '255,170,90', .35 * lk); glow(g, fx, fy - s * .6, s * 2.4, '255,214,150', .6 * lk); g.globalCompositeOperation = 'source-over';
        g.fillStyle = `rgba(255,226,170,${lk.toFixed(3)})`; g.beginPath(); g.moveTo(fx - s * .22, fy); g.quadraticCurveTo(fx - s * .25, fy - s * .7 * fl, fx + Math.sin(t * 3) * s * .05, fy - s * 1.25 * fl); g.quadraticCurveTo(fx + s * .25, fy - s * .7 * fl, fx + s * .22, fy); g.closePath(); g.fill();
      }
    }]);
    // him: he stands with his hands raised, bows, prostrates through the passing, sits, stands at dawn, sits
    L3.push([dist(HIM[0], .8, HIM[1]), () => {
      if (!window.Holy || !pj(HIM[0], 0, HIM[1])) return;
      const X = PX, Y = PY, h = 1.75 * PS; if (h < 3) return;
      let i = 0; while (p >= PRAY[i][0]) i++;
      const a = i > 0 ? c01((p - PRAY[i - 1][0]) / .006) : 1, ambH = c01(.18 + .55 * lk * .8 + (amb[0] + amb[1] + amb[2]) / 765 * .7);
      const one = (k, al) => { const [, pose, arms] = PRAY[k]; Holy.draw(g, { who: 'sajjad', pose, x: X + (pose === 'sujud' || pose === 'ruku' ? -h * .05 : 0), y: Y, h, t, amb: ambH, arms, alpha: al }); };
      if (a < 1 && i > 0) one(i - 1, 1 - a);
      one(i, a);
    }]);
    L3.sort((a, b) => b[0] - a[0]).forEach(([, fn]) => fn());
    g.globalAlpha = 1; g.globalCompositeOperation = 'source-over';
    // the name over the Harra, from above
    const la = smooth(seg(p, -.04, .0)) * (1 - smooth(seg(p, .1, .14)));
    if (la > 0 && pj(-120, 60, 1250)) {
      const fs = Math.max(15, Math.min(26, W * .018)), s = enTr('الحرّة');
      g.save(); g.globalAlpha = la; g.direction = enDir(); g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = `700 ${fs}px ${FONT.naskh}`;
      g.lineWidth = fs * .3; g.strokeStyle = 'rgba(14,10,18,.6)'; g.strokeText(s, PX, PY); g.fillStyle = '#f3d98f'; g.fillText(s, PX, PY); g.restore();
    }
    const cut = Math.sin(Math.PI * seg(p, .885, .915));
    if (cut > 0) { g.fillStyle = `rgba(6,5,10,${(cut * .97).toFixed(3)})`; g.fillRect(0, 0, W, Hh); }
    // the edges darken; at night more
    q = g.createRadialGradient(W * .42, Hh * .55, Math.min(W, Hh) * .3, W * .42, Hh * .55, Math.hypot(W, Hh) * .62);
    q.addColorStop(0, 'rgba(6,5,10,0)'); q.addColorStop(1, `rgba(6,5,10,${(.32 + .3 * L.night).toFixed(3)})`); g.fillStyle = q; g.fillRect(0, 0, W, Hh);
  },
};
})();
