// المطاف: al-Irshad 2:150–151 (al-Mufid ← al-Hasan b. Muhammad ← his grandfather ← Abu Ja'far Muhammad b. Isma'il):
// «حجّ عليّ بن الحسين عليهما السلام فاستجهر الناس من جماله، وتشوّفوا إليه وجعلوا يقولون: من هذا؟! من هذا؟! تعظيماً له
// … وكان الفرزدق هناك … فأنشأ يقول: هذا الّذي تعرف البطحاء وطأته…». A pinhole camera in metres (x across, y up, z away)
// over the court of al-Masjid al-Haram by day in the season: the House at the origin in a plain dark cloth, its raised
// door, the low wall of the Hijr; the tawaf circling it; an open court of pale ground with plain arcades on its four
// sides; the houses of Mecca up the hills behind. 'Ali b. al-Husayn (Holy.draw 'sajjad', walk) comes out from the ring
// of the tawaf and walks slowly across the open court before the House; the people standing and sitting in the court
// stop, turn to face him and lean toward him, the nearest first, and stay turned. The ring of the tawaf goes on
// circling and does not turn. No one steps aside for him: no lane opens, nothing happens at the corner of the Stone. The camera finds al-Farazdaq, a lone
// dark silhouette in the shade of the left arcade, apart; he steps out into the sun and raises a hand, and the first
// verse comes. Everything follows from p; t only circles the tawaf ring and the pigeons.
//   -.05–.14 high over the court: the Haram, the tawaf; he comes out of the ring   .14–.5 down to him before the House;
//   the court turns to him (caption 1; «من هذا؟!» at .27)   .5–.66 a long lens on the left arcade: al-Farazdaq apart
//   .62–.78 he steps into the sun and raises a hand; the verse (.64–)   .74–1.05 the House, him and the poet in one frame
// Invented: the camera, the hour and light, the plain dark cloth (no band), the plinth, the door's look, the Hijr's
// height, the arcades and their bays, the houses and hills, ihram whites and the women's cloaks, 1150 at the tawaf,
// 340 in the court, 90 in the arcades, 720 houses, 40 pigeons, his path, al-Farazdaq's place, his step and his hand.
(() => {
const R = rng(15075);
const lerp3 = (a, b, k) => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
const css = (c, a = 1) => `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},${a})`;
const angD = (a, b) => { let d = (b - a) % TAU; if (d > Math.PI) d -= TAU; if (d < -Math.PI) d += TAU; return d; };
// ----- the House: half the door wall KA, half the Hijr wall KB, height KH; the door wall faces ND, the Hijr wall NH -----
const PHI = .35, ND = [-Math.sin(PHI), -Math.cos(PHI)], NH = [Math.cos(PHI), -Math.sin(PHI)];
const KA = 6, KB = 5, KH = 14;
const kp = (s, n) => [NH[0] * s + ND[0] * n, NH[1] * s + ND[1] * n]; // (along the door wall, out from it) → [x, z]
const CORN = [kp(-KA, KB), kp(KA, KB), kp(KA, -KB), kp(-KA, -KB)]; // the Stone's corner, then round to the right
const WALLS = [[0, 1, ND], [1, 2, NH], [2, 3, [-ND[0], -ND[1]]], [3, 0, [-NH[0], -NH[1]]]];
// the Hijr: a half-ellipse on the Hijr wall, RO out from the wall, RA along it, 1.3 m high
const RO = 8.2, RA = 4.2, HJ = 1.3;
const HOUT = Array.from({ length: 25 }, (_, i) => { const u = -Math.PI / 2 + i / 24 * Math.PI; return kp(KA + RO * Math.cos(u), RA * Math.sin(u)); });
const HC = kp(KA, 0);
const HIN = Array.from({ length: 25 }, (_, i) => { const u = -Math.PI / 2 + i / 24 * Math.PI; return kp(KA + (RO - .8) * Math.cos(u), (RA - .8) * Math.sin(u)); });
// the radial reach of the House and the Hijr at each angle, so the tawaf swings out round the Hijr
const RIM = new Float32Array(360);
for (let i = 0; i < 360; i++) {
  const a = i / 360 * TAU, dx = Math.cos(a), dz = Math.sin(a), ls = dx * NH[0] + dz * NH[1], ln = dx * ND[0] + dz * ND[1];
  let r = Math.min(KA / Math.max(1e-6, Math.abs(ls)), KB / Math.max(1e-6, Math.abs(ln)));
  if (ls > 0) { const A = (ls / RO) ** 2 + (ln / RA) ** 2, B = -2 * KA * ls / RO ** 2, C = (KA / RO) ** 2 - 1, D = B * B - 4 * A * C; if (D > 0) r = Math.max(r, (-B + Math.sqrt(D)) / (2 * A)); }
  RIM[i] = r;
}
const rimAt = (a) => RIM[((Math.round(a / TAU * 360) % 360) + 360) % 360];
const ringR = (a) => 21 + Math.max(0, rimAt(a) - 7.9);
// the sun: high in the east, behind our left shoulder (toward it: SUN; its elevation gives the shadows' length)
const SUN = [-.93, -.37], SHL = .78;
const litOf = (n) => Math.max(0, n[0] * SUN[0] + n[1] * SUN[1]);
// the House's shadow: the hull of its footprint and the footprint thrown by the sun
const SHADOW = (() => {
  const pts = [...CORN, ...CORN.map(([x, z]) => [x - SUN[0] * KH * SHL, z - SUN[1] * KH * SHL])].sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const cr = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]), lo = [], hi = [];
  for (const q of pts) { while (lo.length > 1 && cr(lo[lo.length - 2], lo[lo.length - 1], q) <= 0) lo.pop(); lo.push(q); }
  for (const q of [...pts].reverse()) { while (hi.length > 1 && cr(hi[hi.length - 2], hi[hi.length - 1], q) <= 0) hi.pop(); hi.push(q); }
  return [...lo.slice(0, -1), ...hi.slice(0, -1)];
})();
// ----- the court and its arcades: o the start of the front edge, u along it, n outward; bays of 4 m -----
const CX0 = -40, CX1 = 40, CZ0 = -80, CZ1 = 38, PD = 7, PH = 7.5, BAY = 4;
const PORT = [
  { o: [CX0, CZ1], u: [1, 0], n: [0, 1], L: CX1 - CX0 }, //  far
  { o: [CX0, CZ0], u: [0, 1], n: [-1, 0], L: CZ1 - CZ0 }, // left
  { o: [CX1, CZ0], u: [0, 1], n: [1, 0], L: CZ1 - CZ0 }, //  right
  { o: [CX0, CZ0], u: [1, 0], n: [0, -1], L: CX1 - CX0 }, // near (over our heads; seen only from far back)
];
// the arch opening in a bay, in (s from the bay's start, y): piers of .8, springing at 4, a pointed crown at 5.7
const ARCH = (() => { const a = [[.4, 0], [.4, 4]]; for (let i = 1; i <= 8; i++) { const k = i / 8; a.push([.4 + 1.6 * (1 - Math.cos(k * 1.2)) / (1 - Math.cos(1.2)), 4 + 1.7 * Math.sin(k * 1.2) / Math.sin(1.2)]); } for (let i = 7; i >= 1; i--) { const [s, y] = a[i + 1]; a.push([BAY - s, y]); } a.push([3.6, 4], [3.6, 0]); return a; })();
// ----- his path: out from the ring, across the open court before the House and toward us; slowing to a stop -----
const PA = [8, -22.6], PC = [-2, -28], PB = [-10, -36], P0 = -.05, P1 = .74;
const bez = (u) => { const a = (1 - u) ** 2, b = 2 * (1 - u) * u, c = u * u; return [a * PA[0] + b * PC[0] + c * PB[0], a * PA[1] + b * PC[1] + c * PB[1]]; };
const PATH = []; { let L = 0, q = bez(0); for (let i = 0; i <= 60; i++) { const r = bez(i / 60); L += Math.hypot(r[0] - q[0], r[1] - q[1]); PATH.push([r[0], r[1], L]); q = r; } }
const PLEN = PATH[60][2];
const kOf = (p) => { const k = c01((p - P0) / (P1 - P0)); return (k < .8 ? k : .8 + (k - .8) - (k - .8) ** 2 / .4) / .9; };
const imamAt = (p) => { const s = kOf(p) * PLEN; let i = 1; while (i < 60 && PATH[i][2] < s) i++; const a = PATH[i - 1], b = PATH[i], k = (s - a[2]) / Math.max(1e-6, b[2] - a[2]); return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, s]; };
const dPath = (x, z) => { let m = 1e9; for (const [px, pz] of PATH) m = Math.min(m, Math.hypot(x - px, z - pz)); return m; };
// al-Farazdaq: in an arch of the left arcade, then a few steps out into the sun
const FZ = -10, FX0 = -41, FX1 = -32.6;
// ----- people. k: 0 a man in the two white cloths of ihram, 1 a woman in white, 2 in black, 3 in dun -----
const kind = () => { const v = R(); return v < .68 ? 0 : v < .8 ? 1 : v < .96 ? 2 : 3; };
const TONE = [
  { lit: [252, 249, 240], mid: [226, 226, 226], dk: [184, 188, 202] },
  { lit: [246, 242, 234], mid: [216, 214, 214], dk: [178, 180, 194] },
  { lit: [92, 86, 92], mid: [40, 36, 42], dk: [22, 20, 26] },
  { lit: [190, 160, 124], mid: [146, 120, 94], dk: [92, 78, 70] },
];
const SKIN = [150, 108, 80], HAIR = [42, 34, 30];
// the tawaf: a radius, a start, a pace (about a metre a second), a size, a kind, a gait phase
const WALK = Array.from({ length: 1150 }, () => { const r0 = 8.8 + 10.4 * R() ** 1.4; return { r0, a0: R() * TAU, w: (.8 + R() * .4) / r0, h: .93 + R() * .14, k: kind(), ph: R() * TAU }; });
// the court: standing and sitting, a few walking to or from the House; none within reach of his path, none near the
// poet; each turns toward him at its own time (tc: when he passes nearest; d: how near)
// the long look at the poet: no one stands in our line of sight to him
const sight = (x, z) => { const ax = -10, az = -60, bx = FX0 - ax, bz = FZ - az, k = c01(((x - ax) * bx + (z - az) * bz) / (bx * bx + bz * bz)); return k > .45 && Math.hypot(x - ax - bx * k, z - az - bz * k) < 1.6; };
const intL = (p, a, b) => (p <= a ? 0 : p >= b ? (b - a) * .5 + (p - b) : (b - a) * ((p - a) / (b - a)) ** 3 * (1 - (p - a) / (b - a) / 2));
const COURT = [];
for (let n = 0; n < 9000 && COURT.length < 340; n++) {
  const edge = COURT.length < 170, near = !edge && COURT.length < 225;
  let x, z;
  if (edge) { const a = R() * TAU, r = ringR(a) + 1.2 + R() ** 1.6 * 9; x = r * Math.cos(a); z = r * Math.sin(a); }
  else if (near) { const [px, pz] = bez(R()), a = R() * TAU, r = 5 + R() ** 1.2 * 11; x = px + Math.cos(a) * r; z = pz + Math.sin(a) * r; }
  else if (COURT.length % 3 && COURT.length > 235) { const o = COURT[235 + ((R() * (COURT.length - 235)) | 0)]; x = o.x + (R() - .5) * 3; z = o.z + (R() - .5) * 3; } // a small group
  else { x = CX0 + 1 + R() * (CX1 - CX0 - 2); z = CZ0 + 1 + R() * (CZ1 - CZ0 - 2); }
  if (COURT.some((o) => Math.abs(o.x - x) < .7 && Math.abs(o.z - z) < .7)) continue;
  if (sight(x, z) || (!edge && z < -37 && z > -46 && x > -24 && x < 12) || Math.hypot(x + 12, z + 57) < 13 || Math.hypot(x + 18, z + 63) < 11) continue; // the open ground before him stays open
  if (x < CX0 + .8 || x > CX1 - .8 || z < CZ0 + .8 || z > CZ1 - .8) continue;
  const a = Math.atan2(z, x); if (Math.hypot(x, z) < ringR(a) + 1) continue;
  if (dPath(x, z) < 2.6 || Math.hypot(x - (FX0 + FX1) / 2, (z - FZ) * .8) < 8) continue;
  let tc = .3, d = 1e9;
  for (let i = 0; i <= 80; i++) { const pp = P0 + (P1 - P0) * i / 80, [ix, iz] = imamAt(pp), dd = Math.hypot(ix - x, iz - z); if (dd < d) { d = dd; tc = pp; } }
  const ts = Math.max(.15, tc - .1) + d * .0032 + R() * .025, mov = !edge && R() < .1;
  const th0 = R() < .75 ? Math.atan2(-z, -x) + (R() - .5) * 1.1 : R() * TAU, spd = mov ? 6 + R() * 5 : 0;
  if (mov) { // a walker keeps clear of his path all the way to where it stops
    const far = spd * ((ts - P0) + .035); let bad = false;
    for (let s = 0; s <= 1 && !bad; s += .1) { const xx = x + Math.cos(th0) * far * s, zz = z + Math.sin(th0) * far * s; if (dPath(xx, zz) < 2.6 || Math.hypot(xx, zz) < ringR(Math.atan2(zz, xx)) + 1 || xx < CX0 + 1 || xx > CX1 - 1 || zz < CZ0 + 1 || zz > CZ1 - 1) bad = true; }
    if (bad) continue;
  }
  COURT.push({ x, z, tc, d, ts, th0, spd, sit: !mov && !near && R() < .2, h: .93 + R() * .14, k: kind(), ph: R() * TAU, reach: d < 28 ? 1 : Math.max(.25, 1 - (d - 28) / 40) });
}
// the arcades' shade: people sitting and standing out of the sun, the left arcade empty round the poet
const SHADE = [];
for (let n = 0; n < 600 && SHADE.length < 90; n++) {
  const side = (R() * 3) | 0, s = 2 + R() * ([CX1 - CX0, CZ1 - CZ0, CZ1 - CZ0][side] - 4), dpt = 1.2 + R() * 4.6, P = PORT[side];
  const x = P.o[0] + P.u[0] * s + P.n[0] * dpt, z = P.o[1] + P.u[1] * s + P.n[1] * dpt;
  if (side === 1 && Math.abs(z - FZ) < 22) continue;
  SHADE.push({ x, z, sit: R() < .55, h: .93 + R() * .14, k: kind(), th0: R() * TAU });
}
// the pigeons of the Haram
const BIRDS = Array.from({ length: 40 }, () => ({ c: [-8 + (R() - .5) * 30, -6 + (R() - .5) * 30], r: 14 + R() * 26, y: 17 + R() * 22, b: R() * TAU, s: (.25 + R() * .25) * (R() < .7 ? 1 : -1), ph: R() * TAU }));
// ----- the town and the hills -----
const RIDGES = [
  { z: 1500, f: (x) => 230 + 70 * Math.sin(x / 520 + 1) + 34 * Math.sin(x / 170 + 2) + 14 * Math.sin(x / 61) + 6 * Math.sin(x / 19) + 3 * Math.sin(x / 7.3), c: [152, 156, 172] },
  { z: 760, f: (x) => 128 + 46 * Math.sin(x / 300 + 4) + 22 * Math.sin(x / 110) + 10 * Math.sin(x / 37 + 1) + 4 * Math.sin(x / 13) + 2.4 * Math.sin(x / 5.1 + 2), c: [140, 128, 124] },
];
const NZ0 = 62, NZ1 = 340; // the near hill: the town climbs from the court's back to its crest
const nearF = (x) => 34 + 48 * smooth(Math.min(1, Math.abs(x + 80) / 460)) + 16 * Math.sin(x / 70 + 2) + 6 * Math.sin(x / 23) + 3 * Math.sin(x / 9) + 22 * Math.exp(-(((x + 250) / 90) ** 2));
const slopeY = (x, z) => nearF(x) * c01((z - NZ0) / (NZ1 - NZ0)) ** 1.7;
const HT = [[206, 190, 164], [192, 172, 142], [178, 156, 124], [214, 204, 186], [168, 146, 118], [198, 184, 160]];
const HOUSES = [];
for (let n = 0; n < 12000 && HOUSES.length < 720; n++) {
  let x, z;
  if (R() < .62) { x = (R() - .5) * 760; z = NZ0 + 2 + R() ** 1.15 * (NZ1 - NZ0 - 30); } else { const sd = R() < .5 ? -1 : 1; x = sd * (CX1 + PD + 4 + R() ** 1.2 * 230); z = -170 + R() * 236; }
  const w = 5 + R() * 6, dd = 5 + R() * 5;
  if (Math.abs(x) < CX1 + PD + 3 + w / 2 && z < CZ1 + PD + 3 + dd / 2) continue;
  if (HOUSES.some((o) => Math.abs(o.x - x) < (o.w + w) * .42 && Math.abs(o.z - z) < (o.d + dd) * .42)) continue;
  const y0 = z > NZ0 ? slopeY(x, z - dd / 2) - 1.2 : 0;
  HOUSES.push({ x, z, w, d: dd, y0, y1: y0 + 1.2 + 3.6 + R() * 4 + (R() < .12 ? 3 : 0), t: (R() * HT.length) | 0, win: R() < .6, wx: R() });
}
const GULLY = Array.from({ length: 34 }, () => [-700 + R() * 1400, .3 + R() * .5, R()]);
// a faceless figure in unit coords (1 = standing height, ground y = 0, facing +x), as Path2D parts [path, role]
const PARTS = new Map(); // the shapes, kept by kind, pose, a step of the gait and of the craning
function parts(H, o) {
  const s = o.walk ? Math.round(Math.sin(o.ph) * 4) / 4 : 0, cr = Math.round((o.crane || 0) * 4) / 4, key = `${o.k}${o.sit ? 's' : ''}${s}/${cr}`;
  if (PARTS.has(key)) return PARTS.get(key);
  const out = [], P = (role) => { const q = new Path2D(); out.push([q, role]); return q; };
  PARTS.set(key, out);
  const hx = .015 + cr * .04, hy = -.93 - cr * .035;
  if (o.sit) {
    H.blob(P('c'), [[-.22, 0], [-.21, -.2], [-.13, -.47], [.02, -.53], [.13, -.44], [.21, -.18], [.23, 0]]);
    if (o.k === 0) { P('s').arc(hx * .6, -.6 - cr * .03, .07, 0, TAU); P('h').arc(hx * .6, -.615 - cr * .03, .07, Math.PI * 1.05, Math.PI * 1.95); }
    else H.blob(P('c'), [[-.09, -.45], [-.08, -.62], [0, -.69], [.08, -.62], [.09, -.45]]);
    return out;
  }
  if (o.k === 0) {
    H.limb(P('s'), [[-.025, -.3], [-.03 + s * .06, -.15], [-.035 + s * .1, 0]], [.03, .025, .021]);
    H.limb(P('s'), [[.025, -.3], [.03 - s * .06, -.15], [.035 - s * .1, 0]], [.03, .025, .021]);
    H.limb(P('s'), [[.0, -.84], [hx * .8, hy + .05]], [.026, .024]); //                                                   the neck
    H.blob(P('c'), [[-.12, -.58], [.115, -.58], [.13, -.5], [.135, -.36], [.13, -.24], [.12, -.2], [-.115, -.2], [-.13, -.24], [-.135, -.36], [-.125, -.5]]); // the izar
    H.blob(P('c'), [[-.14, -.82], [-.12, -.86], [-.04, -.875], [.03, -.875], [.09, -.84], [.125, -.78], [.13, -.66], [.12, -.55], [.115, -.5], [-.12, -.5], [-.125, -.6], [-.145, -.72]]); // the rida
    H.blob(P('s'), [[.03, -.875], [.09, -.86], [.125, -.79], [.1, -.75], [.05, -.78]]); //                               the bare shoulder
    H.limb(P('s'), [[.095, -.8], [.115 - s * .04, -.64], [.105 - s * .07, -.5]], [.022, .02, .018]);
    P('s').arc(hx, hy, .056, 0, TAU); P('h').arc(hx - .006, hy - .006, .057, Math.PI * .86, Math.PI * 2.04);
  } else {
    const sw = s * .03;
    H.blob(P('c'), [[-.17 + sw, 0], [-.165, -.2], [-.155, -.45], [-.14, -.66], [-.135, -.76], [-.1, -.81], [-.05, -.83], [.05, -.83], [.1, -.81], [.135, -.76], [.14, -.66], [.155, -.45], [.165, -.2], [.17 + sw, 0]]);
    H.blob(P('c'), [[-.065, -.8], [-.075, -.9 - cr * .02], [-.05, -.97 - cr * .03], [0, -.99 - cr * .035], [.05, -.97 - cr * .03], [.075 + cr * .02, -.9 - cr * .02], [.065, -.8]]);
  }
  return out;
}
// paint one person: a shaded edge on the right, a sunlit edge on the left, the body between
function person(g, H, X, Y, h, o, shade, hz, HZ) {
  const T = TONE[o.k], sx = o.sx ?? 1, dir = sx < 0 ? -1 : 1, wd = Math.max(.62, Math.abs(sx));
  const tone = (c, k = 1) => css(lerp3(lerp3(c, lerp3(c, [60, 64, 92], .55), shade), HZ, hz), k);
  if (h > 2.5 && !o.noShadow) { g.fillStyle = `rgba(48,52,84,${(.2 * (1 - shade) * (1 - hz)).toFixed(3)})`; g.beginPath(); g.ellipse(X + h * .22, Y + h * .02, h * (o.sit ? .3 : .24), h * .045, 0, 0, TAU); g.fill(); }
  if (h < 3.2) { g.fillStyle = tone(T.mid); g.fillRect(X - h * .14, Y - h, Math.max(1, h * .28), h); if (o.k === 0) { g.fillStyle = tone(HAIR, .8); g.fillRect(X - h * .1, Y - h, Math.max(.8, h * .2), Math.max(.6, h * .14)); } return; }
  if (h < (o.lod || 28)) {
    const bw = h * .15 * wd, top = Y - h * (o.sit ? .5 : .84), sw = o.walk ? Math.sin(o.ph) * h * .03 : 0, ln = (o.lean || 0) * h * .08;
    g.fillStyle = tone(T.lit); g.beginPath(); g.moveTo(X - bw - h * .02 + sw, Y); g.lineTo(X - bw * .78 - h * .02 + ln, top); g.lineTo(X + bw * .7 + ln, top); g.lineTo(X + bw + sw, Y); g.fill();
    g.fillStyle = tone(T.dk); g.beginPath(); g.moveTo(X + bw * .2 + sw, Y); g.lineTo(X + bw * .1 + ln, top); g.lineTo(X + bw * .78 + ln, top); g.lineTo(X + bw + sw, Y); g.fill();
    const hr = h * .062, hx2 = X + ln * 1.1 + dir * h * .012 * wd, hy2 = Y - h * (o.sit ? .58 : .92) - (o.crane || 0) * h * .02;
    g.fillStyle = o.k === 0 ? tone(SKIN) : tone(T.mid); g.beginPath(); g.arc(hx2, hy2, hr, 0, TAU); g.fill();
    if (o.k === 0) { g.fillStyle = tone(HAIR); g.beginPath(); g.arc(hx2, hy2 - hr * .2, hr, Math.PI, TAU); g.fill(); }
    return;
  }
  const pp = parts(H, o), e = Math.max(.6, h * .011), sh = -(o.lean || 0) * .09 / (dir * wd);
  for (const [ox, key] of [[e, 'dk'], [-e, 'lit'], [0, 'mid']]) {
    g.save(); g.translate(X + ox, Y); g.scale(h * dir * wd, h); if (sh) g.transform(1, 0, sh, 1, 0, 0);
    for (const [q, role] of pp) { g.fillStyle = role === 'c' ? tone(T[key]) : role === 's' ? tone(key === 'lit' ? lerp3(SKIN, [255, 220, 190], .25) : key === 'dk' ? lerp3(SKIN, [40, 30, 40], .4) : SKIN) : tone(HAIR); g.fill(q); }
    g.restore();
  }
  if (o.k && !o.sit) { // two folds in the cloak
    g.save(); g.translate(X, Y); g.scale(h * dir * wd, h); if (sh) g.transform(1, 0, sh, 1, 0, 0);
    g.strokeStyle = tone(T.dk, .45); g.lineWidth = .012; g.beginPath(); g.moveTo(-.05, -.72); g.quadraticCurveTo(-.07, -.35, -.08, 0); g.moveTo(.06, -.7); g.quadraticCurveTo(.07, -.35, .09, 0); g.stroke();
    g.restore();
  }
}
// al-Farazdaq: a dark cloak and a head-cloth, faceless; arm 0 hanging .. 1 raised forward as he speaks
function poet(g, H, X, Y, h, dir, walk, ph, arm, sun, hz, HZ) {
  const s = walk ? Math.sin(ph) : 0, pp = [], P = () => { const q = new Path2D(); pp.push(q); return q; };
  if (walk) { H.limb(P(), [[-.02, -.4], [-.04 + s * .1, -.2], [-.05 + s * .16, 0]], [.05, .04, .035]); H.limb(P(), [[.02, -.4], [.03 - s * .1, -.2], [.05 - s * .16, 0]], [.05, .04, .035]); }
  H.blob(P(), [[-.14 - s * .02, walk ? -.28 : 0], [-.16, -.35], [-.14, -.62], [-.12, -.8], [-.06, -.86], [.07, -.86], [.11, -.8], [.13, -.6], [.15, -.32], [.14 + s * .02, walk ? -.28 : 0]]);
  P().arc(.02, -.92, .068, 0, TAU);
  H.blob(P(), [[-.02, -.98], [-.12, -.9], [-.13, -.76], [-.06, -.8], [-.02, -.88]]);
  H.limb(P(), [[.06, -.78], [mix(.1, .22, arm), mix(-.6, -.86, arm)], [mix(.1, .31, arm), mix(-.44, -1.07, arm)]], [.042, .036, .03]);
  const col = lerp3(lerp3([44, 38, 36], [72, 64, 60], sun), HZ, hz);
  g.fillStyle = `rgba(48,52,84,${(.2 * sun).toFixed(3)})`; g.beginPath(); g.ellipse(X + h * .22, Y + h * .02, h * .24, h * .045, 0, 0, TAU); g.fill();
  for (const [ox, c] of [[-Math.max(.7, h * .016), lerp3(col, [255, 236, 200], .35 * sun + .08)], [0, col]]) {
    g.save(); g.translate(X + ox, Y); g.scale(h * dir, h); g.fillStyle = css(c); pp.forEach((q) => g.fill(q)); g.restore();
  }
}
// the camera: [p, eye x, y, z, target x, y, z, zoom, target's height on screen]; desktop, then phone
const KEYS = [
  [-.05, -6, 30, -84, -2, 4, 2, .9, .58], [.1, -3, 12, -92, 3, 3, -18, 1.15, .6], [.2, 1, 5.2, -50, 1.5, 1.1, -26.5, 1.5, .64],
  [.34, -1, 5.2, -53, -2.4, 1.1, -29.3, 1.55, .64], [.48, -4, 5.2, -56, -5.9, 1.1, -32.2, 1.55, .64], [.58, -8, 3.6, -62, -30, 1.6, -18, 1.9, .6],
  [.66, -10, 3.4, -60, -40, 1.5, -10, 2.4, .62], [.74, -12, 4.5, -62, -28, 2, -14, 1.5, .6], [.84, -12, 5.5, -56, -13, 2.5, -12, 1, .6],
  [1.05, -12, 5.8, -57, -13, 2.5, -12, 1, .6],
];
const KEYM = [
  [-.05, -6, 30, -84, -3, 4, 2, .8, .62], [.1, -3, 13, -96, 3, 3, -18, 1.1, .66], [.2, 1, 5.2, -50, 1.5, 1.1, -26.5, 1.35, .72],
  [.34, -1, 5.2, -53, -2.4, 1.1, -29.3, 1.4, .72], [.48, -4, 5.2, -56, -5.9, 1.1, -32.2, 1.4, .72], [.58, -8, 3.6, -62, -30, 1.6, -18, 1.7, .68],
  [.66, -10, 3.4, -60, -40, 1.5, -10, 2.1, .7], [.74, -12, 4.5, -62, -28, 2, -14, 1.3, .68], [.84, -18, 5, -62, -17, 2, -10, 1, .66],
  [1.05, -18, 5.3, -63, -17, 2, -10, 1, .66],
];
const cr1 = (a, b, c, d, k) => .5 * (2 * b + (c - a) * k + (2 * a - 5 * b + 4 * c - d) * k * k + (3 * b - a - 3 * c + d) * k * k * k);
const camAt = (p, Kk) => {
  let i = 1; while (i < Kk.length - 1 && p > Kk[i][0]) i++;
  const A = Kk[Math.max(0, i - 2)], B = Kk[i - 1], C = Kk[i], D = Kk[Math.min(Kk.length - 1, i + 1)], k = c01((p - B[0]) / (C[0] - B[0]));
  return B.slice(1).map((_, j) => cr1(A[j + 1], B[j + 1], C[j + 1], D[j + 1], k));
};

