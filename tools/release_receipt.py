#!/usr/bin/env python3
"""release_receipt.py — Writes SHA-256 receipt for all 4 ZIPs + portable Win64 EXE of Chiral Mirror."""
import os, sys, hashlib, zipfile

V = sys.argv[1] if len(sys.argv) > 1 else open(os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'VERSION')).read().strip()
U = V.replace('.', '_')
PV = f"{V.split('.')[0]}.{int(V.split('.')[1])}.0"
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

def sha(p):
    h = hashlib.sha256()
    with open(p, 'rb') as f:
        for chunk in iter(lambda: f.read(1 << 22), b''):
            h.update(chunk)
    return h.hexdigest()

names = sorted(f for f in os.listdir(ROOT) if f'v{U}' in f and f.endswith(('.zip', '.exe')))
lines = []
for n in names:
    p = os.path.join(ROOT, n)
    extra = ''
    if n.endswith('.zip'):
        with zipfile.ZipFile(p) as z:
            extra = f'  {len(z.namelist())} files'
    lines.append(f'{sha(p)}  {n}  ({os.path.getsize(p)/1048576:.1f} MB){extra}')
    print(lines[-1])

exe = os.path.join(ROOT, 'dist-desktop', f'ChiralMirror-v{PV}-win64.exe')
if os.path.exists(exe):
    lines.append(f'{sha(exe)}  dist-desktop/ChiralMirror-v{PV}-win64.exe  ({os.path.getsize(exe)/1048576:.1f} MB)')
    print(lines[-1])

assert len(lines) >= 5, f'Expected 4 ZIPs + portable EXE (>=5 lines), got {len(lines)}'
out = os.path.join(ROOT, '_out', f'release-v{U}.sha256')
open(out, 'w', encoding='utf-8', newline='\n').write('\n'.join(lines) + '\n')
print('-> receipt written:', out)
