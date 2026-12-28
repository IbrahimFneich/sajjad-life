(() => {
// ---------- the horseman: a faceless solid silhouette of horse and rider, in side view ----------
// Used by husam (al-Hurr's thousand) and sharia (the five hundred): S.husam.H. Units: the horse's withers stand 1 high,
// the ground is y = 0 (up is negative), the horse faces +x. o: { neck 0 up .. .5 lowered (thirst) .. 1 to the ground
// (drinking), gait 0 standing .. 1 walking, ph gait phase (radians), rest a hind leg resting, swish the tail, rider,
// spear 0 none | 1 upright | 2 couched forward | 3 on the shoulder, flag (a pennant on the spear), shield, flutter }.
// C (tones): horse, far, man: [top, bottom] colours (a vertical gradient: light from above), rim + rx/ry: a rim of
// light, the whole silhouette offset by (rx, ry) units and painted under the fill.
const L = (a, b, k) => a + (b - a) * k;
// a closed smooth outline through the midpoints of a control polygon
function blob(g, P) {
  const n = P.length; let a = P[n - 1], b = P[0];
  g.moveTo((a[0] + b[0]) / 2, (a[1] + b[1]) / 2);
  for (let i = 0; i < n; i++) { a = P[i]; b = P[(i + 1) % n]; g.quadraticCurveTo(a[0], a[1], (a[0] + b[0]) / 2, (a[1] + b[1]) / 2); }
  g.closePath();
}
// a limb: a polyline with a half-width at every point, as one filled outline with round ends
function limb(g, P, W) {
  const n = P.length, A = [], B = [];
  for (let i = 0; i < n; i++) {
    const p0 = P[Math.max(0, i - 1)], p1 = P[Math.min(n - 1, i + 1)], dx = p1[0] - p0[0], dy = p1[1] - p0[1], l = Math.hypot(dx, dy) || 1;
    A.push([P[i][0] - dy / l * W[i], P[i][1] + dx / l * W[i]]); B.push([P[i][0] + dy / l * W[i], P[i][1] - dx / l * W[i]]);
  }
  g.moveTo(A[0][0], A[0][1]); for (let i = 1; i < n; i++) g.lineTo(A[i][0], A[i][1]);
  for (let i = n - 1; i >= 0; i--) g.lineTo(B[i][0], B[i][1]);
  g.closePath();
}
// the head in its own frame: u from the poll toward the muzzle, v toward the throat
const HEAD = [[.1, -.07], [.24, -.06], [.36, -.045], [.43, -.02], [.455, .03], [.44, .075], [.38, .09], [.28, .1], [.17, .15], [.07, .17], [.0, .13]];
// three carriages of the neck: [poll x, y, head angle, crest control x, y, throat control x, y]
const NECKS = [[.62, -1.47, .98, .43, -1.36, .62, -1.07], [.75, -1.13, 1.02, .52, -1.2, .66, -.93], [.86, -.55, 1.45, .62, -.98, .66, -.62]];
const BACK = [[-.5, -.97], [-.36, -1.01], [-.18, -.96], [.02, -.95], [.2, -1.01]];
const BELLY = [[.5, -.87], [.55, -.78], [.45, -.62], [.3, -.55], [0, -.53], [-.24, -.57], [-.33, -.58], [-.42, -.5], [-.57, -.53], [-.6, -.8]];
const WF = [.075, .036, .03, .035], WH = [.09, .04, .028, .034];
function horseParts(o) {
  const nk = Math.min(1, Math.max(0, o.neck || 0)), i0 = nk < .5 ? 0 : 1, k = nk < .5 ? nk * 2 : nk * 2 - 1;
  const [px, py, an, cx, cy, tx, ty] = NECKS[i0].map((v, j) => L(v, NECKS[i0 + 1][j], k));
  const du = [Math.cos(an), Math.sin(an)], dv = [-Math.sin(an), Math.cos(an)];
  const head = HEAD.map(([u, v]) => [px + du[0] * u + dv[0] * v, py + du[1] * u + dv[1] * v]);
  const gt = o.gait || 0, ph = o.ph || 0, sw = o.swish || 0, rest = o.rest && gt < .2;
  const leg = (fore, x0, phase) => {
    const s = Math.sin(ph + phase) * gt, lift = Math.max(0, Math.cos(ph + phase)) * gt;
    if (fore) return [[x0, -.64], [x0 + .03 + s * .1, -.35 + lift * .05], [x0 + .02 + s * .16 - lift * .1, -.11 + lift * .1], [x0 + .05 + s * .19 - lift * .12, -.01 + lift * .08]];
    return [[x0, -.58], [x0 - .15 + s * .05, -.35 + lift * .04], [x0 - .1 + s * .16 - lift * .08, -.1 + lift * .08], [x0 - .07 + s * .18 - lift * .1, -.01 + lift * .07]];
  };
  const far = new Path2D(), body = new Path2D(), near = new Path2D();
  limb(far, leg(1, .33, 0), WF); limb(far, leg(0, -.38, Math.PI), WH);
  // the far ear behind the near one
  const ear = (pa, off) => { const b = [px - du[0] * .02 + dv[0] * off, py - du[1] * .02 + dv[1] * off], d = [-du[0] * .95 - dv[0] * .12, -du[1] * .95 - dv[1] * .12]; pa.moveTo(b[0] + du[0] * .05, b[1] + du[1] * .05); pa.lineTo(b[0] + d[0] * .13, b[1] + d[1] * .13); pa.lineTo(b[0] - du[0] * .02 + dv[0] * .03, b[1] - du[1] * .02 + dv[1] * .03); pa.closePath(); };
  const farEar = new Path2D(), ear2 = new Path2D(), tail = new Path2D();
  ear(farEar, .02);
  blob(body, [...BACK, [cx, cy], [px, py], ...head, [tx, ty], ...BELLY]);
  ear(ear2, -.01);
  blob(tail, [[-.49, -.97], [-.6, -.95], [-.68 - sw * .05, -.78], [-.69 - sw * .1, -.52], [-.64 - sw * .1, -.4], [-.6 - sw * .05, -.5], [-.58, -.76], [-.52, -.88]]);
  const nf = leg(1, .39, Math.PI), nh = leg(0, -.33, 0);
  if (rest) { nh[1][0] += .05; nh[2] = [nh[1][0] + .02, -.1]; nh[3] = [nh[1][0] + .07, -.03]; }
  limb(near, nf, WF); limb(near, nh, WH);
  return { far: [far, farEar], body: [tail, body, ear2], near: [near], jaw: head[7], muzzle: head[4] };
}
function riderParts(o) {
  const fl = o.flutter || 0, ln = (o.gait || 0) * .04, parts = [], P = () => { const q = new Path2D(); parts.push(q); return q; };
  limb(P(), [[.02, -1.01], [.2, -.87], [.17, -.64], [.24, -.61]], [.075, .05, .035, .03]); // the near leg
  blob(P(), [[-.07, -1.0], [-.09 + ln, -1.25], [-.05 + ln, -1.43], [.1 + ln, -1.44], [.14 + ln, -1.27], [.13, -1.04]]); // the torso
  if (o.shield) P().arc(-.03, -1.2, .14, 0, Math.PI * 2);
  blob(P(), [[-.04 + ln, -1.42], [-.15 - fl * .06, -1.22], [-.26 - fl * .1, -.94], [-.17 - fl * .05, -.83], [-.02, -.88], [.06, -1.05]]); // the cloak
  P().arc(.03 + ln, -1.53, .085, 0, Math.PI * 2); // the head, wrapped: no face
  blob(P(), [[-.04 + ln, -1.6], [-.11 - fl * .06, -1.48], [-.13 - fl * .1, -1.33], [-.06, -1.38], [.0 + ln, -1.48]]); // the headcloth's tail
  limb(P(), [[.07 + ln, -1.39], [.17 + ln, -1.25], [.27 + ln, -1.17]], [.045, .04, .032]); // the arm, to the reins
  const sp = o.spear ? (o.spear === 1 ? [.12, -.62, .2, -2.45] : o.spear === 2 ? [-.22, -1.3, .95, -2.15] : [.24, -1.12, -.42, -2.4]) : null;
  return { parts, hand: [.27 + ln, -1.17], sp };
}
const grad = (g, c) => { if (typeof c === 'string') return c; const q = g.createLinearGradient(0, -1.62, 0, 0); q.addColorStop(0, c[0]); q.addColorStop(1, c[1]); return q; };
// one horseman at (x, y) on the ground, h px per unit, facing dir (1 right, -1 left); returns the jaw and muzzle in px
function draw(g, x, y, h, dir, o, C, t = 0) {
  const hp = horseParts(o), rp = o.rider === false ? null : riderParts(o);
  g.save(); g.translate(x, y); g.scale(h * dir, h); g.lineCap = 'round';
  const spear = (col, ox, oy) => {
    const [bx, by, tx, ty] = rp.sp, dx = tx - bx, dy = ty - by, l = Math.hypot(dx, dy), ux = dx / l, uy = dy / l;
    g.strokeStyle = col; g.lineWidth = Math.max(.02, .9 / h); g.beginPath(); g.moveTo(bx + ox, by + oy); g.lineTo(tx + ox, ty + oy); g.stroke();
    g.fillStyle = col; g.beginPath(); g.moveTo(tx + ox - uy * .03, ty + oy + ux * .03); g.lineTo(tx + ox + ux * .15, ty + oy + uy * .15); g.lineTo(tx + ox + uy * .03, ty + oy - ux * .03); g.closePath(); g.fill();
    if (o.flag) { // «وكأنّ راياتهم أجنحة الطير» (al-Irshad 2:77): a pennant below the blade
      const fx = tx - ux * .12 + ox, fy = ty - uy * .12 + oy, w = Math.sin(t * 3 + (o.fph || 0)) * .04;
      g.fillStyle = o.flagCol && ox === 0 ? o.flagCol : col; g.beginPath(); g.moveTo(fx, fy);
      g.quadraticCurveTo(fx - .2, fy + .02 + w, fx - .44, fy + .07 + w * 2); g.lineTo(fx - .37, fy + .13 + w); g.quadraticCurveTo(fx - .18, fy + .15, fx - ux * .26, fy - uy * .26); g.closePath(); g.fill();
    }
  };
  if (C.rim) { // the rim: everything once, offset toward the light, under the fills
    const rx = (C.rx || 0) * dir, ry = C.ry ?? -.025;
    g.save(); g.translate(rx, ry); g.fillStyle = C.rim;
    [...hp.far, ...hp.body, ...hp.near].forEach((pa) => g.fill(pa)); if (rp) rp.parts.forEach((pa) => g.fill(pa));
    g.restore();
    if (rp && rp.sp) spear(C.rim, rx, ry);
  }
  g.fillStyle = grad(g, C.far); hp.far.forEach((pa) => g.fill(pa));
  g.fillStyle = grad(g, C.horse); hp.body.forEach((pa) => g.fill(pa)); hp.near.forEach((pa) => g.fill(pa));
  if (rp) {
    const man = grad(g, C.man || C.horse);
    g.fillStyle = man; rp.parts.forEach((pa) => g.fill(pa));
    g.strokeStyle = typeof C.far === 'string' ? C.far : C.far[1]; g.lineWidth = Math.max(.012, .6 / h);
    g.beginPath(); g.moveTo(rp.hand[0], rp.hand[1]); g.lineTo(hp.jaw[0], hp.jaw[1]); g.stroke(); // the reins
    if (rp.sp) spear(typeof C.man === 'string' ? C.man : (C.man || C.horse)[1], 0, 0);
  }
  g.restore();
  return { jaw: [x + hp.jaw[0] * h * dir, y + hp.jaw[1] * h], muzzle: [x + hp.muzzle[0] * h * dir, y + hp.muzzle[1] * h] };
}
// sprites: each pose × each tone on its own small canvas (origin at the hooves), for the far masses
const SU = 56, SOX = 46, SOY = 152, SW = 120, SH = 160;
function sprites(poses, tones, dir = 1) {
  return tones.map((C) => poses.map((o) => {
    const cv = document.createElement('canvas'); cv.width = SW; cv.height = SH; cv.ox = dir > 0 ? SOX : SW - SOX;
    draw(cv.getContext('2d'), cv.ox, SOY, SU, dir, o, C);
    return cv;
  }));
}
// a sprite at ground point (x, y), h px per unit
function stamp(g, cv, x, y, h) { const k = h / SU; g.drawImage(cv, x - cv.ox * k, y - SOY * k, SW * k, SH * k); }
const H = { draw, sprites, stamp, blob, limb };
// (H.man is added below, after the figure on foot)

// ---------- people on foot: faceless, robed, a wrapped head; units of a standing man (1 = 1.75 m), facing +x ----------
// pose: 0 standing, 1 walking (ph), 2 stooping with a bowl held out low; sword: a scabbard at the hip; bowl: carried
function man(g, x, y, h, dir, o, col, rim) {
  const pose = o.pose || 0, s = pose === 1 ? Math.sin(o.ph || 0) : 0, parts = [], P = () => { const q = new Path2D(); parts.push(q); return q; };
  let hx = .02, hy = -.92, bx = .22, by = -.55;
  if (pose === 2) { // stooping, the bowl held out low to the horse's muzzle
    hx = .3; hy = -.8; bx = .45; by = -.3;
    limb(P(), [[-.03, -.48], [-.01, -.25], [-.07, 0]], [.05, .04, .032]); limb(P(), [[.03, -.48], [.13, -.27], [.12, 0]], [.05, .04, .032]);
    blob(P(), [[-.13, -.2], [-.11, -.5], [0, -.56], [.15, -.5], [.19, -.22], [.03, -.17]]);
    blob(P(), [[-.07, -.47], [-.05, -.62], [.1, -.8], [.27, -.8], [.29, -.69], [.12, -.5]]);
    limb(P(), [[.24, -.74], [.33, -.52], [bx - .06, by - .02]], [.04, .035, .03]);
  } else {
    if (pose === 1) { limb(P(), [[-.02, -.4], [-.04 + s * .1, -.2], [-.05 + s * .16, 0]], [.05, .04, .035]); limb(P(), [[.02, -.4], [.03 - s * .1, -.2], [.05 - s * .16, 0]], [.05, .04, .035]); }
    blob(P(), [[-.13 - s * .02, pose === 1 ? -.3 : 0], [-.15, -.35], [-.13, -.62], [-.12, -.8], [-.06, -.86], [.07, -.86], [.11, -.8], [.12, -.6], [.14, -.32], [.13 + s * .02, pose === 1 ? -.3 : 0]]);
    if (o.bowl) limb(P(), [[.05, -.8], [.14, -.62], [bx - .06, by + .02]], [.04, .035, .032]);
  }
  P().arc(hx, hy, .068, 0, TAU);
  blob(P(), [[hx - .04, hy - .06], [hx - .12, hy + .02], [hx - .12, hy + .14], [hx - .06, hy + .1], [hx - .02, hy + .03]]); // the headcloth
  if (o.bowl) P().ellipse(bx, by, .13, .05, 0, 0, Math.PI); // a bowl or basin (القصاع والطساس, al-Irshad 2:78)
  if (o.sword) limb(P(), [[-.06, -.52], [-.2, -.16]], [.022, .016]);
  g.save(); g.translate(x, y); g.scale(h * dir, h);
  if (rim) { g.save(); g.translate(0, -.016); g.fillStyle = rim; parts.forEach((q) => g.fill(q)); g.restore(); }
  g.fillStyle = col; parts.forEach((q) => g.fill(q));
  if (o.bowl) { g.fillStyle = 'rgba(178,214,222,.95)'; g.beginPath(); g.ellipse(bx, by - .004, .11, .016, 0, 0, TAU); g.fill(); }
  g.restore();
}

H.man = man;

// ---------- the scene: noon at Dhu Husam (al-Irshad 2:77–78) ----------
// A pinhole camera in metres: x across (right +), y up, z away. His tents stand at the foot of the hill of Dhu Husam on
// the left, the hill at their backs («فنجعله في ظهورنا ونستقبل القوم بوجه واحد», 2:77); al-Hurr's thousand ride in
// from the right and halt facing them in the noon heat. His young men carry bowls and basins of water along the ranks;
// each horse drinks three, four or five times and the bowl moves on (2:78), the front rank first, then the whole mass.
//   -.05–.02 the plain, his tents, dust on the right    0–.2 the thousand ride in and halt    .24–.36 he turns to his
//   young men, they take up the water    .36–.9 the watering, rank after rank    .9– all watered
// Invented: 16 ranks × 62 files (992), 8 young men at the front rank, 7 tents, 3 kneeling water-camels, 11 companions.
const HZ = [228, 214, 186];
const mixc = (a, b, k) => a.map((v, i) => Math.round(v + (b[i] - v) * k));
const css = (c, a = 1) => `rgba(${c[0]},${c[1]},${c[2]},${a})`;
const HORSES = [[[138, 90, 56], [58, 36, 22]], [[92, 58, 38], [36, 22, 14]], [[154, 94, 52], [70, 40, 26]], [[185, 173, 156], [106, 96, 82]], [[58, 48, 44], [20, 16, 16]]];
const CLOAKS = [[[74, 62, 54], [30, 24, 20]], [[122, 102, 80], [58, 46, 34]], [[201, 188, 162], [125, 112, 90]], [[96, 52, 40], [44, 24, 18]]];
const RIM = 'rgba(255,247,228,.9)';
const tone = (hi, ci, k) => {
  const [h0, h1] = HORSES[hi], [c0, c1] = CLOAKS[ci];
  return { horse: [css(mixc(h0, HZ, k)), css(mixc(h1, HZ, k))], far: [css(mixc(h0.map((v) => v * .62), HZ, k)), css(mixc(h1.map((v) => v * .6), HZ, k))], man: [css(mixc(c0, HZ, k)), css(mixc(c1, HZ, k))], rim: k < .5 ? RIM : null, ry: -.022 };
};
const FAM = [[1, 0], [2, 1], [3, 2], [4, 0]]; // dark bay, chestnut, grey, black: horse and cloak, the same near and far
const R = rng(778);
const MASS = [];
const frontX = (z) => 7 - (z - 11) * .055;
for (let r = 0; r < 16; r++) for (let f = 0; f < 62; f++) {
  const z = 11 + f * 3.1 * (1 + f * .006) + (R() - .5) * 1.6, x = frontX(z) + r * 3.1 + (R() - .5) * 1.2;
  MASS.push({ r, f, x, z, sx: x + 70 + R() * 50, sz: z + 170 + R() * 90, d: .03 + (r / 15) * .08 + (f / 61) * .06 + R() * .03,
    pw: .42 + .46 * ((f / 61) * .62 + (r / 15) * .38) + (R() - .5) * .04, n: 3 + ((R() * 3) | 0), spear: R() < .78 ? 1 : 3, flag: R() < .022, shield: R() < .3,
    fam: (R() * 4) | 0, rest: R() < .3, ph: R() * TAU, sv: (r * 62 + f) % 3 === 0 });
}
MASS.forEach((m) => { if (m.r === 0 && m.f < 24) { m.boy = m.f % 8; m.slot = (m.f / 8) | 0; } });
const HURR = { x: frontX(17) - 3.4, z: 17 };
const TENTS = [[-40, 78, 1.1], [-52, 92, 1], [-31, 98, .9], [-63, 84, .95], [-46, 112, .85], [-72, 104, .9], [-22, 86, .8]];
const CAMELS = [[-26, 58, 1], [-33, 64, -1], [-19, 66, 1]];
const COMP = Array.from({ length: 11 }, (_, i) => ({ x: -10.5 - (i % 4) * 1.7 - R() * .8, z: 17.5 + ((i / 4) | 0) * 2.2 + R() * 1.2, c: i % 3 === 0 ? 2 : i % 3 === 1 ? 1 : 0, hs: .95 + R() * .1 }));
const SKINS = [[-3.6, 12.6], [-2.9, 13.1], [-4.3, 13.3], [-3.3, 13.9], [-4.9, 12.9]];
const SHRUBS = Array.from({ length: 90 }, () => [(R() - .45) * 140, 6 + R() ** 1.4 * 220, .5 + R() * .9, R()]);
const ROCKS = [[-9.5, 4.5, .7], [-3, 3.2, .45], [5.5, 5.5, .55], [-14, 7.5, 1], [9.5, 3.4, .5], [1.5, 7, .35]];
const MARKS = Array.from({ length: 900 }, () => [(R() - .4) * 260, 7 + R() ** 1.6 * 360, R(), R()]);
// the camera: [p, z, height]; it glides along the front rank with the watering, then draws back and up over the mass.
// x keeps the front rank at the same place on screen: EX = frontX(EZ + 22) - 2.6
// [p, z, height, how far left of the front rank]
const KEYS = [[-.05, -10, 4.6, 8], [.26, -7, 4.2, 7.5], [.38, -4, 3.6, 7], [.54, -2, 3.2, 6], [.58, 23, 2.6, 4.5], [.72, 25, 2.5, 4.5], [.76, 51, 2.5, 4.5], [.9, 53, 2.6, 4.5], [1.0, -14, 9, 9], [1.05, -14.5, 9.2, 9]];
const camAt = (p) => { let i = 1; while (i < KEYS.length - 1 && p > KEYS[i][0]) i++; const A = KEYS[i - 1], B = KEYS[i], k = ease.io(c01((p - A[0]) / (B[0] - A[0]))); const z = mix(A[1], B[1], k); return [frontX(z + 22) - mix(A[3], B[3], k), z, mix(A[2], B[2], k)]; };
const gulp = (u, n) => { const s = Math.sin(Math.PI * n * u); return s * s; }; // n dips down to the bowl and up

S.husam = {
  H,
  init(el, st) { st.cv = el.querySelector('.cv'); st.g = st.cv.getContext('2d'); },
  frame(p, t, el, st) {
    const cv = st.cv; fit(cv);
    const W = cv.clientWidth, Hh = cv.clientHeight; if (W < 2 || Hh < 2) return;
    const g = st.g, d = cv.width / W, phone = W < Hh * .8;
    g.setTransform(d, 0, 0, d, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; g.lineCap = 'round'; g.lineJoin = 'round';
    if (!st.spr) { // far horsemen: 4 colour families × 4 haze levels × 8 poses, facing left
      const poses = [{ neck: .5, spear: 1 }, { neck: .05, spear: 1 }, { neck: .5, spear: 3, shield: 1 }, { neck: .08, spear: 3, shield: 1 }, { neck: .45, spear: 1, flag: 1, flagCol: '#7d2a22' }, { neck: .05, spear: 1, flag: 1, flagCol: '#7d2a22' }, { neck: .1, gait: 1, ph: 0, spear: 1 }, { neck: .1, gait: 1, ph: Math.PI, spear: 1 }];
      st.spr = [.2, .38, .56, .72].map((k) => FAM.map(([hi, ci]) => H.sprites(poses, [tone(hi, ci, k)], -1)[0]));
      st.puff = (() => { const c = document.createElement('canvas'); c.width = c.height = 64; const q = c.getContext('2d'), r = q.createRadialGradient(32, 32, 0, 32, 32, 32); r.addColorStop(0, 'rgba(206,180,140,.6)'); r.addColorStop(.5, 'rgba(214,190,150,.3)'); r.addColorStop(1, 'rgba(214,190,150,0)'); q.fillStyle = r; q.fillRect(0, 0, 64, 64); return c; })();
    }
    // ----- camera -----
    let [EX, EZ, EY] = camAt(p);
    const CX = W / 2, CY = Hh * (phone ? .55 : .47), F = phone ? W * 1.12 : Math.min(Hh * 1.2, W * .86);
    if (phone) { EX += .2; EY += 2.2; }
    let PX = 0, PY = 0, PS = 0;
    const pj = (x, y, z) => { const zc = z - EZ; if (zc < .4) return false; PS = F / zc; PX = CX + (x - EX) * PS; PY = CY + (EY - y) * PS; return true; };
    // ----- sky (cached per size): the noon haze, white at the sun, pale ochre at the horizon -----
    const key = `${cv.width}x${cv.height}`;
    if (st.key !== key) {
      st.key = key; const c = document.createElement('canvas'); c.width = cv.width; c.height = Math.ceil(CY * d) + 2; const q = c.getContext('2d'); q.scale(d, d);
      let gr = q.createLinearGradient(0, 0, 0, CY); gr.addColorStop(0, '#9fb0b3'); gr.addColorStop(.45, '#cfd0c4'); gr.addColorStop(.85, '#eadcbd'); gr.addColorStop(1, '#f1e4c6');
      q.fillStyle = gr; q.fillRect(0, 0, W, CY + 2);
      gr = q.createRadialGradient(W * .42, -Hh * .25, 0, W * .42, -Hh * .25, Hh * 1.1); gr.addColorStop(0, 'rgba(255,253,244,.95)'); gr.addColorStop(.35, 'rgba(255,250,236,.4)'); gr.addColorStop(1, 'rgba(255,250,236,0)');
      q.fillStyle = gr; q.fillRect(0, 0, W, CY + 2);
      st.sky = c;
    }
    g.drawImage(st.sky, 0, 0, W, st.sky.height / d);
    // ----- far ranges and the hill of Dhu Husam on the left (moves with the camera) -----
    const ridge = (z, fn, top, bot, step = 6) => {
      g.beginPath(); g.moveTo(-4, CY + 2);
      for (let X = -4; X <= W + step; X += step) { const x = EX + (X - CX) * (z - EZ) / F; g.lineTo(X, CY - (fn(x) - EY) * F / (z - EZ)); }
      g.lineTo(W + step, CY + 2); g.closePath();
      const q = g.createLinearGradient(0, CY - Hh * .3, 0, CY); q.addColorStop(0, top); q.addColorStop(1, bot); g.fillStyle = q; g.fill();
    };
    ridge(2600, (x) => 30 + 26 * Math.sin(x * .0021 + 1) + 14 * Math.sin(x * .0067 + 2) + 90 * smooth(c01((-x - 400) / 1600)), 'rgba(196,186,166,.9)', 'rgba(224,212,186,1)', 10);
    const hill = (x) => { const u = -x - 30; return u < 0 ? 0 : 58 * smooth(c01(u / 170)) * (.78 + .14 * Math.sin(x * .031 + 1.1) + .08 * Math.sin(x * .093)) + 6 * Math.sin(x * .2) * smooth(c01(u / 60)); };
    ridge(330, hill, '#b99b74', '#d8c3a0', 4);
    // the hill's gullies and strata, lit from above
    g.save(); g.beginPath(); g.moveTo(-4, CY + 2);
    for (let X = -4; X <= W + 4; X += 4) { const x = EX + (X - CX) * (330 - EZ) / F; g.lineTo(X, CY - (hill(x) - EY) * F / (330 - EZ)); }
    g.lineTo(W + 4, CY + 2); g.closePath(); g.clip();
    for (let i = 0; i < 46; i++) {
      const x = -40 - i * 4.4 - Math.sin(i * 7.1) * 1.5, hx = hill(x); if (hx < 4 || !pj(x, hx, 330)) continue;
      const X = PX, Y = PY; pj(x - 1.5, hx * .25, 326);
      g.strokeStyle = `rgba(112,82,56,${.16 + (i % 3) * .05})`; g.lineWidth = 1 + (i % 4) * .6; g.beginPath(); g.moveTo(X, Y + 3); g.quadraticCurveTo(X + (PX - X) * .4 + 4, (Y + PY) / 2, PX, PY); g.stroke();
    }
    for (let i = 1; i < 5; i++) { // strata
      g.strokeStyle = 'rgba(246,232,204,.22)'; g.lineWidth = 1.2; g.beginPath();
      for (let X = -4; X <= W + 6; X += 6) { const x = EX + (X - CX) * (330 - EZ) / F, hy = hill(x) * (1 - i * .19) + Math.sin(x * .05 + i) * 1.5; if (hill(x) < 3) { g.moveTo(X, CY); continue; } g.lineTo(X, CY - (hy - EY) * F / (330 - EZ)); }
      g.stroke();
    }
    g.restore();
    // ----- the plain: haze at the horizon, sand toward us, a fine grain -----
    let q = g.createLinearGradient(0, CY, 0, Hh);
    q.addColorStop(0, '#e6d5b2'); q.addColorStop(.12, '#d9bf93'); q.addColorStop(.5, '#c6a271'); q.addColorStop(1, '#a8804f');
    g.fillStyle = q; g.fillRect(0, CY, W, Hh - CY);
    st.pat = st.pat || g.createPattern(grainTile(), 'repeat');
    g.save(); g.globalCompositeOperation = 'overlay'; g.globalAlpha = .1; g.fillStyle = st.pat; g.fillRect(0, CY, W, Hh - CY); g.restore();
    // wind-laid streaks and stones
    for (const [mx, mz, a, b] of MARKS) {
      if (!pj(mx, 0, mz) || PX < -20 || PX > W + 20) continue;
      const s = PS;
      if (b < .55) { const l = Math.min(60, s * (.6 + a * 1.4)); g.strokeStyle = `rgba(${b < .3 ? '120,88,56' : '246,230,198'},${(.22 * c01((mz - EZ) / 12)).toFixed(3)})`; g.lineWidth = Math.min(2.5, Math.max(.6, s * .04)); g.beginPath(); g.moveTo(PX - l, PY); g.quadraticCurveTo(PX, PY - Math.min(3, s * .03), PX + l, PY + Math.min(2, s * .02)); g.stroke(); }
      else if (s > 2) { g.fillStyle = 'rgba(92,66,42,.5)'; g.beginPath(); g.ellipse(PX, PY, s * (.12 + a * .2), s * (.04 + a * .05), 0, 0, TAU); g.fill(); g.fillStyle = 'rgba(248,236,210,.35)'; g.beginPath(); g.ellipse(PX - s * .02, PY - s * .03, s * (.08 + a * .12), s * .025, 0, 0, TAU); g.fill(); }
    }
    // ----- what stands on the plain, far to near -----
    const L2 = []; // [z, draw]
    // low desert shrubs, each a few grey-green lobes on its own shadow
    SHRUBS.forEach(([x, z, k, v]) => L2.push([z, () => {
      if (!pj(x, 0, z) || PX < -60 || PX > W + 60) return; const s = PS * k;
      if (s < 1.5) return;
      g.fillStyle = 'rgba(92,62,36,.3)'; g.beginPath(); g.ellipse(PX + s * .2, PY, s * .7, s * .12, 0, 0, TAU); g.fill();
      g.strokeStyle = '#5a4a32'; g.lineWidth = Math.max(.6, s * .025);
      for (let i = 0; i < 9; i++) { const a = (i / 8 - .5) * 2.2 + Math.sin(v * 40 + i) * .2, l = s * (.35 + .25 * Math.cos(i * 1.7 + v * 9)); g.beginPath(); g.moveTo(PX, PY); g.quadraticCurveTo(PX + Math.sin(a) * l * .3, PY - l * .5, PX + Math.sin(a) * l, PY - Math.cos(a) * l * .9); g.stroke(); }
      for (let i = 0; i < 4; i++) { const a = i / 3 - .5; g.fillStyle = i % 2 ? 'rgba(122,114,82,.9)' : 'rgba(104,96,66,.9)'; g.beginPath(); g.ellipse(PX + a * s * .55, PY - s * (.3 + .1 * Math.cos(a * 2.6 + v)), s * (.16 + v * .06), s * .1, a * .5, 0, TAU); g.fill(); }
    }]));
    const shadow = (x, z, r) => { if (!pj(x, 0, z)) return; g.fillStyle = 'rgba(70,46,26,.28)'; g.beginPath(); g.ellipse(PX + PS * .15, PY + PS * .02, r * PS, Math.max(1, r * PS * Math.min(.5, EY / (z - EZ)) * 1.4), 0, 0, TAU); g.fill(); };
    // his tents, pitched at the foot of the hill (2:77)
    TENTS.forEach(([x, z, k]) => L2.push([z, () => {
      if (!pj(x, 0, z)) return; const s = PS * k, X = PX, Y = PY;
      shadow(x, z, 3.2 * k);
      g.fillStyle = '#5e432c'; g.beginPath(); g.moveTo(X - 3.4 * s, Y); g.lineTo(X - 3.0 * s, Y - 1.3 * s); g.quadraticCurveTo(X - 1.6 * s, Y - 2.1 * s, X, Y - 2.4 * s); g.quadraticCurveTo(X + 1.6 * s, Y - 2.1 * s, X + 3.0 * s, Y - 1.3 * s); g.lineTo(X + 3.4 * s, Y); g.closePath(); g.fill();
      g.fillStyle = 'rgba(236,214,176,.32)'; g.beginPath(); g.moveTo(X - 3.0 * s, Y - 1.3 * s); g.quadraticCurveTo(X - 1.6 * s, Y - 2.1 * s, X, Y - 2.4 * s); g.quadraticCurveTo(X + 1.6 * s, Y - 2.1 * s, X + 3.0 * s, Y - 1.3 * s); g.lineTo(X + 2.2 * s, Y - 1.2 * s); g.quadraticCurveTo(X, Y - 1.9 * s, X - 2.2 * s, Y - 1.2 * s); g.closePath(); g.fill();
      g.fillStyle = '#2a1c12'; g.fillRect(X - .45 * s, Y - 1.3 * s, .9 * s, 1.3 * s);
      g.strokeStyle = 'rgba(60,40,24,.6)'; g.lineWidth = Math.max(.6, s * .04); g.beginPath(); g.moveTo(X - 3.4 * s, Y); g.lineTo(X - 4.6 * s, Y + .1 * s); g.moveTo(X + 3.4 * s, Y); g.lineTo(X + 4.6 * s, Y + .1 * s); g.stroke();
    }]));
    // kneeling water-camels, the waterskins at their sides («أنخ الراوية», 2:78)
    CAMELS.forEach(([x, z, dir]) => L2.push([z, () => {
      if (!pj(x, 0, z)) return; const s = PS * 1.9, X = PX, Y = PY;
      shadow(x, z, 1.4);
      g.save(); g.translate(X, Y); g.scale(s * dir, s); g.fillStyle = '#8a6a4a';
      g.beginPath(); H.blob(g, [[-.62, 0], [-.6, -.36], [-.3, -.62], [0, -.66], [.25, -.5], [.42, -.5], [.6, -.72], [.74, -.82], [.84, -.78], [.78, -.7], [.62, -.4], [.5, -.12], [.55, 0]]); g.fill();
      g.fillStyle = '#4e3a28'; g.beginPath(); g.ellipse(-.12, -.34, .2, .15, 0, 0, TAU); g.ellipse(.14, -.33, .18, .14, 0, 0, TAU); g.fill();
      g.restore();
    }]));
    // the waterskins they drew at Sharaf (2:76), set down where the young men fill the bowls
    SKINS.forEach(([x, z], i) => L2.push([z, () => {
      if (!pj(x, 0, z)) return; const s = PS, d2 = i % 2 ? 1 : -1;
      g.save(); g.translate(PX, PY); g.scale(s * d2, s);
      g.fillStyle = 'rgba(70,46,26,.3)'; g.beginPath(); g.ellipse(.05, 0, .5, .06, 0, 0, TAU); g.fill();
      g.fillStyle = '#56392a'; g.beginPath(); H.blob(g, [[-.44, -.02], [-.48, -.2], [-.3, -.36], [0, -.4], [.24, -.32], [.36, -.22], [.5, -.3], [.56, -.24], [.46, -.12], [.34, -.02]]); g.fill();
      g.fillStyle = '#3a2418'; g.fillRect(.4, -.3, .05, .1);
      g.fillStyle = 'rgba(255,238,206,.4)'; g.beginPath(); g.ellipse(-.06, -.3, .22, .045, -.05, 0, TAU); g.fill();
      g.restore();
    }]));
    // a few rocks near the camera
    ROCKS.forEach(([x, z, k]) => L2.push([z, () => {
      if (!pj(x, 0, z) || PX < -200 || PX > W + 200) return; const s = PS * k;
      g.fillStyle = 'rgba(80,54,30,.3)'; g.beginPath(); g.ellipse(PX + s * .3, PY + s * .02, s * .9, s * .12, 0, 0, TAU); g.fill();
      g.fillStyle = '#8e6c4a'; g.beginPath(); H.blob(g, [[-.6 * s + PX, PY], [-.55 * s + PX, PY - .3 * s], [-.2 * s + PX, PY - .48 * s], [.25 * s + PX, PY - .42 * s], [.6 * s + PX, PY - .18 * s], [.64 * s + PX, PY]]); g.fill();
      g.fillStyle = 'rgba(250,234,204,.45)'; g.beginPath(); H.blob(g, [[-.5 * s + PX, PY - .3 * s], [-.2 * s + PX, PY - .47 * s], [.25 * s + PX, PY - .41 * s], [.1 * s + PX, PY - .32 * s], [-.25 * s + PX, PY - .3 * s]]); g.fill();
    }]));
    // his companions, turbaned, swords at their sides («معتمّون متقلّدو أسيافهم», 2:78)
    COMP.forEach((c) => L2.push([c.z, () => { if (!pj(c.x, 0, c.z)) return; shadow(c.x, c.z, .45); man(g, PX, PY, PS * 1.75 * c.hs, 1, { sword: 1 }, css(CLOAKS[c.c][1]), RIM); }]));
    // al-Husayn, standing before his tents; he turns to his young men: «اسقوا القوم» (2:78)
    const raise = smooth(seg(p, .27, .32)) * (1 - smooth(seg(p, .42, .48)));
    L2.push([15.5, () => {
      if (!pj(-7, 0, 15.5) || !window.Holy) return; shadow(-7, 15.5, .5);
      Holy.draw(g, { who: 'husayn', pose: 'stand', x: PX, y: PY, h: PS * 1.8, t, amb: .95, glow: 0, arms: raise > .02 ? [[mix(.12, .34, raise), mix(-.42, -.66, raise)]] : undefined });
    }]);
    // the thousand: ride in, halt, are watered
    const ride = (m) => { const a = ease.io(seg(p, m.d, m.d + .1)); return [mix(m.sx, m.x, a), mix(m.sz, m.z, a), a]; };
    for (const m of MASS) {
      const [x, z, a] = ride(m), moving = a > 0 && a < 1, trav = a * Math.hypot(m.sx - m.x, m.sz - m.z);
      let neck = a < 1 ? .1 : .5, served = null;
      if (m.boy !== undefined) { // a young man's turn at this horse: three, four or five draughts
        const t0 = .36 + m.slot * .18, u = seg(p, t0 + .04, t0 + .18);
        if (p >= t0 + .18) neck = .05; else if (u > 0) neck = .62 + .26 * gulp(u, m.n);
      } else if (a >= 1) {
        const u = seg(p, m.pw - .02, m.pw + .02);
        if (u >= 1) neck = .06; else if (u > 0) { neck = .62 + .26 * gulp(u, m.n); if (m.sv) served = 2; }
      }
      L2.push([z, () => {
        if (!pj(x, 0, z) || PX < -PS * 3 || PX > W + PS * 3) return;
        const h = PS * 1.5;
        if (h < 1.2) { g.fillStyle = 'rgba(120,96,70,.5)'; g.fillRect(PX - 1, PY - 2, 2, 2); return; }
        const k = z - EZ;
        if (k < 38) {
          shadow(x, z, .9);
          const o = { neck, gait: moving ? 1 : 0, ph: m.ph + trav / 1.1, rest: m.rest && !moving, spear: m.spear, flag: m.flag, flagCol: '#7d2a22', fph: m.ph, shield: m.shield, swish: Math.sin(t * .7 + m.ph) * .5 };
          H.draw(g, PX, PY, h, -1, o, tone(...FAM[m.fam], c01((k - 14) / 120)), t);
        } else {
          const lv = k < 70 ? 0 : k < 120 ? 1 : k < 190 ? 2 : 3;
          const pose = moving ? 6 + (((m.ph + trav / 1.1) / Math.PI) & 1) : (m.flag ? 4 : m.spear === 3 ? 2 : 0) + (neck < .3 ? 1 : 0);
          H.stamp(g, st.spr[lv][m.fam][pose], PX, PY, h);
        }
        if (served === 2 && pj(x - 1.95, 0, z - .45)) man(g, PX, PY, PS * 1.72, 1, { pose: 2, bowl: 1 }, css(mixc(CLOAKS[1][1], HZ, c01((k - 14) / 160))), k < 60 ? RIM : null);
        if (moving && (m.f + m.r) % 5 === 0) { const s = PS * 6; g.globalAlpha = .5 * Math.sin(a * Math.PI); g.drawImage(st.puff, PX + s * .2, PY - s * .55, s * 1.2, s * .7); g.globalAlpha = 1; }
      }]);
    }
    // al-Hurr at the head of his horsemen
    L2.push([HURR.z, () => { const a = ease.io(seg(p, .0, .12)); if (!pj(mix(HURR.x + 80, HURR.x, a), 0, mix(HURR.z + 200, HURR.z, a))) return; if (PS * 1.5 > 1.5) H.draw(g, PX, PY, PS * 1.5, -1, { neck: .1, gait: a > 0 && a < 1 ? 1 : 0, ph: a * 140 / 1.1, spear: 1, shield: 1 }, tone(...FAM[0], c01((mix(HURR.z + 200, HURR.z, a) - EZ - 14) / 120)), t); }]);
    // the young men at the front rank: from the waterskins to their first horse, then from horse to horse
    for (let j = 0; j < 8; j++) {
      const q3 = MASS.filter((m) => m.boy === j).sort((a, b) => a.slot - b.slot);
      const at = (m) => [m.x - 1.95, m.z - .45];
      const home = [-3.6 + (j % 3) * .9, 13.6 + j * .35];
      let pos = home, pose = 0, bowl = 0, wph = 0;
      if (p > .3) {
        const k0 = seg(p, .3 + j * .004, .36); pos = [mix(home[0], at(q3[0])[0], ease.io(k0)), mix(home[1], at(q3[0])[1], ease.io(k0))]; bowl = 1; pose = k0 < 1 ? 1 : 2; wph = k0 * 18;
        for (let s = 1; s < 3; s++) { const t0 = .36 + s * .18; if (p > t0) { const k = seg(p, t0, t0 + .04); pos = [mix(at(q3[s - 1])[0], at(q3[s])[0], ease.io(k)), mix(at(q3[s - 1])[1], at(q3[s])[1], ease.io(k))]; pose = k < 1 ? 1 : 2; wph = k * 6; } }
        if (p > .9) pose = 0;
      }
      const [x, z] = pos;
      L2.push([z, () => { if (!pj(x, 0, z)) return; shadow(x, z, .4); man(g, PX, PY, PS * 1.72, 1, { pose, ph: wph * Math.PI, bowl }, css(CLOAKS[j % 2 ? 1 : 3][1]), RIM); }]);
    }
    // the heat: a shimmering band over the far mass, and dust on the horizon before they come
    const heat = (z, a) => L2.push([z, () => {
      if (!pj(0, 0, z)) return; const y = PY, hb = Math.max(8, 3 * PS);
      const q2 = g.createLinearGradient(0, CY - hb * .4, 0, y + hb * .3); q2.addColorStop(0, 'rgba(240,228,204,0)'); q2.addColorStop(.6, `rgba(240,228,204,${a})`); q2.addColorStop(1, 'rgba(240,228,204,0)');
      g.fillStyle = q2; g.fillRect(0, CY - hb * .4, W, y - CY + hb * .7);
      g.strokeStyle = `rgba(250,244,228,${a * .8})`; g.lineWidth = 1;
      for (let i = 0; i < 4; i++) { const yy = mix(CY, y, i / 4); g.beginPath(); for (let X = 0; X <= W; X += 12) g.lineTo(X, yy + Math.sin(X * .045 + t * 2.6 + i * 1.7) * 1.2); g.stroke(); }
    }]);
    heat(EZ + 230, .55); heat(EZ + 130, .25);
    const dust = (1 - smooth(seg(p, .14, .32)));
    if (dust > 0) L2.push([400, () => { if (!pj(90, 0, 330)) return; const s = Hh * .45; g.globalAlpha = dust; g.drawImage(st.puff, PX - s * 1.6, CY - s * .5, s * 3.2, s * .75); g.drawImage(st.puff, PX - s * .6, CY - s * .3, s * 1.6, s * .45); g.globalAlpha = 1; }]);
    L2.sort((a, b) => b[0] - a[0]).forEach(([, f]) => f());
    // the label over the mass
    const la = smooth(seg(p, .16, .22));
    if (la > 0 && pj(frontX(EZ + 120) + 18, 13, EZ + 120)) {
      g.globalAlpha = la; g.direction = enDir(); g.textAlign = 'center'; g.textBaseline = 'alphabetic';
      g.font = `600 ${Math.round(Math.max(13, Math.min(20, W * .014)))}px ${FONT.ui}`; g.fillStyle = 'rgba(58,34,20,.9)';
      if (window.EN?.on) { const s = enTr('زهاء ألف فارس'); g.textAlign = 'right'; g.fillText(s, Math.max(g.measureText(s).width + 8, PX + 6), PY); } else g.fillText('زهاء ألف فارس', PX, PY); // English is wider: it ends at the leader line, clear of the caption to its right g.strokeStyle = 'rgba(58,34,20,.5)'; g.lineWidth = 1; g.beginPath(); g.moveTo(PX, PY + 6); g.lineTo(PX, PY + 6 + Hh * .025); g.stroke();
      g.globalAlpha = 1;
    }
    // a soft vignette and the glare
    q = g.createRadialGradient(W * .5, Hh * .45, Math.min(W, Hh) * .4, W * .5, Hh * .5, Math.hypot(W, Hh) * .6);
    q.addColorStop(0, 'rgba(80,50,26,0)'); q.addColorStop(1, 'rgba(80,50,26,.28)'); g.fillStyle = q; g.fillRect(0, 0, W, Hh);
  },
};
})();
