# usage: python3 find.py BOOKID "phrase" -> list of vol/page hits (first results page)
import re, subprocess, sys, urllib.parse
b, ph = sys.argv[1], sys.argv[2]
u = f'https://lib.eshia.ir/search/{b}/' + urllib.parse.quote(ph)
s = ''
for args in ([], ['--resolve','lib.eshia.ir:443:185.37.55.187']):
    s = subprocess.run(['curl','-s','-m','30',*args,u], capture_output=True, text=True).stdout
    if len(s) > 3000: break
hits = []
for m in re.findall(rf'https://lib\.eshia\.ir/{b}/(\d+)/(\d+)/', s):
    if m not in hits: hits.append(m)
print(b, ph, '->', ' '.join(f'{v}:{p}' for v, p in hits[:12]) or 'NONE')
