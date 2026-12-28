// English coverage scan: python3 dev/pageshot.py OUT d|m "js:$(cat dev/en-scan.js)" — turns English on, scrolls the whole page in
// half-screen steps (scenes build their JS text as they play) and reports, as JSON:
//  miss  — Arabic text with no English beside it (V = visible at some step, - = never visible). A text is covered when an element
//          between it and its block (p, li, … span.src, td, button) carries a span.en child; SKIP lists the deliberate Arabic.
//  over  — English blocks wider than the screen;  clash — visible pinned scene text (stage p / span.src) that runs off the screen
//          or under the menu button, HUD or dock;  todo — en.json values still "TODO" or empty.
new Promise(async (r) => {
  const SKIP = '#en-btn'; // «العربية فقط» is the way back to Arabic
  const LEAF = 'p, li, blockquote, h1, h2, h3, figcaption, label, dt, dd, th, td, span.src, button';
  const AR = /[؀-ۿ]/;
  const sleep = (ms) => new Promise((q) => setTimeout(q, ms));
  while (!window.EN) await sleep(100); // app.js is ready
  if (!window.SCAN_AR && !document.documentElement.classList.contains('en')) document.querySelector('#en-btn').click(); // "js:window.SCAN_AR=1" first: Arabic baseline
  while (!window.SCAN_AR && !document.querySelector('span.en')) await sleep(100);
  await sleep(800);
  const miss = new Map(), over = new Map(), clash = new Map();
  const path = (e) => { const out = []; for (let n = e; n && n !== document.body && out.length < 4; n = n.parentElement) out.unshift(n.tagName.toLowerCase() + (n.id ? '#' + n.id : n.classList[0] ? '.' + n.classList[0] : '')); return out.join('>'); };
  const covered = (e) => { for (let n = e; n && n !== document.body; n = n.parentElement) { if ([...n.children].some((c) => c.matches('span.en'))) return true; if (n.matches(LEAF)) return false; } return false; };
  const alpha = (e) => { let a = 1; for (let n = e; n && n !== document.documentElement; n = n.parentElement) { const cs = getComputedStyle(n); if (cs.display === 'none' || cs.visibility === 'hidden') return 0; a *= +cs.opacity; } return a; };
  const scan = () => {
    const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    for (let t; (t = w.nextNode());) {
      const s = t.textContent.trim(); if (!s || !AR.test(s)) continue;
      const e = t.parentElement; if (e.closest(`span.en, script, style, noscript, ${SKIP}`) || covered(e)) continue;
      const vis = e.getClientRects().length > 0 && alpha(e) > .05;
      const k = s.slice(0, 90); const o = miss.get(k) || { at: path(e), vis: false }; o.vis ||= vis; miss.set(k, o);
    }
    document.querySelectorAll('html.en span.en').forEach((e) => { const b = e.getBoundingClientRect(); if (b.width && (b.right > innerWidth + 2 || b.left < -2) && getComputedStyle(e).display !== 'none') over.set(path(e) + ' :: ' + e.textContent.slice(0, 40), Math.round(b.left) + '..' + Math.round(b.right)); });
    const chrome = ['.menu-btn', '#hud', '.dock'].map((s) => [s, document.querySelector(s)?.getBoundingClientRect()]).filter(([, b]) => b && b.width);
    document.querySelectorAll('.scene .stage p, .scene .stage span.src').forEach((e) => {
      const b = e.getBoundingClientRect(); if (!b.width || b.bottom < 0 || b.top > innerHeight || alpha(e) < .3) return;
      const hit = chrome.filter(([, c]) => b.left < c.right && b.right > c.left && b.top < c.bottom && b.bottom > c.top).map(([s]) => s);
      if (b.top < -2) hit.push('top'); if (b.bottom > innerHeight + 2) hit.push('bottom');
      if (hit.length) clash.set(path(e) + ' :: ' + e.textContent.replace(/\s+/g, ' ').slice(0, 50), hit.join(',') + ' @y' + Math.round(scrollY));
    });
  };
  const H = document.documentElement.scrollHeight;
  for (let y = 0; y <= H; y += innerHeight / 2) { scrollTo(0, y); await sleep(70); scan(); }
  document.querySelector('#menu-btn').click(); await sleep(400); scan(); document.querySelector('#menu .menu-x')?.click();
  const dict = await (await fetch('i18n/en.json')).json();
  const todo = Object.entries(dict).filter(([, v]) => !v || v === 'TODO').map(([k]) => k);
  r(JSON.stringify({ H, todo, miss: [...miss].map(([k, o]) => `${o.vis ? 'V' : '-'} ${o.at} :: ${k}`), over: [...over].map(([k, v]) => `${k} @ ${v}`), clash: [...clash].map(([k, v]) => `${k} :: ${v}`) }, null, 1));
})
