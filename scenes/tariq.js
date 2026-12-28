// الطريق: the road from Medina to Mecca and from Mecca to Karbala, station by station in al-Irshad's order (2:34–84). An
// approximate map (equirectangular, lon × cos 27°) over a painted relief: the Hejaz scarp along the Red Sea coast, the
// lava fields (harrat), the red sand of the Nafud, the plateau of Najd, the dark green of the Sawad along the Euphrates.
// The relief is painted once into a texture in map space and moved with the camera. al-Husayn travels at the head of
// the road (Holy.draw, pose 'above'). After Dhu Husam the camera closes in on Iraq; the road he did not take, «طريق
// العذيب والقادسية» to Kufa, shows dashed.
//   .03–.14 Medina → Mecca      .14–.3 the months in Mecca      .3–.88 Mecca → Karbala, station by station
//   after Dhu Husam the camera zooms on Iraq        .88– Karbala
// Sajjad Life: copied from Hussein Life with its captions; the trail and the reached stations re-keyed to the sahar
// lilac (#bcaee0), the ground to ash; his son 'Ali (Holy.draw 'sajjad', a little smaller) travels just behind him.
(() => {
const ST = [ // name, lon, lat, date tag, big; label offset [dx, dy] in px (desktop, phone) and side
  { n: 'المدينة', lon: 39.61, lat: 24.47, d: `آخر رجب ${arNum(60)}`, big: 1, o: [-12, 0], om: [-10, 0] },
  { n: 'مكّة', lon: 39.83, lat: 21.42, d: `${arNum(3)} شعبان ← ${arNum(8)} ذي الحجّة`, big: 1, o: [12, 0], om: [10, 0] },
  { n: 'الحاجر', lon: 41.25, lat: 25.15, o: [11, 0] },
  { n: 'زَرود', lon: 42.55, lat: 27.95, o: [11, 0] },
  { n: 'الثعلبية', lon: 42.95, lat: 28.75, o: [-11, 0] },
  { n: 'زُبالة', lon: 43.35, lat: 29.35, o: [11, 2] },
  { n: 'بطن العقبة', lon: 43.6, lat: 29.9, o: [-11, 5] },
  { n: 'شَراف', lon: 43.72, lat: 30.22, o: [-11, -3] },
  { n: 'ذو حُسُم', lon: 43.85, lat: 30.55, d: 'لقيه الحرّ', hus: 1, o: [12, 0], om: [10, 0] },
  { n: 'قصر بني مقاتل', lon: 43.62, lat: 32.15, o: [-14, 8] },
  { n: 'نينوى', lon: 43.95, lat: 32.55, o: [-18, 16], lead: 1 },
  { n: 'كربلاء', lon: 44.03, lat: 32.62, d: `الخميس ${arNum(2)} محرّم ${arNum(61)}`, big: 1, o: [-20, -30], om: [-16, -30], lead: 1 },
];
const DH = ST.findIndex((s) => s.hus);
const KUFA = { lon: 44.4, lat: 32.03 };
const ROAD_NOT = [[43.85, 30.55], [44.12, 31.05], [44.3, 31.45], [44.48, 31.75], [44.4, 32.03]];
const EUPH = [[41.2, 34.45], [42.2, 34.1], [42.6, 33.75], [43.5, 33.2], [44.05, 32.75], [44.33, 32.25], [44.5, 31.7], [45.1, 31.25], [45.9, 30.95], [46.7, 30.8], [47.3, 30.5]];
const TIGRIS = [[43.2, 34.6], [43.7, 34.0], [44.3, 33.4], [44.5, 33.1], [45.4, 32.5], [45.9, 32.2], [46.6, 31.4], [47.2, 31.0], [47.6, 30.5]];
const COAST = [[35.0, 29.5], [36.4, 28.2], [37.0, 27.4], [37.6, 26.6], [38.05, 24.1], [38.6, 23.3], [39.1, 22.3], [39.17, 21.5], [39.6, 20.6], [40.1, 19.9], [40.6, 19.0]];
const COSL = Math.cos(27 * Math.PI / 180);
const TX = { lon0: 35.4, lon1: 50.4, lat0: 18.8, lat1: 35.8 }; // the relief's extent; it fades out toward its edges, most to the east
// ---------- the relief: value noise, painted once into a texture in map space ----------
const hash = (x, y) => { let h = (Math.imul(x, 374761393) + Math.imul(y, 668265263)) | 0; h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const vn = (x, y) => { const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi, u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf), a = hash(xi, yi), b = hash(xi + 1, yi), c = hash(xi, yi + 1), d = hash(xi + 1, yi + 1); return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v; };
const fbm = (x, y) => .5 * vn(x, y) + .25 * vn(x * 2.03, y * 2.03) + .125 * vn(x * 4.1, y * 4.1) + .0625 * vn(x * 8.3, y * 8.3);
const polyAt = (P, lat) => { for (let i = 0; i < P.length - 1; i++) { const [a0, b0] = P[i], [a1, b1] = P[i + 1]; if ((lat - b0) * (lat - b1) <= 0 && b0 !== b1) return a0 + (a1 - a0) * (lat - b0) / (b1 - b0); } return lat > P[0][1] ? P[0][0] : P[P.length - 1][0]; };
const segDist = (P, x, y) => { let m = 1e9; for (let i = 0; i < P.length - 1; i++) { const [ax, ay] = P[i], [bx, by] = P[i + 1], dx = (bx - ax) * COSL, dy = by - ay, l = dx * dx + dy * dy, t = Math.max(0, Math.min(1, (((x - ax) * COSL) * dx + (y - ay) * dy) / l)), ex = (x - ax) * COSL - dx * t, ey = y - ay - dy * t; m = Math.min(m, ex * ex + ey * ey); } return Math.sqrt(m); };
const blobK = (lon, lat, cx, cy, rx, ry) => Math.exp(-(((lon - cx) / rx) ** 2 + ((lat - cy) / ry) ** 2));
// relief(ppd): a job that paints the texture row by row; step(ms) works for about ms and returns true when done.
// init() runs it in the background; the first frame finishes it if it is not done.
function relief(ppd) {
  const w = Math.round((TX.lon1 - TX.lon0) * COSL * ppd), h = Math.round((TX.lat1 - TX.lat0) * ppd), c = document.createElement('canvas'); c.width = w; c.height = h;
  const g = c.getContext('2d'), img = g.createImageData(w, h), px = img.data, HT = new Float32Array(w * h), KIND = new Float32Array(w * h * 4);
  let j1 = 0, j2 = 0, done = false;
  const row1 = (j) => {
    const lat = TX.lat1 - (j + .5) / ppd, coast = polyAt(COAST, lat);
    for (let i = 0; i < w; i++) {
      const lon = TX.lon0 + (i + .5) / ppd / COSL, n = fbm(lon * 2.2, lat * 2.2), k = j * w + i;
      const dIn = lon - coast;
      if (dIn < 0 && lat < 29.5) { HT[k] = -1; KIND[k * 4] = 1; continue; }
      const scarp = Math.exp(-(((dIn - .9) / .75) ** 2)) * (lat < 28.5 ? 1 : .5), ridge = scarp > .02 ? 1 - Math.abs(2 * fbm(lon * 3.1 + 7, lat * 3.1) - 1) : 0;
      const meso = smooth(c01((lat - 30.6 + (n - .5) * 1.4) * .55)) * c01((lon - 41.5 + (n - .5)) * .7);
      const nearR = lat > 29.6 && lon > 40.4 ? segDist(EUPH, lon, lat) : 9; // only where the rivers can be near
      const sawad = Math.max(Math.exp(-((nearR / .32) ** 2)), meso > 0 ? meso * Math.exp(-((segDist(TIGRIS, lon, lat) / .6) ** 2)) * .8 : 0, meso * .55);
      const nafud = blobK(lon, lat, 41.1, 28.35, 1.7, .55) + blobK(lon, lat, 45.6, 26.2, .45, 1.6) * .8; // the Nafud, and the Dahna's arc
      const harra = Math.max(blobK(lon, lat, 39.95, 23.5, .42, .95), blobK(lon, lat, 40.15, 25.65, .5, .42), blobK(lon, lat, 38.0, 26.7, .45, .42), blobK(lon, lat, 40.9, 22.6, .35, .5)) * (n > .38 ? 1 : .55);
      HT[k] = .1 * n + scarp * (.35 + .9 * ridge) + .12 * (1 - meso) * vn(lon * .8, lat * .8) - meso * .1 + (nafud > .05 ? nafud * .012 * Math.sin((lon * COSL * .7 - lat * .7) * 48 + n * 14) * vn(lon * 6, lat * 6) : 0);
      KIND[k * 4 + 1] = Math.min(1, sawad); KIND[k * 4 + 2] = Math.min(1, nafud); KIND[k * 4 + 3] = Math.min(1, harra);
    }
  };
  const row2 = (j) => {
    for (let i = 0; i < w; i++) {
      const k = j * w + i, o = k * 4, al = 255 * smooth(Math.min(1, i / ppd)) * smooth(Math.min(1, (w - 1 - i) / ppd / 4)) * smooth(Math.min(1, j / ppd / 1.4)) * smooth(Math.min(1, (h - 1 - j) / ppd / 1.4));
      if (KIND[o] > 0) { const n = vn(i * .08, j * .08); px[o] = 14 + n * 6; px[o + 1] = 27 + n * 8; px[o + 2] = 34 + n * 9; px[o + 3] = al; continue; }
      const hl = HT[j * w + Math.max(0, i - 1)], hr = HT[j * w + Math.min(w - 1, i + 1)], hu = HT[Math.max(0, j - 1) * w + i], hd = HT[Math.min(h - 1, j + 1) * w + i];
      const dx = (hr < -.5 ? HT[k] : hr) - (hl < -.5 ? HT[k] : hl), dy = (hd < -.5 ? HT[k] : hd) - (hu < -.5 ? HT[k] : hu);
      const sh = Math.max(.4, Math.min(1.5, 1 + (-dx - dy) * ppd * .4)); // light from the north-west
      const sw = KIND[o + 1], sd = KIND[o + 2], hv = KIND[o + 3];
      let r = 58, gg = 41, b = 30; // Najd: dun and brown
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

S.tariq = {
  init(el, st) {
    st.cv = el.querySelector('.cv'); st.g = st.cv.getContext('2d');
    st.job = relief(innerWidth >= 820 ? 84 : 62); // painted in the background, a few ms at a time
    const tick = () => { if (!st.job.step(10)) setTimeout(tick, 30); };
    setTimeout(tick, 600);
  },
  frame(p, t, el, st) {
    if (el.dataset.leg) { const [a, b] = el.dataset.leg.split(' ').map(Number); p = a + p * (b - a); } // one leg of the road: Mecca → Dhu Husam in «الطريق», Dhu Husam → Karbala in «النزول»
    const cv = st.cv; fit(cv);
    const W = cv.clientWidth, Hh = cv.clientHeight; if (W < 2 || Hh < 2) return;
    const g = st.g, d = cv.width / W, wide = W >= 820;
    g.setTransform(d, 0, 0, d, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; g.lineCap = 'round'; g.lineJoin = 'round';
    if (!st.tex) { st.job.step(1e9); st.tex = st.job.c; }
    // route progress, measured on the map (degrees), so the camera can move without changing it
    // the road's timetable: each station's arrival on p (the long desert legs pass quicker), departure = the last arrival
    // (Mecca: after the months there)
    const TP = [.03, .14, .38, .45, .49, .53, .57, .6, .64, .76, .82, .86], DEP = TP.map((v, i) => (i === 1 ? .3 : v));
    let si = 0; while (si < TP.length - 1 && p >= TP[si + 1]) si++;
    const fseg = si < TP.length - 1 ? smooth(seg(p, DEP[si], TP[si + 1])) : 0;
    // camera: the whole road, then closer on Iraq after Dhu Husam
    const zf = ease.io(seg(p, TP[DH], .8));
    const LON0 = 38.3, LON1 = 45.4, LAT0 = 20.7, LAT1 = 33.4;
    const mw = wide ? W * .54 : W * .92, mh = wide ? Hh * .86 : Hh * .56, s0 = Math.min(mh / (LAT1 - LAT0), mw / ((LON1 - LON0) * COSL));
    const sc = mix(s0, s0 * (wide ? 3.1 : 2.8), zf), lonC = mix((LON0 + LON1) / 2, 44.05, zf), latC = mix((LAT0 + LAT1) / 2, 31.75, zf);
    const cx = wide ? W * .31 : W * .5, cy = wide ? Hh * .5 : Hh * .68;
    const P = (lon, lat) => [cx + (lon - lonC) * COSL * sc, cy - (lat - latC) * sc];
    const line = (A) => { g.beginPath(); A.forEach(([lo, la], i) => { const [x, y] = P(lo, la); i ? g.lineTo(x, y) : g.moveTo(x, y); }); };
    // ----- the relief, the seas, the rivers -----
    g.fillStyle = '#08080b'; g.fillRect(0, 0, W, Hh);
    const [x0, y0] = P(TX.lon0, TX.lat1), [x1, y1] = P(TX.lon1, TX.lat0);
    g.imageSmoothingQuality = 'high'; g.drawImage(st.tex, x0, y0, x1 - x0, y1 - y0);
    st.pat = st.pat || g.createPattern(grainTile(), 'repeat');
    g.save(); g.globalCompositeOperation = 'overlay'; g.globalAlpha = .12; g.fillStyle = st.pat; g.fillRect(0, 0, W, Hh); g.restore();
    g.strokeStyle = 'rgba(156,201,214,.28)'; g.lineWidth = 1; line(COAST); g.stroke();
    [[EUPH, 'الفرات', [42.9, 33.62]], [TIGRIS, 'دجلة', [44.62, 33.5]]].forEach(([R, nm, at], ri) => {
      g.strokeStyle = 'rgba(156,201,214,.2)'; g.lineWidth = ri ? 5 : 8; line(R); g.stroke();
      g.strokeStyle = `rgba(170,214,226,${ri ? .5 : .85})`; g.lineWidth = ri ? 1.1 : 1.8; g.stroke();
      const [x, y] = P(at[0], at[1]); g.font = `${Math.round(clampF(W, 12, 15) * (ri ? .85 : .95))}px ${FONT.naskh}`; g.fillStyle = `rgba(170,214,226,${ri ? .55 : .85})`; g.textAlign = 'right'; g.textBaseline = 'middle'; g.direction = enDir(); g.fillText(enTr(nm), x - 8, y);
    });
    const fs = clampF(W, 13, 17);
    { const [x, y] = P(38.25, 22.6); g.font = `italic ${Math.round(fs * .82)}px ${FONT.naskh}`; g.fillStyle = 'rgba(156,201,214,.42)'; g.textAlign = 'center'; g.fillText(enTr('البحر'), x, y); }
    { const [x, y] = P(41.1, 28.35); if (zf < .9) { g.font = `${Math.round(fs * .74)}px ${FONT.ui}`; g.fillStyle = `rgba(222,160,112,${(.4 * (1 - zf)).toFixed(3)})`; g.textAlign = 'center'; g.fillText(enTr('رمال النفود'), x, y); } }
    // ----- Kufa, and the road he did not take -----
    const kv = P(KUFA.lon, KUFA.lat);
    g.strokeStyle = 'rgba(239,229,218,.6)'; g.lineWidth = 1.3; g.beginPath(); g.arc(kv[0], kv[1], 4.5, 0, TAU); g.stroke();
    g.fillStyle = 'rgba(239,229,218,.75)'; g.textAlign = 'left'; g.textBaseline = 'middle'; g.font = `${Math.round(fs * .95)}px ${FONT.naskh}`; g.fillText(enTr('الكوفة'), kv[0] + 10, kv[1] + 10);
    const pts = ST.map((s) => P(s.lon, s.lat)), reachedAt = (i) => i <= si;
    if (reachedAt(DH)) {
      const fade = seg(p, TP[DH], TP[DH] + .03);
      g.setLineDash([3, 6]); g.strokeStyle = `rgba(239,229,218,${(.5 * fade).toFixed(3)})`; g.lineWidth = 1.4; line(ROAD_NOT); g.stroke(); g.setLineDash([]);
      const u = P(44.22, 30.98); g.fillStyle = `rgba(239,229,218,${(.8 * fade).toFixed(3)})`; g.font = `${Math.round(fs * .78)}px ${FONT.ui}`; g.textAlign = 'left'; g.lineWidth = 3; g.strokeStyle = 'rgba(8,8,11,.7)'; const rn = enTr('طريق العذيب والقادسية'); g.strokeText(rn, u[0] + 8, u[1]); g.fillText(rn, u[0] + 8, u[1]);
    }
    // ----- the road: faint ahead, bright where he has passed -----
    g.setLineDash([2, 5]); g.strokeStyle = 'rgba(239,229,218,.16)'; g.lineWidth = 1.2; g.beginPath(); pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.stroke(); g.setLineDash([]);
    const trail = pts.slice(0, si + 1);
    const head = si < pts.length - 1 ? [mix(pts[si][0], pts[si + 1][0], fseg), mix(pts[si][1], pts[si + 1][1], fseg)] : pts[si];
    trail.push(head);
    [[7, 'rgba(188,174,224,.2)'], [2.6, 'rgba(200,188,236,.95)']].forEach(([lw, c]) => { g.strokeStyle = c; g.lineWidth = lw; g.beginPath(); trail.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.stroke(); });
    // ----- stations and their names -----
    const minor = (s) => !s.big && !s.hus;
    ST.forEach((s, i) => {
      const [x, y] = pts[i], on = reachedAt(i);
      if (x < -60 || x > W + 60 || y < -40 || y > Hh + 40) return;
      g.fillStyle = on ? (s.big ? '#f3d98f' : '#bcaee0') : 'rgba(239,229,218,.28)';
      g.beginPath(); g.arc(x, y, s.big ? 5 : 3.6, 0, TAU); g.fill();
      if (on && s.big) { g.strokeStyle = 'rgba(243,217,143,.5)'; g.lineWidth = 1; g.beginPath(); g.arc(x, y, 9, 0, TAU); g.stroke(); }
      if (!on) return;
      if (minor(s) && (!wide ? zf < .55 : false)) return; // phones: the minor stations only once the map is close
      if (minor(s) && i < DH && zf > .6) return; // close on Iraq the stations of the desert road leave the frame
      const [ox, oy] = (!wide && s.om) || s.o, tx = x + ox, ty = y + oy;
      if (s.lead) { g.strokeStyle = 'rgba(239,229,218,.45)'; g.lineWidth = 1; g.beginPath(); g.moveTo(x + Math.sign(ox) * 4, y + Math.sign(oy) * 4); g.lineTo(tx - Math.sign(ox) * 2, ty); g.stroke(); }
      g.textAlign = ox > 0 ? 'left' : 'right'; g.textBaseline = 'middle'; g.font = `${s.big ? 700 : 400} ${Math.round(s.big ? fs * 1.22 : fs * .98)}px ${FONT.naskh}`;
      g.lineWidth = 3; g.strokeStyle = 'rgba(8,8,11,.75)'; g.strokeText(enTr(s.n), tx, ty);
      g.fillStyle = s.big ? '#f6ecdf' : 'rgba(239,229,218,.92)'; g.fillText(enTr(s.n), tx, ty);
      if (s.d) { g.font = `${Math.round(fs * .74)}px ${FONT.ui}`; g.strokeText(enTr(s.d), tx, ty + fs * 1.15); g.fillStyle = s.hus ? '#bcaee0' : '#f3d98f'; g.fillText(enTr(s.d), tx, ty + fs * 1.15); }
    });
    // ----- Karbala when he arrives -----
    if (si === pts.length - 1) { const [x, y] = pts[pts.length - 1]; g.globalCompositeOperation = 'lighter'; const gr = g.createRadialGradient(x, y, 0, x, y, 54); gr.addColorStop(0, `rgba(227,147,127,${(.32 + .06 * Math.sin(t * 1.4)).toFixed(3)})`); gr.addColorStop(1, 'rgba(227,147,127,0)'); g.fillStyle = gr; g.fillRect(x - 54, y - 54, 108, 108); g.globalCompositeOperation = 'source-over'; }
    // ----- al-Husayn at the head of the road -----
    if (window.Holy) { const hh = Math.max(22, Math.min(40, Math.min(W, Hh) * .046)), bk = trail.length > 1 ? trail[trail.length - 2] : head, bl = Math.hypot(bk[0] - head[0], bk[1] - head[1]), back = bl > 1 ? [(bk[0] - head[0]) / bl, (bk[1] - head[1]) / bl] : [0, 1]; Holy.draw(g, { who: 'sajjad', pose: 'above', x: head[0] + back[0] * hh * .75 + back[1] * hh * .25, y: head[1] + back[1] * hh * .75 - back[0] * hh * .25, h: hh * .88, t, amb: .55, glow: .4 }); Holy.draw(g, { who: 'husayn', pose: 'above', x: head[0], y: head[1], h: hh, t, amb: .55, glow: .5 }); }
    g.font = `${Math.round(fs * .7)}px ${FONT.ui}`; g.fillStyle = 'rgba(171,153,139,.75)'; g.textAlign = 'left'; g.textBaseline = 'alphabetic'; g.fillText(enTr('خريطة تقريبية'), wide ? W * .03 : W * .05, Hh - 18);
    // a vignette
    const q = g.createRadialGradient(cx, cy, Math.min(W, Hh) * .35, cx, cy, Math.hypot(W, Hh) * .7); q.addColorStop(0, 'rgba(5,5,8,0)'); q.addColorStop(1, 'rgba(5,5,8,.6)'); g.fillStyle = q; g.fillRect(0, 0, W, Hh);
  },
};
function clampF(W, a, b) { return Math.max(a, Math.min(b, W * .012 + 4)); }
})();
