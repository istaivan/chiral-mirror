#!/usr/bin/env python3
"""package_zips.py — Builds itch, FULL, and ARCHIVE_FULL release ZIPs for Chiral Mirror (v3.00).
Follows Riders of the Nine Planes / polyitch packaging standard:
  - chiral-mirror-v3_00-itch.zip          (lean HTML5 playable, Vorbis .ogg + .mid + .wasm, index.html at root, <= 1000 files)
  - chiral-mirror-v3_00_FULL.zip          (HTML5 playable + ue5/tools/desktop source, Vorbis .ogg, <= 1000 files)
  - chiral-mirror-v3_00_ARCHIVE_FULL.zip  (complete archive including .mp3 masters, .opus, .ogg, all source & tools)
KEEP-FOREVER: never deletes or overwrites prior versions (or current version unless --force).
"""
import os, re, sys, json, argparse, zipfile

for _s in ('stdout', 'stderr'):
    try:
        getattr(sys, _s).reconfigure(encoding='utf-8', errors='replace')
    except Exception:
        pass

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
LIVE = os.path.join(ROOT, 'live')
SLUG = 'chiral-mirror'
ITCH_FILE_CAP = 1000
ITCH_SIZE_CAP_MB = 500

SKIP_DIRS = {'.git', '__pycache__', 'node_modules', 'Intermediate', 'Saved', 'Binaries',
             'DerivedDataCache', '.vs', 'dist-desktop', 'win-unpacked', '_out', 'ue_skeleton'}
SKIP_FILES = {'.DS_Store', 'Thumbs.db'}
SOURCE_SKIP_EXTS = ('.o', '.obj', '.pdb', '.ilk', '.exp', '.lib', '.a', '.d')
SOURCE_ROOTS = ('ue5', 'tools', 'desktop')
ROOT_FILES = ('VERSION', 'AGENTS.md', 'ROADMAP.md', 'BATCH_NOTE_v3.00.md', 'package.json', 'polyitch.toml', 'polyitch-audio.json')

def read_version():
    return open(os.path.join(ROOT, 'VERSION'), encoding='utf-8').read().strip()

def walk(base):
    for dp, dns, fns in os.walk(base):
        dns[:] = [d for d in dns if d not in SKIP_DIRS]
        for fn in sorted(fns):
            if fn in SKIP_FILES:
                continue
            full = os.path.join(dp, fn)
            rel = os.path.relpath(full, base).replace(os.sep, '/')
            yield full, rel

def skip_for_itch(full, rel):
    low = rel.lower()
    if low.endswith('.opus'):
        return True
    if low.endswith(('.mp3', '.wav', '.flac')) and ('assets/music/' in low or 'polyasset/' in low):
        ogg = os.path.splitext(full)[0] + '.ogg'
        if os.path.isfile(ogg) and os.path.getsize(ogg) > 0:
            return True
    return False

def collect_playable(include_masters=False):
    out = []
    for full, rel in walk(LIVE):
        if not include_masters and skip_for_itch(full, rel):
            continue
        out.append((full, rel))
    return out

def collect_source(include_all=False):
    out = []
    for sub in SOURCE_ROOTS:
        p = os.path.join(ROOT, sub)
        if not os.path.isdir(p):
            continue
        for full, rel in walk(p):
            entry = f'{sub}/{rel}'
            low = entry.lower()
            if not include_all and low.endswith(SOURCE_SKIP_EXTS):
                continue
            if not include_all and 'importstaging/polyasset/' in low:
                continue
            out.append((full, entry))
    for fn in ROOT_FILES:
        p = os.path.join(ROOT, fn)
        if os.path.isfile(p):
            out.append((p, fn))
    return out

def write_zip(path, entries):
    seen = set()
    n, raw = 0, 0
    with zipfile.ZipFile(path, 'w', zipfile.ZIP_DEFLATED, compresslevel=6) as z:
        for full, arc in entries:
            assert '\\' not in arc, f'backslash in zip entry: {arc}'
            if arc in seen:
                continue
            seen.add(arc)
            z.write(full, arc)
            n += 1
            raw += os.path.getsize(full)
    return n, raw, os.path.getsize(path)

def verify_zip(path, enforce_cap=True, expect_no_masters=True):
    with zipfile.ZipFile(path) as z:
        names = z.namelist()
        bad = z.testzip()
        assert bad is None, f'corrupt member {bad} in {path}'
    assert 'index.html' in names, f'index.html missing at root of {path}'
    assert 'chiral_kernel.wasm' in names, f'chiral_kernel.wasm missing in {path}'
    assert 'vendor/phaser.min.js' in names, f'vendor/phaser.min.js missing in {path}'
    assert all('\\' not in n for n in names), f'backslash found in {path}'
    oggs = [n for n in names if n.startswith('assets/music/') and n.endswith('.ogg')]
    mids = [n for n in names if n.startswith('assets/music/') and n.endswith('.mid')]
    assert len(oggs) == 32, f'Expected 32 .ogg tracks in {path}, got {len(oggs)}'
    assert len(mids) == 7, f'Expected 7 .mid tracks in {path}, got {len(mids)}'
    if expect_no_masters:
        assert not any(n.startswith('assets/music/') and n.endswith('.mp3') for n in names), f'.mp3 leaked into {path}'
        assert not any(n.startswith('assets/music/') and n.endswith('.opus') for n in names), f'.opus leaked into {path}'
    sz_mb = os.path.getsize(path) / 1048576
    if enforce_cap:
        assert len(names) <= ITCH_FILE_CAP, f'{path} has {len(names)} files > {ITCH_FILE_CAP}'
        assert sz_mb <= ITCH_SIZE_CAP_MB, f'{path} is {sz_mb:.1f} MB > {ITCH_SIZE_CAP_MB} MB'
    print(f'  VERIFIED {os.path.basename(path)}: {len(names)} files, {sz_mb:.1f} MB (ogg={len(oggs)}, mid={len(mids)}, wasm=OK)')

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--force', action='store_true')
    args = ap.parse_args()

    ver = read_version()
    slug = f'{SLUG}-v{ver.replace(".", "_")}'
    itch_zip    = os.path.join(ROOT, f'{slug}-itch.zip')
    full_zip    = os.path.join(ROOT, f'{slug}_FULL.zip')
    archive_zip = os.path.join(ROOT, f'{slug}_ARCHIVE_FULL.zip')

    for p in (itch_zip, full_zip, archive_zip):
        if os.path.exists(p) and not args.force:
            sys.exit(f'KEEP-FOREVER REFUSAL: {os.path.basename(p)} already exists (pass --force to replace this version)')

    playable_lean = collect_playable(include_masters=False)
    playable_all  = collect_playable(include_masters=True)
    src_lean      = collect_source(include_all=False)
    src_all       = collect_source(include_all=True)

    print(f'Packaging Chiral Mirror v{ver} (3 base release ZIPs)...')
    write_zip(itch_zip, playable_lean)
    verify_zip(itch_zip, enforce_cap=True, expect_no_masters=True)

    write_zip(full_zip, playable_lean + src_lean)
    verify_zip(full_zip, enforce_cap=True, expect_no_masters=True)

    write_zip(archive_zip, playable_all + src_all)
    verify_zip(archive_zip, enforce_cap=False, expect_no_masters=False)

    print('3 release build(s) now on disk (itch, FULL, ARCHIVE_FULL).')

if __name__ == '__main__':
    main()
