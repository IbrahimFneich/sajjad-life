// الجراب: «وكان عليّ بن الحسين عليه السلام يخرج في الليلة الظلماء فيحمل الجراب فيه الصُّرر من الدنانير والدراهم حتّى يأتي
// باباً باباً فيقرعه، ثمّ يُنيل من يخرج إليه» (al-Kafi 1:468). The approved draft's scene 1 (drawJirab, door, sack, robed in
// proto/preview/sajjad-life-draft.html), with its layout and seeds kept, built up in depth: a painted moonless sky, a far
// band of palm crowns and roofs in haze, the draft's nearer roofs and palms, the street wall of mud plaster with its doors,
// and the lane (Phase 2: the near palm trunks removed, they read as a pole across the captions). 'Ali b. al-Husayn (Holy.draw, who 'sajjad')
// walks with the sack on his back; at each door he knocks (two rings of sound on the panel), the door opens on lamplight,
// a faceless figure comes to the threshold, a purse passes from his hand to theirs, the door closes, he goes on. Then the
// dawn after his death: «فلمّا مات… فقدوا ذاك»: every door stands open, someone waits on each step, the lane is empty, and
// the camera goes back along the doors. Everything follows from p; t only flickers the lamps, drifts the dust and mist.
//   -.05–.03 the dark lane       .03–.63 five doors: walk, knock (f .5–.6), open (f .58–.96), the purse (f .68–.8)
//   .63–.68  he goes on into the dark      .66–.76 the dawn comes up, every door open     .72–1.05 back along the doors
// Invented (draft): the street, its 22 houses, six doors and the five he reaches, the lamps, the figures at the doors.
// Invented (here): the knocks' rings, the purses, the far palm band, the dust in the light, the mist.
(() => {
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const lerp = (a, b, k) => a + (b - a) * k;
const bell = (k) => Math.sin(clamp(k) * Math.PI);
const hx = (s) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16));
const mixc = (a, b, k) => { const A = hx(a), B = hx(b); return `rgb(${A.map((v, i) => Math.round(v + (B[i] - v) * k)).join(',')})`; };
const mk = (w, h) => { const c = document.createElement('canvas'); c.width = Math.max(1, w); c.height = Math.max(1, h); return c; };
function glow(g, x, y, r, rgb, a) {
  if (r <= 0 || a <= 0) return;
  const q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, `rgba(${rgb},${a})`); q.addColorStop(1, `rgba(${rgb},0)`);
  g.fillStyle = q; g.fillRect(x - r, y - r, r * 2, r * 2);
}
function palm(g, x, y, s, bend, col) {
  const tx = x + bend * s * .28, ty = y - s, b0 = Math.max(.6, s * .032), b1 = Math.max(.4, s * .016);
  g.fillStyle = col; g.beginPath();
  g.moveTo(x - b0, y); g.quadraticCurveTo(x + bend * s * .04 - b0, y - s * .5, tx - b1, ty); g.lineTo(tx + b1, ty); g.quadraticCurveTo(x + bend * s * .04 + b0, y - s * .5, x + b0, y); g.fill();
  for (let i = 0; i < 9; i++) {
    const a = -Math.PI * (.06 + .88 * i / 8) + bend * .3, L = s * (.3 + .07 * Math.sin(i * 2.3 + x * .01)), ca = Math.cos(a), sa = Math.sin(a);
    const ex = tx + ca * L + bend * L * .25, ey = ty + sa * L * .5 + L * .42 * ca * ca, cx = tx + ca * L * .55 + bend * L * .12, cy = ty + sa * L * .55 - L * .14, w = L * .075;
    g.beginPath(); g.moveTo(tx, ty); g.quadraticCurveTo(cx, cy - w, ex, ey); g.quadraticCurveTo(cx, cy + w, tx, ty); g.fill();
  }
}
// the leather sack, slung over the shoulder of a figure walking left (the draft's)
function sack(g, hd, k, col) {
  const r = hd.r, bx = hd.x + r * 2.6, by = hd.y + r * 3.4, rx = r * 1.55 * k, ry = r * 2.1 * k;
  g.strokeStyle = col; g.lineWidth = Math.max(1.2, r * .3); g.beginPath(); g.moveTo(hd.x - r * .5, hd.y + r * 2.1); g.quadraticCurveTo(hd.x + r * .9, hd.y + r * .9, bx - rx * .2, by - ry * .85); g.stroke();
  g.fillStyle = col; g.beginPath(); g.moveTo(bx - rx * .25, by - ry); g.quadraticCurveTo(bx + rx * 1.1, by - ry * .9, bx + rx, by + ry * .2); g.quadraticCurveTo(bx + rx * .8, by + ry, bx, by + ry); g.quadraticCurveTo(bx - rx * .9, by + ry * .7, bx - rx * .7, by - ry * .1); g.quadraticCurveTo(bx - rx * .6, by - ry * .8, bx - rx * .25, by - ry); g.fill();
  g.strokeStyle = 'rgba(0,0,0,.4)'; g.lineWidth = 1; g.beginPath(); g.moveTo(bx - rx * .35, by - ry * .78); g.lineTo(bx + rx * .3, by - ry * .82); g.stroke();
  g.fillStyle = 'rgba(255,214,160,.1)'; g.beginPath(); g.ellipse(bx + rx * .35, by - ry * .2, rx * .3, ry * .45, -.3, 0, TAU); g.fill();
}
// a purse of coins, tied at the neck
function purse(g, x, y, r, lit) {
  g.fillStyle = '#4a3424'; g.beginPath(); g.moveTo(x - r * .35, y - r * .7); g.quadraticCurveTo(x - r * 1.1, y - r * .2, x - r * .9, y + r * .5); g.quadraticCurveTo(x, y + r * 1.05, x + r * .9, y + r * .5); g.quadraticCurveTo(x + r * 1.1, y - r * .2, x + r * .35, y - r * .7); g.closePath(); g.fill();
  g.fillStyle = '#5c432e'; g.beginPath(); g.ellipse(x, y - r * .85, r * .45, r * .22, 0, 0, TAU); g.fill();
  g.strokeStyle = 'rgba(201,165,78,.7)'; g.lineWidth = Math.max(.8, r * .14); g.beginPath(); g.moveTo(x - r * .4, y - r * .62); g.lineTo(x + r * .4, y - r * .62); g.stroke();
  if (lit > 0) { g.fillStyle = `rgba(255,200,130,${(.35 * lit).toFixed(3)})`; g.beginPath(); g.ellipse(x - r * .3, y, r * .3, r * .45, -.3, 0, TAU); g.fill(); }
}
// a near figure in a robe and head-cloth, faceless; hands 0..1 raises both forearms (the draft's)
function robed(g, x, y, hh, col, hands = 0, lean = 0) {
  const hr = hh * .072, hx2 = x + lean, hy = y - hh + hr * 1.3, sy = y - hh * .8;
  g.fillStyle = col; g.beginPath();
  g.moveTo(x - hh * .19, y); g.quadraticCurveTo(x - hh * .17, y - hh * .45, hx2 - hh * .135, sy + hh * .02);
  g.quadraticCurveTo(hx2 - hh * .12, sy - hh * .06, hx2 - hr * 1.15, hy + hr * .4); g.quadraticCurveTo(hx2 - hr * 1.3, hy - hr * 1.5, hx2, hy - hr * 1.45);
  g.quadraticCurveTo(hx2 + hr * 1.3, hy - hr * 1.5, hx2 + hr * 1.15, hy + hr * .4); g.quadraticCurveTo(hx2 + hh * .12, sy - hh * .06, hx2 + hh * .135, sy + hh * .02);
  g.quadraticCurveTo(x + hh * .17, y - hh * .45, x + hh * .19, y); g.closePath(); g.fill();
  g.strokeStyle = 'rgba(150,140,180,.18)'; g.lineWidth = 1; g.stroke();
  if (hands > 0) {
    g.strokeStyle = col; g.lineCap = 'round'; g.lineJoin = 'round'; g.lineWidth = hh * .055;
    for (const sd of [-1, 1]) { g.beginPath(); g.moveTo(hx2 + sd * hh * .1, sy + hh * .05); g.lineTo(hx2 + sd * hh * .2, sy + hh * .16); g.lineTo(hx2 + sd * hh * (.2 + .02 * hands), sy + hh * .16 - hh * .3 * hands); g.stroke(); }
  }
}
// a door in the street wall: recess, lintel, threshold, the leaves opening inward (the draft's)
function door(g, x, y, dw, dh, open, lit, dawn) {
  g.fillStyle = '#050406'; g.fillRect(x - dw / 2 - dw * .08, y - dh - dw * .08, dw * 1.16, dh + dw * .08);
  g.fillStyle = mixc('#2a1d14', '#4b4048', dawn); g.fillRect(x - dw * .72, y - dh - dw * .2, dw * 1.44, dw * .13);
  g.fillStyle = mixc('#1d1a20', '#6a6170', dawn); g.fillRect(x - dw * .66, y - dw * .03, dw * 1.32, dw * .07);
  const ow = dw * open;
  if (ow > .5) {
    if (lit > 0) { const q = g.createLinearGradient(0, y - dh, 0, y); q.addColorStop(0, `rgba(150,92,46,${lit})`); q.addColorStop(1, `rgba(246,188,108,${lit})`); g.fillStyle = q; g.fillRect(x - dw / 2, y - dh, ow, dh); }
    if (dawn > 0) { g.fillStyle = `rgba(26,22,32,${dawn})`; g.fillRect(x - dw / 2, y - dh, ow, dh); }
  }
  const pw = dw - ow;
  if (pw > .5) {
    const px = x - dw / 2 + ow;
    g.fillStyle = mixc('#3b2a1d', '#5d4f50', dawn); g.fillRect(px, y - dh, pw, dh);
    g.strokeStyle = 'rgba(0,0,0,.4)'; g.lineWidth = 1;
    for (let i = 1; i < 3; i++) { const lx = px + pw * i / 3; g.beginPath(); g.moveTo(lx, y - dh); g.lineTo(lx, y); g.stroke(); }
    for (const k of [.18, .82]) { g.fillStyle = 'rgba(0,0,0,.35)'; g.fillRect(px, y - dh * k - 2, pw, 3); }
    g.strokeStyle = 'rgba(201,165,78,.5)'; g.lineWidth = 1.2; g.beginPath(); g.arc(px + pw * .2, y - dh * .52, dw * .055, 0, TAU); g.stroke();
  }
}
// the draft's street (same seed and order, so the approved layout stands)
const R2 = rng(41), NH = 22, H0 = -4;
const HS = Array.from({ length: NH }, () => ({ h: .66 + R2() * .42, win: R2(), lit: R2() > .78, tone: R2(), crest: R2() > .5, beams: 5 + Math.floor(R2() * 4), patch: Array.from({ length: 4 }, () => [R2(), R2(), .1 + R2() * .25, .05 + R2() * .12, R2() > .5]) }));
const FAR = Array.from({ length: 40 }, () => ({ u: R2(), w: .04 + R2() * .06, h: .3 + R2() * .5, palm: R2() > .7, ph: R2() * TAU }));
const STONES = Array.from({ length: 90 }, () => ({ u: R2(), v: R2(), s: .4 + R2() * .8 }));
const DOORS = [1, 3, 5, 8, 10, 12];
const SKY2 = Array.from({ length: 140 }, () => ({ x: R2(), y: R2(), r: .4 + R2() * .9, a: .2 + R2() * .5 }));
const KIN = [1, .62, .95, .9, .7, 1];
// added here
const R3 = rng(4141);
const FAR2 = Array.from({ length: 46 }, () => ({ u: R3(), w: .03 + R3() * .05, h: .2 + R3() * .4, palm: R3() > .45, s: .6 + R3() * .6, ph: R3() * TAU }));
const STARS = Array.from({ length: 220 }, () => ({ x: R3(), y: Math.pow(R3(), 1.4), r: .35 + R3() * 1, a: .2 + R3() * .55, sp: .4 + R3() * 1.4, ph: R3() * TAU }));
const MOTES = Array.from({ length: 16 }, () => ({ u: R3(), v: R3(), sp: .2 + R3() * .5, ph: R3() * TAU }));
const N = 5;