S.mataf = {
  init(el, st) { st.cv = el.querySelector('.cv'); st.g = st.cv.getContext('2d'); },
  frame(p, t, el, st) {
    const H = S.husam && S.husam.H; if (!H) return;
    const cv = st.cv; fit(cv);
    const W = cv.clientWidth, Hh = cv.clientHeight; if (W < 2 || Hh < 2) return;
    const g = st.g, d = cv.width / W, phone = W < Hh * .8;
    g.setTransform(d, 0, 0, d, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; g.lineCap = 'round'; g.lineJoin = 'round';
    // ----- camera -----
    const [EX, EY, EZ, TX, TY, TZ, ZM, SY] = camAt(p, phone ? KEYM : KEYS);
    const yaw = Math.atan2(TX - EX, TZ - EZ), cy0 = Math.cos(yaw), sy0 = Math.sin(yaw);
    const F = (phone ? W * 1.3 : Math.min(Hh * 1.15, W * .78)) * ZM, CX = W * (phone ? .5 : .4);
    const CY = Hh * SY - (EY - TY) * F / ((TX - EX) * sy0 + (TZ - EZ) * cy0);
    let PX = 0, PY = 0, PS = 0;
    const pj = (x, y, z) => { const dx = x - EX, dz = z - EZ, zc = dx * sy0 + dz * cy0; if (zc < .5) return false; PS = F / zc; PX = CX + (dx * cy0 - dz * sy0) * PS; PY = CY + (EY - y) * PS; return true; };
    const dep = (x, z) => (x - EX) * sy0 + (z - EZ) * cy0;
    // a polygon of world points [x, y, z], clipped at the near plane, as a sub-path; false when nothing is left
    const poly = (pts, begin = true) => {
      const C = pts.map(([x, y, z]) => { const dx = x - EX, dz = z - EZ; return [dx * cy0 - dz * sy0, y, dx * sy0 + dz * cy0]; }), out = [];
      for (let i = 0; i < C.length; i++) { const a = C[i], b = C[(i + 1) % C.length], ia = a[2] >= .5, ib = b[2] >= .5; if (ia) out.push(a); if (ia !== ib) { const k = (.5 - a[2]) / (b[2] - a[2]); out.push([a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, .5]); } }
      if (out.length < 3) return false;
      if (begin) g.beginPath();
      out.forEach(([r, y, z], i) => { const X = CX + r * F / z, Y = CY + (EY - y) * F / z; i ? g.lineTo(X, Y) : g.moveTo(X, Y); });
      g.closePath(); return true;
    };
    const HZ = [206, 212, 216], hzOf = (dd) => c01((dd - 50) / 1500) * .78;
    const facet = (x0, a0, b0, z0, x1, a1, b1, z1) => { // a quad between two verticals (x, top a, bottom b, depth z), when on screen
      if (!pj(x0, a0, z0)) return; const X0 = PX, Y0 = PY; if (!pj(x1, a1, z1)) return; const X1 = PX, Y1 = PY;
      if (Math.max(X0, X1) < -20 || Math.min(X0, X1) > W + 20) return;
      pj(x1, b1, z1); const Y2 = PY; pj(x0, b0, z0); g.moveTo(X0, Y0); g.lineTo(X1, Y1); g.lineTo(X1, Y2); g.lineTo(X0, PY); g.closePath();
    };
    const glow = (x, y, r, col, a) => { if (a <= 0 || r <= 0) return; const q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, css(col, a)); q.addColorStop(1, css(col, 0)); g.fillStyle = q; g.fillRect(x - r, y - r, r * 2, r * 2); };
    const warm = smooth(seg(p, .62, .82)); // the light turns a little golden as the verse comes
    // ----- sky: deep blue overhead, white with dust at the horizon; the sun's glare from the upper left -----
    if (CY > 0) {
      const top = CY - F * .75;
      let q = g.createLinearGradient(0, top, 0, CY);
      q.addColorStop(0, css(lerp3([56, 100, 164], [70, 104, 160], warm))); q.addColorStop(.45, css([108, 152, 200])); q.addColorStop(.8, css(lerp3([186, 204, 216], [214, 206, 196], warm * .6))); q.addColorStop(1, css(lerp3([232, 226, 210], [242, 226, 196], warm)));
      g.fillStyle = q; g.fillRect(0, 0, W, CY + 2);
      glow(-W * .05, Math.min(CY * .3, top + F * .2), Math.max(W, Hh) * .85, [255, 248, 228], .42);
      glow(W * .4, CY, W * .7, [255, 238, 204], .16 + .12 * warm);
    }
    // ----- the ground beyond the court -----
    let q = g.createLinearGradient(0, Math.max(0, CY), 0, Hh);
    q.addColorStop(0, css(lerp3([196, 178, 150], HZ, .6))); q.addColorStop(.35, css([190, 168, 134])); q.addColorStop(1, css([176, 150, 114]));
    g.fillStyle = q; g.fillRect(0, Math.max(0, CY), W, Hh);
    // ----- the far ranges, and the near hill that the town climbs -----
    for (const rd of RIDGES) {
      const pts = []; for (let x = -4200; x <= 4200; x += 24) pts.push([x, rd.f(x), rd.z]);
      pts.push([4200, 0, rd.z], [-4200, 0, rd.z]);
      if (!poly(pts)) continue;
      const dd = dep(0, rd.z), hz = hzOf(dd) * .92;
      q = g.createLinearGradient(0, CY - rd.f(0) * F / dd * 1.4, 0, CY + EY * F / dd);
      q.addColorStop(0, css(lerp3(lerp3(rd.c, [236, 222, 200], .25), HZ, hz))); q.addColorStop(1, css(lerp3(lerp3(rd.c, [70, 70, 96], .25), HZ, hz * .9)));
      g.fillStyle = q; g.fill();
      // the faces turned from the morning sun, a shade down from the crest wherever the ridge falls to the right
      g.fillStyle = `rgba(60,58,84,${(.11 * (1 - hz)).toFixed(3)})`; g.beginPath();
      for (let x = -4200; x < 4200; x += 24) { const a = rd.f(x), b = rd.f(x + 24); if (b < a) facet(x, a, a * .6, rd.z, x + 24, b, b * .55, rd.z); }
      g.fill();
    }
    {
      const top = [], bot = []; for (let x = -1600; x <= 1600; x += 20) { top.push([x, nearF(x), NZ1]); bot.push([x, 0, NZ0]); }
      if (poly([...top, ...bot.reverse()])) {
        const dd = dep(0, NZ1), hz = hzOf(dd) * .8;
        q = g.createLinearGradient(0, CY - 100 * F / dd, 0, CY + EY * F / dep(0, NZ0));
        q.addColorStop(0, css(lerp3([146, 124, 106], HZ, hz))); q.addColorStop(.35, css(lerp3([128, 108, 94], HZ, hz * .8))); q.addColorStop(1, css(lerp3([186, 164, 132], HZ, hz * .4)));
        g.fillStyle = q; g.fill();
        g.fillStyle = `rgba(70,56,60,${(.14 * (1 - hz)).toFixed(3)})`; g.beginPath();
        for (let x = -1600; x < 1600; x += 20) { const a = nearF(x), b = nearF(x + 20); if (b < a) facet(x, a, a * .7, NZ1, x + 20, b, b * .6, NZ1); }
        g.fill();
        g.lineWidth = 1.2; // the rock: gullies down from the crest, in shadow on their right
        for (const [x, l, s] of GULLY) {
          const y0 = nearF(x), pts = [];
          for (let k = 0; k <= 6; k++) { const z = NZ1 - k / 6 * l * (NZ1 - NZ0) * .7; pts.push(pj(x + Math.sin(k + s * 9) * 6, slopeY(x, z) + 1, z) ? [PX, PY] : null); }
          if (pts.some((v) => !v)) continue;
          g.strokeStyle = `rgba(70,60,66,${(.22 * (1 - hz)).toFixed(3)})`; g.beginPath(); pts.forEach(([X, Y], i) => (i ? g.lineTo(X, Y) : g.moveTo(X, Y))); g.stroke();
          if (y0 > 0 && pj(x, y0, NZ1)) { g.fillStyle = `rgba(250,236,214,${(.1 * (1 - hz)).toFixed(3)})`; g.fillRect(PX - 6, PY, 6, 2); }
        }
      }
    }
    // ----- the houses of Mecca, far to near: walls lit from the east, the roofs brightest -----
    const hs = HOUSES.map((o) => [dep(o.x, o.z), o]).filter((v) => v[0] > 1).sort((a, b) => b[0] - a[0]);
    for (const [dd, o] of hs) {
      if (!pj(o.x, o.y1, o.z) || PX < -PS * 12 - 20 || PX > W + PS * 12 + 20 || PY > Hh + 20) continue; // off the screen
      const x0 = o.x - o.w / 2, x1 = o.x + o.w / 2, z0 = o.z - o.d / 2, z1 = o.z + o.d / 2, hz = hzOf(dd), base = HT[o.t];
      const face = (pts, k) => { if (poly(pts)) { g.fillStyle = css(lerp3(lerp3(base, [70, 72, 104], 1 - k), HZ, hz)); g.fill(); } };
      if (EX < x0) face([[x0, o.y0, z0], [x0, o.y0, z1], [x0, o.y1, z1], [x0, o.y1, z0]], .96);
      if (EX > x1) face([[x1, o.y0, z0], [x1, o.y0, z1], [x1, o.y1, z1], [x1, o.y1, z0]], .5);
      if (EZ < z0) face([[x0, o.y0, z0], [x1, o.y0, z0], [x1, o.y1, z0], [x0, o.y1, z0]], .78);
      if (EZ > z1) face([[x0, o.y0, z1], [x1, o.y0, z1], [x1, o.y1, z1], [x0, o.y1, z1]], .5);
      if (EY > o.y1) face([[x0, o.y1, z0], [x1, o.y1, z0], [x1, o.y1, z1], [x0, o.y1, z1]], 1.04);
      if (EZ < z0 && PS * o.w > 8 && poly([[x0, o.y1 - .5, z0], [x1, o.y1 - .5, z0], [x1, o.y1, z0], [x0, o.y1, z0]])) { g.fillStyle = css(lerp3(lerp3(base, [90, 80, 80], .35), HZ, hz)); g.fill(); }
      if (o.win && EZ < z0 && pj(x0 + o.w * (.2 + o.wx * .5), o.y0 + (o.y1 - o.y0) * .55, z0) && PS * o.w > 14) { // a window or a door in the face toward us
        g.fillStyle = css(lerp3([58, 48, 50], HZ, hz)); g.fillRect(PX, PY, Math.max(1, PS * .9), Math.max(1.2, PS * 1.2));
      }
    }
    // ----- the court: pale ground, the arcade's shadow, the trodden ring of the tawaf, the House's shadow -----
    if (poly([[CX0, 0, CZ0], [CX1, 0, CZ0], [CX1, 0, CZ1], [CX0, 0, CZ1]])) {
      q = g.createLinearGradient(0, CY, 0, Hh); q.addColorStop(0, css(lerp3([222, 210, 186], HZ, .25))); q.addColorStop(1, css([226, 210, 180]));
      g.fillStyle = q; g.fill();
      g.save(); g.clip(); st.pat = st.pat || g.createPattern(grainTile(), 'repeat'); g.globalCompositeOperation = 'overlay'; g.globalAlpha = .16; g.fillStyle = st.pat; g.fillRect(0, 0, W, Hh); g.restore();
    }
    const sh = PH * SHL;
    if (poly([[CX0, 0, CZ0], [CX0, 0, CZ1], [CX0 - SUN[0] * sh, 0, CZ1], [CX0 - SUN[0] * sh, 0, CZ0]])) { g.fillStyle = 'rgba(66,72,110,.24)'; g.fill(); }
    if (poly([[CX0, 0, CZ1], [CX1, 0, CZ1], [CX1, 0, CZ1 - 1.2], [CX0, 0, CZ1 - 1.2]])) { g.fillStyle = 'rgba(66,72,110,.12)'; g.fill(); }
    for (const [dr, a] of [[4.5, .22], [2.2, .35], [0, .5]]) {
      const pts = []; for (let i = 0; i < 120; i++) { const an = i / 120 * TAU, r = ringR(an) + dr; pts.push([r * Math.cos(an), 0, r * Math.sin(an)]); }
      if (poly(pts)) { g.fillStyle = `rgba(244,238,224,${a})`; g.fill(); }
    }
    if (poly(SHADOW.map(([x, z]) => [x, 0, z]))) { g.fillStyle = 'rgba(56,62,100,.3)'; g.fill(); }
    // ----- the arcades: the shade under the roof, the people in it, then the piers and pointed arches -----
    const arcade = (P, people) => {
      const lit = litOf([-P.n[0], -P.n[1]]), wall = lerp3([238, 232, 218], [150, 150, 164], 1 - Math.min(1, .35 + lit * .75)), nb = Math.round(P.L / BAY);
      const at = (s, out, y) => [P.o[0] + P.u[0] * s + P.n[0] * out, y, P.o[1] + P.u[1] * s + P.n[1] * out];
      const bays = []; for (let i = 0; i < nb; i++) bays.push([dep(...[P.o[0] + P.u[0] * (i + .5) * BAY, P.o[1] + P.u[1] * (i + .5) * BAY]), i]);
      bays.sort((a, b) => b[0] - a[0]);
      for (const [dd, i] of bays) {
        const s0 = i * BAY, s1 = s0 + BAY, hz = hzOf(dd);
        if (EY > PH && poly([at(s0, 0, PH + .7), at(s1, 0, PH + .7), at(s1, PD, PH + .7), at(s0, PD, PH + .7)])) { g.fillStyle = css(lerp3([230, 222, 204], HZ, hz)); g.fill(); }
        if (poly([at(s0, 0, 0), at(s1, 0, 0), at(s1, 0, PH), at(s0, 0, PH)])) {
          const yt = pj(...at(s0 + 2, 0, PH)) ? PY : 0, yb = pj(...at(s0 + 2, 0, 0)) ? PY : Hh;
          q = g.createLinearGradient(0, yt, 0, yb); q.addColorStop(0, css(lerp3([46, 42, 54], HZ, hz))); q.addColorStop(.6, css(lerp3([74, 68, 78], HZ, hz))); q.addColorStop(1, css(lerp3([104, 96, 100], HZ, hz)));
          poly([at(s0, 0, 0), at(s1, 0, 0), at(s1, 0, PH), at(s0, 0, PH)]); g.fillStyle = q; g.fill();
          if (poly([at(s0, 0, 0), at(s1, 0, 0), at(s1, 2.2, 0), at(s0, 2.2, 0)])) { g.fillStyle = css(lerp3([122, 112, 110], HZ, hz)); g.fill(); } // the sun's spill on the floor
        }
      }
      for (const [dd, i] of bays) if (poly([at(i * BAY - .25, 3.6, 0), at(i * BAY + .25, 3.6, 0), at(i * BAY + .25, 3.6, PH), at(i * BAY - .25, 3.6, PH)])) { g.fillStyle = css(lerp3([92, 86, 96], HZ, hzOf(dd))); g.fill(); } // the inner row of piers
      people(P);
      for (const [dd, i] of bays) {
        const s0 = i * BAY, hz = hzOf(dd), col = css(lerp3(wall, HZ, hz));
        g.beginPath();
        if (!poly([at(s0, 0, 0), at(s0 + BAY, 0, 0), at(s0 + BAY, 0, PH), at(s0, 0, PH)], false)) continue;
        poly(ARCH.map(([s, y]) => at(s0 + s, 0, y)), false);
        g.fillStyle = col; g.fill('evenodd');
        for (let m = 0; m < 4; m++) if (poly([at(s0 + m + .2, 0, PH), at(s0 + m + .7, 0, PH), at(s0 + m + .7, 0, PH + .8), at(s0 + m + .2, 0, PH + .8)])) g.fill(); // the merlons
        if (poly([at(s0, 0, PH - .1), at(s0 + BAY, 0, PH - .1), at(s0 + BAY, 0, PH - .35), at(s0, 0, PH - .35)])) { g.fillStyle = css(lerp3(lerp3(wall, [60, 60, 80], .3), HZ, hz)); g.fill(); }
      }
    };
    const shadePeople = (P) => {
      const list = SHADE.filter((o) => (P === PORT[0] ? o.z > CZ1 : P === PORT[1] ? o.x < CX0 : o.x > CX1)).map((o) => [dep(o.x, o.z), o]).sort((a, b) => b[0] - a[0]);
      for (const [dd, o] of list) if (pj(o.x, 0, o.z)) person(g, H, PX, PY, 1.75 * o.h * PS, { k: o.k, sit: o.sit, sx: Math.cos(o.th0) * cy0 - Math.sin(o.th0) * sy0, noShadow: 1 }, .8, hzOf(dd), HZ);
    };
    arcade(PORT[0], shadePeople);
    if (EX > CX0) arcade(PORT[1], shadePeople);
    if (EX < CX1) arcade(PORT[2], shadePeople);
    // ----- the people of the court, the tawaf, the House and the Hijr, the poet, and him -----
    const [IX, IZ, IS] = imamAt(p), dH = dep(0, 0), back = [], front = [], IPX = pj(IX, 1, IZ) ? PX : CX;
    const hijrBack = (x, z) => { // does the low wall of the Hijr stand between us and this point?
      const ax = EX, az = EZ, bx = x - ax, bz = z - az;
      for (let i = 1; i < HOUT.length; i++) {
        const [cx, cz] = HOUT[i - 1], ex = HOUT[i][0] - cx, ez = HOUT[i][1] - cz, den = bx * ez - bz * ex; if (Math.abs(den) < 1e-9) continue;
        const u = ((cx - ax) * ez - (cz - az) * ex) / den, v = ((cx - ax) * bz - (cz - az) * bx) / den;
        if (u > 0 && u < 1 && v >= 0 && v <= 1) return true;
      }
      return false;
    };
    const put = (x, z, fn) => { const dd = dep(x, z); if (dd < .6) return; ((dd > dH || (Math.abs(x - 11) < 14 && Math.abs(z + 3) < 14 && hijrBack(x, z))) ? back : front).push([dd, fn]); };
    const rx = cy0, rz = -sy0; // the screen's right in the world
    for (const m of WALK) {
      const a = m.a0 + m.w * (t * .55 + p * 55), r = m.r0 + Math.max(0, rimAt(a) - 7.9), x = r * Math.cos(a), z = r * Math.sin(a);
      const sx = -Math.sin(a) * rx + Math.cos(a) * rz; // walking round with the House on the left
      put(x, z, () => { if (!pj(x, 0, z)) return; const h = 1.75 * m.h * PS; if (PX < -30 || PX > W + 30 || PY - h > Hh || PY < -10) return; person(g, H, PX, PY, h, { k: m.k, sx, walk: 1, ph: m.ph + a * m.r0 * 3.6, lod: 64 }, 0, hzOf(PS ? F / PS : 0), HZ); });
    }
    const thI = (x, z) => Math.atan2(IZ - z, IX - x);
    for (const o of COURT) {
      const L = smooth(seg(p, o.ts, o.ts + .07)) * o.reach;
      const m = o.spd ? o.spd * ((p - P0) - intL(p, o.ts, o.ts + .07)) : 0, x = o.x + Math.cos(o.th0) * m, z = o.z + Math.sin(o.th0) * m;
      const th = o.th0 + angD(o.th0, thI(x, z)) * L, sx = Math.cos(th) * rx + Math.sin(th) * rz;
      const walking = o.spd && L < .5, inShade = x < CX0 - SUN[0] * sh ? 1 : 0;
      put(x, z, () => { if (!pj(x, 0, z)) return; const h = 1.75 * o.h * PS; if (PX < -30 || PX > W + 30 || PY - h > Hh) return; person(g, H, PX, PY, h, { k: o.k, sx, sit: o.sit, walk: walking, ph: o.ph + m * 3.6, crane: L * (o.sit ? .6 : 1), lean: L * Math.max(-1, Math.min(1, (IPX - PX) / (h * 2.5 + 1))) }, inShade * .8, hzOf(F / PS), HZ); });
    }
    // al-Farazdaq
    const fStep = ease.io(seg(p, .62, .76)), FXp = mix(FX0, FX1, fStep), fArm = smooth(seg(p, .7, .78)), fSun = smooth(seg(FXp, CX0 - SUN[0] * sh - .6, CX0 - SUN[0] * sh + .6));
    put(FXp, FZ, () => { if (!pj(FXp, 0, FZ)) return; const h = 1.76 * PS, fx = PX, fy = PY, hz = hzOf(F / PS), toI = pj(IX, 0, IZ) ? PX : fx + 1; poet(g, H, fx, fy, h, toI >= fx ? 1 : -1, fStep > 0 && fStep < 1, (FXp - FX0) * 3.6, fArm, fSun, hz, HZ); });
    // 'Ali b. al-Husayn
    put(IX, IZ, () => {
      if (!pj(IX, 0, IZ)) return; const h = 1.8 * PS, moving = p < P1 - .01;
      g.fillStyle = 'rgba(48,52,84,.2)'; g.beginPath(); g.ellipse(PX + h * .22, PY + h * .02, h * .26, h * .05, 0, 0, TAU); g.fill();
      if (window.Holy) Holy.draw(g, { who: 'sajjad', pose: moving ? 'walk' : 'stand', x: PX, y: PY, h, t, phase: IS / 1.5, amb: 1 });
    });
    back.sort((a, b) => b[0] - a[0]).forEach(([, f]) => f());
    // the House: the plinth, the walls in their cloth, the raised door, the roof seen from above
    {
      const pl = CORN.map(([x, z]) => [x * 1.06, z * 1.06]);
      for (const [i, j, n] of WALLS) {
        const a = pl[i], b = pl[j]; if ((EX - (a[0] + b[0]) / 2) * n[0] + (EZ - (a[1] + b[1]) / 2) * n[1] <= 0) continue;
        if (poly([[a[0], 0, a[1]], [b[0], 0, b[1]], [b[0], .45, b[1]], [a[0], .45, a[1]]])) { g.fillStyle = css(lerp3([210, 204, 196], [120, 122, 140], 1 - litOf(n))); g.fill(); }
      }
      if (EY > .45 && poly(pl.map(([x, z]) => [x, .45, z]))) { g.fillStyle = 'rgba(226,220,210,1)'; g.fill(); }
      for (const [i, j, n] of WALLS) {
        const a = CORN[i], b = CORN[j]; if ((EX - (a[0] + b[0]) / 2) * n[0] + (EZ - (a[1] + b[1]) / 2) * n[1] <= 0) continue;
        const L = litOf(n), base = lerp3([14, 13, 17], [58, 55, 60], L);
        if (!poly([[a[0], .45, a[1]], [b[0], .45, b[1]], [b[0], KH, b[1]], [a[0], KH, a[1]]])) continue;
        pj(a[0], 7, a[1]); const xa = PX; pj(b[0], 7, b[1]); const xb = PX;
        q = g.createLinearGradient(xa, 0, xb, 0); q.addColorStop(0, css(lerp3(base, [0, 0, 0], .1))); q.addColorStop(.5, css(lerp3(base, [120, 116, 120], .12 * L))); q.addColorStop(1, css(lerp3(base, [0, 0, 0], .2)));
        g.fillStyle = q; g.fill();
        g.save(); g.clip(); g.lineWidth = 1; // the folds of the cloth, and a sheen high on the sunlit wall
        for (let k = 1; k < 18; k++) { const f = k / 18, x = mix(a[0], b[0], f), z = mix(a[1], b[1], f); if (!pj(x, KH, z)) continue; const X0 = PX, Y0 = PY; pj(x, .45, z); g.strokeStyle = `rgba(255,255,255,${(.025 + .03 * L).toFixed(3)})`; g.beginPath(); g.moveTo(X0, Y0); g.lineTo(PX, PY); g.stroke(); }
        if (L > .2 && pj((a[0] + b[0]) / 2, KH * .7, (a[1] + b[1]) / 2)) glow(PX, PY, PS * 9, [180, 180, 196], .1 * L);
        g.restore();
        if (n === ND) { // the door, raised, near the corner of the Stone
          const da = kp(-KA + 2.1, KB), db = kp(-KA + 3.9, KB);
          if (poly([[da[0], 2.2, da[1]], [db[0], 2.2, db[1]], [db[0], 5.3, db[1]], [da[0], 5.3, da[1]]])) { g.fillStyle = 'rgb(74,56,40)'; g.fill(); g.strokeStyle = 'rgba(214,176,96,.7)'; g.lineWidth = Math.max(1, PS * .08); g.stroke(); }
        }
      }
      if (EY > KH && poly(CORN.map(([x, z]) => [x, KH, z]))) { g.fillStyle = 'rgb(122,116,112)'; g.fill(); g.strokeStyle = 'rgba(40,38,44,.6)'; g.lineWidth = 1; g.stroke(); }
      g.strokeStyle = 'rgba(255,250,240,.16)'; g.lineWidth = 1; // the corner nearest us, catching the light
      for (const c of [CORN[1]]) if (pj(c[0], .45, c[1])) { const X0 = PX, Y0 = PY; if (pj(c[0], KH, c[1])) { g.beginPath(); g.moveTo(X0, Y0); g.lineTo(PX, PY); g.stroke(); } }
      // the Hijr: the inner face of its far side, the outer face toward us, then its top
      const hcol = (n, k) => css(lerp3([234, 228, 214], [150, 150, 166], 1 - Math.min(1, .3 + litOf(n) * .8)), k);
      for (const [A, out] of [[HIN, -1], [HOUT, 1]]) for (let i = 1; i < A.length; i++) {
        const a = A[i - 1], b = A[i], n = [((a[0] + b[0]) / 2 - HC[0]) * out, ((a[1] + b[1]) / 2 - HC[1]) * out], l = Math.hypot(n[0], n[1]); n[0] /= l; n[1] /= l;
        if ((EX - (a[0] + b[0]) / 2) * n[0] + (EZ - (a[1] + b[1]) / 2) * n[1] <= 0) continue;
        if (poly([[a[0], 0, a[1]], [b[0], 0, b[1]], [b[0], HJ, b[1]], [a[0], HJ, a[1]]])) { g.fillStyle = hcol(n, 1); g.fill(); }
      }
      if (EY > HJ && poly([...HOUT.map(([x, z]) => [x, HJ, z]), ...[...HIN].reverse().map(([x, z]) => [x, HJ, z])])) { g.fillStyle = 'rgb(240,236,226)'; g.fill(); }
    }
    front.sort((a, b) => b[0] - a[0]).forEach(([, f]) => f());
    // the near arcade, when we stand back beyond it
    if (EZ < CZ0 - PD) {
      const P = PORT[3], at = (s, out, y) => [P.o[0] + P.u[0] * s + P.n[0] * out, y, P.o[1] + P.u[1] * s + P.n[1] * out], hz = hzOf(dep(0, CZ0));
      if (EY > PH && poly([at(0, 0, PH + .7), at(P.L, 0, PH + .7), at(P.L, PD, PH + .7), at(0, PD, PH + .7)])) { g.fillStyle = css(lerp3([230, 222, 204], HZ, hz)); g.fill(); }
      if (poly([at(0, PD, 0), at(P.L, PD, 0), at(P.L, PD, PH + .7), at(0, PD, PH + .7)])) { g.fillStyle = css(lerp3([206, 200, 192], HZ, hz)); g.fill(); }
      g.beginPath(); for (let m = 0; m < P.L; m++) poly([at(m + .2, PD, PH + .7), at(m + .7, PD, PH + .7), at(m + .7, PD, PH + 1.5), at(m + .2, PD, PH + 1.5)], false); g.fill();
      if (poly([at(0, PD, PH + .45), at(P.L, PD, PH + .45), at(P.L, PD, PH + .7), at(0, PD, PH + .7)])) { g.fillStyle = css(lerp3([150, 140, 136], HZ, hz)); g.fill(); }
    }
    // ----- the pigeons over the court -----
    for (const b of BIRDS) {
      const an = b.b + b.s * (t * .5 + p * 6), x = b.c[0] + Math.cos(an) * b.r, z = b.c[1] + Math.sin(an) * b.r, y = b.y + Math.sin(an * 2 + b.ph) * 2;
      if (!pj(x, y, z)) continue; const s = Math.max(1.2, PS * .34), fl = Math.sin(t * 9 + b.ph) * .6;
      g.strokeStyle = 'rgba(96,98,116,.75)'; g.lineWidth = Math.max(.8, s * .16); g.beginPath(); g.moveTo(PX - s, PY - s * fl); g.lineTo(PX, PY); g.lineTo(PX + s, PY - s * fl); g.stroke();
    }
    // ----- names over the places -----
    const label = (txt, x, y, z, a) => {
      if (a <= 0 || !pj(x, y, z)) return;
      g.globalAlpha = a; g.direction = enDir(); g.textAlign = 'center'; g.textBaseline = 'alphabetic';
      g.font = `600 ${Math.round(Math.max(13, Math.min(19, W * .014)))}px ${FONT.ui}`; g.fillStyle = 'rgba(255,240,196,.98)';
      const s = enTr(txt), hw = g.measureText(s).width / 2;
      g.shadowColor = 'rgba(14,14,30,.9)'; g.shadowBlur = 8; g.fillText(s, Math.max(hw + 8, Math.min(W - hw - 8, PX)), PY - 14); g.shadowBlur = 0;
      g.strokeStyle = 'rgba(255,240,196,.7)'; g.lineWidth = 1; g.beginPath(); g.moveTo(PX, PY - 8); g.lineTo(PX, PY); g.stroke(); g.globalAlpha = 1;
    };
    label('الكعبة', 0, KH + 1, 0, 1 - smooth(seg(p, .07, .13)));
    label('الفرزدق', FXp, 2.3, FZ, smooth(seg(p, .54, .6)));
    // ----- the air: dust at the horizon, a warmth with the verse, a soft vignette -----
    if (CY > 0) { q = g.createLinearGradient(0, CY - Hh * .14, 0, CY + Hh * .1); q.addColorStop(0, css(HZ, 0)); q.addColorStop(.65, css([238, 230, 214], .3)); q.addColorStop(1, css(HZ, 0)); g.fillStyle = q; g.fillRect(0, CY - Hh * .14, W, Hh * .24); }
    if (warm > 0) { g.globalCompositeOperation = 'soft-light'; g.fillStyle = `rgba(255,200,120,${(.18 * warm).toFixed(3)})`; g.fillRect(0, 0, W, Hh); g.globalCompositeOperation = 'source-over'; }
    q = g.createRadialGradient(W * .42, Hh * .55, Math.min(W, Hh) * .35, W * .42, Hh * .55, Math.hypot(W, Hh) * .64);
    q.addColorStop(0, 'rgba(20,22,40,0)'); q.addColorStop(1, 'rgba(20,22,40,.26)'); g.fillStyle = q; g.fillRect(0, 0, W, Hh);
  },
};
})();
