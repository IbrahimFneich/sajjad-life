// الفراش: the night of the tenth at Karbala, as he tells it: «إنّي لجالسٌ في تلكَ العشيّةِ الّتي قُتلَ أبي في صبيحتِها، وعندي
// عمّتي زينبُ تمرّضني، إذِ اعتزلَ أبي في خباءٍ له وعندَه جُوَينٌ مولى أبي ذرٍّ … وهو يعالجُ سيفَه ويصلحُه» (al-Irshad 2:93).
// Inside his tent, looking out through the lifted door. Out there, apart, his father's small tent with a lamp: al-Husayn
// (Holy.draw, who 'husayn') comes back from his companions («فجزّاهم الحسينُ خيراً وانصرفَ إلى مضربِه») and sits at its door;
// Juwayn, a faceless silhouette, sits by it with the sword across his knees, working the blade. In here: a clay lamp, the
// goat-hair walls, a mattress on a rug; he lies on it, raised on a bolster (Holy.draw, who 'sajjad', 'lie'); Zaynab (a
// veiled silhouette, no disc) sits at his head and reaches to him; the lamp throws her shadow up the cloth. Dusk goes to
// night. Nothing of the next day. The camera starts tight on the father's tent through the door, draws back into the
// tent, then leans toward the door again over his shoulder. Everything follows from p; t only flickers the lamps, stars
// and fires, and moves Juwayn's hand along the blade.
//   -.05–.02 the door, the father's tent, Juwayn     .02–.2 al-Husayn walks back to his tent     .2–.24 he sits
//   .26–.56  the camera draws back: the lamp, the bed, Zaynab     .56–.78 the whole tent     .78–1.05 toward the door
// Invented: the tent's cloth and its woven band, the pole, the rug, the mattress, bolster and blanket, the lamp, Zaynab's
// reach, her shadow, the five far tents and the six figures by them, the moon's place, 90 far fires.
(() => {
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const lerp = (a, b, k) => a + (b - a) * k;
const lerp3 = (a, b, k) => a.map((v, i) => v + (b[i] - v) * k);
const css = (c, a = 1) => `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},${a})`;
const blob = (g, P) => { const n = P.length; let a = P[n - 1], b = P[0]; g.moveTo((a[0] + b[0]) / 2, (a[1] + b[1]) / 2); for (let i = 0; i < n; i++) { a = P[i]; b = P[(i + 1) % n]; g.quadraticCurveTo(a[0], a[1], (a[0] + b[0]) / 2, (a[1] + b[1]) / 2); } g.closePath(); };
const mk = (w, h) => { const c = document.createElement('canvas'); c.width = Math.max(1, w); c.height = Math.max(1, h); return c; };
function glow(g, x, y, r, rgb, a) {
  if (r <= 0 || a <= 0) return;
  const q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, `rgba(${rgb},${a})`); q.addColorStop(1, `rgba(${rgb},0)`);
  g.fillStyle = q; g.fillRect(x - r, y - r, r * 2, r * 2);
}
const R = rng(9361);
const STARS = Array.from({ length: 240 }, () => [R() * 2 - 1, R() ** 1.25, .5 + R() * .9, .2 + R() * .6, R() * TAU, .4 + R() * 1.4]);
const FIRES = Array.from({ length: 90 }, () => [R() * 2 - 1, R(), .35 + R() * .65, R() * TAU, 2 + R() * 3]);
const CLOUD = Array.from({ length: 6 }, () => [R() * 2 - 1, .15 + R() * .55, .12 + R() * .2, .006 + R() * .012]);
// the camp beyond: [x in door widths from the door's centre, depth 0 (horizon) .. 1 (the father's tent's row), size, lamp]
const CAMP = [[-1.9, .62, .95, .8], [-1.15, .3, .8, .7], [-.55, .12, .7, 0], [.95, .26, .75, .55], [1.7, .5, .9, 0]];
const FOLK = [[-1.02, .3, .3], [-1.3, .31, .7], [-1.48, .3, .1], [.82, .26, .5], [1.08, .27, .9], [-.4, .13, .2]]; // [x, depth, phase]
const TUFT = Array.from({ length: 14 }, () => [R() * 2 - 1, R(), .5 + R() * .6, R()]);
// a seated woman, veiled head to foot, leaning toward the right (units of her seated height, base at 0)
const ZV = [[-.46, 0], [-.48, -.14], [-.41, -.34], [-.33, -.52], [-.27, -.68], [-.22, -.8], [-.14, -.92], [-.03, -.99], [.08, -.97], [.16, -.89], [.19, -.79], [.17, -.7], [.25, -.6], [.34, -.44], [.43, -.24], [.5, -.08], [.5, 0]];
// a man seated cross-legged, front view, a head-cloth (units of his seated height)
const JW = [[-.52, 0], [-.54, -.08], [-.38, -.2], [-.31, -.42], [-.27, -.6], [-.2, -.67], [-.12, -.7], [-.13, -.8], [-.1, -.93], [0, -.98], [.1, -.93], [.13, -.8], [.12, -.7], [.2, -.67], [.27, -.6], [.31, -.42], [.38, -.2], [.54, -.08], [.52, 0]];
// a man standing at prayer, far off (units of his height)
const ST = [[-.13, 0], [-.15, -.35], [-.13, -.62], [-.12, -.8], [-.06, -.86], [.07, -.86], [.11, -.8], [.12, -.6], [.14, -.32], [.13, 0]];
// the moon two nights short of full, lit on the right (Khiyam's)
function moonCanvas(mr) {
  const n = Math.ceil(mr * 2 + 4), c = mk(n, n), g = c.getContext('2d'), o = n / 2;
  let q = g.createRadialGradient(o + mr * .3, o - mr * .2, 0, o, o, mr);
  q.addColorStop(0, '#fbf8ef'); q.addColorStop(.8, '#e8e2d2'); q.addColorStop(1, '#cfc7b4');
  g.fillStyle = q; g.beginPath(); g.arc(o, o, mr, -Math.PI / 2, Math.PI / 2); g.ellipse(o, o, mr * .42, mr, 0, Math.PI / 2, Math.PI * 1.5); g.fill();
  g.save(); g.clip();
  [[.25, -.2, .3, .16], [-.05, .25, .24, .14], [.35, .3, .18, .1]].forEach(([dx, dy, r, a]) => { q = g.createRadialGradient(o + dx * mr, o + dy * mr, 0, o + dx * mr, o + dy * mr, r * mr); q.addColorStop(0, `rgba(120,118,112,${a * 1.8})`); q.addColorStop(1, 'rgba(120,118,112,0)'); g.fillStyle = q; g.fillRect(0, 0, n, n); });
  g.restore();
  g.fillStyle = 'rgba(70,72,86,.18)'; g.beginPath(); g.ellipse(o, o, mr * .42, mr, 0, Math.PI / 2, Math.PI * 1.5); g.arc(o, o, mr, Math.PI * 1.5, Math.PI / 2, true); g.fill();
  return c;
}
// a goat-hair tent seen from the front, its door lit when a lamp burns inside (Khiyam's shape); hw: half-width
function tent(g, X, Y, hw, lamp, nk, t, i) {
  const s = hw / 3.3, fl = lamp ? lamp * (.84 + .16 * Math.sin(t * 2.7 + i * 1.9) * Math.sin(t * 4.3 + i)) : 0;
  const body = new Path2D();
  body.moveTo(X - 3.3 * s, Y); body.lineTo(X - 2.9 * s, Y - 1.4 * s); body.quadraticCurveTo(X - 1.6 * s, Y - 2.25 * s, X, Y - 2.6 * s);
  body.quadraticCurveTo(X + 1.6 * s, Y - 2.25 * s, X + 2.9 * s, Y - 1.4 * s); body.lineTo(X + 3.3 * s, Y); body.closePath();
  g.fillStyle = css(lerp3([44, 34, 40], [19, 13, 12], nk)); g.fill(body);
  g.fillStyle = css(lerp3([150, 130, 160], [132, 140, 160], nk), .07 + .05 * (1 - nk)); g.beginPath(); g.moveTo(X - 2.9 * s, Y - 1.4 * s); g.quadraticCurveTo(X - 1.6 * s, Y - 2.25 * s, X, Y - 2.6 * s); g.lineTo(X - .2 * s, Y - 2.2 * s); g.quadraticCurveTo(X - 1.5 * s, Y - 1.9 * s, X - 2.5 * s, Y - 1.2 * s); g.closePath(); g.fill();
  g.strokeStyle = 'rgba(0,0,0,.35)'; g.lineWidth = Math.max(.5, s * .025); g.beginPath();
  for (const u of [-2.1, -1.2, 1.2, 2.1]) { g.moveTo(X + u * s, Y); g.lineTo(X + u * s * .92, Y - (2.6 - Math.abs(u) * .42) * s); }
  g.stroke();
  if (fl > 0) {
    g.save(); g.clip(body); g.globalCompositeOperation = 'lighter';
    const gr = g.createRadialGradient(X, Y - .6 * s, 0, X, Y - .6 * s, 2.8 * s); gr.addColorStop(0, `rgba(200,110,50,${(.42 * fl).toFixed(3)})`); gr.addColorStop(1, 'rgba(200,110,50,0)');
    g.fillStyle = gr; g.fillRect(X - 3.4 * s, Y - 2.7 * s, 6.8 * s, 2.8 * s); g.restore();
    g.save(); g.globalCompositeOperation = 'lighter'; g.translate(X, Y + .4 * s); g.scale(1, .28); glow(g, 0, 0, 4.4 * s, '230,130,60', .3 * fl); g.restore();
  }
  const dw = .62 * s, dh = 1.5 * s;
  if (fl > 0) { const gr = g.createLinearGradient(0, Y - dh, 0, Y); gr.addColorStop(0, `rgba(255,170,90,${(.55 * fl).toFixed(3)})`); gr.addColorStop(1, `rgba(255,214,150,${(.95 * fl).toFixed(3)})`); g.fillStyle = gr; }
  else g.fillStyle = '#070505';
  g.beginPath(); g.moveTo(X - dw, Y); g.lineTo(X - dw * .7, Y - dh); g.lineTo(X + dw * .7, Y - dh); g.lineTo(X + dw, Y); g.closePath(); g.fill();
  return fl;
}

S.firash = {
  init(el, st) { st.cv = el.querySelector('.cv'); st.g = st.cv.getContext('2d'); },
  frame(p, t, el, st) {
    const cv = st.cv; fit(cv);
    const w = cv.clientWidth, h = cv.clientHeight; if (w < 2 || h < 2) return;
    const g = st.g, d = cv.width / w, wide = w >= 820;
    g.setTransform(d, 0, 0, d, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; g.lineCap = 'round'; g.lineJoin = 'round';
    // ----- the layout at the whole-tent framing (z = 1: world = screen) -----
    const L = wide
      ? { fy: h * .64, ox: w * .3, ow: w * .2, oy0: h * .16, hz: h * .5, tent: { x: w * .275, y: h * .585, hw: w * .085 }, hus: h * .105, juw: h * .056,
        bed: { x0: w * .15, x1: w * .53, y: h * .8, md: h * .05, mh: h * .034 }, him: { x: w * .35, h: h * .35 }, zay: h * .215, lamp: [w * .5, h * .905], pole: w * .6,
        rug: [w * .08, w * .64, w * .01, w * .74], tight: [3, w * .25, h * .5], end: [1.35, w * .36, h * .38], moon: h * .022 }
      : { fy: h * .77, ox: w * .52, ow: w * .52, oy0: h * .45, hz: h * .64, tent: { x: w * .45, y: h * .712, hw: w * .24 }, hus: h * .095, juw: h * .05,
        bed: { x0: w * .07, x1: w * .8, y: h * .895, md: h * .033, mh: h * .025 }, him: { x: w * .47, h: w * .6 }, zay: h * .14, lamp: [w * .89, h * .905], pole: 0,
        rug: [-w * .05, w * 1.05, -w * .1, w * 1.1], tight: [2.4, w * .5, h * .72], end: [1.3, w * .52, h * .66], moon: h * .016 };
    const O = { x: L.ox, y: (L.oy0 + L.fy) / 2 }, oh = L.fy - L.oy0;
    const nk = smooth(seg(p, -.05, .62)); // dusk to night
    const fl = .86 + .14 * Math.sin(t * 6.3) * Math.sin(t * 3.9 + 1); // the lamp in here
    // ----- the camera: tight on the father's tent through the door, back into the tent, then toward the door again -----
    const C = [w / 2, h / 2], T0 = [L.tent.x, L.tent.y - L.tent.hw * .35];
    const pcFor = (z, ax, ay) => { const ze = z ** .62; return [O.x - (ax - (T0[0] - O.x) * ze - C[0]) / z, O.y - (ay - (T0[1] - O.y) * ze - C[1]) / z]; };
    const kOut = ease.io(seg(p, .26, .56)), kIn = ease.io(seg(p, .78, 1.05));
    const z = Math.exp(lerp(lerp(Math.log(L.tight[0]), 0, kOut), Math.log(L.end[0]), kIn));
    const pc = pcFor(z, lerp(lerp(L.tight[1], T0[0], kOut), L.end[1], kIn), lerp(lerp(L.tight[2], T0[1], kOut), L.end[2], kIn));
    const SO = [(O.x - pc[0]) * z + C[0], (O.y - pc[1]) * z + C[1]]; // the door's centre on screen
    const lay = (e) => { const s = z ** e; g.setTransform(d * s, 0, 0, d * s, d * (SO[0] - O.x * s), d * (SO[1] - O.y * s)); return s; };
    const inside = () => g.setTransform(d * z, 0, 0, d * z, d * (C[0] - pc[0] * z), d * (C[1] - pc[1] * z));
    // ===== out through the door =====
    // the sky, from the afterglow to night (screen space, down to the horizon)
    const sF = z ** .3, hzS = SO[1] + (L.hz - O.y) * sF;
    const top = lerp3([16, 13, 30], [3, 4, 10], nk), mid = lerp3([48, 36, 70], [9, 10, 22], nk), hor = lerp3([126, 84, 98], [32, 24, 40], nk);
    let q = g.createLinearGradient(0, 0, 0, hzS); q.addColorStop(0, css(top)); q.addColorStop(.6, css(mid)); q.addColorStop(1, css(hor));
    g.fillStyle = q; g.fillRect(0, 0, w, Math.max(1, hzS + 1));
    lay(.3);
    for (const [u, v, rx, ry] of CLOUD) { // thin strata, lit rose at dusk, dark at night
      const cx = O.x + u * w * .9, cy = L.hz * (1 - v * .9);
      g.save(); g.translate(cx, cy); g.scale(w * rx, h * ry); const gr = g.createRadialGradient(0, 0, 0, 0, 0, 1);
      gr.addColorStop(0, nk < .5 ? `rgba(176,122,140,${(.22 * (1 - nk * 2)).toFixed(3)})` : `rgba(10,10,20,${(.45 * (nk - .5) * 2).toFixed(3)})`); gr.addColorStop(1, 'rgba(10,10,20,0)');
      g.fillStyle = gr; g.beginPath(); g.arc(0, 0, 1, 0, TAU); g.fill(); g.restore();
    }
    const mx = O.x - L.ow * .26, my = L.oy0 + oh * .2 - h * .025 * p;
    for (const [sx, sy, sr, sa, sp, sw] of STARS) {
      const x = O.x + sx * w * 1.1, y = sy * (L.hz - h * .015), dm = Math.hypot(x - mx, y - my) / L.moon; if (dm < 3) continue;
      const a = sa * (.55 + .45 * Math.sin(t * sw + sp)) * nk ** 1.5 * (1 - .6 * sy) * Math.min(1, (dm - 3) / 5);
      if (a > .02) { g.fillStyle = `rgba(236,232,222,${a.toFixed(3)})`; g.fillRect(x, y, sr / sF, sr / sF); }
    }
    { const key = `${cv.width}x${cv.height}`; if (st.key !== key) { st.key = key; st.moon = moonCanvas(L.moon * d * 1.4); } }
    glow(g, mx, my, L.moon * 9, '170,180,200', .16 * (.4 + .6 * nk));
    g.globalAlpha = .55 + .45 * nk; g.drawImage(st.moon, mx - st.moon.width / d / 2.8, my - st.moon.height / d / 2.8, st.moon.width / d / 1.4, st.moon.height / d / 1.4); g.globalAlpha = 1;
    // the ground (screen space from the horizon), then the river's thin light and the army's fires along it
    g.setTransform(d, 0, 0, d, 0, 0);
    q = g.createLinearGradient(0, hzS, 0, h); q.addColorStop(0, css(lerp3([70, 52, 62], [26, 20, 26], nk))); q.addColorStop(.12, css(lerp3([40, 30, 34], [15, 11, 12], nk))); q.addColorStop(1, css(lerp3([24, 18, 18], [9, 7, 8], nk)));
    g.fillStyle = q; g.fillRect(0, hzS, w, h - hzS);
    st.pat = st.pat || g.createPattern(grainTile(), 'repeat');
    g.save(); g.globalCompositeOperation = 'overlay'; g.globalAlpha = .07; g.fillStyle = st.pat; g.fillRect(0, hzS, w, h - hzS); g.restore();
    lay(.3);
    g.fillStyle = `rgba(150,166,186,${(.22 + .2 * nk).toFixed(3)})`; g.fillRect(O.x - w * 2, L.hz - .6, w * 4, 1.1);
    if (!st.fire) { const c = mk(64, 64), q2 = c.getContext('2d'), gr = q2.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, 'rgba(255,150,70,.32)'); gr.addColorStop(1, 'rgba(255,150,70,0)'); q2.fillStyle = gr; q2.fillRect(0, 0, 64, 64); st.fire = c; }
    g.globalCompositeOperation = 'lighter'; g.fillStyle = 'rgb(255,214,150)';
    for (const [fx, fv, k, ph, sp] of FIRES) {
      const x = O.x + fx * w * 1.3, y = L.hz + .8 + fv * h * .005, a = k * (.25 + .5 * nk) * (.65 + .35 * Math.sin(t * sp + ph) * Math.sin(t * sp * .7 + ph * 2)), r = h * .006 / sF;
      g.globalAlpha = a; g.drawImage(st.fire, x - r * 2, y - r * 2, r * 4, r * 4); g.fillRect(x - .4, y - 1.2, .8, 1.2);
    }
    g.globalAlpha = 1; g.globalCompositeOperation = 'source-over';
    // ----- the camp, apart, and his father's tent -----
    const sM = lay(.62), TY = L.tent.y, rowY = (k) => lerp(L.hz + h * .004, TY, k);
    CAMP.forEach(([dx, k, sz, lamp], i) => tent(g, O.x + dx * L.ow, rowY(k), L.tent.hw * sz * (.38 + .62 * k), lamp, nk, t, i));
    FOLK.forEach(([dx, k, ph]) => { // the companions by their tents, standing in the dark
      const fh = L.hus * (.38 + .62 * k) * .8, x = O.x + dx * L.ow, y = rowY(k) + h * .003;
      g.save(); g.translate(x, y); g.scale(fh, fh); g.fillStyle = 'rgba(240,160,90,.3)'; g.beginPath(); blob(g, ST.map(([a, b]) => [a + .03, b - .01])); g.arc(.05, -.91, .07, 0, TAU); g.fill();
      g.fillStyle = '#120c0b'; g.beginPath(); blob(g, ST); g.fill(); g.beginPath(); g.arc(0, -.92, .068, 0, TAU); g.fill(); g.restore();
    });
    const fl2 = tent(g, L.tent.x, TY, L.tent.hw, 1, nk, t, 7);
    g.save(); g.globalCompositeOperation = 'lighter'; glow(g, L.tent.x, TY - L.tent.hw * .2, L.tent.hw * 1.6, '255,170,90', .16 * fl2); g.restore();
    // the lamp inside his father's tent, at the back of the open door
    { const s = L.tent.hw / 3.3; g.fillStyle = '#3a2618'; g.beginPath(); g.ellipse(L.tent.x + s * .25, TY - s * .32, s * .16, s * .06, 0, 0, TAU); g.fill();
      g.fillStyle = `rgba(255,236,190,${fl2.toFixed(3)})`; g.beginPath(); g.ellipse(L.tent.x + s * .33, TY - s * .45, s * .045, s * .11 * fl2, 0, 0, TAU); g.fill(); }
    // Juwayn: seated by the door, the sword across his knees, his hand working along the blade
    { const jh = L.juw, jx = L.tent.x + L.tent.hw * (wide ? .78 : .72), jy = TY + h * .006;
      g.save(); g.translate(jx, jy); g.scale(jh, jh);
      g.fillStyle = 'rgba(250,170,96,.42)'; g.beginPath(); blob(g, JW.map(([a, b]) => [a - .035, b - .01])); g.fill();
      g.fillStyle = '#100a09'; g.beginPath(); blob(g, JW); g.fill();
      const u = .5 + .42 * Math.sin(t * 2.1), bx = lerp(-.2, .9, u), by = lerp(-.3, -.37, u);
      g.strokeStyle = '#2a201a'; g.lineWidth = .075; g.beginPath(); g.moveTo(-.44, -.28); g.lineTo(-.24, -.3); g.stroke(); // the grip
      g.strokeStyle = '#8a6a34'; g.lineWidth = .05; g.beginPath(); g.moveTo(-.24, -.36); g.lineTo(-.24, -.24); g.stroke(); // the guard
      const bl = g.createLinearGradient(-.24, 0, 1, 0); bl.addColorStop(0, '#d9cdb4'); bl.addColorStop(.5, '#8f887c'); bl.addColorStop(1, '#c8bca4');
      g.strokeStyle = bl; g.lineWidth = .045; g.beginPath(); g.moveTo(-.22, -.3); g.lineTo(.98, -.375); g.stroke();
      g.globalCompositeOperation = 'lighter'; glow(g, bx, by, .16, '255,226,170', .55 * (.5 + .5 * Math.abs(Math.cos(t * 2.1)))); g.globalCompositeOperation = 'source-over';
      g.fillStyle = '#16100d'; g.beginPath(); g.moveTo(.18, -.64); g.quadraticCurveTo(.42, -.56, bx + .04, by - .07); g.lineTo(bx - .05, by + .02); g.quadraticCurveTo(.3, -.45, .1, -.5); g.closePath(); g.fill(); // his sleeve
      g.restore(); }
    // al-Husayn: back from his companions to his tent (.02–.2), then seated at its door
    if (window.Holy) {
      const hh = L.hus, sx = L.tent.x - L.tent.hw * .14, x0 = O.x - L.ow * .78, wk = clamp((p - .02) / .18), sitK = smooth(seg(p, .2, .235));
      const x = lerp(x0, sx, ease.io(wk) * .85 + wk * .15), y = TY + h * .008;
      if (sitK < 1) Holy.draw(g, { who: 'husayn', pose: 'walk', x, y, h: hh, t, phase: x / (hh * .9), amb: .34, alpha: (1 - sitK) * smooth(seg(p, -.02, .03)) });
      if (sitK > 0) Holy.draw(g, { who: 'husayn', pose: 'sit', x: sx, y, h: hh, t, amb: .38, alpha: sitK });
    }
    // ----- near the door: our tent's rope and its stake, dry tufts -----
    const sN = lay(.85);
    for (const [u, v, k, ph] of TUFT) {
      const x = O.x + u * L.ow * 1.4, y = lerp(TY + h * .02, L.fy - h * .004, v), s = h * .022 * k * (.6 + v * .6);
      g.strokeStyle = css(lerp3([60, 46, 44], [22, 16, 15], nk)); g.lineWidth = Math.max(.6, s * .08) / sN;
      for (let i = 0; i < 6; i++) { const a = (i / 5 - .5) * 1.8 + Math.sin(ph * 20 + i) * .2; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + Math.sin(a) * s * .2, y - s * .3, x + Math.sin(a) * s * .6, y - Math.cos(a) * s * .55); g.stroke(); }
    }
    { const sx = O.x + L.ow * .42, sy = L.fy - (L.fy - TY) * .18;
      g.strokeStyle = 'rgba(150,122,96,.5)'; g.lineWidth = Math.max(1, h * .0022); g.beginPath(); g.moveTo(O.x + L.ow * .9, L.oy0 - h * .06); g.quadraticCurveTo(O.x + L.ow * .62, (L.oy0 + sy) / 2, sx, sy); g.stroke();
      g.fillStyle = '#2a1c14'; g.fillRect(sx - h * .003, sy - h * .01, h * .006, h * .016); }
    // ===== in the tent =====
    inside();
    const oL = L.ox - L.ow / 2, oR = L.ox + L.ow / 2, ot = L.oy0, ow = L.ow, [lx, ly] = L.lamp;
    const door = new Path2D();
    door.moveTo(oL, L.fy + 1); door.lineTo(oL + ow * .03, ot + oh * .05); door.quadraticCurveTo(L.ox, ot + oh * .1, oR - ow * .06, ot + oh * .03);
    door.quadraticCurveTo(oR + ow * .03, ot + oh * .25, oR - ow * .13, ot + oh * .52); door.quadraticCurveTo(oR - ow * .07, ot + oh * .8, oR + ow * .02, L.fy + 1); door.closePath();
    const wall = new Path2D(); wall.rect(-w, -h, w * 3, L.fy + h); wall.addPath(door);
    g.save(); g.clip(wall, 'evenodd');
    // the cloth: woven strips of goat hair, the sag between the ropes' pulls, a woven band
    q = g.createLinearGradient(0, 0, 0, L.fy); q.addColorStop(0, '#0d0907'); q.addColorStop(1, '#1d140f'); g.fillStyle = q; g.fillRect(-w, -h, w * 3, L.fy + h);
    const sh = h * (wide ? .052 : .04);
    for (let y = L.fy, i = 0; y > -h * .2; y -= sh, i++) {
      g.fillStyle = i % 2 ? 'rgba(255,214,170,.028)' : 'rgba(0,0,0,.12)'; g.fillRect(-w, y - sh, w * 3, sh);
      g.fillStyle = 'rgba(0,0,0,.4)'; g.fillRect(-w, y - sh, w * 3, Math.max(.8, h * .0014));
    }
    const fw = w * (wide ? .1 : .22);
    for (let x = -w; x < w * 2; x += fw) { q = g.createLinearGradient(x, 0, x + fw, 0); q.addColorStop(0, 'rgba(0,0,0,.2)'); q.addColorStop(.45, 'rgba(255,220,180,.035)'); q.addColorStop(1, 'rgba(0,0,0,.2)'); g.fillStyle = q; g.fillRect(x, -h, fw, L.fy + h); }
    { const by = L.fy - h * (wide ? .19 : .085), bh = h * (wide ? .03 : .022), u = bh * .9; // the band: madder, ochre and bone diamonds
      g.fillStyle = '#2e130e'; g.fillRect(-w, by, w * 3, bh);
      g.fillStyle = '#4e3c24'; for (let x = -w; x < w * 2; x += u * 2) { g.beginPath(); g.moveTo(x, by + bh / 2); g.lineTo(x + u / 2, by + bh * .15); g.lineTo(x + u, by + bh / 2); g.lineTo(x + u / 2, by + bh * .85); g.closePath(); g.fill(); }
      g.fillStyle = '#6e6553'; for (let x = -w + u / 2; x < w * 2; x += u * 2) g.fillRect(x - bh * .06, by + bh * .44, bh * .12, bh * .12);
      g.fillStyle = 'rgba(0,0,0,.45)'; g.fillRect(-w, by - 1, w * 3, 1.4); g.fillRect(-w, by + bh, w * 3, 1.4); }
    if (wide) { g.fillStyle = 'rgba(0,0,0,.35)'; g.beginPath(); g.moveTo(-w, -h); g.lineTo(-w, h * .06); for (let x = -w; x <= w * 2; x += w * .25) g.quadraticCurveTo(x + w * .125, h * .1, x + w * .25, h * .06); g.lineTo(w * 2, -h); g.fill(); }
    // the lamp's light on the cloth, and Zaynab's shadow thrown up it
    g.globalCompositeOperation = 'lighter';
    glow(g, lx, ly - h * .05, h * (wide ? .85 : .65), '255,140,64', .17 * fl); glow(g, lx, ly - h * .03, h * (wide ? .32 : .24), '255,190,120', .12 * fl);
    g.globalCompositeOperation = 'source-over';
    const him = { who: 'sajjad', pose: 'lie', x: L.him.x, y: L.bed.y - L.bed.md * .42, h: L.him.h, t, amb: .55, raise: .42 + .14 * smooth(seg(p, .56, .8)) };
    const hd = window.Holy ? Holy.head(him) : { x: L.him.x - L.him.h * .4, y: L.bed.y - L.him.h * .1, r: L.him.h * .072 };
    const zh = L.zay, zx = hd.x - hd.r * (wide ? 3.7 : 2.6), zy = L.bed.y - L.bed.md * .9;
    const zPath = (k) => { g.save(); g.translate(lx, ly); g.scale(k, k); g.translate(-lx, -ly); g.translate(zx, zy); g.transform(zh, 0, -zh * .06, zh, 0, 0); g.beginPath(); blob(g, ZV); g.restore(); };
    g.save(); g.beginPath(); g.rect(-w, -h, w * 3, L.fy + h); g.clip();
    for (const k of [1.38, 1.46, 1.54]) { zPath(wide ? k : k * .92); g.fillStyle = `rgba(6,4,3,${(.13 * fl).toFixed(3)})`; g.fill(); }
    g.restore();
    if (L.pole) { // the pole, lit on the side toward the lamp
      q = g.createLinearGradient(L.pole - h * .012, 0, L.pole + h * .012, 0); q.addColorStop(0, '#6a4a2e'); q.addColorStop(.5, '#3a2818'); q.addColorStop(1, '#1a120c');
      g.fillStyle = q; g.fillRect(L.pole - h * .012, -h, h * .024, L.fy + h + h * .03);
      g.strokeStyle = 'rgba(150,120,90,.4)'; g.lineWidth = h * .002; g.beginPath(); g.moveTo(L.pole, h * .1); g.quadraticCurveTo(L.pole - w * .1, h * .2, L.pole - w * .2, h * .12); g.stroke();
    }
    g.restore();
    // the door's edges: the cloth bunched and tied back on the right, a lamp-lit rim
    g.save(); g.lineWidth = Math.max(1, h * .003);
    g.strokeStyle = `rgba(230,150,80,${(.22 * fl).toFixed(3)})`; g.stroke(door);
    g.fillStyle = '#120c09'; g.beginPath(); g.moveTo(oR - ow * .06, ot + oh * .03); g.quadraticCurveTo(oR + ow * .03, ot + oh * .25, oR - ow * .13, ot + oh * .52);
    g.quadraticCurveTo(oR - ow * .07, ot + oh * .8, oR + ow * .02, L.fy); g.lineTo(oR + ow * .2, L.fy); g.quadraticCurveTo(oR + ow * .08, ot + oh * .7, oR + ow * .02, ot + oh * .52); g.quadraticCurveTo(oR + ow * .2, ot + oh * .25, oR + ow * .1, ot); g.closePath(); g.fill();
    g.strokeStyle = 'rgba(0,0,0,.5)'; g.lineWidth = Math.max(.8, h * .0025);
    for (const k of [.04, .09, .14]) { g.beginPath(); g.moveTo(oR + ow * k * .5, ot + oh * .05); g.quadraticCurveTo(oR + ow * (k + .04), ot + oh * .3, oR - ow * .1 + ow * k, ot + oh * .52); g.quadraticCurveTo(oR + ow * (k - .04), ot + oh * .78, oR + ow * (k + .04), L.fy); g.stroke(); }
    g.strokeStyle = `rgba(255,190,120,${(.12 * fl).toFixed(3)})`; g.beginPath(); g.moveTo(oR + ow * .07, ot + oh * .08); g.quadraticCurveTo(oR + ow * .12, ot + oh * .3, oR - ow * .03, ot + oh * .52); g.stroke();
    g.strokeStyle = '#4a3820'; g.lineWidth = Math.max(1, h * .004); for (let k = -1; k <= 1; k++) { g.beginPath(); g.moveTo(oR - ow * .12, ot + oh * (.515 + k * .012)); g.lineTo(oR + ow * .01, ot + oh * (.525 + k * .012)); g.stroke(); } // the cord, wound round the gathered cloth
    g.restore();
    // the floor: sand, a rug, the lamp's pool
    q = g.createLinearGradient(0, L.fy, 0, h * 1.1); q.addColorStop(0, '#1e1510'); q.addColorStop(1, '#0c0806'); g.fillStyle = q; g.fillRect(-w, L.fy, w * 3, h * 1.2);
    g.fillStyle = 'rgba(0,0,0,.5)'; g.fillRect(-w, L.fy, w * 3, h * .006);
    { const [a0, a1, b0, b1] = L.rug, y0 = L.bed.y - L.bed.md * 1.3, y1 = h * 1.05;
      const rug = new Path2D(); rug.moveTo(a0, y0); rug.lineTo(a1, y0); rug.lineTo(b1, y1); rug.lineTo(b0, y1); rug.closePath();
      g.fillStyle = '#331410'; g.fill(rug);
      g.save(); g.clip(rug); const bw = h * .03;
      g.fillStyle = '#1c0f0d'; g.beginPath(); g.moveTo(a0 + bw * 2, y0 + bw * .6); g.lineTo(a1 - bw * 2, y0 + bw * .6); g.lineTo(b1 - bw * 2, y1); g.lineTo(b0 + bw * 2, y1); g.closePath(); g.fill();
      g.strokeStyle = 'rgba(160,120,60,.35)'; g.lineWidth = Math.max(.8, h * .002); g.stroke();
      g.fillStyle = 'rgba(160,120,60,.22)'; for (let x = a0; x < a1; x += bw * 1.4) { g.beginPath(); g.moveTo(x, y0 + bw * .3); g.lineTo(x + bw * .35, y0 + bw * .05); g.lineTo(x + bw * .7, y0 + bw * .3); g.lineTo(x + bw * .35, y0 + bw * .55); g.closePath(); g.fill(); }
      g.restore(); }
    g.save(); g.globalCompositeOperation = 'lighter'; g.translate(lx, ly); g.scale(1, .32); glow(g, 0, 0, h * (wide ? .55 : .42), '255,150,72', .2 * fl); g.restore();
    // Zaynab, behind the mattress at his head (drawn before it: the mattress hides her knees)
    const zA = 1 - smooth(seg(z, 1.7, 2.7)); // tight on the door she is in the dark: no lamp rim on her yet
    g.save(); g.translate(zx, zy); g.transform(zh, 0, -zh * .06, zh, 0, 0);
    g.fillStyle = `rgba(240,150,84,${(.5 * fl * zA).toFixed(3)})`; g.beginPath(); blob(g, ZV.map(([a, b]) => [a + .03, b - .008])); g.fill();
    q = g.createLinearGradient(-.5, 0, .5, 0); q.addColorStop(0, '#0c0a10'); q.addColorStop(1, '#1d1822'); g.fillStyle = q; g.beginPath(); blob(g, ZV); g.fill();
    g.strokeStyle = 'rgba(0,0,0,.35)'; g.lineWidth = .012; g.beginPath(); g.moveTo(-.05, -.8); g.quadraticCurveTo(-.2, -.4, -.3, 0); g.moveTo(.12, -.72); g.quadraticCurveTo(.12, -.4, .2, 0); g.stroke();
    g.restore();
    // the mattress: its top, its striped front, the bolster at the head
    { const { x0, x1, y, md, mh } = L.bed;
      g.fillStyle = '#2a201c'; g.beginPath(); g.moveTo(x0 + md * .3, y - md); g.lineTo(x1 - md * .2, y - md); g.quadraticCurveTo(x1 + md * .2, y - md * .5, x1, y); g.lineTo(x0, y); g.quadraticCurveTo(x0 - md * .2, y - md * .5, x0 + md * .3, y - md); g.fill();
      q = g.createLinearGradient(0, y, 0, y + mh); q.addColorStop(0, '#4a3a2c'); q.addColorStop(1, '#241a14'); g.fillStyle = q; g.fillRect(x0, y, x1 - x0, mh);
      g.fillStyle = 'rgba(120,40,30,.45)'; for (let x = x0 + mh * .4; x < x1; x += mh * 1.6) g.fillRect(x, y, mh * .35, mh);
      g.fillStyle = 'rgba(0,0,0,.4)'; g.fillRect(x0, y + mh - 2, x1 - x0, 2);
      const bx = hd.x - hd.r * .2, byy = y - md * .55;
      g.save(); g.translate(bx, byy - hd.r * 1.2); g.rotate(-.5); q = g.createLinearGradient(0, -hd.r, 0, hd.r); q.addColorStop(0, '#6a5440'); q.addColorStop(1, '#3a2c20');
      g.fillStyle = q; g.beginPath(); g.ellipse(0, 0, hd.r * 2.6, hd.r * 1.15, 0, 0, TAU); g.fill();
      g.strokeStyle = 'rgba(120,40,30,.5)'; g.lineWidth = hd.r * .2; for (const u of [-1.6, 1.6]) { g.beginPath(); g.moveTo(u * hd.r, -hd.r); g.lineTo(u * hd.r, hd.r); g.stroke(); }
      g.restore(); }
    // her arm behind his shoulders, holding him up: the sleeve goes under the disc and his cloak
    { const sx0 = zx + zh * .2, sy0 = zy - zh * .6, ex = hd.x + hd.r * 2.6, ey = hd.y + hd.r * 1.5, wv = zh * .085;
      const dx = ex - sx0, dy = ey - sy0, Ln = Math.hypot(dx, dy) || 1, nx = -dy / Ln * wv / 2, ny = dx / Ln * wv / 2;
      g.beginPath(); g.moveTo(sx0 + nx, sy0 + ny); g.quadraticCurveTo((sx0 + ex) / 2 + nx, (sy0 + ey) / 2 - wv + ny, ex + nx * .6, ey + ny * .6);
      g.arc(ex, ey, wv * .32, Math.atan2(ny, nx), Math.atan2(ny, nx) + Math.PI); g.quadraticCurveTo((sx0 + ex) / 2 - nx, (sy0 + ey) / 2 - wv - ny, sx0 - nx, sy0 - ny); g.closePath();
      g.fillStyle = '#18141d'; g.fill(); g.strokeStyle = `rgba(240,160,96,${(.35 * fl * zA).toFixed(3)})`; g.lineWidth = Math.max(.6, zh * .006); g.stroke(); }
    // him, raised on the bolster, the blanket over him from the waist
    if (window.Holy) {
      Holy.draw(g, him);
      const { x, y, h: H } = him, Lb = H * .95, x0 = x - Lb / 2, { mh } = L.bed;
      g.beginPath(); g.moveTo(x0 + Lb * .42, y + L.bed.md * .4); g.lineTo(x0 + Lb * .41, y - H * .12);
      g.bezierCurveTo(x0 + Lb * .55, y - H * .135, x0 + Lb * .68, y - H * .11, x0 + Lb * .8, y - H * .125);
      g.quadraticCurveTo(x0 + Lb * .96, y - H * .12, x0 + Lb * 1.02, y - H * .07); g.quadraticCurveTo(x0 + Lb * 1.06, y, x0 + Lb * 1.04, L.bed.y + mh * .85);
      g.lineTo(x0 + Lb * .44, L.bed.y + mh * .85); g.closePath();
      q = g.createLinearGradient(0, y - H * .13, 0, L.bed.y + mh); q.addColorStop(0, '#3e342c'); q.addColorStop(1, '#1a1512'); g.fillStyle = q; g.fill();
      g.save(); g.clip(); g.fillStyle = 'rgba(150,60,40,.55)'; for (const u of [.47, .5, .97, 1]) g.fillRect(x0 + Lb * u, y - H * .2, Lb * .012, H * .3);
      g.strokeStyle = 'rgba(0,0,0,.3)'; g.lineWidth = Math.max(.8, H * .004); g.beginPath(); g.moveTo(x0 + Lb * .6, y - H * .1); g.quadraticCurveTo(x0 + Lb * .66, y - H * .02, x0 + Lb * .62, L.bed.y + mh * .8); g.moveTo(x0 + Lb * .85, y - H * .11); g.quadraticCurveTo(x0 + Lb * .9, y, x0 + Lb * .88, L.bed.y + mh * .8); g.stroke();
      g.restore();
      g.strokeStyle = `rgba(255,190,120,${(.25 * fl).toFixed(3)})`; g.lineWidth = Math.max(.8, H * .004); g.beginPath(); g.moveTo(x0 + Lb * .41, y - H * .12); g.bezierCurveTo(x0 + Lb * .55, y - H * .135, x0 + Lb * .68, y - H * .11, x0 + Lb * .8, y - H * .125); g.stroke();
    }
    // the lamp
    { const s = h * (wide ? .02 : .016);
      q = g.createLinearGradient(0, ly - s * 1.2, 0, ly); q.addColorStop(0, '#8a6040'); q.addColorStop(1, '#4a2e1c'); g.fillStyle = q;
      g.beginPath(); g.ellipse(lx, ly - s * .5, s * 1.5, s * .62, 0, 0, TAU); g.fill();
      g.beginPath(); g.moveTo(lx + s * 1.1, ly - s * .8); g.lineTo(lx + s * 2.2, ly - s * 1.05); g.lineTo(lx + s * 2.1, ly - s * .55); g.lineTo(lx + s * 1, ly - s * .3); g.fill();
      g.fillStyle = '#1a100a'; g.beginPath(); g.ellipse(lx, ly - s * .95, s * .45, s * .15, 0, 0, TAU); g.fill();
      const fx = lx + s * 2.15, fy = ly - s * 1.1, fh = s * (2.1 + .4 * Math.sin(t * 7.3) * Math.sin(t * 4.1));
      g.globalCompositeOperation = 'lighter'; glow(g, fx, fy - fh * .4, s * 9, '255,170,90', .4 * fl); glow(g, fx, fy - fh * .4, s * 3, '255,220,160', .5 * fl);
      g.globalCompositeOperation = 'source-over';
      g.fillStyle = '#ffb45c'; g.beginPath(); g.moveTo(fx, fy - fh); g.quadraticCurveTo(fx + s * .55, fy - fh * .3, fx, fy); g.quadraticCurveTo(fx - s * .55, fy - fh * .3, fx, fy - fh); g.fill();
      g.fillStyle = '#fff1cf'; g.beginPath(); g.moveTo(fx, fy - fh * .7); g.quadraticCurveTo(fx + s * .25, fy - fh * .2, fx, fy - s * .05); g.quadraticCurveTo(fx - s * .25, fy - fh * .2, fx, fy - fh * .7); g.fill(); }
    // the eye takes the night outside: tight on the door, the tent around it goes dark
    { const ex = .55 * smooth(seg(z, 1.4, 3)); if (ex > .01) { const all = new Path2D(); all.rect(-w, -h, w * 3, h * 3); all.addPath(door); g.fillStyle = `rgba(4,3,3,${ex.toFixed(3)})`; g.fill(all, 'evenodd'); } }
    // ----- screen: the dark at the edges, deeper at the start and at the end -----
    g.setTransform(d, 0, 0, d, 0, 0);
    const vx = wide ? w * .36 : w * .5, vy = h * (wide ? .55 : .74);
    q = g.createRadialGradient(vx, vy, Math.min(w, h) * .22, vx, vy, Math.hypot(w, h) * .7);
    q.addColorStop(0, 'rgba(3,2,4,0)'); q.addColorStop(1, `rgba(3,2,4,${(.62 + .12 * nk).toFixed(3)})`); g.fillStyle = q; g.fillRect(0, 0, w, h);
  },
};
})();
