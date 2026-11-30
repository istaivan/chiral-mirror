#!/usr/bin/env bash
# tools/ship.sh — Riders-of-the-Nine-Planes 9-Step Release Pipeline for Chiral Mirror: Noether's Logic (v3.00)
# Delivers ALL 4 ZIPs (-itch.zip, _FULL.zip, _ARCHIVE_FULL.zip, -win-unpacked.zip) + Electron Windows Portable EXE!
# Streaming (X/9) ANSI blue lines + red PRIOR-DISPLAY pre-notes before zips(3/9), dist(4/9), depot(7/9), probe(8/9)!
set -uo pipefail
export PATH="/usr/bin:/mingw64/bin:$PATH"
export PYTHONUTF8=1

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$ROOT"

V="${1:-$(tr -d '\r\n' < VERSION)}"
RESUME=0
[ "${2:-}" = "--resume" ] && RESUME=1
U="${V/./_}"
UV="${V/./}"
PV="${V%%.*}.$((10#${V#*.})).0"
LOG="$ROOT/_out/ship-v${U}"
mkdir -p "$LOG"
STATUS_FILE="$LOG/SHIP_STATUS.txt"
if [ $RESUME -eq 0 ] || [ ! -f "$STATUS_FILE" ]; then
  : > "$STATUS_FILE"
fi

SHIP_TOTAL=9
SHIP_DONE=0

status_blue() {
  local line="$1"
  printf '%s\n' "$line" >> "$STATUS_FILE"
  printf '\033[1;34m%s\033[0m\n' "$line"
}
status_prenote_red() {
  local line="$1"
  printf '%s\n' "$line" >> "$STATUS_FILE"
  printf '\033[1;31m%s\033[0m\n' "$line"
}

# ---- 1/9 preflight ----
S=$(grep -o "VERSION = '[0-9.]*'" live/version.js | grep -o "[0-9]*\.[0-9]*")
P=$(grep -o '"version": "[0-9.]*"' package.json | grep -o "[0-9]*\.[0-9]*\.[0-9]*")
T=$(grep -o "TALLY_VERSION = '[0-9.]*'" live/linecount.js | grep -o "[0-9]*\.[0-9]*")
echo "preflight: want=$V live=$S package=$P tally=$T" > "$LOG/preflight.log"
[ "$S" = "$V" ] && [ "$P" = "$PV" ] && [ "$T" = "$V" ] || { echo "SHIP STOP: version mismatch ($S/$P/$T vs $V/$PV)"; exit 3; }
SUM="_out/battery-v${UV}/SUMMARY"
[ -f "$SUM" ] && grep -qE "^BATTERY DONE [1-9][0-9]* ok / 0 not" "$SUM" || { echo "SHIP STOP: battery not green at $SUM"; exit 3; }
[ -f "ue5/BUILD_RECEIPT_L3.txt" ] || { echo "SHIP STOP: missing UE 5.8 L3 build receipt"; exit 3; }
[ -f "_out/verify_asar_v${UV}.py" ] || { echo "SHIP STOP: missing _out/verify_asar_v${UV}.py"; exit 3; }
if [ $RESUME -eq 0 ]; then
  for f in "chiral-mirror-v${U}-itch.zip" "chiral-mirror-v${U}_FULL.zip" \
           "chiral-mirror-v${U}_ARCHIVE_FULL.zip" "chiral-mirror-v${U}-win-unpacked.zip" \
           "chiral-mirror-v${U}-win64.exe"; do
    [ -e "$f" ] && { echo "SHIP STOP: KEEP-FOREVER - $f already exists"; exit 4; }
  done
fi
SHIP_DONE=$((SHIP_DONE + 1))
status_blue "[$(date +%H:%M:%S)] preflight exit=0 ($SHIP_DONE/$SHIP_TOTAL)"

step() {
  local name="$1"; shift
  SHIP_DONE=$((SHIP_DONE + 1))
  if [ $RESUME -eq 1 ] && [ "$name" = "zips" ] && [ -f "chiral-mirror-v${U}-itch.zip" ] && [ -f "chiral-mirror-v${U}_FULL.zip" ] && [ -f "chiral-mirror-v${U}_ARCHIVE_FULL.zip" ]; then
    status_blue "[$(date +%H:%M:%S)] $name already done, skipping ($SHIP_DONE/$SHIP_TOTAL)"
    return 0
  fi
  case "$name" in
    zips)  status_prenote_red "[PRE-NOTE: TIME-INTENSIVE] zips starting next (building itch, FULL & ARCHIVE_FULL ZIPs ~45-90s) ... (upcoming $SHIP_DONE/$SHIP_TOTAL)" ;;
    dist)  status_prenote_red "[PRE-NOTE: TIME-INTENSIVE] dist starting next (electron-builder packaging win-unpacked + portable Win64 EXE ~60-120s) ... (upcoming $SHIP_DONE/$SHIP_TOTAL)" ;;
    depot) status_prenote_red "[PRE-NOTE: TIME-INTENSIVE] depot starting next (packaging 4th ZIP win-unpacked.zip + root Win64 EXE ~40-80s) ... (upcoming $SHIP_DONE/$SHIP_TOTAL)" ;;
    probe) status_prenote_red "[PRE-NOTE: TIME-INTENSIVE] probe starting next (muted Electron Win64 EXE headless boot & WASM self-check) ... (upcoming $SHIP_DONE/$SHIP_TOTAL)" ;;
  esac
  "$@" > "$LOG/$name.log" 2>&1
  local rc=$?
  status_blue "[$(date +%H:%M:%S)] $name exit=$rc ($SHIP_DONE/$SHIP_TOTAL)"
  if [ "$rc" -ne 0 ]; then
    echo "SHIP STOP at $name ($SHIP_DONE/$SHIP_TOTAL) — read $LOG/$name.log"
    tail -20 "$LOG/$name.log"
    exit 10
  fi
}

budget() {
  (cd "D:/DPS Polyasset UE5 Tool" && python -X utf8 -m polyasset budget --path "$ROOT" --write)
}

run_dist() {
  local CLI="D:/Dps phaser projects/Rider Of The Nine Planes/node_modules/electron-builder/cli.js"
  local EDIST="D:/Dps phaser projects/Rider Of The Nine Planes/node_modules/electron/dist"
  if [ -f "node_modules/electron-builder/cli.js" ]; then
    node "node_modules/electron-builder/cli.js" --win portable --win dir -c.npmRebuild=false -c.nodeGypRebuild=false
  elif [ -f "$CLI" ]; then
    node "$CLI" --win portable --win dir -c.electronVersion=43.7.1 -c.electronDist="$EDIST" -c.npmRebuild=false -c.nodeGypRebuild=false
  else
    echo "SHIP STOP: electron-builder cli.js not found"
    return 1
  fi
}

probe() {
  CM_PROBE=1 timeout 180 "dist-desktop/win-unpacked/Chiral Mirror.exe" --mute-audio
}

step budget   budget
step zips     python tools/package_zips.py
step dist     run_dist
step portable python tools/check_portable.py "dist-desktop/ChiralMirror-v${PV}-win64.exe"
step asar     python "_out/verify_asar_v${UV}.py"
step depot    python tools/package_steam_depot.py
step probe    probe
if ! grep -qF "\"version\":\"$PV\"" "$LOG/probe.log"; then
  echo "SHIP STOP: probe output missing version $PV"
  cat "$LOG/probe.log"
  exit 10
fi
step receipt  python tools/release_receipt.py "$V"
status_blue "SHIP DONE v${V} (${SHIP_DONE}/${SHIP_TOTAL}) - 4 ZIPs + Win64 Portable EXE verified."
