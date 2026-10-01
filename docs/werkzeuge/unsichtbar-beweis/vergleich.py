# Pixelvergleich zweier Aufnahme-Ordner.  python3 vergleich.py <a> <b>
# Exit 0 = alle identisch, 2 = Abweichung, 1 = konnte nicht vergleichen.
import sys, os
from PIL import Image, ImageChops
a, b = sys.argv[1], sys.argv[2]
namen = sorted(set(os.listdir(a)) | set(os.listdir(b)))
if not namen: print('KEINE BILDER'); sys.exit(1)
schlecht = 0
for n in namen:
    pa, pb = os.path.join(a, n), os.path.join(b, n)
    if not (os.path.exists(pa) and os.path.exists(pb)):
        print(f'FEHLT    {n}'); schlecht += 1; continue
    if n.endswith('.txt'):
        ta, tb = open(pa).read().splitlines(), open(pb).read().splitlines()
        if ta == tb: print(f'gleich   {n} ({len(ta)} Elemente)'); continue
        import difflib
        d = [l for l in difflib.unified_diff(ta, tb, lineterm='', n=0) if l[:1] in '+-' and l[:3] not in ('+++', '---')]
        print(f'ANDERS   {n}: {len(d)} Zeilen'); [print('         ' + l[:160]) for l in d[:6]]; schlecht += 1; continue
    ia, ib = Image.open(pa).convert('RGB'), Image.open(pb).convert('RGB')
    if ia.size != ib.size:
        print(f'GROESSE  {n}: {ia.size} gegen {ib.size}'); schlecht += 1; continue
    d = ImageChops.difference(ia, ib)
    box = d.getbbox()
    if box:
        px = sum(1 for p in d.get_flattened_data() if p != (0, 0, 0))
        print(f'ANDERS   {n}: {px} Pixel, Bereich {box}'); schlecht += 1
    else:
        print(f'gleich   {n}')
print(f'\n{len(namen)} Bilder, {schlecht} abweichend')
sys.exit(2 if schlecht else 0)
