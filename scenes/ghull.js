// الغلّ: the road from Kufa to Damascus (al-Irshad 2:119, «عن الكلبي والمدائني»). Ibn Ziyad had the women and children
// made ready, «وأمر بعليّ بن الحسين فغُلّ بغلٍّ إلى عنقه», and sent them on; «ولم يكن عليّ بن الحسين عليه السلام يكلّم
// أحداً من القوم في الطريق كلمةً حتّى بلغوا». Owner's decision (2026-11-06): the collar and the chain ARE drawn on him,
// over the veil, placed from the head Holy.draw returns; no injury, no face, nothing of the martyrs (no head on a spear,
// no banner). A pinhole camera in metres rides beside the caravan, low (x along the road, the caravan going -x = west =
// screen left; y up; z away = north). The caravan keeps pace with the camera, so the land slides by under it: basalt
// stones, dry tufts, swells and ridges of the cold northern steppe, far mountains. He rides in the foreground ('sajjad',
// sit, on a camel's saddle frame); the women and children ride ahead and behind (veiled silhouettes, no disc); faceless
// horsemen ride on both sides, all facing along the road: nobody turns. The night wanes into the violet of السَّحَر, then
// dawn from the east (behind them, right), and the east wall of Damascus, its towers and a gate, rises ahead on the left
// under Qasiyun. Everything follows from p; t only twinkles the stars, flickers the lamps, stirs the cloth and the chain.
//   -.05–.05 wide: the caravan small under the stars        .05–.3 the camera closes on him (the collar, caption at .12)
//   .3–.62   close beside him, the road passes; caption 2 from .41 (stays)       .55–.75 the night wanes; lamps ahead
//   .62–.95  the camera eases back and up; dawn; Damascus emerges .7–.86, «دمشق» .8–.88; they slow toward the gate
// Invented: the camels (9: his and 8 of the women's) and their saddle frames, the women's and children's places on them
// (2 children), the horsemen (7) and their spears, the chain's length and its end at the saddle's front post, the basalt stones, tufts,
// ridges and far mountains, the stars and clouds, the arrival at dawn, the wall's line, towers, battlements, gate and
// its two lamps, the tall towers inside, the orchards before the wall, Qasiyun's shape. Canvas text: «دمشق» only.
(() => {
const css = (c, a = 1) => `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},${a})`;
const lerpA = (a, b, k) => a.map((v, i) => v + (b[i] - v) * k);
const mk = (w, h) => { const c = document.createElement('canvas'); c.width = Math.max(1, w); c.height = Math.max(1, h); return c; };
const sstep = (a, b, x) => smooth(seg(x, a, b));
const nz = (x, A) => { let v = 0; for (const [s, w, ph] of A) v += Math.sin(x / s + ph) * w; return v; };

// ---------- the time of day, keyed on p: night, late night, السَّحَر, first light, dawn ----------
const TP = [-.05, .5, .68, .82, .96];
const TOD = {
  top: [[5, 7, 14], [6, 8, 16], [16, 14, 32], [38, 38, 68], [58, 62, 98]],
  mid: [[10, 14, 28], [12, 15, 30], [36, 30, 62], [92, 76, 112], [132, 116, 148]],
  low: [[22, 28, 46], [24, 28, 48], [62, 50, 86], [132, 108, 136], [178, 156, 172]],
  east: [[24, 30, 50], [28, 30, 54], [96, 66, 104], [222, 146, 122], [248, 194, 152]],
  far: [[28, 33, 50], [28, 33, 50], [40, 36, 56], [92, 78, 94], [128, 108, 112]],
  near: [[13, 14, 21], [13, 14, 21], [17, 15, 24], [24, 20, 26], [38, 30, 32]],
  haze: [[54, 66, 96], [54, 66, 96], [96, 84, 130], [204, 150, 140], [226, 186, 164]],
  warm: [[0], [0], [.12], [.5], [.8]],
  amb: [[.26], [.26], [.32], [.46], [.6]],
  star: [[1], [1], [.55], [.12], [0]],
};
function tod(p) {
  let i = 0; while (i < TP.length - 2 && p > TP[i + 1]) i++;
  const k = smooth(seg(p, TP[i], TP[i + 1])), o = {};
  for (const n in TOD) { const v = lerpA(TOD[n][i], TOD[n][i + 1], k); o[n] = v.length === 1 ? v[0] : v; }
  return o;
}

// ---------- the camera: per layout, keyed on p (ez dolly, hx his screen x as a fraction of W, hc the eye height) ----------
const CAM = {
  d: { f: (W, H) => 1.8 * H, y0: [[-.05, .4], [.05, .4], [.3, .5], [.66, .5], [.95, .37]], ez: [[-.05, -21], [.05, -21], [.3, -3.5], [.62, -2.8], [.95, -10]], hx: [[-.05, .56], [.05, .56], [.3, .36], [.62, .37], [.95, .42]], hc: [[-.05, 6], [.05, 6], [.3, 1.6], [.66, 1.6], [.95, 4.6]] },
  m: { f: (W) => 1.2 * W, y0: [[-.05, .64], [.05, .64], [.3, .7], [.66, .7], [.95, .66]], ez: [[-.05, -10], [.05, -10], [.3, 3.3], [.62, 3.6], [.95, 1]], hx: [[-.05, .62], [.05, .62], [.3, .6], [.62, .6], [.95, .62]], hc: [[-.05, 5], [.05, 5], [.3, 2.2], [.66, 2.2], [.95, 3.8]] },
};
const track = (K, p) => { if (p <= K[0][0]) return K[0][1]; for (let i = 1; i < K.length; i++) if (p < K[i][0]) return mix(K[i - 1][1], K[i][1], ease.io(seg(p, K[i - 1][0], K[i][0]))); return K[K.length - 1][1]; };
// the distance the caravan has gone (m): an even pace, slowing to a halt near the gate
const dist = (p) => { const u = seg(p, .86, 1.02); return 40 * (Math.min(p, .86) + .05) + 40 * .16 * (u - u * u / 2); };
const ZI = 9; // his depth (m)

// ---------- the land: depth bands far to near, each a height (m) along world x ----------
const BANDS = [
  { z: 22000, mtn: 1, h: (x) => 300 + 650 * sstep(2000, -14000, x) + nz(x, [[1900, 160, 1], [700, 70, 2], [260, 25, 4]]) },
  { z: 7000, mtn: 1, h: (x) => 40 + 420 * Math.exp(-(((x + 2300) / 1900) ** 2)) + nz(x, [[500, 40, 3], [170, 14, 1]]) }, // Qasiyun over the city
  { z: 2400, h: (x) => (14 + nz(x, [[310, 14, 0], [120, 7, 2], [45, 3, 5]])) * (1 - .6 * sstep(-300, -1100, x)) },
  { z: 800, h: (x) => (5 + nz(x, [[140, 4, 1], [55, 2.2, 3], [21, 1, 2]])) * (1 - .7 * sstep(-120, -380, x)) },
  { z: 240, h: (x) => Math.max(0, 1.2 + nz(x, [[46, 1.6, 2], [17, .8, 4], [7, .35, 1]])) * (1 - .8 * sstep(-40, -120, x)) },
  { z: 72, h: (x) => Math.max(0, .45 + nz(x, [[19, .5, 1], [7, .22, 3], [2.6, .08, 5]])) * (1 - .7 * sstep(-50, -80, x)) },
];
// basalt stones and dry tufts, scattered in a strip of the plain that repeats every PER metres along x
const PER = 90, PER2 = 260, RS = rng(6119);
const STONES = Array.from({ length: 340 }, () => { const z = .8 + RS() ** 1.5 * 68; return { x: RS() * PER, z, s: .12 + RS() ** 3 * .8, hk: .45 + RS() * .3, v: (RS() * 8) | 0, tuft: RS() < .26 }; });
const NEAR = Array.from({ length: 90 }, () => ({ x: RS() * 24, z: .8 + RS() * 9, s: .08 + RS() ** 3 * .45, hk: .45 + RS() * .3, v: (RS() * 8) | 0, tuft: RS() < .3 }));
const PATCH = Array.from({ length: 70 }, () => ({ x: RS() * PER, z: 1.5 + RS() ** 1.3 * 60, w: 2 + RS() * 7, l: RS() < .5 ? 1 : -1 }));
const FAR = Array.from({ length: 240 }, () => ({ x: RS() * PER2, z: 80 + RS() * 150, s: .3 + RS() ** 2 * 1.4, hk: .4 + RS() * .3, v: (RS() * 8) | 0 }));
const SHAPES = typeof Path2D === 'function' ? Array.from({ length: 8 }, (_, i) => {
  const r = rng(91 + i), P = new Path2D(), pts = [];
  for (let k = 0; k <= 6; k++) { const a = Math.PI + k / 6 * Math.PI; pts.push([Math.cos(a) * (.75 + r() * .25), Math.min(0, Math.sin(a)) * (.6 + r() * .4) - .02]); }
  pts.push([.9, .04], [-.9, .04]);
  const n = pts.length; let a = pts[n - 1], b = pts[0]; P.moveTo((a[0] + b[0]) / 2, (a[1] + b[1]) / 2);
  for (let k = 0; k < n; k++) { a = pts[k]; b = pts[(k + 1) % n]; P.quadraticCurveTo(a[0], a[1], (a[0] + b[0]) / 2, (a[1] + b[1]) / 2); }
  return P;
}) : [];
// the caravan, relative to him: [dx m, z m, kind, gait offset]; kind 0 his camel, 1 a woman, 2 a woman with a child,
// 3 a horseman (spear upright), 4 a horseman (spear on the shoulder). All face west, along the road.
const TRAIN = [
  [0, ZI, 0, 0],
  [-5.8, 18, 1, 1.3], [3, 20, 2, 2.6], [-13.2, 34, 1, .7], [-17.5, 55, 2, 3.1], [-22, 80, 1, 1.9], [-34, 115, 1, .4], [8, 30, 1, 2.2], [13, 46, 1, .9],
  [-10.5, 26, 4, .5], [-9.5, 40, 3, 1.7], [-26, 70, 4, 2.4], [-40, 100, 3, 1.1], [5.5, 36, 3, 3], [11, 64, 4, .2], [-2, 150, 3, 2.9],
];
// the stars (fixed seeds) and the clouds: [x, y as a fraction of the horizon height, width, thickness as a fraction of H]
const RT = rng(6161), TWINK = Array.from({ length: 46 }, () => ({ x: RT(), y: RT() ** 1.3 * .85, s: 1 + RT() * 1.1, ph: RT() * TAU }));
const CLOUDS = [[.06, .62, .34, .016], [.3, .5, .22, .011], [.55, .7, .4, .019], [.8, .56, .3, .013], [.2, .78, .3, .014], [.68, .82, .36, .017]];
// the city: the east wall runs from A (near) to B (far), the gate near A; towers inside; orchards before the wall
const WA = [-150, 330], WB = [-340, 1900], GATE = .04;
const TOWERS = [[-300, 700, 26, 10], [-322, 860, 24, 9], [-280, 1100, 22, 12], [-345, 1400, 25, 10]];
const RC = rng(6177), TREES = Array.from({ length: 34 }, () => { const z = 250 + RC() * 800; return { x: mix(-140, -104, RC()) - (z - 250) * .1 - (RC() < .3 ? 55 : 0), z, h: 7 + RC() * 7, pop: RC() < .3, v: (RC() * 8) | 0 }; });

function starCanvas(W, y0, d) {
  const c = mk(Math.ceil(W * d), Math.ceil(y0 * d)), q = c.getContext('2d'), r = rng(611); q.scale(d, d);
  for (let i = 0; i < 150; i++) { // the Milky Way: a soft band from low left to high right
    const u = r(), x = W * (u * 1.2 - .1), y = y0 * (.98 - u * .9) + (r() - .5) * y0 * .2, rr = Math.max(W, y0) * (.02 + r() * .05);
    const gr = q.createRadialGradient(x, y, 0, x, y, rr); gr.addColorStop(0, `rgba(150,160,205,${(.025 + r() * .03).toFixed(3)})`); gr.addColorStop(1, 'rgba(150,160,205,0)');
    q.fillStyle = gr; q.fillRect(x - rr, y - rr, rr * 2, rr * 2);
  }
  for (let i = 0; i < 560; i++) {
    let x, y; if (r() < .45) { const u = r(); x = W * (u * 1.2 - .1); y = y0 * (.98 - u * .9) + (r() + r() - 1) * y0 * .09; } else { x = r() * W; y = r() ** 1.25 * y0; }
    const s = .4 + r() ** 3 * 1.3; q.fillStyle = `rgba(226,230,246,${(.2 + r() * .6).toFixed(3)})`; q.fillRect(x, y, s, s);
  }
  q.globalCompositeOperation = 'destination-out'; // they thin out into the haze at the horizon
  const gr = q.createLinearGradient(0, y0 * .55, 0, y0); gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(0,0,0,.9)'); q.fillStyle = gr; q.fillRect(0, 0, W, y0);
  return c;
}

// ---------- a camel: side view, faces +x (dir flips), ground y = 0, units of s px (the shoulder stands 1 ≈ 1.95 m) ----------
// C: body [top, bottom], far (the far legs), rim + rx/ry (a rim of light under the fill), pad, wood; the saddle frame (a
// pad over the hump, two wooden posts) is drawn when C.pad is set. Returns the seat and the front post's top, in px.
const CBODY = [[-.62, -.98], [-.6, -1.1], [-.52, -1.16], [-.36, -1.2], [-.24, -1.36], [-.08, -1.5], [.06, -1.5], [.18, -1.36], [.28, -1.2], [.42, -1.13], [.53, -1.07], [.56, -.96], [.46, -.85], [.3, -.83], [.12, -.8], [-.1, -.8], [-.32, -.82], [-.5, -.84], [-.6, -.88]];
const CHEAD = [[.84, -1.52], [.86, -1.61], [.96, -1.65], [1.1, -1.6], [1.17, -1.52], [1.16, -1.46], [1.04, -1.44], [.92, -1.44]];
function camel(g, x, y, s, dir, ph, gait, C) {
  const { blob, limb } = S.husam.H, far = new Path2D(), body = new Path2D(), near = new Path2D(), bob = Math.sin(ph * 2) * .012 * gait;
  const leg = (P, hx, a, fore, w) => {
    const sn = Math.sin(ph + a) * gait, up = Math.max(0, Math.cos(ph + a)) * gait, fx = hx + sn * .2, kx = hx + sn * .09 + (fore ? -up * .07 : up * .06);
    limb(P, [[hx, -.9 + bob], [hx + (kx - hx) * .5 + (fore ? .01 : -.03), -.7 + bob * .5], [kx, -.48 + up * .04], [fx, -.06 - up * .07], [fx + .05, -up * .07]], w);
  };
  // the pace: the two legs of one side move together
  leg(far, .3, Math.PI, 1, [.085, .055, .036, .026, .032]); leg(far, -.37, Math.PI, 0, [.13, .07, .038, .026, .032]);
  blob(body, CBODY.map(([u, v]) => [u, v + bob]));
  limb(body, [[.34, -1.1 + bob], [.54, -1.04 + bob], [.69, -1.1 + bob], [.8, -1.28 + bob], [.86, -1.48 + bob]], [.17, .115, .08, .065, .056]); // the neck
  blob(body, CHEAD.map(([u, v]) => [u, v + bob])); // the head: no face
  blob(body, [[.86, -1.6 + bob], [.85, -1.7 + bob], [.9, -1.64 + bob]]); // an ear
  limb(body, [[-.58, -1.02 + bob], [-.64, -.88 + bob], [-.62, -.7 + bob]], [.028, .02, .014]); // the tail
  leg(near, .32, 0, 1, [.09, .058, .038, .028, .034]); leg(near, -.34, 0, 0, [.14, .075, .04, .028, .034]);
  let pad = null, wood = null;
  if (C.pad) {
    pad = new Path2D(); blob(pad, [[-.34, -1.42], [-.2, -1.54], [0, -1.58], [.2, -1.54], [.34, -1.42], [.3, -1.26], [0, -1.3], [-.3, -1.26]].map(([u, v]) => [u, v + bob]));
    wood = new Path2D();
    limb(wood, [[.34, -1.4 + bob], [.35, -1.6 + bob], [.31, -1.76 + bob]], [.025, .022, .02]); limb(wood, [[-.34, -1.4 + bob], [-.35, -1.58 + bob], [-.31, -1.72 + bob]], [.025, .022, .02]);
    limb(wood, [[-.34, -1.56 + bob], [.34, -1.58 + bob]], [.012, .012]);
  }
  g.save(); g.translate(x, y); g.scale(s * dir, s);
  if (C.rim) { g.save(); g.translate((C.rx || 0) * dir, C.ry ?? -.02); g.fillStyle = C.rim; [far, body, near, pad, wood].forEach((P) => P && g.fill(P)); g.restore(); }
  g.fillStyle = C.far; g.fill(far);
  const q = g.createLinearGradient(0, -1.6, 0, 0); q.addColorStop(0, C.body[0]); q.addColorStop(1, C.body[1]);
  g.fillStyle = q; g.fill(body); g.fill(near);
  if (C.sky) {
    g.save(); g.clip(body);
    let m = g.createLinearGradient(0, -1.55 + bob, 0, -1.05 + bob); m.addColorStop(0, C.sky); m.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = m; g.fillRect(-.7, -1.7, 1.24, .7);
    m = g.createLinearGradient(0, -1.0 + bob, 0, -.78 + bob); m.addColorStop(0, 'rgba(0,0,0,0)'); m.addColorStop(1, 'rgba(0,0,0,.32)'); g.fillStyle = m; g.fillRect(-.7, -1.05, 1.95, .35);
    g.strokeStyle = 'rgba(0,0,0,.26)'; g.lineWidth = .022; g.beginPath(); // the shoulder and the thigh
    g.moveTo(.4, -1.16 + bob); g.quadraticCurveTo(.46, -.98 + bob, .34, -.82 + bob); g.moveTo(-.3, -1.2 + bob); g.quadraticCurveTo(-.5, -1.04 + bob, -.4, -.84 + bob); g.stroke();
    if (C.east) { m = g.createRadialGradient(.62 * dir, -1.1, 0, .62 * dir, -1.1, 1.1); m.addColorStop(0, C.east); m.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = m; g.fillRect(-.7, -1.8, 1.95, 1.1); }
    g.restore();
  }
  if (pad) {
    g.fillStyle = C.pad; g.fill(pad);
    g.strokeStyle = 'rgba(0,0,0,.3)'; g.lineWidth = .014; g.beginPath(); g.moveTo(-.3, -1.3 + bob); g.quadraticCurveTo(0, -1.34 + bob, .3, -1.3 + bob); g.stroke();
    g.fillStyle = C.wood; g.fill(wood);
  }
  g.restore();
  return { seat: [x, y + (-1.6 + bob) * s], post: [x + .31 * s * dir, y + (-1.76 + bob) * s] };
}
// a woman of the household seated on the saddle: a faceless veiled silhouette, no disc; h px = standing height
const VS = [[-.3, .02], [-.29, -.07], [-.23, -.17], [-.18, -.3], [-.16, -.4], [-.12, -.45], [-.1, -.5], [-.095, -.56], [-.07, -.61], [-.03, -.635], [.03, -.635], [.07, -.61], [.095, -.56], [.1, -.5], [.12, -.45], [.16, -.4], [.18, -.3], [.23, -.17], [.29, -.07], [.3, .02]];
function veiledSit(g, x, y, h, col, rim, rx, ry) {
  const { blob } = S.husam.H;
  g.save(); g.translate(x, y); g.scale(h, h);
  if (rim) { g.fillStyle = rim; g.beginPath(); blob(g, VS.map(([a, b]) => [a + rx, b + ry])); g.fill(); }
  g.fillStyle = col; g.beginPath(); blob(g, VS); g.fill();
  g.restore();
}
// the collar: an iron band round the neck over the veil, its front half, a staple at the front; returns where the chain hangs
function collar(g, hd, L) {
  const { x, y, r } = hd, cy = y + r * 1.18, w = r * 1.3, th = r * .36, sag = r * .2;
  const iron = lerpA([38, 42, 50], [70, 60, 58], L.warm), hi = lerpA([150, 166, 200], [246, 200, 160], L.warm);
  const band = new Path2D();
  band.moveTo(x - w, cy - th * .5); band.quadraticCurveTo(x, cy - th * .5 + sag * 2, x + w, cy - th * .5);
  band.quadraticCurveTo(x + w * 1.06, cy, x + w * .95, cy + th * .5);
  band.quadraticCurveTo(x, cy + th * .5 + sag * 2, x - w * .95, cy + th * .5);
  band.quadraticCurveTo(x - w * 1.06, cy, x - w, cy - th * .5);
  g.save(); g.translate(0, th * .4); g.fillStyle = 'rgba(0,0,0,.32)'; g.fill(band); g.restore(); // its shadow on the veil
  let q = g.createLinearGradient(0, cy - th * .5, 0, cy + th * .5 + sag); q.addColorStop(0, css(lerpA(iron, hi, .25))); q.addColorStop(.45, css(iron)); q.addColorStop(1, css(lerpA(iron, [0, 0, 0], .5)));
  g.fillStyle = q; g.fill(band);
  g.lineCap = 'round';
  g.strokeStyle = css(hi, .5); g.lineWidth = Math.max(.7, th * .14); g.beginPath(); g.moveTo(x - w * .86, cy - th * .3); g.quadraticCurveTo(x, cy - th * .3 + sag * 2, x + w * .86, cy - th * .3); g.stroke();
  if (L.warm > .05) { g.strokeStyle = css([255, 214, 170], .75 * L.warm); g.lineWidth = Math.max(.8, th * .18); g.beginPath(); g.moveTo(x + w * .2, cy - th * .26 + sag * 1.1); g.quadraticCurveTo(x + w * .7, cy - th * .3 + sag * .5, x + w * .92, cy - th * .1); g.stroke(); }
  for (const sd of [-1, 1]) { const rx = x + sd * w * .58, ry = cy + sag * .7; g.fillStyle = css(lerpA(iron, [0, 0, 0], .4)); g.beginPath(); g.arc(rx, ry, th * .16, 0, TAU); g.fill(); g.fillStyle = css(hi, .6); g.beginPath(); g.arc(rx - th * .05, ry - th * .05, th * .06, 0, TAU); g.fill(); }
  const sy = cy + sag + th * .5 + r * .14, sr = r * .16; // the staple
  g.strokeStyle = css(iron); g.lineWidth = Math.max(1, r * .085); g.beginPath(); g.arc(x, sy, sr, 0, TAU); g.stroke();
  g.strokeStyle = css(hi, .55); g.lineWidth = Math.max(.6, r * .03); g.beginPath(); g.arc(x, sy, sr, Math.PI * 1.1, Math.PI * 1.75); g.stroke();
  return [x, sy + sr];
}
// the chain: from the staple down over him to the saddle's front post, hanging; links face-on and edge-on in turn
function chain(g, a, b, sagPx, r, L, sway) {
  const iron = lerpA([40, 44, 52], [74, 64, 60], L.warm), hi = lerpA([150, 166, 200], [246, 200, 160], L.warm);
  const cx = (a[0] + b[0]) / 2 + sway, cy = Math.max(a[1], b[1]) + sagPx, N = 60, pts = [];
  let len = 0;
  for (let i = 0; i <= N; i++) { const u = i / N, v = 1 - u, X = v * v * a[0] + 2 * v * u * cx + u * u * b[0], Y = v * v * a[1] + 2 * v * u * cy + u * u * b[1]; if (i) len += Math.hypot(X - pts[i - 1][0], Y - pts[i - 1][1]); pts.push([X, Y, len]); }
  g.save(); g.lineCap = 'round';
  g.strokeStyle = 'rgba(0,0,0,.3)'; g.lineWidth = r * .22; g.beginPath(); pts.forEach(([X, Y], i) => (i ? g.lineTo(X + r * .06, Y + r * .1) : g.moveTo(X + r * .06, Y + r * .1))); g.stroke(); // its shadow on the cloak
  const pitch = Math.max(2.4, r * .4), n = Math.floor(len / pitch); let j = 0;
  for (let i = 0; i < n; i++) {
    const s = (i + .5) * pitch; while (j < N - 1 && pts[j + 1][2] < s) j++;
    const p0 = pts[j], p1 = pts[j + 1], f = (s - p0[2]) / (p1[2] - p0[2] || 1);
    g.save(); g.translate(mix(p0[0], p1[0], f), mix(p0[1], p1[1], f)); g.rotate(Math.atan2(p1[1] - p0[1], p1[0] - p0[0]));
    if (i % 2 === 0) {
      g.strokeStyle = css(iron); g.lineWidth = pitch * .2; g.beginPath(); g.ellipse(0, 0, pitch * .64, pitch * .32, 0, 0, TAU); g.stroke();
      g.strokeStyle = css(hi, .55); g.lineWidth = pitch * .07; g.beginPath(); g.ellipse(0, -pitch * .02, pitch * .62, pitch * .3, 0, Math.PI * 1.08, Math.PI * 1.92); g.stroke();
    } else {
      g.fillStyle = css(iron); g.fillRect(-pitch * .62, -pitch * .1, pitch * 1.24, pitch * .2);
      g.fillStyle = css(hi, .5); g.fillRect(-pitch * .5, -pitch * .1, pitch, pitch * .06);
    }
    g.restore();
  }
  g.restore();
}

S.ghull = {
  init(el, st) { st.cv = el.querySelector('.cv'); st.g = st.cv.getContext('2d'); },
  frame(p, t, el, st) {
    if (!S.husam || !S.husam.H) return;
    const cv = st.cv; fit(cv);
    const W = cv.clientWidth, Hh = cv.clientHeight; if (W < 2 || Hh < 2) return;
    const g = st.g, d = cv.width / W, mob = W < Hh * .9, H = S.husam.H;
    g.setTransform(d, 0, 0, d, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; g.lineCap = 'round'; g.lineJoin = 'round';
    const L = tod(p), K = mob ? CAM.m : CAM.d;
    // ----- the camera -----
    const f = K.f(W, Hh), y0 = Hh * track(K.y0, p), cx = W * .5, EZ = track(K.ez, p), Hc = track(K.hc, p), D = dist(p), XI = -D;
    const CX = XI + (cx - W * track(K.hx, p)) * (ZI - EZ) / f;
    const pr = (x, y, z) => { const dz = Math.max(.5, z - EZ); return [cx + f * (x - CX) / dz, y0 + f * (Hc - y) / dz, f / dz]; };
    const slow = seg(p, .86, 1.02), gait = .35 + .65 * (1 - slow);
    // ----- the sky -----
    let q = g.createLinearGradient(0, 0, 0, y0); q.addColorStop(0, css(L.top)); q.addColorStop(.55, css(L.mid)); q.addColorStop(1, css(L.low));
    g.fillStyle = q; g.fillRect(0, 0, W, y0 + 2);
    const R = Math.max(W, Hh);
    q = g.createRadialGradient(W * 1.04, y0, 0, W * 1.04, y0, R * .95); q.addColorStop(0, css(L.east, .95)); q.addColorStop(.45, css(L.east, .35)); q.addColorStop(1, css(L.east, 0));
    g.fillStyle = q; g.fillRect(0, 0, W, y0 + 2); // the east, behind them
    const key = `${cv.width}x${cv.height}x${mob}`;
    if (st.key !== key) { st.key = key; st.stars = starCanvas(W, Hh * .72, d); st.grain = g.createPattern(grainTile(), 'repeat'); }
    if (L.star > .01) {
      g.globalAlpha = L.star; g.drawImage(st.stars, 0, 0, W, Hh * .72); g.globalAlpha = 1;
      for (const s of TWINK) { g.fillStyle = `rgba(236,238,250,${(L.star * (.45 + .4 * Math.sin(t * 1.7 + s.ph))).toFixed(3)})`; g.fillRect(s.x * W, s.y * y0 * .9, s.s, s.s); }
    }
    // long low clouds: dark on the stars at night, their undersides lit from the east at dawn
    for (const [cxk, cyk, cw, ct] of CLOUDS) {
      const x = cxk * W, y = cyk * y0, w = cw * W, th = Math.max(4, ct * Hh), lit = lerpA(lerpA(L.mid, [0, 0, 0], .2), [250, 172, 142], L.warm * (.35 + .65 * cxk));
      for (let k = 0; k < 5; k++) {
        const ex = x + (k - 2) * w * .2, ey = y + Math.sin(k * 2.3 + cxk * 9) * th * .5, ew = w * (.3 + .1 * ((k * 7) % 3)), eh = th * (.7 + .25 * (k % 2));
        g.save(); g.translate(ex, ey); g.scale(ew / eh, 1);
        q = g.createRadialGradient(0, eh * .25, 0, 0, eh * .25, eh * 1.1); q.addColorStop(0, css(lit, .42)); q.addColorStop(.55, css(lerpA(lit, L.top, .5), .22)); q.addColorStop(1, css(L.top, 0));
        g.fillStyle = q; g.fillRect(-eh * 1.2, -eh * 1.2, eh * 2.4, eh * 2.4); g.restore();
      }
    }
    // ----- the drawables, far to near -----
    const items = [];
    const fogK = (z) => Math.pow(c01(Math.log(z / 6) / Math.log(22000 / 6)), .7);
    const landCol = (z) => lerpA(L.near, L.far, fogK(z));
    const rimCold = [120, 136, 176], rimWarm = [250, 186, 140];
    const rimC = lerpA(rimCold, rimWarm, L.warm), rimA = .34 + .26 * L.warm, rimX = .025 * L.warm, rimY = -.02 + .008 * L.warm;
    const hazeAt = (yb, hh, a) => { if (a <= .003 || hh < 1) return; const qq = g.createLinearGradient(0, yb - hh, 0, yb + hh * .5); qq.addColorStop(0, css(L.haze, 0)); qq.addColorStop(.7, css(L.haze, a)); qq.addColorStop(1, css(L.haze, 0)); g.fillStyle = qq; g.fillRect(0, yb - hh, W, hh * 1.5); };
    // the bands
    BANDS.forEach((b, bi) => items.push([b.z, () => {
      const dz = b.z - EZ, step = mob ? 4 : 6, pts = []; let top = 1e9;
      for (let xs = -step; xs <= W + step; xs += step) { const yy = y0 + f * (Hc - b.h(CX + (xs - cx) * dz / f)) / dz; pts.push(xs, yy); if (yy < top) top = yy; }
      let col = landCol(b.z); if (b.mtn) col = lerpA(col, L.low, .3);
      const yb = y0 + f * Hc / dz, last = bi === BANDS.length - 1;
      const gq = g.createLinearGradient(0, top, 0, last ? Hh : yb + (Hh - yb) * .4);
      gq.addColorStop(0, css(lerpA(col, b.mtn ? lerpA(L.east, L.low, .5) : L.haze, b.mtn ? .12 + .25 * L.warm : .08 + .1 * L.warm))); gq.addColorStop(1, css(last ? L.near : lerpA(col, [0, 0, 0], .15)));
      g.fillStyle = gq; g.beginPath(); g.moveTo(pts[0], Hh + 2); for (let i = 0; i < pts.length; i += 2) g.lineTo(pts[i], pts[i + 1]); g.lineTo(pts[pts.length - 2], Hh + 2); g.closePath(); g.fill();
      // the crest catches the sky (cold) and then the dawn (warm)
      g.strokeStyle = css(lerpA(rimC, [255, 255, 255], .1), (b.mtn ? .14 : .1) + .3 * L.warm * (b.mtn ? 1 : .6)); g.lineWidth = b.mtn ? 1.2 : 1;
      g.beginPath(); for (let i = 0; i < pts.length; i += 2) (i ? g.lineTo(pts[i], pts[i + 1] + .6) : g.moveTo(pts[i], pts[i + 1] + .6)); g.stroke();
      if (!last) hazeAt(yb, Math.max(6, (yb - top) * 1.1 + 8), .1 + .12 * fogK(b.z) + .1 * L.warm);
    }]));
    // the stones (near strip and far strip): each wraps along x to stay in view as the camera rides on
    const stone = (s, per, hilite) => {
      const rel = ((s.x - CX) % per + per * 1.5) % per - per / 2, z = s.z, dz = z - EZ; if (dz < 1) return;
      const k = f / dz, sx = cx + f * rel / dz; if (sx < -80 || sx > W + 80) return;
      items.push([z, () => {
        const sy = y0 + f * Hc / dz, w = s.s * k, h = w * s.hk; if (w < .7) return;
        const col = lerpA(landCol(z), [0, 0, 0], .25);
        if (s.tuft) { // a dry tuft: a few stems from one root
          g.strokeStyle = css(lerpA(col, [0, 0, 0], .2)); g.lineWidth = Math.max(.6, w * .05);
          g.beginPath(); for (let i = 0; i < 7; i++) { const a = -Math.PI / 2 + (i - 3) * .32; g.moveTo(sx, sy); g.quadraticCurveTo(sx + Math.cos(a) * w * .3, sy + Math.sin(a) * w * .5, sx + Math.cos(a) * w * .55, sy + Math.sin(a) * w * .62); } g.stroke();
          if (hilite) { g.strokeStyle = css(rimC, rimA * .35); g.lineWidth = Math.max(.5, w * .02); g.stroke(); }
          return;
        }
        g.save(); g.translate(sx, sy); g.scale(w, h);
        if (hilite) { g.save(); g.translate(rimX * 3, -.1); g.fillStyle = css(rimC, rimA * .55); g.fill(SHAPES[s.v]); g.restore(); }
        g.fillStyle = css(col); g.fill(SHAPES[s.v]);
        g.restore();
      }]);
    };
    for (const pa of PATCH) { // the plain's own light and dark, so it is not one flat colour
      const rel = ((pa.x - CX) % PER + PER * 1.5) % PER - PER / 2, dz = pa.z - EZ; if (dz < 1) continue;
      const sx = cx + f * rel / dz, k = f / dz, rw = pa.w * k; if (sx < -rw || sx > W + rw) continue;
      items.push([pa.z + .01, () => {
        const sy = y0 + f * Hc / dz, rh = rw * Math.min(.5, Hc / dz * 1.4 + .02);
        g.save(); g.translate(sx, sy); g.scale(1, rh / rw);
        const gq = g.createRadialGradient(0, 0, 0, 0, 0, rw); const c = pa.l > 0 ? lerpA(L.haze, [255, 255, 255], .1) : [0, 0, 0];
        gq.addColorStop(0, css(c, pa.l > 0 ? .07 : .16)); gq.addColorStop(1, css(c, 0)); g.fillStyle = gq; g.fillRect(-rw, -rw, rw * 2, rw * 2); g.restore();
      }]);
    }
    for (const s of STONES) stone(s, PER, true);
    for (const s of NEAR) stone(s, 24, true);
    for (const s of FAR) stone(s, PER2, false);
    // a low mist along the caravan's feet
    items.push([12.5, () => { const yb = y0 + f * Hc / (12.5 - EZ); hazeAt(yb, Math.max(10, f * .7 / (12.5 - EZ)), .06 + .08 * L.warm); }]);
    // ----- the caravan -----
    const tone = (z, kind) => {
      const a = Math.pow(c01((z - 9) / 70), .7) * .55, base = lerpA(kind === 0 ? [50, 44, 44] : [40, 40, 48], [104, 80, 66], L.warm), dark = lerpA([12, 12, 16], [40, 31, 29], L.warm);
      const T = (c) => lerpA(c, L.far, a);
      return { top: T(base), bot: T(dark), far: T(lerpA(dark, [0, 0, 0], .35)), rider: T(lerpA([16, 16, 22], [42, 32, 36], L.warm)), man: T(lerpA([24, 24, 30], [64, 50, 46], L.warm)), rim: css(rimC, rimA * (1 - a * .6) * (kind === 0 ? 1.2 : 1)) };
    };
    for (const [dx, z, kind, off] of TRAIN) {
      const x = XI + dx;
      items.push([z, () => {
        const [sx, sy, k] = pr(x, 0, z); if (sx < -k * 4 || sx > W + k * 4) return;
        const T = tone(z, kind);
        g.fillStyle = 'rgba(0,0,0,.25)'; g.beginPath(); g.ellipse(sx + k * .3, sy + k * .03, k * 1.4, k * .14, 0, 0, TAU); g.fill(); // its shadow on the ground
        if (kind >= 3) { // a horseman, faceless; withers 1.5 m; the spear upright or on the shoulder, nothing on it
          const C = { horse: [css(T.top), css(T.bot)], far: css(T.far), man: [css(T.man), css(T.bot)], rim: T.rim, rx: rimX, ry: rimY };
          H.draw(g, sx, sy, 1.5 * k, -1, { gait, ph: D / 1.6 * TAU + off, spear: kind === 3 ? 1 : 3, neck: .15 }, C, t);
          return;
        }
        const s = 1.95 * k, ph = D / 1.9 * TAU + off;
        const at = camel(g, sx, sy, s, -1, ph, gait, { body: [css(T.top), css(T.bot)], far: css(T.far), rim: T.rim, rx: rimX, ry: rimY, sky: css(rimC, (kind === 0 ? .3 : .2) * (1 - L.warm * .4)), east: L.warm > .02 ? css(rimWarm, .4 * L.warm) : null, pad: css(lerpA(kind === 0 ? [44, 36, 40] : [30, 26, 30], [92, 64, 58], L.warm * .8)), wood: css(lerpA([40, 32, 26], [120, 86, 60], L.warm)) });
        if (kind === 0) {
          if (!window.Holy) return;
          const hP = s * .9, hd = Holy.draw(g, { who: 'sajjad', pose: 'sit', x: at.seat[0], y: at.seat[1], h: hP, t, amb: L.amb });
          if (!hd) return;
          const ring = collar(g, hd, L);
          chain(g, ring, at.post, hP * .2, hd.r, L, Math.sin(ph * 2) * hP * .015 + Math.sin(t * 1.1) * hP * .006);
          return;
        }
        const hP = s * .88, rcol = css(T.rider);
        if (kind === 2) veiledSit(g, at.seat[0] - s * .14, at.seat[1], hP * .58, rcol, T.rim, rimX, rimY); // a child before her
        veiledSit(g, at.seat[0] + s * .04, at.seat[1], hP, rcol, T.rim, rimX, rimY);
      }]);
    }
    // ----- Damascus: the east wall at an angle, its towers and gate, towers inside, orchards before it -----
    const cityA = sstep(.7, .86, p), lampA = seg(p, .56, .66) * (1 - sstep(.88, .98, p));
    items.push([WA[1], () => {
      const wall = lerpA(lerpA(L.far, [0, 0, 0], .15), [200, 150, 126], L.warm * .75), col = lerpA(L.far, wall, cityA), farCol = lerpA(col, L.haze, .45);
      const at = (u, hgt, ox = 0) => pr(mix(WA[0], WB[0], u) + ox, hgt, mix(WA[1], WB[1], u));
      const NW = 36, U = (i) => (i / NW) ** 1.8; // denser near A
      g.globalAlpha = cityA;
      // the inner towers, behind the wall
      for (const [x, z, th, tw] of TOWERS) { const [ax, ay, k] = pr(x, 0, z); const ww = tw * k, hh = th * k; g.fillStyle = css(lerpA(farCol, [0, 0, 0], .1)); g.fillRect(ax - ww / 2, ay - hh, ww, hh); g.fillStyle = css(rimWarm, .35 * cityA * L.warm); g.fillRect(ax + ww / 2 - Math.max(1, ww * .18), ay - hh, Math.max(1, ww * .18), hh); }
      // the wall's face
      const A0 = at(0, 0), B0 = at(1, 0);
      q = g.createLinearGradient(A0[0], 0, B0[0], 0); q.addColorStop(0, css(col)); q.addColorStop(1, css(farCol));
      g.fillStyle = q; g.beginPath();
      for (let i = 0; i <= NW; i++) { const [px, py] = at(U(i), 11); i ? g.lineTo(px, py) : g.moveTo(px, py); }
      for (let i = NW; i >= 0; i--) { const [px, py] = at(U(i), 0); g.lineTo(px, py + 1); }
      g.closePath(); g.fill();
      // battlements and towers along it
      g.fillStyle = q;
      for (let m = 0; m < 160; m++) { const u = m * 4 / 1580, [mx, my, k] = at(u, 11), w = 1.6 * k; if (w < 1.2) break; g.fillRect(mx - w / 2, my - w * 1.1, w, w * 1.1); }
      for (let n = 0; n < 18; n++) {
        const u = .085 + n * .052, [t0x, t0y, k] = at(u, 16, 5), [b0x, b0y] = at(u, 0, 5), w = 9 * k * .55; if (w < .8) break;
        g.fillStyle = css(lerpA(col, farCol, u)); g.fillRect(t0x - w / 2, t0y, w, b0y - t0y + 1);
        if (L.warm > .05) { g.fillStyle = css(rimWarm, .3 * cityA * L.warm * (1 - u)); g.fillRect(t0x + w * .2, t0y, w * .3, b0y - t0y); }
      }
      // the gate: two towers and the arch between them, lamps at its sides
      const [gx, gy, gk] = at(GATE, 0, 6), gw = 6 * gk, gh = 8.5 * gk;
      for (const sd of [-1, 1]) { const [tx, ty] = at(GATE + sd * .006, 18, 6); const w = 8 * gk * .6; g.fillStyle = css(lerpA(col, [255, 220, 190], .06 * L.warm)); g.fillRect(tx - w / 2, ty, w, gy - ty + 1); for (let m = -1; m <= 1; m++) g.fillRect(tx + m * w * .34 - w * .1, ty - w * .22, w * .2, w * .22); }
      g.fillStyle = css(lerpA(L.near, [0, 0, 0], .3), .9 * cityA + .1);
      g.beginPath(); g.moveTo(gx - gw / 2, gy); g.lineTo(gx - gw / 2, gy - gh * .62); g.quadraticCurveTo(gx - gw / 2, gy - gh, gx, gy - gh); g.quadraticCurveTo(gx + gw / 2, gy - gh, gx + gw / 2, gy - gh * .62); g.lineTo(gx + gw / 2, gy); g.closePath(); g.fill();
      g.globalAlpha = 1;
      if (lampA > .01) {
        g.globalCompositeOperation = 'lighter';
        for (const sd of [-1, 1]) {
          const lx = gx + sd * gw * .78, ly = gy - gh * .66, a = lampA * (.75 + .25 * Math.sin(t * 5.3 + sd * 2) * Math.sin(t * 3.1)), rr = Math.max(4, gk * 3.5);
          const gq = g.createRadialGradient(lx, ly, 0, lx, ly, rr); gq.addColorStop(0, `rgba(240,180,100,${(.55 * a).toFixed(3)})`); gq.addColorStop(1, 'rgba(240,180,100,0)'); g.fillStyle = gq; g.fillRect(lx - rr, ly - rr, rr * 2, rr * 2);
          g.fillStyle = `rgba(255,220,160,${(.9 * a).toFixed(3)})`; g.fillRect(lx - .8, ly - .8, 1.8, 1.8);
        }
        g.globalCompositeOperation = 'source-over';
      }
      // the orchards before the wall
      g.globalAlpha = cityA;
      for (const tr of TREES) {
        const [tx, ty, k] = pr(tr.x, 0, tr.z), hh = tr.h * k; if (hh < 2) continue;
        const tc = lerpA(lerpA(lerpA(L.far, [0, 0, 0], .35), [34, 38, 32], L.warm * .6), L.far, (1 - cityA) * .7);
        g.fillStyle = css(tc);
        if (tr.pop) { g.beginPath(); g.ellipse(tx, ty - hh * .55, hh * .11, hh * .5, 0, 0, TAU); g.fill(); }
        else { g.save(); g.translate(tx, ty - hh * .35); g.scale(hh * .5, hh * .55); g.fill(SHAPES[tr.v]); g.restore(); g.fillRect(tx - hh * .03, ty - hh * .38, hh * .06, hh * .38); }
        if (L.warm > .05) { g.fillStyle = css(rimWarm, .22 * L.warm * cityA); if (tr.pop) { g.beginPath(); g.ellipse(tx + hh * .04, ty - hh * .6, hh * .05, hh * .4, 0, 0, TAU); g.fill(); } }
      }
      g.globalAlpha = 1;
      // the label
      const la = sstep(.8, .88, p);
      if (la > .01) {
        const [lx, ly] = at(GATE, 26, 6), txt = enTr('دمشق'), fs = Math.round(Math.max(13, Math.min(19, W * .013)));
        g.font = `500 ${fs}px ${FONT.kufi}`; g.textAlign = 'center'; g.textBaseline = 'bottom'; g.direction = enDir();
        g.strokeStyle = `rgba(8,8,14,${(.55 * la).toFixed(3)})`; g.lineWidth = 3; g.strokeText(txt, lx, ly - 10);
        g.fillStyle = `rgba(236,230,248,${(.92 * la).toFixed(3)})`; g.fillText(txt, lx, ly - 10);
        g.strokeStyle = `rgba(236,230,248,${(.4 * la).toFixed(3)})`; g.lineWidth = 1; g.beginPath(); g.moveTo(lx, ly - 7); g.lineTo(lx, ly + 2); g.stroke();
      }
    }]);
    items.sort((a, b) => b[0] - a[0]);
    for (const [, fn] of items) fn();
    // ----- the air: a cold veil over the land at night, then the grain, then the edges darkened -----
    g.globalAlpha = .05; g.globalCompositeOperation = 'overlay'; g.fillStyle = st.grain; g.fillRect(0, 0, W, Hh); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over';
    q = g.createRadialGradient(W * .42, Hh * .5, Math.min(W, Hh) * .35, W * .42, Hh * .5, R * .85); q.addColorStop(0, 'rgba(3,4,8,0)'); q.addColorStop(1, `rgba(3,4,8,${(.6 - .25 * L.warm).toFixed(3)})`);
    g.fillStyle = q; g.fillRect(0, 0, W, Hh);
    q = g.createLinearGradient(0, Hh * .82, 0, Hh); q.addColorStop(0, 'rgba(3,4,8,0)'); q.addColorStop(1, 'rgba(3,4,8,.5)'); g.fillStyle = q; g.fillRect(0, Hh * .82, W, Hh * .18);
  },
};
})();