S.jirab = {
  init(el, st) { st.cv = el.querySelector('.cv'); st.g = st.cv.getContext('2d'); },
  frame(p, t, el, st) {
    const cv = st.cv; fit(cv);
    const w = cv.clientWidth, h = cv.clientHeight; if (w < 2 || h < 2) return;
    const g = st.g, d = cv.width / w, wide = w >= 820;
    g.setTransform(d, 0, 0, d, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; g.lineCap = 'round'; g.lineJoin = 'round';
    const gy = wide ? h * .78 : h * .82, b = smooth(seg(p, .66, .77));
    const fh = clamp(h * (wide ? .21 : .17), 72, 185), dh = fh * 1.04, dw = dh * .48, HW = Math.max(dw * 3.6, clamp(w * .17, 140, 260));
    // the walk: five doors, each = walk, knock, open, give, close
    const D = DOORS.map((k) => (k + .5) * HW), pa = clamp((p - .03) / .6), sg = Math.min(pa * N, N - 1e-6), i = Math.floor(sg), f = sg - i;
    const stopAt = (j) => D[j] - dw * 1.2, prev = i === 0 ? D[0] - HW * 1.7 : stopAt(i - 1);
    const walkK = clamp(f / .5), atDoor = f >= .5 && pa < 1, openK = atDoor ? bell((f - .58) / .38) : 0;
    let fx = lerp(prev, stopAt(i), ease.io(walkK));
    if (pa >= 1) fx = stopAt(N - 1) + clamp((p - .63) / .05) * HW * 1.3;
    // the camera follows him; at dawn it settles on the last door, then goes back along the doors
    const ax = wide ? w * .44 : w * .55, c0 = D[N - 1] + dw * .5, c1 = wide ? (D[0] + D[2]) / 2 : D[1];
    const cam = lerp(lerp(fx, c0, ease.io(b)), c1, ease.io(seg(p, .74, 1.03))), SX = (wx, k = 1) => ax - (wx - cam) * k;
    // ----- the sky: no moon, the stars; then the grey of dawn (cached per size) -----
    const key = `${cv.width}x${cv.height}`;
    if (st.key !== key) {
      st.key = key;
      const paint = (night) => {
        const c = mk(Math.ceil(w * d), Math.ceil(gy * d)), q = c.getContext('2d'), r = rng(77); q.scale(d, d);
        let gr = q.createLinearGradient(0, 0, 0, gy);
        (night ? [[0, '#020206'], [.5, '#07060f'], [.85, '#100e19'], [1, '#17141f']] : [[0, '#36324d'], [.5, '#5a5370'], [.8, '#8a7f9a'], [1, '#b0a2b0']]).forEach(([k, cc]) => gr.addColorStop(k, cc));
        q.fillStyle = gr; q.fillRect(0, 0, w, gy);
        if (night) { for (let n = 0; n < 60; n++) { const u = r(), x = w * (1.05 - u * 1.1), y = gy * (.05 + u * .35) + (r() - .5) * gy * .1, rr = w * (.03 + r() * .05); gr = q.createRadialGradient(x, y, 0, x, y, rr); gr.addColorStop(0, 'rgba(160,150,200,.03)'); gr.addColorStop(1, 'rgba(160,150,200,0)'); q.fillStyle = gr; q.fillRect(x - rr, y - rr, rr * 2, rr * 2); } }
        else { gr = q.createRadialGradient(w * .2, gy, 0, w * .2, gy, w * .8); gr.addColorStop(0, 'rgba(236,196,190,.28)'); gr.addColorStop(1, 'rgba(236,196,190,0)'); q.fillStyle = gr; q.fillRect(0, 0, w, gy); }
        for (let n = 0; n < 8; n++) { // strata of cloud
          const cx = r() * w, cy = gy * (.12 + r() * .45), rx = w * (.1 + r() * .22), ry = gy * (.008 + r() * .014);
          q.save(); q.translate(cx, cy); q.scale(rx, ry); gr = q.createRadialGradient(0, 0, 0, 0, 0, 1);
          gr.addColorStop(0, night ? 'rgba(14,12,22,.6)' : 'rgba(214,196,214,.32)'); gr.addColorStop(1, night ? 'rgba(14,12,22,0)' : 'rgba(214,196,214,0)');
          q.fillStyle = gr; q.beginPath(); q.arc(0, 0, 1, 0, TAU); q.fill(); q.restore();
        }
        return c;
      };
      st.night = paint(true); st.dawn = paint(false);
    }
    g.drawImage(st.night, 0, 0, w, gy); if (b > 0) { g.globalAlpha = b; g.drawImage(st.dawn, 0, 0, w, gy); g.globalAlpha = 1; }
    for (const s of STARS) { const a = s.a * (.6 + .4 * Math.sin(t * s.sp + s.ph)) * (1 - b) * (1 - s.y * .5); if (a < .02) continue; g.fillStyle = `rgba(236,232,240,${a.toFixed(3)})`; g.fillRect(s.x * w, s.y * gy * .7, s.r, s.r); }
    for (const s of SKY2) { g.fillStyle = `rgba(236,232,240,${(s.a * (1 - b)).toFixed(3)})`; g.beginPath(); g.arc(s.x * w, s.y * h * .32, s.r, 0, TAU); g.fill(); }
    // ----- the far town: palm crowns and roofs in haze, slowest (at dawn they draw back less than the street) -----
    const top = gy - h * .46, zb = ease.io(b), zsk = (k) => { const z = 1 - (1 - (wide ? .68 : .5)) * zb * k; g.save(); g.translate(w * (wide ? .44 : .55), gy); g.scale(z, z); g.translate(-w * (wide ? .44 : .55), -gy); };
    zsk(.35);
    const WU = Math.max(w, h * 1.1); // the far bands' width unit: no towers on tall phones
    { const span = WU * 2.9;
      for (const fr of FAR2) {
        const x = ((fr.u * span - (cam * .18) % span) + span) % span - WU * .9, hw = fr.w * WU, hh = h * .14 * fr.h * (wide ? 1 : .7), by = top + h * .03;
        g.fillStyle = mixc('#0d0b14', '#7a7290', b * .9); g.fillRect(x, by - hh, hw, hh + h * .3);
        if (fr.palm) palm(g, x + hw * .5, by - hh * .4, h * .1 * fr.s, Math.sin(t * .45 + fr.ph) * .05, mixc('#0c0a12', '#71698a', b * .9));
      }
      let q = g.createLinearGradient(0, top - h * .06, 0, top + h * .12); q.addColorStop(0, 'rgba(90,80,120,0)'); q.addColorStop(.6, `rgba(${lerp(40, 160, b) | 0},${lerp(36, 150, b) | 0},${lerp(60, 176, b) | 0},${(.22 + .2 * b).toFixed(3)})`); q.addColorStop(1, 'rgba(90,80,120,0)'); g.fillStyle = q; g.fillRect(-w, top - h * .06, w * 3, h * .18);
    }
    g.restore(); zsk(.65);
    // the nearer roofs and palms of the town (the draft's band)
    for (const fr of FAR) {
      const span = WU * 2.8, x = ((fr.u * span - (cam * .35) % span) + span) % span - WU * .9, hw = fr.w * WU, hh = h * .2 * fr.h * (wide ? 1 : .7);
      g.fillStyle = mixc('#0c0a12', '#5b5368', b * .85); g.fillRect(x, top - hh + h * .1, hw, hh + h * .3);
      g.fillStyle = `rgba(180,166,214,${(.03 + .1 * b).toFixed(3)})`; g.fillRect(x, top - hh + h * .1, hw, 1);
      if (fr.palm) palm(g, x + hw * .5, top - hh + h * .1, h * .1, Math.sin(t * .5 + fr.ph) * .06, mixc('#0a0910', '#4a4356', b * .85));
    }
    g.restore();
    { const q = g.createLinearGradient(0, top + h * .02, 0, top + h * .2); q.addColorStop(0, 'rgba(60,54,80,0)'); q.addColorStop(1, `rgba(60,54,80,${(.12 + .12 * b).toFixed(3)})`); g.fillStyle = q; g.fillRect(0, top + h * .02, w, h * .18); }
    // ----- the street wall: mud plaster, timber beam-ends under the parapet, small high windows -----
    // at dawn the camera draws back to show more of the street
    const zs = lerp(1, wide ? .68 : .5, ease.io(b)), vis = (x) => ax + (x - ax) * zs;
    let q;
    g.save(); g.translate(ax, gy); g.scale(zs, zs); g.translate(-ax, -gy);
    for (let j = H0; j < NH + H0; j++) {
      const H = HS[j - H0], x1 = SX(j * HW), x0 = SX((j + 1) * HW), hh = (gy - top) * H.h, y0 = gy - hh;
      if (vis(x1) < -20 || vis(x0) > w + 20) continue;
      const base = H.tone > .5 ? ['#1d1820', '#5f5562'] : ['#18141c', '#554b59'];
      q = g.createLinearGradient(0, y0, 0, gy); q.addColorStop(0, mixc(base[0], base[1], b * .9)); q.addColorStop(1, mixc('#0e0c11', '#3e3742', b * .9));
      g.fillStyle = q; g.fillRect(x0, y0, HW + 1, hh);
      g.fillStyle = `rgba(170,160,214,${(.035 * (1 - b)).toFixed(3)})`; g.fillRect(x0, y0, HW + 1, hh * .25); // starlight on the upper wall
      for (const [u, v, pw, ph, light] of H.patch) { g.fillStyle = light ? 'rgba(255,240,220,.025)' : 'rgba(0,0,0,.12)'; g.fillRect(x0 + u * HW * .8, y0 + v * hh * .8, pw * HW, ph * hh); }
      g.strokeStyle = 'rgba(0,0,0,.18)'; g.lineWidth = 1;
      for (let y = y0 + hh * .12; y < gy - 4; y += Math.max(9, h * .016)) { g.beginPath(); g.moveTo(x0 + 2, y); g.lineTo(x0 + HW - 2, y); g.stroke(); }
      g.fillStyle = mixc('#0b090d', '#433b47', b * .9); g.fillRect(x0, y0 - h * .012, HW + 1, h * .014);
      if (H.crest) for (let c = 0; c < 6; c++) g.fillRect(x0 + HW * (c + .3) / 6, y0 - h * .03, HW * .07, h * .02);
      g.fillStyle = `rgba(200,186,236,${(.04 + .18 * b).toFixed(3)})`; g.fillRect(x0, y0 - h * .012, HW + 1, 1);
      for (let c = 0; c < H.beams; c++) { g.fillStyle = mixc('#20160f', '#3d3236', b); g.fillRect(x0 + HW * (c + .5) / H.beams - 3, y0 + h * .016, 6, 5); }
      g.fillStyle = 'rgba(0,0,0,.3)'; g.fillRect(x0, y0, 2, hh);
      if (!DOORS.includes(j) && H.win > .25) {
        const wx = x0 + HW * .44, wy = y0 + hh * .22, ww = HW * .1, wh = hh * .13, wl = H.lit && b < .6;
        g.fillStyle = '#060508'; g.fillRect(wx - 2, wy - 2, ww + 4, wh + 4);
        if (wl) { const a = (.55 + .2 * Math.sin(t * 2 + j)) * (1 - b); g.fillStyle = `rgba(224,169,90,${a})`; g.fillRect(wx, wy, ww, wh); g.globalCompositeOperation = 'lighter'; glow(g, wx + ww / 2, wy + wh / 2, hh * .35, '224,169,90', .1 * a); g.globalCompositeOperation = 'source-over'; }
        else { g.fillStyle = mixc('#0a090d', '#2b2530', b); g.fillRect(wx, wy, ww, wh); }
        g.strokeStyle = 'rgba(40,28,20,.9)'; g.lineWidth = 1; for (let k = 1; k < 3; k++) { g.beginPath(); g.moveTo(wx + ww * k / 3, wy); g.lineTo(wx + ww * k / 3, wy + wh); g.stroke(); }
      }
    }
    q = g.createLinearGradient(0, gy - h * .12, 0, gy); q.addColorStop(0, 'rgba(0,0,0,0)'); q.addColorStop(1, 'rgba(0,0,0,.35)'); g.fillStyle = q; g.fillRect(-w, gy - h * .12, w * 3, h * .12); // the wall darkens toward the lane
    // ----- the lane: packed dust and stones, a shadow along the wall -----
    q = g.createLinearGradient(0, gy, 0, h); q.addColorStop(0, mixc('#17141b', '#655b69', b)); q.addColorStop(1, mixc('#050407', '#2a252e', b)); g.fillStyle = q; g.fillRect(-w, gy, w * 3, h * 1.5);
    g.fillStyle = 'rgba(0,0,0,.35)'; g.fillRect(-w, gy, w * 3, h * .012);
    for (const s of STONES) {
      const span = w * 2.4, x = ((s.u * span - (cam * 1.15) % span) + span) % span - w * .7, y = gy + h * .02 + s.v * (h - gy) * .9;
      g.fillStyle = mixc('#1f1b24', '#7a7080', b * .8); g.beginPath(); g.ellipse(x, y, (3 + s.v * 7) * s.s, (1 + s.v * 2.2) * s.s, 0, 0, TAU); g.fill();
    }
    // ----- the doors: at night only the door he is at opens; at dawn every door stands open and someone waits -----
    let recv = null;
    D.forEach((dx, j) => {
      const x = SX(dx); if (vis(x) < -dw * 3 || vis(x) > w + dw * 3) return;
      const live = j < N && j === i && atDoor ? openK : 0, open = Math.max(live * .85, b * .8);
      door(g, x, gy, dw, dh, open, live, b);
      if (j < N && j === i && atDoor && f < .62) { // the knock: two rings on the closed panel
        const kx = x - dw / 2 + dw * open + dw * (1 - open) * .2, ky = gy - dh * .52;
        for (const k0 of [.505, .545]) { const k = seg(f, k0, k0 + .05); if (k <= 0 || k >= 1) continue; g.strokeStyle = `rgba(255,226,180,${(.75 * (1 - k)).toFixed(3)})`; g.lineWidth = 1.8; g.beginPath(); g.arc(kx, ky, dw * (.08 + .5 * k), 0, TAU); g.stroke(); }
      }
      if (live > 0) {
        const ol = x - dw / 2, or = x - dw / 2 + dw * open;
        g.globalCompositeOperation = 'lighter';
        q = g.createLinearGradient(0, gy, 0, h); q.addColorStop(0, `rgba(255,190,110,${.32 * live})`); q.addColorStop(1, 'rgba(255,190,110,0)');
        g.fillStyle = q; g.beginPath(); g.moveTo(ol, gy); g.lineTo(or, gy); g.lineTo(or + dw * 1.6, h); g.lineTo(ol - dw * .9, h); g.closePath(); g.fill();
        glow(g, (ol + or) / 2, gy - dh * .45, dh * 1.4, '240,170,90', .14 * live);
        for (const m of MOTES) { // dust turning in the light
          const v = (m.v + t * m.sp * .05) % 1, mx = lerp(ol, or + dw * 1.2 * v, m.u) + Math.sin(t * m.sp + m.ph) * dw * .08, my = gy - dh * .8 + v * dh * 1.1;
          g.fillStyle = `rgba(255,220,170,${(.35 * live * Math.sin(v * Math.PI)).toFixed(3)})`; g.fillRect(mx, my, 1.4, 1.4);
        }
        g.globalCompositeOperation = 'source-over';
        const rx = (ol + or) / 2 - dw * .02, rh = dh * .84;
        robed(g, rx, gy - 1, rh, `rgba(16,11,10,${clamp(live * 1.8)})`, .35 * seg(f, .64, .7) * (1 - seg(f, .86, .92)), -dw * .03 * live);
        recv = [rx + dw * .1, gy - rh * .62, live];
      }
      if (b > 0) robed(g, x + dw * .66, gy + h * .012, dh * .86 * KIN[j], `rgba(18,15,22,${b})`, 0, -dh * .04);
    });
    // ----- him, the sack on his back, walking left; at a door he knocks, then reaches out with a purse -----
    if (b < 1) {
      const fxs = SX(fx), k = 1 - .12 * (i + (atDoor ? clamp((f - .75) / .2) : 0)) - (pa >= 1 ? .6 : 0), y = gy + h * .02;
      const knock = atDoor ? bell(seg(f, .5, .6)) : 0, give = atDoor ? bell(seg(f, .64, .86)) : 0;
      g.globalAlpha = (1 - b) * (1 - seg(p, .645, .68));
      const o = atDoor
        ? { who: 'sajjad', pose: 'stand', x: fxs, y, h: fh, t, amb: .28 + .3 * openK, flip: true, arms: [[.3 - .02 * knock + .06 * give, -.56 - .14 * knock + .08 * give]] }
        : { who: 'sajjad', pose: 'walk', x: fxs, y, h: fh, t, phase: fx / (fh * .9), amb: .26, flip: true };
      if (window.Holy) { Holy.draw(g, o); sack(g, Holy.head(o), Math.max(.4, k), '#2b1f16'); }
      // the purse: from his hand to the hand at the door
      if (atDoor && f > .64 && f < .93 && recv) {
        const hxp = fxs - (.36 * fh), hyp = y - .5 * fh, gk = smooth(seg(f, .7, .8)), px2 = lerp(hxp, recv[0], gk), py2 = lerp(hyp, recv[1], gk) - Math.sin(gk * Math.PI) * fh * .05;
        g.globalAlpha *= seg(f, .64, .67) * (1 - seg(f, .88, .93));
        purse(g, px2, py2, fh * .05, recv[2]);
      }
      g.globalAlpha = 1;
    }
    // ----- the dawn: mist in the lane -----
    if (b > 0) {
      q = g.createLinearGradient(0, gy - h * .1, 0, h); q.addColorStop(0, 'rgba(200,190,214,0)'); q.addColorStop(.4, `rgba(200,190,214,${(.16 * b).toFixed(3)})`); q.addColorStop(1, 'rgba(200,190,214,0)'); g.fillStyle = q; g.fillRect(-w, gy - h * .1, w * 3, h * 1.3);
    }
    g.restore();
    // darkness at the edges of the night
    q = g.createRadialGradient(w * .45, h * .55, h * .2, w * .45, h * .55, Math.max(w, h) * .8);
    const dark = .58 * (1 - b) + .2 * b + .25 * bell(seg(p, .63, .72));
    q.addColorStop(0, `rgba(3,3,6,${(.25 * bell(seg(p, .63, .72))).toFixed(3)})`); q.addColorStop(1, `rgba(3,3,6,${Math.min(.95, dark).toFixed(3)})`); g.fillStyle = q; g.fillRect(0, 0, w, h);
  },
};
})();
