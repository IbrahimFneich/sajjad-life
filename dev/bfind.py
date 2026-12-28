# usage: python3 bfind.py FILE  (lines: BOOKID<TAB>phrase) -> parallel lib.eshia.ir search hits
import re, subprocess, sys, urllib.parse
from concurrent.futures import ThreadPoolExecutor
def find(b, ph):
    u = f'https://lib.eshia.ir/search/{b}/' + urllib.parse.quote(ph)
    s = ''
    for args in ([], ['--resolve','lib.eshia.ir:443:185.37.55.187']):
        s = subprocess.run(['curl','-s','-m','40',*args,u], capture_output=True, text=True).stdout
        if len(s) > 3000: break
    hits = []
    for m in re.findall(rf'https://lib\.eshia\.ir/{b}/(\d+)/(\d+)/', s):
        if m not in hits: hits.append(m)
    return f'{b} {ph} -> ' + (' '.join(f'{v}:{p}' for v, p in hits[:10]) or ('NONE' if len(s)>3000 else 'FETCHFAIL'))
L = [l.split('\t') for l in open(sys.argv[1], encoding='utf-8').read().strip().split('\n') if '\t' in l]
with ThreadPoolExecutor(8) as ex:
    for r in ex.map(lambda x: find(*x), L): print(r)
