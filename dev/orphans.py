# dev/orphans.py — every «…» on the built page (plus .close-a/.close-b/.zy text) must be a substring of a checked line
# in dev/sources_quotes.txt or dev/quotes-*.txt (run check_sources.py on those first). From agent C's checker.
import re, html, pathlib, sys, collections
root = pathlib.Path(__file__).resolve().parent.parent
H = re.compile('[ً-ٰٟـ‌‍‏‎]')
def np(h): h = h.replace('ة','ه').replace('ى','ي'); h = H.sub('', h); return re.sub('[أإآٱ]','ا', h)
HON = [re.sub(r'[^ء-ي]','',np(h)) for h in ['صلى الله عليه وآله وسلم','صلى الله عليه وآله','صلى الله عليه وسلم','عليه وآله السلام','صلوات الله عليهم','عليهما السلام','عليهم السلام','عليها السلام','عليه السلام','رضي الله عنها']]
def norm(s):
    s = html.unescape(s).replace('ی','ي').replace('ک','ك').replace('ى','ي').replace('ة','ه').replace('ۀ','ه')
    s = H.sub('', s); s = re.sub('[أإآٱ]','ا', s).replace('ؤ','و').replace('ئ','ي').replace('ء','')
    s = re.sub(r'[^ء-ي]', '', s)
    for h in HON: s = s.replace(h, '')
    return s
lines = [l.split(' || ') for f in [root/'dev/sources_quotes.txt', *sorted((root/'dev').glob('quotes-*.txt'))] for l in f.read_text().strip().split('\n') if l.strip()]
pool = [norm(''.join(r[1].split('…'))) for r in lines]
files = ['index.html']
bad = n = 0; seen = collections.Counter()
for f in files:
    s = (root/f).read_text(); s = re.sub(r'<script.*?</script>|<style.*?</style>|<head>.*?</head>', ' ', s, flags=re.S)
    s = re.sub(r'<span class="src[^"]*">.*?</span>', ' ', s, flags=re.S)
    extra = re.findall(r'<p class="(?:close-a|close-b)"[^>]*>(.*?)</p>', s, flags=re.S)
    extra += [m.replace('</p>', '…') for m in re.findall(r'<div class="zy">(.*?)</div>', s, flags=re.S)]  # each paragraph its own piece
    t = re.sub(r'<[^>]+>', '', s)
    qs = re.findall(r'«(.*?)»', t, flags=re.S) + [re.sub(r'<[^>]+>', '', e) for e in extra]
    for q in qs:
        for piece in q.split('…'):
            p = norm(piece)
            if len(p) < 4: continue
            n += 1; seen[p] += 1
            if not any(p in x for x in pool): bad += 1; print('ORPHAN', f, '|', piece.strip()[:80])
dups = [k for k, v in seen.items() if v > 1]
print('pieces:', n, 'orphans:', bad, 'dup pieces:', len(dups))
for d in dups: print('DUP', d[:60])
