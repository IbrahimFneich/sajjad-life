// الركب: the road of his household after Karbala, on the same atlas as tariq (same projection, relief painter, colours,
// trail and labels). Karbala → Kufa, to Ibn Ziyad (al-Irshad 2:114) → Damascus, to Yazid (2:118–119) → Medina, in the
// company of al-Nu'man b. Bashir, by night, the escort behind them and around them at the halts as guards (2:122);
// back in Medina on the twentieth of Safar, the day Jabir b. 'Abdallah reached the grave at Karbala from Medina,
// «فكان أوّل من زاره من الناس» (Masar al-Shi'a p46). No checked Imami text names a station between Kufa and
// Damascus, so that leg is an unlabelled desert road, «طريق الشام»; the Damascus–Medina leg is unlabelled too; Jabir's
// road is a faint dashed line. The return does not pass by Karbala (Masar; the meeting at the grave is al-Luhuf's).
// 'Ali b. al-Husayn leads (Holy.draw 'sajjad'); the women ride behind him, veiled silhouettes (Zaynab among them, no
// disc). Nothing of the martyrs is drawn: Karbala is a soft red light, and at the end one low mound.
//   -.05–.13 Karbala → Kufa, close on Iraq      .13–.19 at Kufa      .16–.29 the camera widens to the whole road
//   .19–.42 the road to Sham      .42–.48 Damascus      .48–.76 to Medina by night, a halt at .6–.645 (the guard)
//   .5–.76 Jabir's road, Medina → Karbala      .74–.84 dawn      .78– inset: Medina, the caravan arrives
//   .86– inset: Karbala at dawn, Jabir comes to the grave
// Invented: 4 camels and their riders, 3 escort riders, the road lines, the houses and palms of Medina and the mound's
// shape, Jabir's staff, the dawn light in both places (red: Kamil al-Ziyarat p95 in the prose below).
// Sajjad Life: copied from Hussein Life with its captions; the trail re-keyed to the sahar lilac, the ground to ash.
(() => {
const COSL = Math.cos(27 * Math.PI / 180);
const TX = { lon0: 33.6, lon1: 49.0, lat0: 22.0, lat1: 36.6 }; // the relief's extent; it fades out toward its edges
const KAR = [44.03, 32.62], KUF = [44.4, 32.03], DAM = [36.3, 33.51], MED = [39.61, 24.47];
// the cities: label offsets [dx, dy] in px (desktop o, phone om), a tag under the name
const CITY = [
  { n: 'كربلاء', at: KAR, o: [-16, -12], om: [-10, -12], k: 0 },
  { n: 'الكوفة', at: KUF, d: 'ابن زياد', o: [12, 8], om: [-10, 12], oc: [12, 8], k: 1 }, // oc: close on Iraq
  { n: 'دمشق', at: DAM, d: 'يزيد', o: [-12, 0], om: [10, -12], k: 2 },
  { n: 'المدينة', at: MED, d: `${arNum(20)} صفر`, o: [-12, 0], om: [-10, 2], k: 3 },
];
// one road, three legs: Karbala → Kufa (stop 2), → Damascus (stop 9), → Medina
const ROUTE = [KAR, [44.2, 32.36], KUF, [43.7, 32.36], [42.6, 32.72], [41.3, 33.02], [40.0, 33.27], [38.7, 33.46], [37.5, 33.56], DAM,
  [36.2, 32.9], [36.05, 32.0], [35.85, 31.0], [35.75, 30.2], [36.2, 29.3], [36.6, 28.4], [37.3, 27.5], [37.95, 26.6], [38.6, 25.6], [39.2, 24.95], MED];
const JROAD = [MED, [40.9, 25.4], [42.2, 27.4], [43.1, 29.1], [43.7, 30.7], [44.0, 31.8], KAR]; // Jabir: Medina → Karbala
const EUPH = [[38.3, 36.6], [38.95, 35.98], [39.6, 35.75], [40.14, 35.33], [40.6, 34.85], [40.95, 34.45], [41.5, 34.42], [41.97, 34.37], [42.35, 34.13], [42.83, 33.64], [43.3, 33.42], [43.78, 33.35], [44.1, 33.05], [44.29, 32.78], [44.22, 32.54], [44.37, 32.23], [44.4, 32.03], [44.5, 31.7], [45.1, 31.25], [45.9, 30.95], [46.7, 30.8], [47.3, 30.5], [47.9, 30.0]];
const TIGRIS = [[42.9, 36.6], [43.13, 36.34], [43.3, 35.5], [43.25, 35.0], [43.2, 34.6], [43.7, 34.0], [44.3, 33.4], [44.5, 33.1], [45.4, 32.5], [45.9, 32.2], [46.6, 31.4], [47.2, 31.0], [47.6, 30.5]];
const JORDAN = [[35.6, 33.2], [35.62, 32.9], [35.57, 32.7], [35.55, 32.0], [35.53, 31.78]];
// the seas: the eastern Mediterranean, the Red Sea with the gulfs of Aqaba and Suez, the head of the Gulf
const MEDSEA = [[36.2, 36.8], [35.95, 35.9], [35.85, 35.3], [35.9, 34.9], [35.85, 34.5], [35.6, 34.15], [35.47, 33.85], [35.35, 33.5], [35.2, 33.2], [35.08, 32.9], [34.95, 32.6], [34.85, 32.25], [34.7, 31.9], [34.5, 31.6], [34.3, 31.35], [33.9, 31.15], [33.5, 31.12], [33.0, 31.2], [32.3, 31.25], [31.0, 31.5], [31.0, 36.8]];
const ARAB = [[35.0, 29.53], [34.95, 29.2], [34.85, 28.85], [34.8, 28.3], [34.85, 28.05], [35.2, 27.95], [35.7, 27.35], [36.1, 26.85], [36.45, 26.23], [36.9, 25.65], [37.27, 25.05], [37.7, 24.6], [38.06, 24.09], [38.45, 23.6], [38.75, 23.1], [39.1, 22.3], [39.15, 21.5], [39.6, 20.6]];
const REDSEA = [...ARAB, [37.3, 20.6], [36.6, 22.0], [35.85, 22.8], [35.6, 23.4], [35.48, 23.95], [35.1, 24.6], [34.9, 25.07], [34.6, 25.6], [34.28, 26.1], [33.94, 26.74], [33.81, 27.25], [33.55, 27.8], [33.1, 28.4], [32.7, 29.1], [32.6, 29.6], [32.55, 29.95],
  [32.8, 29.6], [33.2, 28.9], [33.6, 28.3], [34.0, 27.9], [34.25, 27.73], [34.33, 27.9], [34.45, 28.2], [34.52, 28.5], [34.67, 28.97], [34.8, 29.3], [34.9, 29.49], [34.95, 29.55]];
const GULF = [[47.75, 29.9], [48.4, 30.0], [49.1, 30.1], [50.0, 29.9], [50.0, 25.0], [49.8, 25.0], [49.6, 26.4], [49.2, 27.0], [48.8, 27.6], [48.5, 28.2], [48.3, 28.6], [47.9, 29.3]];
const LAKES = [[35.5, 31.5, .07, .33], [35.59, 32.82, .05, .1]]; // the Dead Sea, the lake of Tiberias
const RIFT = [[36.3, 34.8], [36.0, 34.2], [35.75, 33.6], [35.62, 33.2], [35.6, 32.8], [35.57, 32.5], [35.55, 32.0], [35.5, 31.5], [35.4, 31.0], [35.3, 30.6], [35.1, 30.0], [35.0, 29.53]]; // north to south, as polyAt wants
// ---------- the relief: value noise, painted once into a texture in map space (tariq's painter, carried north-west) ----------
const hash = (x, y) => { let h = (Math.imul(x, 374761393) + Math.imul(y, 668265263)) | 0; h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const vn = (x, y) => { const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi, u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf), a = hash(xi, yi), b = hash(xi + 1, yi), c = hash(xi, yi + 1), d = hash(xi + 1, yi + 1); return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v; };
const fbm = (x, y) => .5 * vn(x, y) + .25 * vn(x * 2.03, y * 2.03) + .125 * vn(x * 4.1, y * 4.1) + .0625 * vn(x * 8.3, y * 8.3);
const polyAt = (P, lat) => { for (let i = 0; i < P.length - 1; i++) { const [a0, b0] = P[i], [a1, b1] = P[i + 1]; if ((lat - b0) * (lat - b1) <= 0 && b0 !== b1) return a0 + (a1 - a0) * (lat - b0) / (b1 - b0); } return lat > P[0][1] ? P[0][0] : P[P.length - 1][0]; };
const segDist = (P, x, y) => { let m = 1e9; for (let i = 0; i < P.length - 1; i++) { const [ax, ay] = P[i], [bx, by] = P[i + 1], dx = (bx - ax) * COSL, dy = by - ay, l = dx * dx + dy * dy, t = Math.max(0, Math.min(1, (((x - ax) * COSL) * dx + (y - ay) * dy) / l)), ex = (x - ax) * COSL - dx * t, ey = y - ay - dy * t; m = Math.min(m, ex * ex + ey * ey); } return Math.sqrt(m); };
const blobK = (lon, lat, cx, cy, rx, ry) => Math.exp(-(((lon - cx) / rx) ** 2 + ((lat - cy) / ry) ** 2));
const cross = (P, lat) => { const xs = []; for (let i = 0; i < P.length; i++) { const [a0, b0] = P[i], [a1, b1] = P[(i + 1) % P.length]; if ((b0 <= lat) !== (b1 <= lat)) xs.push(a0 + (a1 - a0) * (lat - b0) / (b1 - b0)); } return xs; };
function relief(ppd) {
  const w = Math.round((TX.lon1 - TX.lon0) * COSL * ppd), h = Math.round((TX.lat1 - TX.lat0) * ppd), c = document.createElement('canvas'); c.width = w; c.height = h;
  const g = c.getContext('2d'), img = g.createImageData(w, h), px = img.data, HT = new Float32Array(w * h), KIND = new Float32Array(w * h * 4);
  let j1 = 0, j2 = 0, done = false;
  const row1 = (j) => {
    const lat = TX.lat1 - (j + .5) / ppd, xs = [MEDSEA, REDSEA, GULF].flatMap((P) => cross(P, lat)).sort((a, b) => a - b);
    const arab = polyAt(ARAB, lat), rift = polyAt(RIFT, lat), inRift = smooth(c01((lat - 29.0) * .9)) * smooth(c01((35.1 - lat) * 1.5));
    let ci = 0;
    for (let i = 0; i < w; i++) {
      const lon = TX.lon0 + (i + .5) / ppd / COSL, n = fbm(lon * 2.2, lat * 2.2), k = j * w + i;
      while (ci < xs.length && xs[ci] < lon) ci++;
      if (ci % 2 || LAKES.some(([x, y, rx, ry]) => ((lon - x) / rx) ** 2 + ((lat - y) / ry) ** 2 < 1)) { HT[k] = -1; KIND[k * 4] = 1; continue; }
      const dR = lon - rift, dC = lat < 30.2 && lon > arab - .6 ? segDist(ARAB, lon, lat) : 9;
      const scarp = Math.exp(-(((dC - .85) / .7) ** 2)) * smooth(c01((29.9 - lat) * 1.2));
      const north = smooth(c01((lat - 32.9) * 2.5)); // Lebanon and Anti-Lebanon, higher than the hills of the rift to the south
      const rifth = inRift * ((.4 + .6 * fbm(lon * 3.3 + 3, lat * 3.3)) * (Math.exp(-(((dR - .45) / .45) ** 2)) * mix(.32, .5, north) + Math.exp(-(((dR + .3) / .35) ** 2)) * mix(.22, .6, north)) - Math.exp(-((dR / .1) ** 2)) * .1);
      const mount = scarp + Math.max(0, rifth), ridge = mount > .001 ? 1 - Math.abs(2 * fbm(lon * 3.1 + 7, lat * 3.1) - 1) : 0; // no step where the mountains begin
      const meso = smooth(c01((lat - 30.6 + (n - .5) * 1.4) * .55)) * c01((lon - 41.5 + (n - .5)) * .7) * c01((34.6 - lat) * .9);
      const nearR = lat > 29.6 && lon > 38 ? Math.min(segDist(EUPH, lon, lat), lon > 42.5 ? segDist(TIGRIS, lon, lat) * 1.6 : 9) : 9;
      const sawad = Math.max(Math.exp(-((nearR / .32) ** 2)), meso * .55, blobK(lon, lat, 36.4, 33.5, .28, .14), inRift * Math.exp(-((dR / .07) ** 2)) * c01((32.9 - lat) * 3) * .6);
      const nafud = blobK(lon, lat, 41.1, 28.35, 1.7, .55) + blobK(lon, lat, 45.6, 26.2, .45, 1.6) * .8; // the Nafud, and the Dahna's arc
      const harra = Math.max(blobK(lon, lat, 39.95, 23.5, .42, .95), blobK(lon, lat, 40.15, 25.65, .5, .42), blobK(lon, lat, 38.0, 26.7, .45, .42), blobK(lon, lat, 37.4, 32.55, .75, .45), blobK(lon, lat, 38.2, 32.1, .55, .4), blobK(lon, lat, 36.65, 33.0, .3, .3)) * (n > .38 ? 1 : .55);
      HT[k] = .1 * n + mount * (.35 + .9 * ridge) + .12 * (1 - meso) * vn(lon * .8, lat * .8) - meso * .1 + (nafud > .05 ? nafud * .012 * Math.sin((lon * COSL * .7 - lat * .7) * 48 + n * 14) * vn(lon * 6, lat * 6) : 0);
      KIND[k * 4 + 1] = Math.min(1, sawad); KIND[k * 4 + 2] = Math.min(1, nafud); KIND[k * 4 + 3] = Math.min(1, harra);
    }
  };
  const row2 = (j) => {
    for (let i = 0; i < w; i++) {
      const k = j * w + i, o = k * 4, al = 255 * smooth(Math.min(1, i / ppd)) * smooth(Math.min(1, (w - 1 - i) / ppd / 3)) * smooth(Math.min(1, j / ppd / 1.4)) * smooth(Math.min(1, (h - 1 - j) / ppd / 1.4));
      if (KIND[o] > 0) { const n = vn(i * .08, j * .08); px[o] = 14 + n * 6; px[o + 1] = 27 + n * 8; px[o + 2] = 34 + n * 9; px[o + 3] = al; continue; }
      const hl = HT[j * w + Math.max(0, i - 1)], hr = HT[j * w + Math.min(w - 1, i + 1)], hu = HT[Math.max(0, j - 1) * w + i], hd = HT[Math.min(h - 1, j + 1) * w + i];
      const dx = (hr < -.5 ? HT[k] : hr) - (hl < -.5 ? HT[k] : hl), dy = (hd < -.5 ? HT[k] : hd) - (hu < -.5 ? HT[k] : hu);
      const sh = Math.max(.4, Math.min(1.5, 1 + (-dx - dy) * ppd * .4)); // light from the north-west
      const sw = KIND[o + 1], sd = KIND[o + 2], hv = KIND[o + 3];
      let r = 58, gg = 41, b = 30; // Najd and the Syrian desert: dun and brown
      r += (102 - r) * sd; gg += (56 - gg) * sd; b += (30 - b) * sd;
      r += (30 - r) * sw; gg += (40 - gg) * sw; b += (32 - b) * sw;
      r += (22 - r) * hv; gg += (17 - gg) * hv; b += (16 - b) * hv;
      const gr = .9 + .2 * vn(i * .7, j * .7);
      px[o] = r * sh * gr; px[o + 1] = gg * sh * gr; px[o + 2] = b * sh * gr; px[o + 3] = al;
    }
  };
  return {
    c,
    step(ms) {
      if (done) return true;
      const t0 = performance.now();
      while (performance.now() - t0 < ms) {
        if (j1 < h) row1(j1++);
        else if (j2 < h) row2(j2++);
        else { g.putImageData(img, 0, 0); done = true; return true; }
      }
      return false;
    },
  };
}
// ---------- a road measured along its length (degrees, lon × cos 27°) ----------
const lens = (A) => { const c = [0]; for (let i = 1; i < A.length; i++) c.push(c[i - 1] + Math.hypot((A[i][0] - A[i - 1][0]) * COSL, A[i][1] - A[i - 1][1])); return c; };
const along = (A, C, s) => { s = Math.max(0, Math.min(C[C.length - 1], s)); let i = 1; while (i < C.length - 1 && C[i] < s) i++; const f = (s - C[i - 1]) / (C[i] - C[i - 1] || 1); return [mix(A[i - 1][0], A[i][0], f), mix(A[i - 1][1], A[i][1], f), i]; };
const RC = lens(ROUTE), S_K = RC[2], S_D = RC[9], S_M = RC[RC.length - 1], S_H = S_D + .45 * (S_M - S_D), JC = lens(JROAD);
// the timetable: [p, distance along the road]; it slows into every stop
const TT = [[.03, 0], [.13, S_K], [.19, S_K], [.42, S_D], [.48, S_D], [.6, S_H], [.645, S_H], [.76, S_M]];
const sAt = (p) => { if (p <= TT[0][0]) return 0; for (let i = 1; i < TT.length; i++) if (p < TT[i][0]) return mix(TT[i - 1][1], TT[i][1], smooth(seg(p, TT[i - 1][0], TT[i][0]))); return S_M; };
const lerp3 = (a, b, k) => a.map((v, i) => Math.round(v + (b[i] - v) * k));
const rgb = (c, a = 1) => `rgba(${c[0]},${c[1]},${c[2]},${a})`;

// ---------- a camel with a veiled rider: side view, faces +x, ground y = 0, units of h px (the shoulder stands 1) ----------
function camel(g, x, y, h, dir, ph, gait, col, rider, rim) {
  const { blob, limb } = S.husam.H, far = new Path2D(), body = new Path2D(), man = new Path2D();
  const leg = (x0, phase, fore) => { const s = Math.sin(ph + phase) * gait, lift = Math.max(0, Math.cos(ph + phase)) * gait; return [[x0, -.92], [x0 + (fore ? .03 : -.05) + s * .07, -.5 + lift * .05], [x0 + s * .15, -.02 + lift * .05]]; };
  limb(far, leg(.3, Math.PI, 1), [.055, .035, .03]); limb(far, leg(-.36, 0, 0), [.065, .035, .03]);
  blob(body, [[-.56, -1.02], [-.5, -1.3], [-.28, -1.5], [-.06, -1.6], [.14, -1.46], [.34, -1.28], [.48, -1.16], [.5, -.98], [.38, -.86], [0, -.82], [-.42, -.86]]);
  limb(body, [[.42, -1.1], [.63, -1.0], [.78, -1.18], [.86, -1.47]], [.1, .065, .055, .05]); // the neck
  blob(body, [[.8, -1.49], [.85, -1.6], [1.0, -1.6], [1.08, -1.52], [.95, -1.45]]); // the head: no face
  limb(body, [[-.54, -1.05], [-.62, -.9], [-.6, -.74]], [.025, .02, .015]); // the tail
  limb(body, leg(.36, 0, 1), [.055, .035, .03]); limb(body, leg(-.3, Math.PI, 0), [.065, .035, .03]);
  const cloth = new Path2D(); blob(cloth, [[-.34, -1.4], [-.3, -1.58], [.16, -1.5], [.22, -1.3], [-.06, -1.26]]);
  blob(man, [[-.28, -1.5], [-.26, -1.74], [-.17, -1.95], [-.07, -2.04], [.03, -1.96], [.1, -1.74], [.14, -1.5], [-.07, -1.44]]); // a veiled rider: the mantle over the head, no face
  g.save(); g.translate(x, y); g.scale(h * dir, h);
  if (rim) { g.save(); g.translate(.035, -.025); g.fillStyle = rim; g.fill(far); g.fill(body); g.fill(man); g.restore(); }
  g.fillStyle = rgb(lerp3(col, [0, 0, 0], .35)); g.fill(far);
  g.fillStyle = rgb(col); g.fill(body);
  g.fillStyle = rgb(lerp3([104, 30, 26], col, .35)); g.fill(cloth);
  g.fillStyle = rgb(rider); g.fill(man);
  g.restore();
}
// ---------- Jabir: an old man on foot, faceless, a slight stoop, a staff; units of his height, faces +x ----------
function elder(g, x, y, h, dir, walk, ph, col, rim) {
  const { blob, limb } = S.husam.H, P = new Path2D(), s = Math.sin(ph) * walk;
  limb(P, [[-.03, -.4], [-.03 + s * .08, -.2], [-.04 + s * .14, 0]], [.045, .038, .03]); limb(P, [[.03, -.4], [.03 - s * .08, -.2], [.04 - s * .14, 0]], [.045, .038, .03]);
  blob(P, [[-.13, -.2], [-.15, -.36], [-.12, -.6], [-.07, -.8], [.02, -.86], [.11, -.82], [.15, -.68], [.14, -.4], [.15, -.2], [0, -.16]]); // the robe
  P.arc(.08, -.9, .066, 0, TAU); // the head, wrapped and bowed: no face
  blob(P, [[.05, -.97], [-.05, -.9], [-.08, -.76], [-.02, -.8], [.03, -.86]]); // the headcloth's tail
  limb(P, [[.08, -.76], [.19, -.62], [.27, -.56]], [.042, .035, .03]); // the arm, to the staff
  limb(P, [[.29, -.66], [.31 + s * .03, 0]], [.013, .013]); // the staff
  g.save(); g.translate(x, y); g.scale(h * dir, h);
  if (rim) { g.save(); g.translate(.014, -.008); g.fillStyle = rim; g.fill(P); g.restore(); }
  g.fillStyle = col; g.fill(P); g.restore();
}
// ---------- a palm: a leaning trunk and a crown of fronds ----------
function palm(g, x, y, h, lean, col) {
  g.strokeStyle = col; g.fillStyle = col; g.lineCap = 'round';
  const tx = x + lean * h, ty = y - h;
  g.lineWidth = Math.max(1, h * .045); g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + lean * h * .2, y - h * .6, tx, ty); g.stroke();
  for (let i = 0; i < 9; i++) {
    const a = -Math.PI / 2 + (i - 4) * .36, l = h * (.38 - Math.abs(i - 4) * .02), ex = tx + Math.cos(a) * l, ey = ty + Math.sin(a) * l * .55 + l * .32;
    g.lineWidth = Math.max(.8, h * .028); g.beginPath(); g.moveTo(tx, ty); g.quadraticCurveTo(tx + Math.cos(a) * l * .5, ty + Math.sin(a) * l * .6 - l * .1, ex, ey); g.stroke();
  }
}
// ---------- the dawn: one sky for both insets, so the two places read as one morning ----------
function dawnSky(g, R, a, horizon, t, sunX) {
  const top = lerp3([16, 18, 36], [54, 50, 82], a), mid = lerp3([38, 30, 52], [150, 78, 76], a), low = lerp3([62, 42, 50], [232, 128, 84], a);
  const q = g.createLinearGradient(0, R.y, 0, R.y + horizon); q.addColorStop(0, rgb(top)); q.addColorStop(.62, rgb(mid)); q.addColorStop(1, rgb(low));
  g.fillStyle = q; g.fillRect(R.x, R.y, R.w, horizon + 2);
  if (sunX != null) { // the sun comes up red («كانت تطلع حمراء», Kamil al-Ziyarat p95)
    const sy = R.y + horizon + R.h * (.05 - .13 * ease.out(seg(a, .35, 1))), sr = R.h * .05, sx = R.x + R.w * sunX;
    g.globalCompositeOperation = 'lighter';
    const gl = g.createRadialGradient(sx, sy, 0, sx, sy, R.h * .7); gl.addColorStop(0, `rgba(240,120,70,${(.45 * a).toFixed(3)})`); gl.addColorStop(1, 'rgba(240,120,70,0)');
    g.fillStyle = gl; g.fillRect(R.x, R.y, R.w, R.h);
    g.globalCompositeOperation = 'source-over';
    g.fillStyle = `rgba(232,92,58,${(.95 * c01(a * 2)).toFixed(3)})`; g.beginPath(); g.arc(sx, sy, sr, 0, TAU); g.fill();
  }
  // a few last stars, going out
  const R2 = rng(77); g.fillStyle = `rgba(240,232,220,${(.7 * (1 - a)).toFixed(3)})`;
  for (let i = 0; i < 26; i++) { const x = R.x + R2() * R.w, y = R.y + R2() * horizon * .7, s = .5 + R2(); g.fillRect(x, y, s, s); }
}
// a band of land: a gently rolling edge at y0 (px) filled down to the inset's bottom
function band(g, R, y0, amp, seed, cTop, cBot) {
  const R2 = rng(seed), ph = [R2() * 6, R2() * 6, R2() * 6];
  g.beginPath(); g.moveTo(R.x, R.y + R.h);
  for (let i = 0; i <= 48; i++) { const u = i / 48, x = R.x + u * R.w; g.lineTo(x, y0 + amp * (Math.sin(u * 5 + ph[0]) * .5 + Math.sin(u * 11 + ph[1]) * .3 + Math.sin(u * 23 + ph[2]) * .2)); }
  g.lineTo(R.x + R.w, R.y + R.h); g.closePath();
  const q = g.createLinearGradient(0, y0 - amp, 0, R.y + R.h); q.addColorStop(0, rgb(cTop)); q.addColorStop(1, rgb(cBot)); g.fillStyle = q; g.fill();
}
// ---------- the inset at Karbala: dawn, one low grave, Jabir comes to it ----------
function karbala(g, R, a, kj, t) {
  const hz = R.h * .6;
  dawnSky(g, R, a, hz, t, .8);
  const haze = lerp3([70, 46, 52], [196, 110, 86], a);
  band(g, R, R.y + hz, R.h * .012, 3, lerp3(haze, [40, 28, 30], .35), lerp3([40, 28, 30], [92, 60, 50], a * .6));
  // far palms along the river, low on the horizon
  const pc = rgb(lerp3([24, 18, 22], [70, 40, 44], a * .5)), R2 = rng(11);
  for (let i = 0; i < 14; i++) { const u = .52 + R2() * .3; if (u > .74 && u < .86) continue; palm(g, R.x + u * R.w, R.y + hz + R.h * .01, R.h * (.06 + R2() * .05), (R2() - .5) * .3, pc); }
  band(g, R, R.y + R.h * .7, R.h * .02, 5, lerp3([52, 36, 32], [122, 80, 62], a), lerp3([22, 16, 14], [60, 40, 32], a));
  // the light on the ground from the sun
  g.globalCompositeOperation = 'lighter';
  const gl = g.createRadialGradient(R.x + R.w * .8, R.y + hz, 0, R.x + R.w * .8, R.y + hz, R.w * .7); gl.addColorStop(0, `rgba(200,90,60,${(.22 * a).toFixed(3)})`); gl.addColorStop(1, 'rgba(200,90,60,0)');
  g.fillStyle = gl; g.fillRect(R.x, R.y + hz, R.w, R.h - hz); g.globalCompositeOperation = 'source-over';
  // the grave: one low mound of earth, its east side catching the light
  const mx = R.x + R.w * .56, my = R.y + R.h * .84, mw = R.w * .1, mh = R.h * .072;
  g.fillStyle = 'rgba(0,0,0,.35)'; g.beginPath(); g.ellipse(mx - mw * .25, my + mh * .2, mw * 1.25, mh * .45, 0, 0, TAU); g.fill();
  const q = g.createLinearGradient(mx - mw, 0, mx + mw, 0); q.addColorStop(0, rgb(lerp3([30, 22, 18], [58, 40, 30], a))); q.addColorStop(1, rgb(lerp3([58, 42, 32], [168, 104, 72], a)));
  g.fillStyle = q; g.beginPath(); g.moveTo(mx - mw * 1.08, my); g.bezierCurveTo(mx - mw * .9, my - mh * 1.05, mx + mw * .8, my - mh * 1.12, mx + mw * 1.08, my); g.closePath(); g.fill();
  g.fillStyle = rgb(lerp3([40, 30, 26], [120, 84, 62], a)); g.beginPath(); g.ellipse(mx + mw * 1.14, my - mh * .3, mw * .07, mh * .42, -.1, 0, TAU); g.fill(); // a stone at its head
  // Jabir: walks in from the left, then stands at the grave's foot
  const jh = R.h * .34, jx = R.x + R.w * mix(.06, .33, ease.out(kj)), walk = kj < 1 ? 1 : 0;
  g.fillStyle = 'rgba(0,0,0,.3)'; g.beginPath(); g.ellipse(jx - jh * .5, R.y + R.h * .86, jh * .55, jh * .035, 0, 0, TAU); g.fill(); // his long shadow, away from the sun
  elder(g, jx, R.y + R.h * .86, jh, 1, walk, kj * 22, rgb(lerp3([16, 12, 14], [30, 20, 20], a)), `rgba(240,140,96,${(.75 * a).toFixed(3)})`);
}
// ---------- the inset at Medina: the town under Uhud, the caravan comes in ----------
function madina(g, R, a, kc, t, st) {
  const hz = R.h * .58;
  dawnSky(g, R, a, hz, t, null);
  // Uhud, behind the town
  const mc = lerp3([34, 26, 34], [96, 62, 70], a);
  g.beginPath(); g.moveTo(R.x, R.y + hz + 2);
  for (let i = 0; i <= 60; i++) { const u = i / 60 * .78, e = Math.sin(Math.PI * u / .78) ** .6, v = hz / R.h - e * (.14 + .035 * Math.sin(u * 31 + 1) + .02 * Math.sin(u * 67) + .03 * Math.sin(u * 13 + 2)); g.lineTo(R.x + u * R.w, R.y + v * R.h); }
  g.lineTo(R.x + .78 * R.w, R.y + hz + 2); g.closePath(); g.fillStyle = rgb(mc); g.fill();
  band(g, R, R.y + hz, R.h * .01, 9, lerp3([60, 42, 46], [176, 104, 82], a), lerp3([36, 26, 24], [100, 66, 52], a));
  // the town: low flat-roofed houses and palms, the light from the east (the right)
  if (!st.town) { const R2 = rng(5); st.town = []; let u = .02; while (u < .4) { const w = .03 + R2() * .05; st.town.push([u, w, .06 + R2() * .07, R2() < .3]); u += w * (.7 + R2() * .5); } }
  const gy = R.y + R.h * .7;
  st.town.forEach(([u, w, hh, pl], i) => {
    const x = R.x + u * R.w, ww = w * R.w, y0 = gy - (i % 3) * R.h * .015, hp = hh * R.h;
    if (pl) palm(g, x + ww * .5, y0 - hp * .2, R.h * .22, .08, rgb(lerp3([20, 16, 16], [52, 36, 34], a)));
    g.fillStyle = rgb(lerp3([30, 22, 20], [84, 58, 44], a)); g.fillRect(x, y0 - hp, ww, hp); g.fillRect(x - 1, y0 - hp - R.h * .008, ww + 2, R.h * .01); // walls, a parapet
    g.fillStyle = rgb(lerp3([40, 30, 26], [176, 118, 84], a)); g.fillRect(x + ww * .8, y0 - hp, ww * .2, hp); g.fillRect(x, y0 - hp - R.h * .008, ww + 1, R.h * .004); // the east face and the roof's edge, lit
    if (i % 2) { g.fillStyle = rgb(lerp3([14, 10, 10], [36, 24, 20], a)); g.fillRect(x + ww * .3, y0 - hp * .42, ww * .16, hp * .42); } // a door
  });
  band(g, R, R.y + R.h * .72, R.h * .015, 13, lerp3([50, 36, 32], [140, 92, 68], a), lerp3([22, 16, 14], [62, 42, 34], a));
  // the caravan: 'Ali b. al-Husayn at its head, the women behind him on camels, the escort at a distance behind them
  const gy2 = R.y + R.h * .9, k = ease.out(kc), lead = R.x + R.w * mix(1.12, .3, k), moving = kc < 1 ? 1 : 0, ph = kc * 30;
  const cu = R.h * .15, gap = R.h * .29, col = lerp3([44, 32, 24], [96, 66, 46], a), rider = lerp3([14, 12, 14], [28, 22, 24], a), rim = `rgba(236,150,104,${(.6 * a).toFixed(3)})`;
  // the escort: two riders far behind, smaller (S.husam.H)
  const C = { horse: [rgb(lerp3([26, 20, 18], [60, 42, 34], a)), rgb(lerp3([12, 10, 10], [30, 22, 18], a))], far: rgb(lerp3([10, 8, 8], [22, 16, 14], a)), man: [rgb(lerp3([22, 18, 18], [44, 32, 28], a)), rgb(lerp3([10, 8, 8], [24, 18, 16], a))] };
  [0, 1].forEach((i) => S.husam.H.draw(g, lead + gap * (3.75 + i * .6), gy2 - R.h * .1, R.h * .09, -1, { gait: moving, ph: ph + i * 2, spear: 1 }, C, t));
  for (let i = 3; i >= 0; i--) camel(g, lead + gap * (.8 + i * .78), gy2 - (i % 2) * R.h * .015, cu, -1, ph + i * 1.7, moving, col, rider, rim);
  if (window.Holy) Holy.draw(g, { who: 'sajjad', pose: 'ride', mount: 'horse', flip: true, x: lead, y: gy2, h: R.h * .27, t: moving ? t : 0, amb: .3 + .45 * a, glow: .45 });
}

S.rakb = {
  init(el, st) {
    st.cv = el.querySelector('.cv'); st.g = st.cv.getContext('2d');
    st.job = relief(innerWidth >= 820 ? 84 : 62); // painted in the background, a few ms at a time
    const tick = () => { if (!st.job.step(10)) setTimeout(tick, 30); };
    setTimeout(tick, 900);
  },
  frame(p, t, el, st) {
    if (!S.husam || !S.husam.H) return;
    const cv = st.cv; fit(cv);
    const W = cv.clientWidth, Hh = cv.clientHeight; if (W < 2 || Hh < 2) return;
    const g = st.g, d = cv.width / W, wide = W >= 820;
    g.setTransform(d, 0, 0, d, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; g.lineCap = 'round'; g.lineJoin = 'round';
    if (!st.tex) { st.job.step(1e9); st.tex = st.job.c; }
    const s = sAt(p), [hlon, hlat, hi] = along(ROUTE, RC, s);
    const night = smooth(seg(p, .46, .53)) * (1 - smooth(seg(p, .74, .84))), dawn = smooth(seg(p, .74, .92));
    // ----- the camera: close on Iraq for the first leg, then the whole road -----
    const zf = ease.io(seg(p, .16, .29));
    const LON0 = 35.6, LON1 = 44.9, LAT0 = 23.9, LAT1 = 34.0;
    const mw = wide ? W * .54 : W * .86, mh = wide ? Hh * .86 : Hh * .56, s0 = Math.min(mh / (LAT1 - LAT0), mw / ((LON1 - LON0) * COSL));
    const sc = mix(s0 * (wide ? 2.2 : 2.1), s0, zf), lonC = mix(44.05, (LON0 + LON1) / 2, zf), latC = mix(32.4, (LAT0 + LAT1) / 2, zf);
    const cx = wide ? W * .31 : W * .5, cy = wide ? Hh * .5 : Hh * .68;
    const P = (lon, lat) => [cx + (lon - lonC) * COSL * sc, cy - (lat - latC) * sc];
    const line = (A) => { g.beginPath(); A.forEach(([lo, la], i) => { const [x, y] = P(lo, la); i ? g.lineTo(x, y) : g.moveTo(x, y); }); };
    const fs = clampF(W, 13, 17);
    const label = (txt, x, y, al, font, fill) => { txt = enTr(txt); g.textAlign = al; g.textBaseline = 'middle'; g.font = font; g.lineWidth = 3; g.strokeStyle = 'rgba(8,8,11,.75)'; g.strokeText(txt, x, y); g.fillStyle = fill; g.fillText(txt, x, y); };
    // ----- the relief, the night over it, the seas and the rivers -----
    g.fillStyle = '#08080b'; g.fillRect(0, 0, W, Hh);
    const [x0, y0] = P(TX.lon0, TX.lat1), [x1, y1] = P(TX.lon1, TX.lat0);
    g.imageSmoothingQuality = 'high'; g.drawImage(st.tex, x0, y0, x1 - x0, y1 - y0);
    st.pat = st.pat || g.createPattern(grainTile(), 'repeat');
    g.save(); g.globalCompositeOperation = 'overlay'; g.globalAlpha = .12; g.fillStyle = st.pat; g.fillRect(0, 0, W, Hh); g.restore();
    if (night > 0) { // «أن يسير بهم في الليل» (al-Irshad 2:122)
      g.save(); g.globalCompositeOperation = 'multiply'; g.globalAlpha = night; g.fillStyle = '#56618c'; g.fillRect(0, 0, W, Hh); g.restore();
      const R2 = rng(31); for (let i = 0; i < 90; i++) { const x = R2() * W, y = R2() * Hh, tw = .5 + .5 * Math.sin(t * (1 + R2() * 2) + i); g.fillStyle = `rgba(226,232,246,${(night * .55 * tw * R2()).toFixed(3)})`; g.fillRect(x, y, 1.2, 1.2); }
    }
    if (dawn > 0) { // first light from the east
      g.save(); g.globalCompositeOperation = 'lighter';
      const q = g.createLinearGradient(W * (wide ? .62 : 1), 0, W * (wide ? .1 : .2), Hh * .4); q.addColorStop(0, `rgba(190,84,60,${(.16 * dawn).toFixed(3)})`); q.addColorStop(1, 'rgba(190,84,60,0)');
      g.fillStyle = q; g.fillRect(0, 0, W, Hh); g.restore();
    }
    g.strokeStyle = 'rgba(156,201,214,.28)'; g.lineWidth = 1; [ARAB, MEDSEA.slice(0, 19)].forEach((A) => { line(A); g.stroke(); });
    g.strokeStyle = 'rgba(156,201,214,.22)'; line(REDSEA.slice(ARAB.length + 1)); g.stroke();
    [[EUPH, 'الفرات', [41.9, 34.12], 'right'], [TIGRIS, 'دجلة', [44.12, 33.9], 'left'], [JORDAN, null]].forEach(([R, nm, at, al], ri) => {
      g.strokeStyle = 'rgba(156,201,214,.2)'; g.lineWidth = ri ? 4 : 8; line(R); g.stroke();
      g.strokeStyle = `rgba(170,214,226,${ri ? .5 : .85})`; g.lineWidth = ri ? 1.1 : 1.8; g.stroke();
      if (!nm) return;
      const [x, y] = P(at[0], at[1]); if (x < 70 || x > W - 70 || y < 12) return; g.font = `${Math.round(fs * (ri ? .85 : .95))}px ${FONT.naskh}`; g.fillStyle = `rgba(170,214,226,${ri ? .55 : .85})`; g.textAlign = al; g.textBaseline = 'middle'; g.direction = enDir(); g.fillText(enTr(nm), al === 'right' ? x - 8 : x + 8, y);
    });
    { g.font = `italic ${Math.round(fs * .82)}px ${FONT.naskh}`; g.fillStyle = 'rgba(156,201,214,.42)'; g.textAlign = 'center'; [[35.9, 25.3], [34.55, 33.1]].forEach(([lo, la]) => { const [x, y] = P(lo, la); g.fillText(enTr('البحر'), x, y); }); }
    if (zf > .1) {
      const al = ((zf - .1) / .9).toFixed(3); g.font = `${Math.round(fs * .74)}px ${FONT.ui}`; g.textAlign = 'center';
      g.fillStyle = `rgba(222,160,112,${(.4 * al * (1 - seg(p, .84, .87))).toFixed(3)})`; { const [x, y] = P(41.1, 28.35); g.fillText(enTr('رمال النفود'), x, y); } // leaves as the Karbala inset opens over it
      g.fillStyle = `rgba(214,190,160,${(.38 * al).toFixed(3)})`; { const [x, y] = P(39.4, 31.55); g.fillText(enTr('بادية الشام'), x, y); }
    }
    // ----- Jabir's road, Medina → Karbala (Masar p46), arriving as the caravan reaches Medina -----
    const kj = smooth(seg(p, .5, .76));
    if (kj > 0) {
      const sj = kj * JC[JC.length - 1], [jlon, jlat, ji] = along(JROAD, JC, sj), A = [...JROAD.slice(0, ji), [jlon, jlat]];
      g.setLineDash([2, 6]); g.strokeStyle = `rgba(214,222,236,${(.55 * c01(kj * 8)).toFixed(3)})`; g.lineWidth = 1.3; line(A); g.stroke(); g.setLineDash([]);
      if (kj < 1) {
        const [x, y] = P(jlon, jlat), jh = wide ? 24 : 18, fa = c01(kj * 10) * c01((1 - kj) * 12);
        g.save(); g.globalAlpha = fa;
        g.fillStyle = 'rgba(0,0,0,.35)'; g.beginPath(); g.ellipse(x, y, jh * .22, jh * .07, 0, 0, TAU); g.fill();
        elder(g, x, y, jh, 1, 1, kj * 120, '#1a1414', 'rgba(230,236,248,.95)');
        label('جابر بن عبد الله', x + 9, y - jh * .55, 'left', `${Math.round(fs * .78)}px ${FONT.ui}`, 'rgba(226,232,240,.9)');
        g.restore();
      }
    }
    // ----- the road: faint ahead, bright where they have passed -----
    const pts = ROUTE.map(([lo, la]) => P(lo, la)), head = P(hlon, hlat);
    g.setLineDash([2, 5]); g.strokeStyle = 'rgba(239,229,218,.16)'; g.lineWidth = 1.2; g.beginPath(); pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.stroke(); g.setLineDash([]);
    const trail = [...pts.slice(0, hi), head];
    [[7, 'rgba(188,174,224,.2)'], [2.6, 'rgba(200,188,236,.95)']].forEach(([lw, c]) => { g.strokeStyle = c; g.lineWidth = lw; g.beginPath(); trail.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.stroke(); });
    if (s > S_K + .2 && zf > .5) { // the road to Sham: no station named in a checked text
      const [x, y] = P(40.4, 32.84), fa = c01((s - S_K - .2) * 1.5) * c01((zf - .5) * 3);
      g.save(); g.globalAlpha = fa; label('طريق الشام', x, y + 4, 'center', `${Math.round(fs * .82)}px ${FONT.ui}`, 'rgba(239,229,218,.85)'); g.restore();
    }
    // ----- Karbala: a soft red light where they were left -----
    { const [x, y] = P(KAR[0], KAR[1]), r = 30 + 26 * (1 - zf); g.globalCompositeOperation = 'lighter'; const gr = g.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, `rgba(227,147,127,${(.3 + .06 * Math.sin(t * 1.4)).toFixed(3)})`); gr.addColorStop(1, 'rgba(227,147,127,0)'); g.fillStyle = gr; g.fillRect(x - r, y - r, r * 2, r * 2); g.globalCompositeOperation = 'source-over'; }
    // ----- the caravan: 'Ali b. al-Husayn at the head (Holy.draw, 'above'), the camels behind, spaced in px -----
    const hh = wide ? Math.max(26, Math.min(36, Math.min(W, Hh) * .04)) : 24, cu = hh * .42, gap = cu * 1.75;
    const v = Math.abs(sAt(p + .004) - sAt(p - .004)), gait = c01(v * 40), ph = s * sc / (cu * .9);
    // before they set out the camels stand in a file at Karbala
    const pos = (u) => (u >= 0 ? along(ROUTE, RC, u) : [KAR[0] + u * .25 / COSL, KAR[1] + u * .97]); // waiting to the south, clear of the river and the names
    const at = (back) => { const q = pos(s - back / sc), b = pos(s - (back + 6) / sc), [x, y] = P(q[0], q[1]), [bx] = P(b[0], b[1]); return [x, y, x - bx]; };
    const dirOf = (dx) => (Math.abs(dx) < .3 ? (st.dir || -1) : (st.dir = dx > 0 ? 1 : -1));
    const amb = mix(.55, .32, night), ccol = lerp3([132, 100, 70], [84, 80, 104], night), rcol = [22, 17, 19], crim = night > .2 ? `rgba(214,224,246,${(.7 * night).toFixed(3)})` : 'rgba(250,214,180,.55)';
    // the escort (2:122): behind them, in sight; at the halt, spread around them like a guard
    const esc = c01(seg(p, .48, .5)) * (1 - c01(seg(p, .76, .79))), halt = smooth(seg(p, .6, .625)) * (1 - smooth(seg(p, .63, .655)));
    const C = { horse: ['#2b2320', '#15100e'], far: '#100c0b', man: ['#2a2321', '#140f0e'], rim: crim };
    const back = [];
    for (let i = 0; i < 4; i++) back.push(at(gap * (1.15 + i)));
    if (esc > 0) {
      g.save(); g.globalAlpha = esc;
      const hx = (head[0] + back[0][0] + back[3][0]) / 3, hy = (head[1] + back[0][1] + back[3][1]) / 3;
      [0, 1, 2].forEach((i) => {
        const [x, y, dx] = at(gap * (6.2 + i * 1.1)), a = (i / 3) * TAU + .6, rx = hx + Math.cos(a) * gap * 2.5, ry = hy + Math.sin(a) * gap * 1.6;
        const X = mix(x, rx, halt), Y = mix(y, ry, halt);
        S.husam.H.draw(g, X, Y, cu * .95, halt > .5 ? (Math.cos(a) > 0 ? -1 : 1) : dirOf(dx), { gait: gait * (1 - halt), ph: ph + i * 2, spear: 1 }, C, t);
      });
      g.restore();
    }
    for (let i = 3; i >= 0; i--) { const [x, y, dx] = back[i]; camel(g, x, y, cu, dirOf(dx), ph + i * 1.7, gait, ccol, rcol, crim); }
    if (night > 0) { g.globalCompositeOperation = 'lighter'; const r = gap * 4, gr = g.createRadialGradient(head[0], head[1], 0, head[0], head[1], r); gr.addColorStop(0, `rgba(150,170,220,${(.22 * night).toFixed(3)})`); gr.addColorStop(1, 'rgba(150,170,220,0)'); g.fillStyle = gr; g.fillRect(head[0] - r, head[1] - r, r * 2, r * 2); g.globalCompositeOperation = 'source-over'; }
    // ----- the cities and their names -----
    const reached = [true, s >= S_K - 1e-6, s >= S_D - 1e-6, s >= S_M - 1e-6];
    CITY.forEach((c) => {
      const [x, y] = P(c.at[0], c.at[1]), on = reached[c.k];
      if (x < -60 || x > W + 60 || y < -40 || y > Hh + 40) return;
      g.fillStyle = on ? '#f3d98f' : 'rgba(239,229,218,.32)';
      g.beginPath(); g.arc(x, y, 5, 0, TAU); g.fill();
      if (on) { g.strokeStyle = 'rgba(243,217,143,.5)'; g.lineWidth = 1; g.beginPath(); g.arc(x, y, 9, 0, TAU); g.stroke(); }
      const [ox, oy] = (zf < .5 && c.oc) || (!wide && c.om) || c.o, tx = x + ox, ty = y + oy, al = ox > 0 ? 'left' : 'right';
      label(c.n, tx, ty, al, `700 ${Math.round(fs * 1.22)}px ${FONT.naskh}`, on ? '#f6ecdf' : 'rgba(239,229,218,.5)');
      if (c.d && on) { g.font = `${Math.round(fs * .74)}px ${FONT.ui}`; g.strokeText(enTr(c.d), tx, ty + fs * 1.15); g.fillStyle = '#f3d98f'; g.fillText(enTr(c.d), tx, ty + fs * 1.15); }
    });
    if (window.Holy) Holy.draw(g, { who: 'sajjad', pose: 'above', x: head[0], y: head[1], h: hh, t, amb, glow: .5 });
    g.font = `${Math.round(fs * .7)}px ${FONT.ui}`; g.fillStyle = 'rgba(171,153,139,.75)'; g.textAlign = 'left'; g.textBaseline = 'alphabetic'; g.fillText(enTr('خريطة تقريبية'), wide ? W * .03 : W * .05, Hh - 18);
    const q = g.createRadialGradient(cx, cy, Math.min(W, Hh) * .35, cx, cy, Math.hypot(W, Hh) * .7); q.addColorStop(0, 'rgba(5,5,8,0)'); q.addColorStop(1, 'rgba(5,5,8,.6)'); g.fillStyle = q; g.fillRect(0, 0, W, Hh);
    // ----- the two insets, one morning: Medina (the caravan arrives), Karbala (Jabir at the grave) -----
    const km = ease.out(seg(p, .78, .84)), kk = ease.out(seg(p, .86, .9));
    if (km > 0 || kk > 0) {
      let RK, RM;
      if (wide) { const w = Math.min(370, W * .25), h = w * .62; RK = { x: W * .605 - w, y: Hh * .3, w, h }; RM = { x: W * .575 - w, y: Hh * .3 + h + Hh * .05, w, h }; }
      else { // phones: clear of the names of Karbala and Kufa (to their left) and of Medina's marker below
        const w = Math.min(W * .67, 262), h = w * .52, ky = P(KAR[0], KAR[1])[1] + 6;
        RK = { x: 10, y: ky, w, h }; RM = { x: W - 10 - w, y: ky + h + 10, w, h };
      }
      const frame = (R, k, city, txt, paint) => {
        if (k <= 0) return;
        const [cxp, cyp] = P(city[0], city[1]), ex = Math.max(R.x, Math.min(R.x + R.w, cxp)), ey = Math.max(R.y, Math.min(R.y + R.h, cyp));
        g.save(); g.globalAlpha = k;
        g.setLineDash([2, 4]); g.strokeStyle = 'rgba(243,217,143,.7)'; g.lineWidth = 1; g.beginPath(); g.moveTo(cxp, cyp); g.lineTo(ex, ey); g.stroke(); g.setLineDash([]);
        const yo = (1 - k) * 12, Q = { x: R.x, y: R.y + yo, w: R.w, h: R.h };
        g.fillStyle = 'rgba(0,0,0,.5)'; g.fillRect(Q.x + 4, Q.y + 6, Q.w, Q.h);
        g.save(); g.beginPath(); g.rect(Q.x, Q.y, Q.w, Q.h); g.clip(); paint(Q); g.restore();
        g.strokeStyle = 'rgba(243,217,143,.65)'; g.lineWidth = 1; g.strokeRect(Q.x + .5, Q.y + .5, Q.w - 1, Q.h - 1);
        label(txt, Q.x + Q.w - 10, Q.y + 16, 'right', `700 ${Math.round(fs * .95)}px ${FONT.naskh}`, '#f6ecdf');
        g.restore();
      };
      frame(RM, km, MED, `المدينة، ${arNum(20)} صفر`, (Q) => madina(g, Q, dawn, seg(p, .78, .92), t, st));
      frame(RK, kk, KAR, `كربلاء، ${arNum(20)} صفر`, (Q) => karbala(g, Q, dawn, seg(p, .86, .95), t));
    }
  },
};
function clampF(W, a, b) { return Math.max(a, Math.min(b, W * .012 + 4)); }
})();
