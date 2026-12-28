# Full-ayah clips from everyayah per-ayah files (concatenated for ranges); Parhizgar's ayah-1 files open with the basmala, trimmed off.
# full.py OUT [CLIP ...] — with clip names, makes only those.
import subprocess, sys, pathlib
OUT = pathlib.Path(sys.argv[1])
FULL = {'28-21': [(28, 21)]}  # tariq; its three clips were copied from hussein-life/audio/q (dl_ea.sh fetches ea/<reciter>-SSSAAA.mp3)
BASMALA = {(96, 1): 4.20, (105, 1): 4.24, (48, 1): 4.04}  # parhizgar: end of the pause after the basmala (silencedetect)
for clip, ayat in FULL.items():
    if sys.argv[2:] and clip not in sys.argv[2:]: continue
    for r in ('basit', 'minshawi', 'parhizgar'):
        ins, flt = [], []
        for n, (su, ay) in enumerate(ayat):
            ins += ['-i', f'ea/{r}-{su:03d}{ay:03d}.mp3']
            ss = BASMALA.get((su, ay), 0) if r == 'parhizgar' else 0
            flt.append(f'[{n}:a]atrim=start={ss},asetpts=PTS-STARTPTS,aresample=44100,pan=mono|c0=c0[a{n}]')
        fc = ';'.join(flt) + ';' + ''.join(f'[a{n}]' for n in range(len(ayat))) + f'concat=n={len(ayat)}:v=0:a=1[o]'
        subprocess.run(['ffmpeg', '-v', 'error', '-y', *ins, '-filter_complex', fc, '-map', '[o]', '-ac', '1', '-ar', '44100', '-b:a', '64k', str(OUT / f'{clip}-{r}.mp3')], check=True)
        print(clip, r)
