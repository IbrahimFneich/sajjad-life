# usage: python3 pfetch.py BOOK/VOL/A-B ... -> caches pages into ../pages in parallel
import subprocess, pathlib, sys
from concurrent.futures import ThreadPoolExecutor
D = pathlib.Path(__file__).resolve().parent / 'pages'
U = []
for a in sys.argv[1:]:
    b, v, r = a.split('/'); lo, hi = (r.split('-') + [r])[:2]
    U += [f'{b}/{v}/{p}' for p in range(int(lo), int(hi) + 1)]
def get(u):
    f = D / (u.replace('/','_') + '.html')
    if f.exists() and f.stat().st_size > 3000: return 0
    for args in ([], ['--resolve','lib.eshia.ir:443:185.37.55.187']):
        subprocess.run(['curl','-s','-m','40',*args,'-o',str(f),'https://lib.eshia.ir/'+u])
        if f.exists() and f.stat().st_size > 3000: return 0
    return 1
with ThreadPoolExecutor(10) as ex: bad = sum(ex.map(get, U))
print(len(U), 'pages,', bad, 'failed')
