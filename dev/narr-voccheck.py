# dev/narr-voccheck.py — re-indexes dev/narr-voc.json onto dev/narr-src.json by key ("k"), then checks every speak
# against its page text: harakat, punctuation and spaces aside, the letters must match. Blocks with digits (dates,
# counts, citations) are printed as a diff to read by eye; any other mismatch fails unless the entry has a "note".
# Run from the root before narrate.py; exit 1 on a failure or a page block with no voc entry.
import difflib, json, re, sys
src = json.load(open('dev/narr-src.json'))
voc = json.load(open('dev/narr-voc.json'))
byk = {v['k']: v for v in voc}
miss = [i for i, (k, *_) in enumerate(src) if k not in byk]
orph = [v['k'] for v in voc if v['k'] not in {s[0] for s in src}]
out = []
for i, (k, raw, sec) in enumerate(src):
    if k in byk: out.append({'i': i, **{a: b for a, b in byk[k].items() if a != 'i'}})
open('dev/narr-voc.json', 'w').write('[\n' + ',\n'.join(json.dumps(v, ensure_ascii=False) for v in out) + '\n]\n')
N = lambda t: re.sub(r'[ً-ٰٟۖ-ۭـ\s«»"()\[\]،؛:.,!?؟…—–\-ـ﴿﴾]', '', t).translate(str.maketrans('أإآٱ', 'اااا'))
bad = 0
for v in out:
    raw = src[v['i']][1]
    if v.get('speak') is None: continue
    a, b = N(raw), N(v['speak'])
    if a == b: continue
    segs = [(a[i1:i2], b[j1:j2]) for op, i1, i2, j1, j2 in difflib.SequenceMatcher(None, a, b, autojunk=False).get_opcodes() if op != 'equal']
    digits = re.search('[٠-٩0-9]', raw)
    tag = 'DIGITS' if digits else ('NOTED' if v.get('note') else 'FAIL')
    bad += tag == 'FAIL'
    if tag != 'NOTED' or '-v' in sys.argv: print(tag, v['i'], src[v['i']][2], '|', ' · '.join(f'{x or "∅"}→{y or "∅"}' for x, y in segs))
print(f"blocks {len(src)}, voc {len(out)}, missing {len(miss)} {miss[:20]}, orphans {len(orph)}, fails {bad}")
sys.exit(1 if bad or miss else 0)
