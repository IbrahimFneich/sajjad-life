# Sajjad Life: NOT used here. KEYS below are Hussein Life's; this page's ../narr-verses.json is written by hand (quran.com's
# word lists are blocked at the office). Spans for the cuts are in cut.py SPANS, counted on quran-align's Uthmani words.
# Builds ../narr-verses.json from the page's ﴿…﴾ blocks (../narr-src.json) + quran.com word lists (w-S-A.json); prints the word spans
# cut.py needs. Run from dev/quran. KEYS: the block (section + the words its verse starts with) → ayah keys (checked word by word).
import json, re
src = json.load(open('../narr-src.json'))
KEYS = [('mawlid', 'حَمَلَتْهُ', ['46:15']), ('mubahala', 'فَمَنْ حَاجَّكَ', ['3:61']), ('mubahala', 'إِنَّمَا يُرِيدُ', ['33:33']), ('makka', 'وَلَمَّا تَوَجَّهَ', ['28:22']),
        ('tariq', 'فَخَرَجَ مِنْهَا', ['28:21']), ('qasr', 'وَجَعَلْنَاهُمْ', ['28:41']), ('layla', 'وَلَا يَحْسَبَنَّ', ['3:178', '3:179']), ('kufa', 'الله يتوفّى', ['39:42']),
        ('sham', 'ما أصاب من مصيبةٍ', ['57:22']), ('ashab', 'منهم من قضى', ['33:23'])]  # (section, words the block's verse starts with, ayah keys)
# Zayd b. Arqam in kufa (18:9), arbain (19:7) and the imams lead (8:75) sit mid-block: the TTS reads them, so they get no entry (a clip could only play before or after the speech).
FA = {'33:23'}  # the page quotes «منهم…» where the mushaf has «فمنهم…»: the clip starts at «فمنهم» (the recitation keeps the fa)
st = lambda t: re.sub(r'[ئً-ٰۖ-ۭـاٱأإآىيء\s]', '', t.replace('ؤ', 'و')).replace('ة', 'ه')
words = lambda k: [w['text_imlaei_simple'] for w in json.load(open(f"w-{k.replace(':', '-')}.json"))['verse']['words'] if w['char_type_name'] == 'word']
out = []
for sec, start, keys in KEYS:
    hits = [j for j, b in enumerate(src) if b[2] == sec and '﴿' + start in b[1]]; assert len(hits) == 1, (sec, start, hits); i = hits[0]
    raw = src[i][1]; frag = raw[raw.index('﴿') + 1:raw.rindex('﴾')]  # first ﴿ to last ﴾ (layla keeps its inner «﴾ ﴿»)
    fw = [st(w) for w in re.sub('[﴿﴾]', ' ', frag).split() if st(w)]
    aw = [(k, j + 1, st(w)) for k in keys for j, w in enumerate(words(k))]
    nf, na = len(fw), len(aw)
    if keys[0] in FA: fw[0] = 'ف' + fw[0]
    span = next(((aw[s][:2], aw[s + nf - 1][:2]) for s in range(na - nf + 1) if [a[2] for a in aw[s:s + nf]] == fw), None)
    assert span, (i, keys, fw, [a[2] for a in aw])
    out.append({'keys': keys, 'frag': frag, 'nf': nf, 'na': na, 'pos': [span[0][1] - 1]})
    print(i, keys, f'words {nf}/{na}', 'span', span)
open('../narr-verses.json', 'w').write('[\n' + ',\n'.join(json.dumps(v, ensure_ascii=False) for v in out) + '\n]\n')
