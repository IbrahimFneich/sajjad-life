// الحجر: al-Kafi 1:348 (al-Baqir, from Abu 'Ubayda and Zurara). After his father was killed, Muhammad b. al-Hanafiyya
// asked him not to dispute the wasiyya and the imama; he answered, and they went to the Black Stone to ask it, «وكان
// الكلام بينهما بمكّة». The approved draft's scene 2 (drawHajar in proto/preview/sajjad-life-draft.html), its seeds
// kept, built up in depth: a painted night over the mountains of Mecca in three ranges with haze between them and the
// town's lamps on their feet, the court of pale stone, people at the tawaf (faceless, some behind the House), the House
// on its corner with its cloth, its raised door and the Stone at a man's chest. Muhammad b. al-Hanafiyya is a faceless
// silhouette; 'Ali b. al-Husayn is Holy.draw, who 'sajjad'. Muhammad raises his hands and the Stone is still; 'Ali b.
// al-Husayn steps up, raises his hands; the Stone moves «حتّى كاد أن يزول عن موضعه» and speaks: nothing is drawn of the
// speech but light and rings from the Stone, which lights the cloth, the court and the two; then Muhammad turns and goes
// to stand by him. The camera comes slowly toward the corner. Everything follows from p; t only twinkles the stars,
// stirs the cloth, walks the tawaf and pulses the light.
//   -.02–.21 the two come to the Stone (caption 1)        .22–.37 Muhammad's du'a, the Stone silent (caption 2)
//   .37–.47  «يا عمّ…», «فادع الله أنت…»; 'Ali steps up    .48–.56 his du'a (caption 4)
//   .56–.74  the Stone moves and speaks (caption 5)        .78–1.05 Muhammad turns to him (caption 6)
// Invented (draft): the night, the walkers at the tawaf and their number (9), the lamps of the town, the plain cloth.
// Invented (here): the third range, the haze, the camera's approach, the pool of light, the rings of the Stone's speech.
(() => {
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const lerp = (a, b, k) => a + (b - a) * k;
const bell = (k) => Math.sin(clamp(k) * Math.PI);
const mk = (w, h) => { const c = document.createElement('canvas'); c.width = Math.max(1, w); c.height = Math.max(1, h); return c; };
function glow(g, x, y, r, rgb, a) {
  if (r <= 0 || a <= 0) return;
  const q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, `rgba(${rgb},${a})`); q.addColorStop(1, `rgba(${rgb},0)`);
  g.fillStyle = q; g.fillRect(x - r, y - r, r * 2, r * 2);
}
// a faceless standing silhouette (the draft's)
function person(g, x, y, hh, col, lean = 0) {
  const r = hh * .07;
  g.fillStyle = col; g.beginPath(); g.moveTo(x - hh * .16, y);
  g.quadraticCurveTo(x - hh * .14, y - hh * .55, x - r * 1.7 + lean, y - hh + r * 3.3);
  g.quadraticCurveTo(x - r * 1.35 + lean, y - hh + r * .1, x + lean, y - hh);
  g.quadraticCurveTo(x + r * 1.35 + lean, y - hh + r * .1, x + r * 1.7 + lean, y - hh + r * 3.3);
  g.quadraticCurveTo(x + hh * .14, y - hh * .55, x + hh * .16, y);
  g.closePath(); g.fill();
}
// a near figure in a robe and head-cloth, faceless; hands 0..1 raises both forearms in supplication (the draft's)
function robed(g, x, y, hh, col, hands = 0, lean = 0, rim = null) {
  const hr = hh * .072, hx = x + lean, hy = y - hh + hr * 1.3, sy = y - hh * .8;
  g.fillStyle = col; g.beginPath();
  g.moveTo(x - hh * .19, y); g.quadraticCurveTo(x - hh * .17, y - hh * .45, hx - hh * .135, sy + hh * .02);
  g.quadraticCurveTo(hx - hh * .12, sy - hh * .06, hx - hr * 1.15, hy + hr * .4); g.quadraticCurveTo(hx - hr * 1.3, hy - hr * 1.5, hx, hy - hr * 1.45);
  g.quadraticCurveTo(hx + hr * 1.3, hy - hr * 1.5, hx + hr * 1.15, hy + hr * .4); g.quadraticCurveTo(hx + hh * .12, sy - hh * .06, hx + hh * .135, sy + hh * .02);
  g.quadraticCurveTo(x + hh * .17, y - hh * .45, x + hh * .19, y); g.closePath(); g.fill();
  g.strokeStyle = rim || 'rgba(150,140,180,.18)'; g.lineWidth = rim ? 1.4 : 1; g.stroke();
  if (hands > 0) {
    g.strokeStyle = col; g.lineCap = 'round'; g.lineJoin = 'round'; g.lineWidth = hh * .055;
    for (const sd of [-1, 1]) { g.beginPath(); g.moveTo(hx + sd * hh * .1, sy + hh * .05); g.lineTo(hx + sd * hh * .2, sy + hh * .16); g.lineTo(hx + sd * hh * (.2 + .02 * hands), sy + hh * .16 - hh * .3 * hands); g.stroke(); }
    g.strokeStyle = 'rgba(150,140,180,.2)'; g.lineWidth = 1;
    for (const sd of [-1, 1]) { g.beginPath(); g.moveTo(hx + sd * hh * .23, sy + hh * .16); g.lineTo(hx + sd * hh * (.23 + .02 * hands), sy + hh * .16 - hh * .3 * hands); g.stroke(); }
  }
}
// the draft's seeds
const R3 = rng(73), STARS3 = Array.from({ length: 220 }, () => ({ x: R3(), y: Math.pow(R3(), 1.4), r: .4 + R3() * 1, a: .2 + R3() * .6, ph: R3() * TAU }));
const TOWN = Array.from({ length: 60 }, () => ({ u: R3(), v: R3(), w: .015 + R3() * .03, h: .01 + R3() * .03, lit: R3() > .82 }));
const WALK = Array.from({ length: 9 }, () => ({ a: R3() * TAU, s: .85 + R3() * .3 }));
const R4 = rng(7373), TOWN2 = Array.from({ length: 70 }, () => ({ u: R4(), v: R4(), w: .01 + R4() * .02, h: .008 + R4() * .02, lit: R4() > .7, ph: R4() * TAU }));

S.hajar = {
  init(el, st) { st.cv = el.querySelector('.cv'); st.g = st.cv.getContext('2d'); },
  frame(p, t, el, st) {
    const cv = st.cv; fit(cv);
    const w = cv.clientWidth, h = cv.clientHeight; if (w < 2 || h < 2) return;
    const g = st.g, d = cv.width / w, wide = w >= 820;
    g.setTransform(d, 0, 0, d, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; g.lineCap = 'round'; g.lineJoin = 'round';
    const gy = wide ? h * .8 : h * .78;
    // the story in p
    const mPray = smooth(seg(p, .2, .25)) * (1 - smooth(seg(p, .34, .38))), mBack = seg(p, .38, .44), sStep = ease.io(seg(p, .4, .47));
    const sPray = seg(p, .47, .51) * (1 - seg(p, .74, .84) * .7), shake = bell(seg(p, .56, .74)), lit = Math.max(shake, seg(p, .56, .62) * .5), turn = ease.io(seg(p, .78, .94));
    const Z = 1 + (wide ? .22 : .16) * ease.io(seg(p, -.02, 1.02));
    // the House on its corner: height kh; left wall narrower than the right; a low plinth
    const cx = wide ? w * .34 : w * .5, kh = wide ? Math.min(h * .5, w * .32) : Math.min(h * .3, w * .5), base = gy - h * .03;
    const zoom = (k) => { const s = 1 + (Z - 1) * k; g.translate(cx, base); g.scale(s, s); g.translate(-cx, -base); };
    // ----- the sky (cached per size) and the stars -----
    const key = `${cv.width}x${cv.height}`;
    if (st.key !== key) {
      st.key = key; const c = mk(Math.ceil(w * d), Math.ceil(gy * d)), q = c.getContext('2d'), r = rng(303); q.scale(d, d);
      let gr = q.createLinearGradient(0, 0, 0, gy); gr.addColorStop(0, '#030308'); gr.addColorStop(.5, '#0b0a18'); gr.addColorStop(.8, '#1a1529'); gr.addColorStop(1, '#2a2238');
      q.fillStyle = gr; q.fillRect(0, 0, w, gy);
      for (let n = 0; n < 80; n++) { const u = r(), x = w * (u * 1.1 - .05), y = gy * (.55 - u * .45) + (r() - .5) * gy * .12, rr = w * (.03 + r() * .06); gr = q.createRadialGradient(x, y, 0, x, y, rr); gr.addColorStop(0, r() < .2 ? 'rgba(2,2,6,.05)' : 'rgba(170,160,214,.036)'); gr.addColorStop(1, 'rgba(170,160,214,0)'); q.fillStyle = gr; q.fillRect(x - rr, y - rr, rr * 2, rr * 2); }
      gr = q.createRadialGradient(cx, gy * .9, 0, cx, gy * .9, w * .5); gr.addColorStop(0, 'rgba(120,96,150,.16)'); gr.addColorStop(1, 'rgba(120,96,150,0)'); q.fillStyle = gr; q.fillRect(0, 0, w, gy); // the town's lamps on the haze
      st.sky = c;
    }
    g.drawImage(st.sky, 0, 0, w, gy);
    for (const s of STARS3) { g.fillStyle = `rgba(236,232,240,${(s.a * (.6 + .4 * Math.sin(t + s.ph))).toFixed(3)})`; g.fillRect(s.x * w, s.y * gy * .6, s.r, s.r); }
    // ----- the mountains of Mecca, three ranges, haze between, the houses and lamps on their feet -----
    g.save(); zoom(.12);
    const ridge = (k, amp, col, ph) => { g.fillStyle = col; g.beginPath(); g.moveTo(-w * .2, gy + h * .2); for (let x = -w * .2; x <= w * 1.2 + 20; x += 14) g.lineTo(x, gy * (k + amp * Math.sin(x / Math.max(w, h) * 6 + ph) + amp * .5 * Math.sin(x / Math.max(w, h) * 19 + ph * 3))); g.lineTo(w * 1.2, gy + h * .2); g.closePath(); g.fill(); };
    const haze = (y0, y1, a) => { const q = g.createLinearGradient(0, y0, 0, y1); q.addColorStop(0, 'rgba(110,94,150,0)'); q.addColorStop(.7, `rgba(110,94,150,${a})`); q.addColorStop(1, 'rgba(110,94,150,0)'); g.fillStyle = q; g.fillRect(-w, y0, w * 3, y1 - y0); };
    ridge(.44, .07, '#221d33', 4.5); haze(gy * .42, gy * .62, .2);
    ridge(.5, .09, '#171424', 0); haze(gy * .55, gy * .72, .15);
    for (const tw of TOWN2) { const x = tw.u * w * 1.2 - w * .1, y = gy * (.66 + tw.v * .1), bw = tw.w * w, bh = tw.h * h; g.fillStyle = '#13101c'; g.fillRect(x, y - bh, bw, bh + gy * .2); if (tw.lit) { const a = .4 + .2 * Math.sin(t * 1.7 + tw.ph); g.fillStyle = `rgba(224,169,90,${a.toFixed(3)})`; g.fillRect(x + bw * .4, y - bh * .6, 1.6, 2.4); } }
    ridge(.62, .06, '#121019', 9); haze(gy * .66, gy * .86, .1);
    for (const tw of TOWN) {
      const x = tw.u * w, y = gy * (.7 + tw.v * .2), bw = tw.w * w, bh = tw.h * h;
      g.fillStyle = '#15121f'; g.fillRect(x, y - bh, bw, bh + gy * .2);
      g.fillStyle = 'rgba(190,176,226,.05)'; g.fillRect(x, y - bh, bw, 1);
      if (tw.lit) { g.fillStyle = 'rgba(224,169,90,.6)'; g.fillRect(x + bw * .4, y - bh * .6, 2, 3); g.globalCompositeOperation = 'lighter'; glow(g, x + bw * .4, y - bh * .5, bh * 1.6 + 6, '224,169,90', .08); g.globalCompositeOperation = 'source-over'; }
    }
    g.restore();
    // ----- the court and the House -----
    g.save(); zoom(1);
    let q = g.createLinearGradient(0, gy - h * .08, 0, h); q.addColorStop(0, '#2b2836'); q.addColorStop(.4, '#1b1824'); q.addColorStop(1, '#0d0b12'); g.fillStyle = q; g.fillRect(-w, gy - h * .08, w * 3, h * 1.2);
    g.strokeStyle = 'rgba(0,0,0,.18)'; g.lineWidth = 1; // the joints of the paving, toward the House
    for (let k = -14; k <= 14; k++) { g.beginPath(); g.moveTo(cx + k * kh * .06, base - kh * .05); g.lineTo(cx + k * kh * .5, h * 1.1); g.stroke(); }
    for (let k = 1; k < 9; k++) { const y = base + (h - base) * (k / 9) ** 1.6; g.beginPath(); g.moveTo(-w, y); g.lineTo(w * 2, y); g.stroke(); }
    const lw = kh * .58, rw = kh * .74;
    const C = [cx, base], L = [cx - lw, base - kh * .05], R = [cx + rw, base - kh * .045], HL = .9, HR = .92;
    const up = (pt, k = 1) => [pt[0], pt[1] - kh * k];
    const walkers = (front) => WALK.forEach((wk) => {
      const a = wk.a + t * .07, x = cx + Math.cos(a) * kh * 1.25, y = base - kh * .05 + Math.sin(a) * kh * .12;
      if ((Math.sin(a) > .2) !== front) return;
      if (front && Math.abs(x - cx) < kh * .9) return;
      person(g, x, y, kh * .16 * wk.s, front ? 'rgba(12,10,16,.85)' : 'rgba(34,30,44,.75)');
    });
    walkers(false);
    const jx = Math.sin(t * 46) * kh * .005 * shake, jy = Math.cos(t * 39) * kh * .0025 * shake;
    g.fillStyle = '#1d1a25'; g.beginPath(); g.moveTo(L[0] - kh * .02, L[1] + kh * .012); g.lineTo(C[0], C[1] + kh * .02); g.lineTo(R[0] + kh * .02, R[1] + kh * .012); g.lineTo(R[0], R[1]); g.lineTo(C[0], C[1]); g.lineTo(L[0], L[1]); g.closePath(); g.fill();
    const wallL = () => { g.beginPath(); g.moveTo(...L); g.lineTo(...C); g.lineTo(...up(C)); g.lineTo(...up(L, HL)); g.closePath(); };
    const wallR = () => { g.beginPath(); g.moveTo(...C); g.lineTo(...R); g.lineTo(...up(R, HR)); g.lineTo(...up(C)); g.closePath(); };
    q = g.createLinearGradient(L[0], 0, C[0], 0); q.addColorStop(0, '#060509'); q.addColorStop(1, '#0d0c12'); g.fillStyle = q; wallL(); g.fill();
    q = g.createLinearGradient(C[0], 0, R[0], 0); q.addColorStop(0, '#17151e'); q.addColorStop(1, '#0f0e15'); g.fillStyle = q; wallR(); g.fill();
    // the cloth hangs in folds and lifts a little in the night wind
    g.lineWidth = 1;
    for (let k2 = 1; k2 < 14; k2++) {
      const k = k2 / 14;
      for (const [A, B, al] of [[L, C, .03], [C, R, .045]]) {
        const x = lerp(A[0], B[0], k), y = lerp(A[1], B[1], k), yt = y - kh * lerp(A === L ? HL : 1, A === L ? 1 : HR, k);
        g.strokeStyle = `rgba(255,255,255,${al})`; g.beginPath(); g.moveTo(x, yt); g.quadraticCurveTo(x + Math.sin(t * .8 + k * 7) * 1.5, (y + yt) / 2, x, y); g.stroke();
      }
    }
    g.strokeStyle = 'rgba(236,232,240,.12)'; g.beginPath(); g.moveTo(...C); g.lineTo(...up(C)); g.stroke();
    g.strokeStyle = 'rgba(188,174,224,.16)'; g.beginPath(); g.moveTo(...up(L, HL)); g.lineTo(...up(C)); g.lineTo(...up(R, HR)); g.stroke(); // the roof's edge against the sky
    // the door, raised, on the right wall near the corner
    const dk = .2, d0 = [lerp(C[0], R[0], dk), lerp(C[1], R[1], dk)], d1 = [lerp(C[0], R[0], dk + .2), lerp(C[1], R[1], dk + .2)];
    g.fillStyle = '#1f1914'; g.beginPath(); g.moveTo(d0[0], d0[1] - kh * .15); g.lineTo(d1[0], d1[1] - kh * .15); g.lineTo(d1[0], d1[1] - kh * .5); g.lineTo(d0[0], d0[1] - kh * .5); g.closePath(); g.fill();
    g.strokeStyle = 'rgba(201,165,78,.2)'; g.stroke();
    // the Stone in the corner, at a man's chest; when it moves its light falls on the cloth round the corner
    const sx = C[0] + jx, sy = C[1] - kh * .1 + jy, sr = kh * .022;
    if (lit > 0) {
      g.save(); g.globalCompositeOperation = 'lighter';
      wallL(); g.save(); g.clip(); glow(g, sx, sy, kh * .7, '255,230,190', .12 * lit); g.restore();
      wallR(); g.save(); g.clip(); glow(g, sx, sy, kh * .9, '255,230,190', .16 * lit); g.restore();
      g.translate(sx, base + kh * .06); g.scale(1, .22); glow(g, 0, 0, kh * 1.3, '255,226,180', .2 * lit); // the pool on the court
      g.restore();
    }
    g.globalCompositeOperation = 'lighter'; glow(g, sx, sy, kh * (.18 + .3 * lit), '255,236,200', .32 * lit); glow(g, sx, sy, kh * .06, '255,246,225', .5 * lit); g.globalCompositeOperation = 'source-over';
    g.fillStyle = '#040306'; g.beginPath(); g.ellipse(sx, sy, sr * 1.25, sr, 0, 0, TAU); g.fill();
    g.strokeStyle = `rgba(255,240,210,${(.12 + .5 * lit).toFixed(3)})`; g.lineWidth = 1.2; g.stroke();
    if (shake > .05) for (let n = 0; n < 3; n++) { const ph = (p * 24 + t * .9 + n / 3) % 1, rr = sr * (2.4 + ph * 7); g.strokeStyle = `rgba(255,236,200,${(.16 * shake * (1 - ph)).toFixed(3)})`; g.lineWidth = 1.2; g.beginPath(); g.ellipse(sx, sy, rr * 1.2, rr, 0, 0, TAU); g.stroke(); }
    // the two, nearer to us than the House: Muhammad (a silhouette) on the left, 'Ali b. al-Husayn on the right
    const fh = kh * (wide ? .44 : .5), fy = gy + h * (wide ? .1 : .085), sp = wide ? 1 : .8;
    const mx = lerp(sx - kh * sp * lerp(.34, .44, mBack), sx + kh * sp * .78, turn), ax = sx + kh * sp * lerp(.62, .42, sStep);
    g.globalCompositeOperation = 'lighter'; glow(g, ax, fy - fh * .5, fh * 1.2, '224,169,90', .05 + .08 * lit); g.globalCompositeOperation = 'source-over';
    g.fillStyle = 'rgba(0,0,0,.35)'; for (const x of [ax, mx]) { g.beginPath(); g.ellipse(x - (x - sx) * .05, fy + 2, fh * .2, fh * .03, 0, 0, TAU); g.fill(); }
    if (window.Holy) Holy.draw(g, { who: 'sajjad', pose: 'stand', x: ax, y: fy, h: fh, t, amb: .3 + .4 * lit, arms: sPray > .05 ? [[-.21, -.66 - .14 * sPray], [.21, -.66 - .14 * sPray]] : undefined });
    robed(g, mx, fy + h * .005, fh * .97, 'rgba(7,6,10,.97)', mPray * (1 - mBack), turn > 0 ? -fh * .03 * turn : 0, lit > .05 ? `rgba(255,226,180,${(.35 * lit).toFixed(3)})` : null);
    walkers(true);
    g.restore();
    q = g.createRadialGradient(w * .4, h * .55, h * .25, w * .4, h * .55, Math.max(w, h) * .85); q.addColorStop(0, 'rgba(3,3,6,0)'); q.addColorStop(1, 'rgba(3,3,6,.55)'); g.fillStyle = q; g.fillRect(0, 0, w, h);
  },
};
})();
