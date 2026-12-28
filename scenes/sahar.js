// الغلاف: السَّحَر, the last hour of the night over Medina (al-Irshad 2:143–144). The approved draft's hero (drawHero in
// proto/preview/sajjad-life-draft.html), built up in depth bands from far to near: a painted sky that turns from night to
// the violet of sahar over the whole scroll, Uhud and the low hills, two bands of palm groves with haze between them,
// al-Baqi' outside the town (a low wall, the mounds, the gharqad), two rows of flat roofs with their lamps waking one by
// one, his roof with its parapet, his mat and a lamp, and in front the ears of grain bending in the wind. 'Ali b.
// al-Husayn (Holy.draw, who 'sajjad') prays on the roof; the wind leans him like the ear of grain, «وكانت الريح تميّله
// بمنزلة السنبلة» (2:143). With the second quote a gust comes from the direction of al-Baqi' through the palms to him,
// «فهتف به هاتفٌ من ناحية البقيع يُسمع صوته ولا يُرى شخصه» (2:144): nothing is drawn of the voice but the wind and a pale
// light over al-Baqi'. Everything follows from p; t only twinkles the stars, flickers the lamps and sways the palms.
//   -.05–.3  the town at the last hour, the title        .03–.98  the camera comes down toward his roof (parallax by depth)
//   .28–.4   the title goes                              .4–.73   the first quote: he prays one rak'a (stand .42, ruku .5,
//            stand .545, sujud .575, sitting .61, sujud .632, stand .668)
//   .74–1.05 the second quote: the gust from al-Baqi' (.76–.9) and its light; he stands in qunut, hands raised
// Invented: the roof, the mat, the lamp, the planter of grain (all from the draft), Venus low in the east, the Milky Way,
// the clouds, 64 far and 24 near palms, the houses and the order their lamps light, the mounds and bushes of al-Baqi',
// its place to the east of his roof, the gust and the pale light.
(() => {
const R = rng(17);
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const lerp = (a, b, k) => a + (b - a) * k;
const bell = (k) => Math.sin(clamp(k) * Math.PI);
const mk = (w, h) => { const c = document.createElement('canvas'); c.width = Math.max(1, w); c.height = Math.max(1, h); return c; };
const mc = (A, B, k, a = 1) => `rgba(${(A[0] + (B[0] - A[0]) * k) | 0},${(A[1] + (B[1] - A[1]) * k) | 0},${(A[2] + (B[2] - A[2]) * k) | 0},${a})`;
function glow(g, x, y, r, rgb, a) {
  if (r <= 0 || a <= 0) return;
  const q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, `rgba(${rgb},${a})`); q.addColorStop(1, `rgba(${rgb},0)`);
  g.fillStyle = q; g.fillRect(x - r, y - r, r * 2, r * 2);
}
// a date palm: a tapered, slightly curved trunk and a crown of drooping fronds; bend leans it (wind)
function palm(g, x, y, s, bend, col) {
  const tx = x + bend * s * .28, ty = y - s, b0 = Math.max(.6, s * .032), b1 = Math.max(.4, s * .016);
  g.fillStyle = col; g.beginPath();
  g.moveTo(x - b0, y); g.quadraticCurveTo(x + bend * s * .04 - b0, y - s * .5, tx - b1, ty); g.lineTo(tx + b1, ty); g.quadraticCurveTo(x + bend * s * .04 + b0, y - s * .5, x + b0, y); g.fill();
  for (let i = 0; i < 9; i++) {
    const a = -Math.PI * (.06 + .88 * i / 8) + bend * .3, L = s * (.3 + .07 * Math.sin(i * 2.3 + x)), ca = Math.cos(a), sa = Math.sin(a);
    const ex = tx + ca * L + bend * L * .25, ey = ty + sa * L * .5 + L * .42 * ca * ca, cx = tx + ca * L * .55 + bend * L * .12, cy = ty + sa * L * .55 - L * .14, w = L * .075;
    g.beginPath(); g.moveTo(tx, ty); g.quadraticCurveTo(cx, cy - w, ex, ey); g.quadraticCurveTo(cx, cy + w, tx, ty); g.fill();
  }
}
// an ear of grain bending in the wind (the draft's)
function ear(g, x, y, s, bend, col) {
  const tx = x + bend * s * .55, ty = y - s;
  g.strokeStyle = col; g.lineWidth = Math.max(.8, s * .018); g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + bend * s * .1, y - s * .6, tx, ty); g.stroke();
  g.fillStyle = col; const ang = Math.atan2(ty - (y - s * .6), tx - (x + bend * s * .1));
  for (let i = 0; i < 6; i++) {
    const k = i / 6, bx = tx - Math.cos(ang) * s * .18 * k, by = ty - Math.sin(ang) * s * .18 * k;
    for (const sd of [-1, 1]) { g.beginPath(); g.ellipse(bx + Math.cos(ang + sd * 1.2) * s * .02, by + Math.sin(ang + sd * 1.2) * s * .02, s * .026, s * .012, ang + sd * .5, 0, TAU); g.fill(); }
  }
}
const STARS = Array.from({ length: 300 }, () => ({ x: R(), y: Math.pow(R(), 1.5), r: .4 + R() * 1.1, a: .25 + R() * .6, sp: .4 + R() * 1.4, ph: R() * TAU }));
const FARP = Array.from({ length: 64 }, () => ({ x: R() * 1.2 - .1, s: .45 + R() * .6, l: (R() - .5) * .35, ph: R() * TAU }));
const MIDP = Array.from({ length: 24 }, () => ({ x: R() * 1.2 - .1, s: .55 + R() * .55, l: (R() - .5) * .3, ph: R() * TAU }));
const row = (n, w0, w1, h0, h1, win) => { const A = []; let x = -.12; while (x < 1.15) { const w = w0 + R() * (w1 - w0); A.push({ x, w, h: h0 + R() * (h1 - h0), tone: R(), crest: R() > .55, wins: Array.from({ length: R() < win ? 1 + (R() < .4) : 0 }, () => ({ u: .2 + R() * .55, on: .02 + R() * .9, ph: R() * TAU })) }); x += w * (1 + R() * .08); } return A; };
const FART = row(0, .016, .042, .018, .042, .5), NEART = row(0, .04, .085, .045, .1, .75);
const TOWNP = Array.from({ length: 9 }, () => ({ x: R() * 1.1 - .05, s: .7 + R() * .5, l: (R() - .5) * .3, ph: R() * TAU }));
const MOUNDS = Array.from({ length: 34 }, () => ({ u: R(), v: R(), s: .6 + R() * .6 }));
const BUSH = Array.from({ length: 9 }, () => ({ u: R(), v: R() * .6, s: .7 + R() * .6 }));
const EARS = Array.from({ length: 34 }, () => ({ u: R(), s: .6 + R() * .5, ph: R() * 2 }));
const CRENEL = Array.from({ length: 40 }, () => R() > .35);
// his prayer, in p: [from, pose, hands raised]
const PRAY = [[-1, 'stand', 0], [.5, 'ruku', 0], [.545, 'stand', 0], [.575, 'sujud', 0], [.61, 'sit', 0], [.632, 'sujud', 0], [.668, 'stand', 0], [.74, 'stand', 1]];

