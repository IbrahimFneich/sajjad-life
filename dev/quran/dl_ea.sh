# Recitation sources for this page; run from anywhere. 3:61 and 33:33a clips are copied from mohammad-life/audio/q (same fragments).
# Full ayahs (3 reciters) come from everyayah's per-ayah files; partial ayahs (Basit + Minshawi) are cut by cut.py from quran.com's
# per-ayah files and their word segments (qdc/seg-R-S-A.json). w-S-A.json = quran.com's word list of each ayah (verses.py checks frags on it).
cd "$(dirname "$0")" && mkdir -p ea qdc
for k in 46:15 3:61 33:33 28:22 28:21 28:41 3:178 3:179 39:42 57:22 33:23; do
  f=w-${k/:/-}.json; [ -s $f ] || curl -s -f -m 60 -o $f "https://api.quran.com/api/v4/verses/by_key/$k?words=true&word_fields=text_imlaei_simple,text_uthmani" || echo FAIL words $k
done
for k in 028021 028022 028041 057022; do
  for d in Abdul_Basit_Murattal_192kbps:basit Minshawy_Murattal_128kbps:minshawi Parhizgar_48kbps:parhizgar; do
    f=${d%%:*}; r=${d##*:}; [ -s ea/$r-$k.mp3 ] || curl -s -f -m 60 -o ea/$r-$k.mp3 https://everyayah.com/data/$f/$k.mp3 || echo FAIL $r $k
  done
done
for k in 46:15 3:178 3:179 39:42 33:23; do
  su=${k%%:*}; ay=${k##*:}; n=$(printf '%03d%03d' $su $ay)
  [ -s ea/qc-basit-$n.mp3 ] || curl -s -f -m 120 -o ea/qc-basit-$n.mp3 https://verses.quran.com/AbdulBaset/Murattal/mp3/$n.mp3 || echo FAIL qc basit $k
  [ -s ea/qc-minshawi-$n.mp3 ] || curl -s -f -m 120 -o ea/qc-minshawi-$n.mp3 https://verses.quran.com/Minshawi/Murattal/mp3/$n.mp3 || echo FAIL qc minshawi $k
  for r in 2 9; do [ -s qdc/seg-$r-$su-$ay.json ] || curl -s -f -m 60 -o qdc/seg-$r-$su-$ay.json "https://api.quran.com/api/v4/verses/by_key/$k?audio=$r" || echo FAIL seg $r $k; done
done
echo done

# Sajjad Life (2026-11-06): quran.com, everyayah.com and alquran.cloud are blocked at the office (FortiGuard, curl exit 60).
# The three new partial ayahs come from cdn.islamic.network, which serves everyayah's per-ayah files (audio byte-identical,
# checked on 57:22), keyed by global ayah number; word timings come from cpfair/quran-align (qa.json, extracted from
# https://github.com/cpfair/quran-align/releases/download/release-2016-11-24/quran-align-data-2016-11-24.zip, CC BY 4.0).
# quran-align timed Abdul Basit's 64 kbps files, so those are the ones cut.py uses (basit64-*).
for kn in 003134:427 011046:1519 012084:1680; do
  k=${kn%%:*}; n=${kn##*:}
  [ -s ea/basit64-$k.mp3 ] || curl -s -f -m 120 -o ea/basit64-$k.mp3 https://cdn.islamic.network/quran/audio/64/ar.abdulbasitmurattal/$n.mp3 || echo FAIL basit64 $k
  [ -s ea/minshawi-$k.mp3 ] || curl -s -f -m 120 -o ea/minshawi-$k.mp3 https://cdn.islamic.network/quran/audio/128/ar.minshawi/$n.mp3 || echo FAIL minshawi $k
done
