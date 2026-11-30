#!/usr/bin/env python3
"""package_steam_depot.py — Fourth release ZIP (-win-unpacked.zip) + root portable Win64 EXE copy for Chiral Mirror."""
import os, sys, json, shutil, zipfile, struct

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SLUG = 'chiral-mirror'
UNPACKED = os.path.join(ROOT, 'dist-desktop', 'win-unpacked')

def read_version():
    v = open(os.path.join(ROOT, 'VERSION'), encoding='utf-8').read().strip()
    maj, mnr = v.split('.')
    return int(maj), int(mnr), v

def asar_package_version(asar_path):
    with open(asar_path, 'rb') as f:
        f.read(4)
        header_size = struct.unpack('<I', f.read(4))[0]
        f.read(4)
        json_len = struct.unpack('<I', f.read(4))[0]
        header = json.loads(f.read(json_len).decode('utf-8'))
        base = 8 + header_size
        ent = header.get('files', {}).get('package.json')
        if not ent or 'offset' not in ent:
            return None
        f.seek(base + int(ent['offset']))
        return json.loads(f.read(int(ent['size'])).decode('utf-8')).get('version')

def main():
    maj, mnr, vdot = read_version()
    vus = f'{maj}_{mnr:02d}'
    if not os.path.isdir(UNPACKED):
        sys.exit(f'FATAL: {UNPACKED} missing — run npm run dist first')
    exes = [f for f in os.listdir(UNPACKED) if f.lower().endswith('.exe') and 'elevate' not in f.lower()]
    asar = os.path.join(UNPACKED, 'resources', 'app.asar')
    if not exes or not os.path.isfile(asar):
        sys.exit('FATAL: game exe or resources/app.asar missing in win-unpacked')

    av = asar_package_version(asar)
    want = f'{maj}.{mnr}.0'
    print(f'VERSION {vdot} · asar package.json {av} · exe {exes[0]}')
    if av != want:
        sys.exit(f'FATAL: asar version {av} != {want}')

    out = os.path.join(ROOT, f'{SLUG}-v{vus}-win-unpacked.zip')
    if os.path.exists(out):
        sys.exit(f'FATAL: {out} exists — KEEP-FOREVER')
    n = 0
    with zipfile.ZipFile(out, 'w', zipfile.ZIP_DEFLATED, compresslevel=6) as z:
        for d, _, fs in os.walk(UNPACKED):
            for fn in sorted(fs):
                p = os.path.join(d, fn)
                z.write(p, os.path.join('win-unpacked', os.path.relpath(p, UNPACKED)).replace(os.sep, '/'))
                n += 1
    with zipfile.ZipFile(out) as z:
        names = z.namelist()
        assert any(x.startswith('win-unpacked/') and x.endswith('.exe') for x in names)
        assert 'win-unpacked/resources/app.asar' in names
        assert z.testzip() is None
    print(f'DEPOT {n} files -> {os.path.basename(out)} ({os.path.getsize(out) / 1048576:.1f} MB)')

    dist_dir = os.path.join(ROOT, 'dist-desktop')
    port = [f for f in os.listdir(dist_dir) if f.lower().endswith('-win64.exe') and f'-v{maj}.{mnr}.0-' in f]
    if not port:
        sys.exit('FATAL: no matching portable exe in dist-desktop')
    src = os.path.join(dist_dir, sorted(port)[-1])
    dst = os.path.join(ROOT, f'{SLUG}-v{vus}-win64.exe')

    sys.path.insert(0, os.path.join(ROOT, 'tools'))
    from check_portable import check as _check_portable
    okp, why = _check_portable(src)
    if not okp:
        sys.exit(f'FATAL: portable exe damaged — {why}')
    print(f'PORTABLE CHECK: {why}')
    if not os.path.exists(dst):
        shutil.copy2(src, dst)
        print(f'PORTABLE -> {os.path.basename(dst)} ({os.path.getsize(dst) / 1048576:.1f} MB)')

if __name__ == '__main__':
    main()