S.sahar = {
  init(el, st) { st.cv = el.querySelector('.cv'); st.g = st.cv.getContext('2d'); },
  frame(p, t, el, st) {
    const cv = st.cv; fit(cv);
    const W = cv.clientWidth, Hh = cv.clientHeight; if (W < 2 || Hh < 2) return;
    const g = st.g, d = cv.width / W, wide = W >= 820;
    g.setTransform(d, 0, 0, d, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; g.lineCap = 'round'; g.lineJoin = 'round';
    const L = wide ? { ax: W * .25, ay: Hh * .87, hz: Hh * .6, fh: clamp(Hh * .21, 70, 190), dx: W * .09, bx: W * .43, bw: W * .11 }
      : { ax: W * .55, ay: Hh * .9, hz: Hh * .665, fh: clamp(Hh * .15, 60, 130), dx: W * .14, bx: W * .22, bw: W * .24 };
    const { ax, ay, hz, fh, bx, bw } = L;
    const dk = .1 + .9 * smooth(seg(p, -.02, 1.02)); // night → the violet of sahar
    const Z = 1 + (wide ? .42 : .26) * ease.io(seg(p, .03, .98));
    const wind = Math.sin(t * .55) * .6 + Math.sin(t * 1.3) * .25;
    // the gust from al-Baqi' (base coordinates): its front runs from al-Baqi' to him
    const GA = bell(seg(p, .74, .96)), gx = lerp(bx, ax, smooth(seg(p, .76, .9)));
    const gust = (x) => GA * .55 * Math.exp(-(((x - gx) / (W * .13)) ** 2));
    const layer = (k, fn) => { const s = 1 + (Z - 1) * k; g.save(); g.translate(ax, ay); g.scale(s, s); g.translate(-ax, -ay); fn(s); g.restore(); };
    // ----- the sky: night and sahar, cached per size, mixed by dk -----
    const key = `${cv.width}x${cv.height}`;
    if (st.key !== key) {
      st.key = key; const H2 = Math.ceil(hz + Hh * .14);
      const paint = (night) => {
        const c = mk(Math.ceil(W * d), Math.ceil(H2 * d)), q = c.getContext('2d'), r2 = rng(901); q.scale(d, d);
        let gr = q.createLinearGradient(0, 0, 0, hz);
        (night ? [[0, '#030308'], [.45, '#08071a'], [.82, '#18132a'], [1, '#271f3c']] : [[0, '#0b0a1d'], [.4, '#1d1839'], [.72, '#3e3260'], [.9, '#776190'], [1, '#b48d97']]).forEach(([k, cc]) => gr.addColorStop(k, cc));
        q.fillStyle = gr; q.fillRect(0, 0, W, H2);
        if (night) { // the Milky Way, faint, across the southern sky
          for (let i = 0; i < 90; i++) { const u = r2(), x = W * (u * .85 - .02), y = hz * (.04 + u * .7) + (r2() - .5) * hz * .14, rr = W * (.03 + r2() * .06); gr = q.createRadialGradient(x, y, 0, x, y, rr); gr.addColorStop(0, r2() < .2 ? 'rgba(2,2,6,.05)' : 'rgba(170,160,214,.038)'); gr.addColorStop(1, 'rgba(170,160,214,0)'); q.fillStyle = gr; q.fillRect(x - rr, y - rr, rr * 2, rr * 2); }
        } else { // the first light in the east, low; warmer at its heart
          gr = q.createRadialGradient(L.dx, hz, 0, L.dx, hz, Math.max(W, Hh) * .7); gr.addColorStop(0, 'rgba(176,146,206,.42)'); gr.addColorStop(1, 'rgba(176,146,206,0)'); q.fillStyle = gr; q.fillRect(0, 0, W, H2);
          gr = q.createRadialGradient(L.dx, hz, 0, L.dx, hz, Math.max(W, Hh) * .26); gr.addColorStop(0, 'rgba(246,192,160,.3)'); gr.addColorStop(1, 'rgba(246,192,160,0)'); q.fillStyle = gr; q.fillRect(0, 0, W, H2);
        }
        for (let i = 0; i < 9; i++) { // thin strata of cloud, lit from below at sahar
          const cx = L.dx + (r2() - .25) * W * .9, cy = hz - Hh * (.025 + r2() * .16), rx = W * (.08 + r2() * .2), ry = Hh * (.004 + r2() * .009), near = Math.exp(-Math.hypot((cx - L.dx) / (W * .5), (cy - hz) / (Hh * .2)));
          q.save(); q.translate(cx, cy); q.scale(rx, ry); gr = q.createRadialGradient(0, .3, 0, 0, 0, 1);
          gr.addColorStop(0, night ? 'rgba(10,9,18,.5)' : `rgba(${200 + near * 40 | 0},${150 + near * 30 | 0},${170 + near * 10 | 0},${(.12 + near * .35).toFixed(3)})`); gr.addColorStop(1, night ? 'rgba(10,9,18,0)' : 'rgba(200,150,170,0)');
          q.fillStyle = gr; q.beginPath(); q.arc(0, 0, 1, 0, TAU); q.fill(); q.restore();
        }
        return c;
      };
      st.night = paint(true); st.dawn = paint(false); st.H2 = H2;
    }
    g.drawImage(st.night, 0, 0, W, st.H2); g.globalAlpha = dk; g.drawImage(st.dawn, 0, 0, W, st.H2); g.globalAlpha = 1;
    for (const s of STARS) {
      const x = s.x * W, y = s.y * hz * .94, a = s.a * (.55 + .45 * Math.sin(t * s.sp + s.ph)) * (1 - s.y * .55) * (1 - dk * .8) * (1 - .8 * Math.exp(-Math.hypot((x - L.dx) / (W * .3), (y - hz) / (Hh * .3))));
      if (a < .02) continue; g.fillStyle = `rgba(236,232,240,${a.toFixed(3)})`; g.fillRect(x, y, s.r, s.r);
    }
    // Venus, the morning star, low in the east
    { const vx = L.dx + W * .07, vy = hz - Hh * .15; g.globalCompositeOperation = 'lighter'; glow(g, vx, vy, 14, '255,246,230', .18 + .22 * dk); g.globalCompositeOperation = 'source-over'; g.fillStyle = 'rgba(255,250,240,.95)'; g.beginPath(); g.arc(vx, vy, 1.6, 0, TAU); g.fill(); }
    // ----- far: Uhud and the low hills, haze at their feet -----
    layer(.04, () => {
      const SW = Math.max(W, Hh * 1.3), ridge = (f, col) => { g.fillStyle = col; g.beginPath(); g.moveTo(-W * .2, Hh * 1.3); for (let x = -W * .2; x <= W * 1.2; x += W / 140) g.lineTo(x, hz - Hh * f((x - W * .5) / SW + .5)); g.lineTo(W * 1.2, Hh * 1.3); g.closePath(); g.fill(); };
      ridge((u) => .013 + .009 * Math.sin(u * 9 + 1) + .005 * Math.sin(u * 23) + .088 * Math.exp(-(((u - .64) / .15) ** 2)) * (1 + .16 * Math.sin(u * 41)) + .03 * Math.exp(-(((u - .86) / .08) ** 2)), mc([16, 13, 25], [62, 52, 86], dk));
      ridge((u) => .006 + .006 * Math.sin(u * 13 + 4) + .003 * Math.sin(u * 37), mc([11, 10, 17], [40, 34, 56], dk));
      let q = g.createLinearGradient(0, hz - Hh * .06, 0, hz + Hh * .04); q.addColorStop(0, 'rgba(120,100,160,0)'); q.addColorStop(.6, `rgba(120,100,160,${(.1 + .22 * dk).toFixed(3)})`); q.addColorStop(1, 'rgba(120,100,160,0)'); g.fillStyle = q; g.fillRect(-W, hz - Hh * .06, W * 3, Hh * .1);
      q = g.createLinearGradient(0, hz, 0, Hh); q.addColorStop(0, mc([14, 12, 20], [38, 33, 50], dk)); q.addColorStop(1, '#07060a'); g.fillStyle = q; g.fillRect(-W, hz + Hh * .002, W * 3, Hh * 1.2);
    });
    // ----- the palm groves, two bands, haze between -----
    layer(.09, () => { const col = mc([13, 11, 20], [44, 38, 62], dk * .9); for (const P of FARP) palm(g, P.x * W, hz + Hh * .01, Hh * .032 * P.s, P.l + wind * .08 + Math.sin(t * .8 + P.ph) * .02 + gust(P.x * W), col); });
    layer(.15, () => { const q = g.createLinearGradient(0, hz - Hh * .02, 0, hz + Hh * .05); q.addColorStop(0, 'rgba(110,94,150,0)'); q.addColorStop(.7, `rgba(110,94,150,${(.08 + .16 * dk).toFixed(3)})`); q.addColorStop(1, 'rgba(110,94,150,0)'); g.fillStyle = q; g.fillRect(-W, hz - Hh * .02, W * 3, Hh * .07); });
    layer(.2, () => { const col = mc([10, 9, 15], [30, 26, 43], dk * .85); for (const P of MIDP) { if (Math.abs(P.x * W - bx) < bw * .55) continue; palm(g, P.x * W, hz + Hh * .045, Hh * .07 * P.s, P.l + wind * .1 + Math.sin(t * .7 + P.ph) * .025 + gust(P.x * W), col); } });
    // ----- al-Baqi': open ground outside the town, a low wall round the mounds, the gharqad; a pale light with the voice -----
    layer(.26, () => {
      const y0 = hz + Hh * .05, y1 = hz + Hh * .078, xl = bx - bw / 2, xr = bx + bw / 2, sk = bw * .06;
      let q = g.createLinearGradient(0, y0 - Hh * .01, 0, hz + Hh * .2); q.addColorStop(0, mc([20, 18, 27], [64, 57, 78], dk)); q.addColorStop(1, mc([10, 9, 14], [30, 27, 38], dk));
      g.fillStyle = q; g.beginPath(); g.moveTo(xl - bw * .5, y0 + Hh * .004); g.quadraticCurveTo(bx, y0 - Hh * .006, xr + bw * .5, y0 + Hh * .004); g.lineTo(xr + bw * 1.2, hz + Hh * .3); g.lineTo(xl - bw * 1.2, hz + Hh * .3); g.closePath(); g.fill(); // the open ground
      g.strokeStyle = mc([24, 21, 31], [76, 69, 90], dk, .3); g.lineWidth = Hh * .005; g.beginPath(); g.moveTo(bx - bw * .1, y1 + Hh * .002); g.quadraticCurveTo(bx - bw * .35, y1 + Hh * .05, bx - bw * .9, hz + Hh * .3); g.stroke(); // a path from the town
      for (const B of BUSH) { const x = lerp(xl - bw * .3, xr + bw * .3, B.u), y = y0 - Hh * .002 + B.v * Hh * .006, r = Hh * .007 * B.s; g.fillStyle = mc([9, 8, 13], [28, 25, 36], dk); for (const [ox, oy] of [[0, 0], [-.9, .35], [.9, .3], [0, -.7], [-.4, -.4]]) { g.beginPath(); g.arc(x + ox * r, y - r + oy * r, r * .75, 0, TAU); g.fill(); } }
      for (const [u, s2] of [[.22, 1], [.8, .85]]) palm(g, lerp(xl, xr, u), y0 + Hh * .002, Hh * .06 * s2, wind * .1 + gust(lerp(xl, xr, u)), mc([10, 9, 15], [32, 28, 44], dk));
      for (const M of MOUNDS) { // rows of low mounds, pale under the sky
        const y = lerp(y0 + Hh * .006, y1 - Hh * .003, M.v), x = lerp(xl - sk * M.v, xr + sk * M.v, M.u), rx = Hh * .0058 * M.s * (.75 + M.v * .5), ry = rx * .4;
        g.fillStyle = mc([34, 31, 42], [104, 96, 118], dk); g.beginPath(); g.ellipse(x, y, rx, ry, 0, Math.PI, TAU); g.fill();
        g.fillStyle = 'rgba(0,0,0,.3)'; g.fillRect(x - rx, y, rx * 2, Math.max(.6, ry * .3));
      }
      g.fillStyle = mc([16, 14, 21], [52, 47, 63], dk); g.beginPath(); g.moveTo(xl - sk, y1); g.lineTo(xl, y0); g.lineTo(xl + 2, y0); g.lineTo(xl - sk + 2, y1); g.fill(); g.beginPath(); g.moveTo(xr + sk, y1); g.lineTo(xr, y0); g.lineTo(xr - 2, y0); g.lineTo(xr + sk - 2, y1); g.fill();
      g.fillRect(xl - sk, y1 - Hh * .007, bw + sk * 2, Hh * .007); // the low wall in front
      g.fillStyle = `rgba(200,186,236,${(.05 + .18 * dk).toFixed(3)})`; g.fillRect(xl - sk, y1 - Hh * .007, bw + sk * 2, 1);
      if (GA > 0) { g.globalCompositeOperation = 'lighter'; glow(g, bx, y0 - Hh * .015, bw * .8, '196,186,236', .2 * GA); glow(g, bx, y0, bw * .32, '232,226,250', .13 * GA); g.globalCompositeOperation = 'source-over'; }
      const la = seg(p, .74, .8) * (1 - seg(p, 1, 1.05));
      if (la > 0) { g.font = `500 ${Math.round(clamp(W * .011, 11, 14))}px ${FONT.ui}`; g.textAlign = 'center'; g.textBaseline = 'bottom'; g.direction = enDir(); g.lineWidth = 3; g.strokeStyle = `rgba(8,8,12,${(.6 * la).toFixed(3)})`; g.strokeText(enTr('البقيع'), bx, y0 - Hh * .065); g.fillStyle = `rgba(222,214,246,${(.85 * la).toFixed(3)})`; g.fillText(enTr('البقيع'), bx, y0 - Hh * .065); }
    });
    // ----- the town: two rows of flat roofs; lamps wake in the windows one by one -----
    const lamps = [];
    const houses = (A, k, yb, sc, big) => layer(k, () => {
      for (const Hs of A) {
        const x = Hs.x * W, w = Hs.w * W, h = Hs.h * Hh, top = yb - h;
        if (x + w > bx - bw * (big ? .8 : .62) && x < bx + bw * (big ? .9 : .62)) continue; // the open ground before al-Baqi'
        g.fillStyle = mc(Hs.tone > .5 ? [17, 15, 23] : [14, 12, 19], Hs.tone > .5 ? [62, 55, 74] : [54, 48, 66], dk * sc); g.fillRect(x, top, w + 1, h + Hh * .12);
        g.fillStyle = `rgba(206,190,240,${(.05 + .16 * dk) * (big ? 1 : .7)})`; g.fillRect(x, top, w, 1); // the parapet's edge, toward the light
        if (big && Hs.crest && Hs.w > .06) { const rw = w * .38, rx = x + w * (Hs.tone > .5 ? .08 : .54), rh = h * .32; g.fillStyle = mc([13, 11, 18], [50, 44, 62], dk * sc); g.fillRect(rx, top - rh, rw, rh + 1); g.fillStyle = `rgba(206,190,240,${(.04 + .14 * dk).toFixed(3)})`; g.fillRect(rx, top - rh, rw, 1); }
        if (big) {
          g.fillStyle = mc([10, 9, 13], [40, 36, 48], dk * sc); g.fillRect(x, top - Hh * .006, w + 1, Hh * .006);
          if (Hs.crest) for (let c = 0; c < 5; c++) g.fillRect(x + w * (c + .3) / 5, top - Hh * .014, w * .07, Hh * .008);
          g.fillStyle = 'rgba(0,0,0,.35)'; for (let c = 0; c < 6; c++) g.fillRect(x + w * (c + .5) / 6 - 1.5, top + Hh * .008, 3, 2.5); // beam ends
          g.fillRect(x, top, 1.5, h);
        }
        for (const Wd of Hs.wins) {
          const wx = x + w * Wd.u, wy = top + h * (big ? .3 : .35), ww = big ? Math.max(3, w * .09) : Math.max(1.6, w * .1), wh = big ? Math.max(4, h * .18) : Math.max(2, h * .2), on = seg(p, Wd.on, Wd.on + .03);
          g.fillStyle = '#050407'; g.fillRect(wx - .5, wy - .5, ww + 1, wh + 1);
          if (on > 0) { const a = on * (.7 + .3 * Math.sin(t * 2.1 + Wd.ph) * Math.sin(t * 3.3 + Wd.ph)); g.fillStyle = `rgba(224,169,90,${(.85 * a).toFixed(3)})`; g.fillRect(wx, wy, ww, wh); lamps.push([k, wx + ww / 2, wy + wh / 2, h * (big ? .9 : .6), a]); }
          if (big) { g.fillStyle = 'rgba(30,20,14,.9)'; g.fillRect(wx + ww / 2 - .5, wy, 1, wh); }
        }
      }
    });
    houses(FART, .32, hz + Hh * .078, .85, false);
    layer(.42, () => { const q = g.createLinearGradient(0, hz + Hh * .05, 0, hz + Hh * .14); q.addColorStop(0, 'rgba(104,90,146,0)'); q.addColorStop(.6, `rgba(104,90,146,${(.06 + .12 * dk).toFixed(3)})`); q.addColorStop(1, 'rgba(104,90,146,0)'); g.fillStyle = q; g.fillRect(-W, hz + Hh * .05, W * 3, Hh * .09); });
    layer(.46, () => { const col = mc([9, 8, 13], [26, 23, 36], dk * .8); for (const P of TOWNP) { const x = P.x * W; if (x > bx - bw * .75 && x < bx + bw * .85) continue; palm(g, x, hz + Hh * .13, Hh * .11 * P.s, P.l + wind * .12 + Math.sin(t * .6 + P.ph) * .03 + gust(x), col); } });
    houses(NEART, .55, hz + Hh * .152, .9, true);
    g.globalCompositeOperation = 'lighter';
    for (const [k, x, y, r, a] of lamps) layer(k, () => glow(g, x, y, r, '224,169,90', .1 * a));
    g.globalCompositeOperation = 'source-over';
    // ----- his roof: the parapet behind him, the floor, the mat, the lamp -----
    const ph = PRAY.reduce((m, r) => (p >= r[0] ? r : m), PRAY[0]), pose = ph[1], hands = ph[2] * seg(p, .74, .78);
    const fl = .8 + .2 * Math.sin(t * 7) * Math.sin(t * 3.1), lx = ax + fh * .52, ly = ay - fh * .02;
    layer(1, () => {
      const yP = ay - fh * .36, yF = ay - fh * .21;
      g.fillStyle = mc([18, 15, 25], [44, 38, 56], dk * .7); g.fillRect(-W, yP, W * 3, yF - yP + 1);
      for (let c = 0, cw = fh * .34; c < CRENEL.length; c++) if (CRENEL[c]) g.fillRect(ax - fh * 4 + c * cw, yP - fh * .055, cw * .45, fh * .056);
      g.fillStyle = `rgba(206,190,240,${(.05 + .2 * dk).toFixed(3)})`; g.fillRect(-W, yP, W * 3, 1);
      let q = g.createLinearGradient(0, yF, 0, Hh * 1.2); q.addColorStop(0, mc([27, 23, 36], [56, 49, 68], dk * .6)); q.addColorStop(.5, '#0e0c13'); q.addColorStop(1, '#060508'); g.fillStyle = q; g.fillRect(-W, yF, W * 3, Hh * 1.3);
      g.fillStyle = 'rgba(0,0,0,.35)'; g.fillRect(-W, yF, W * 3, fh * .012);
      g.globalCompositeOperation = 'lighter';
      g.save(); g.translate(lx, ly); g.scale(1, .3); glow(g, 0, 0, fh * 1.6, '224,169,90', .2 * fl); g.restore(); // the pool of the lamp on the floor
      glow(g, lx, ly - fh * .2, fh * 1.1, '224,169,90', .07 * fl);
      g.globalCompositeOperation = 'source-over';
      // the mat, toward the qibla
      g.fillStyle = '#2c2238'; g.beginPath(); g.ellipse(ax - fh * .12, ay + 1, fh * .42, fh * .05, 0, 0, TAU); g.fill();
      g.strokeStyle = 'rgba(201,165,78,.28)'; g.lineWidth = 1; g.beginPath(); g.ellipse(ax - fh * .12, ay + 1, fh * .37, fh * .038, 0, 0, TAU); g.stroke();
      // the lamp
      g.fillStyle = '#2a2018'; g.beginPath(); g.ellipse(lx, ly, fh * .055, fh * .02, 0, 0, TAU); g.fill();
      g.beginPath(); g.moveTo(lx + fh * .05, ly - fh * .005); g.quadraticCurveTo(lx + fh * .08, ly - fh * .02, lx + fh * .085, ly - fh * .03); g.lineTo(lx + fh * .05, ly - fh * .018); g.fill();
      g.fillStyle = `rgba(255,226,170,${fl.toFixed(3)})`; g.beginPath(); g.ellipse(lx + fh * .08, ly - fh * .055, fh * .009, fh * .022 * fl, .25, 0, TAU); g.fill();
      // him: the wind leans him like an ear of grain while he stands
      const upright = pose === 'stand', lean = upright ? wind * .022 + gust(ax) * .07 : 0;
      g.save(); g.translate(ax, ay); g.rotate(lean); g.translate(-ax, -ay);
      if (window.Holy) Holy.draw(g, { who: 'sajjad', pose, x: ax, y: ay, h: fh, t, amb: .3 + .14 * dk, flip: !upright, arms: hands > .02 ? [[-.21, -.62 - .16 * hands], [.21, -.62 - .16 * hands]] : undefined });
      g.restore();
      g.globalCompositeOperation = 'lighter'; glow(g, lx + fh * .08, ly - fh * .06, fh * .22, '255,214,150', .45 * fl); g.globalCompositeOperation = 'source-over';
    });
    // ----- in front: the ears of grain in their planter, bending with the same wind -----
    layer(1.1, () => {
      for (const E of EARS) {
        const x = wide ? lerp(-W * .02, W * .52, E.u) : lerp(-W * .02, W * 1.02, E.u);
        if (Math.abs(x - ax) < fh * .45) continue;
        ear(g, x, Hh + 4, Hh * .12 * E.s, wind * .55 + Math.sin(t * 1.1 + E.ph) * .1 + gust(x) * 1.4, 'rgba(30,24,30,.96)');
      }
    });
    // a near palm frames the east (wide screens)
    if (wide) layer(1.3, () => palm(g, -W * .03, Hh * 1.05, Hh * .95, .32 + wind * .03 + gust(0) * .3, '#060509'));
    // a vignette
    const q = g.createRadialGradient(ax + W * .1, Hh * .6, Math.min(W, Hh) * .3, ax + W * .1, Hh * .6, Math.hypot(W, Hh) * .7);
    q.addColorStop(0, 'rgba(3,3,6,0)'); q.addColorStop(1, 'rgba(3,3,6,.55)'); g.fillStyle = q; g.fillRect(0, 0, W, Hh);
  },
};
})();
