# usage: python3 get.py [-f] BOOK/VOL/PAGE ...  -> body text of each lib.eshia.ir page (cached in ../pages); -f keeps footnotes
import re, html, subprocess, pathlib, sys
D = pathlib.Path(__file__).resolve().parent / 'pages'
foot = '-f' in sys.argv
for u in [a for a in sys.argv[1:] if a != '-f']:
    f = D / (u.replace('/','_') + '.html')
    if not f.exists() or f.stat().st_size < 3000:
        for args in ([], ['--resolve','lib.eshia.ir:443:185.37.55.187']):
            subprocess.run(['curl','-s','-m','30',*args,'-o',str(f),'https://lib.eshia.ir/'+u])
            if f.exists() and f.stat().st_size > 3000: break
    s = f.read_text(encoding='utf-8', errors='ignore')
    i = s.find('id="book-page-content"'); s = s[i:] if i >= 0 else s
    s = re.sub(r'<div class="sticky-menue">.*?</div>', ' ', s, flags=re.S)
    j = s.find('</td>'); s = s[:j] if j >= 0 else s
    s = re.sub(r'<br\s*/?>|</p>', '\n', s)
    t = html.unescape(re.sub(r'<[^>]+>', ' ', s))
    t = re.sub(r'[ \t\r]+', ' ', t)
    lines = [l.strip() for l in t.split('\n') if l.strip()]
    if not foot: lines = [l for l in lines if not re.match(r'\[\s*[\d٠-٩]+\s*\]', l)]
    print('=====', u); print('\n'.join(lines))
