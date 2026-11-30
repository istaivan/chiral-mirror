#!/usr/bin/env python3
"""check_music_db.py — Verifies all 39 tracks (32 Douglas MP3/OGG/OPUS + 7 Baroque MIDIs) in live/music/MusicSystem.js."""
import os, re, json, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
LIVE = os.path.join(ROOT, 'live')
MS_PATH = os.path.join(LIVE, 'music', 'MusicSystem.js')

src = open(MS_PATH, encoding='utf-8').read()
m = re.search(r'export const MUSIC_DB = (\[.*?\]);', src, re.S)
if not m:
    sys.exit('FAIL: could not parse MUSIC_DB in live/music/MusicSystem.js')
raw_json = re.sub(r',\s*\]$', ']', m.group(1).strip())
db = json.loads(raw_json)

douglas = [t for t in db if not t.get('isMidi')]
midis   = [t for t in db if t.get('isMidi')]
assert len(douglas) == 32, f'Expected 32 Douglas tracks, got {len(douglas)}'
assert len(midis) == 7, f'Expected 7 Baroque MIDIs, got {len(midis)}'

seen_keys = set()
seen_serials = set()
missing_files = []
for t in db:
    k = t['key']
    assert k not in seen_keys, f'Duplicate key: {k}'
    seen_keys.add(k)
    full = os.path.join(LIVE, t['url'])
    if not os.path.isfile(full):
        missing_files.append(t['url'])
    if not t.get('isMidi'):
        ser = t.get('serial', '') + t.get('remaster', '')
        assert ser and ser not in seen_serials, f'Bad/duplicate serial on {k}: {ser}'
        seen_serials.add(ser)
        assert t.get('release_number'), f'Missing Roman release_number on {k}'
        base = os.path.splitext(full)[0]
        if not (os.path.isfile(base + '.ogg') and os.path.getsize(base + '.ogg') > 4096):
            missing_files.append(base + '.ogg')
        if not (os.path.isfile(base + '.opus') and os.path.getsize(base + '.opus') > 4096):
            missing_files.append(base + '.opus')

if missing_files:
    print('FAIL missing audio files:', missing_files[:10])
    sys.exit(1)

print(f'MUSIC DB PASS: {len(douglas)} Douglas tracks (32 MP3 + 32 OGG + 32 OPUS) + {len(midis)} Baroque MIDIs = {len(db)} tracks verified!')
