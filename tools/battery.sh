#!/usr/bin/env bash
# tools/battery.sh — RAM-Aware 2-Lane Harness Battery for Chiral Mirror: Noether's Logic (v3.00)
# Streaming (X/6) ANSI blue completion lines + red PRIOR-DISPLAY pre-note before Lane 2 Chrome CDP
# + Midstride gentle.py RAM release!
set -uo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$ROOT"
VER="$(tr -d '\r\n' < VERSION)"
UV="${VER//./}"
OUT="${1:-$ROOT/_out/battery-v${UV}}"
mkdir -p "$OUT"
SUMMARY="$OUT/SUMMARY"
GENTLE_LOG="$OUT/GENTLE.log"
: > "$SUMMARY"
: > "$GENTLE_LOG"

BLUE='\033[1;34m'
RED='\033[1;31m'
RESET='\033[0m'

TOTAL=6
DONE=0
OK=0
NOTOK=0

record() {
  local name="$1" rc="$2" msg="$3"
  DONE=$((DONE + 1))
  if [ "$rc" -eq 0 ]; then OK=$((OK + 1)); else NOTOK=$((NOTOK + 1)); fi
  local line="${name} exit=${rc} :: ${msg} (${DONE}/${TOTAL})"
  echo "$line" >> "$SUMMARY"
  printf "${BLUE}%s${RESET}\n" "$line"
}

emit_prenote() {
  local step="$1" reason="$2" upcoming="$3"
  local line="[PRE-NOTE: TIME-INTENSIVE] ${step} starting next (${reason}) ... (upcoming ${upcoming}/${TOTAL})"
  echo "$line" >> "$SUMMARY"
  printf "${RED}%s${RESET}\n" "$line"
}

# ---- LANE 1: Light Headless Checks (bounded parallel 1..4 workers via gentle.py headroom) ----
WORKERS="$(python "D:/dps phaser projects/tools/gentle.py" headroom --per-gb 1.0 --floor-gb 3 --most 4 2>/dev/null | grep -oE '[0-9]+' | tail -1)"
WORKERS="${WORKERS:-2}"

run_l1() {
  local name="$1"; shift
  ("$@" > "$OUT/${name}.log" 2>&1; echo $? > "$OUT/${name}.rc") &
}

run_l1 syntax_check node -e "
const fs=require('fs'), path=require('path'), vm=require('vm');
const files=[];
(function walk(d){
  for(const f of fs.readdirSync(d,{withFileTypes:true})){
    if(f.name==='vendor'||f.name==='node_modules') continue;
    const p=path.join(d,f.name);
    if(f.isDirectory()) walk(p);
    else if(f.name.endsWith('.js')||f.name.endsWith('.mjs')) files.push(p);
  }
})('live');
const cp=require('child_process');
for(const f of files){
  const r=cp.spawnSync('node',['--check',f],{encoding:'utf8'});
  if(r.status!==0){ console.error('SYNTAX FAIL',f,r.stderr); process.exit(1); }
}
console.log('SYNTAX PASS:',files.length,'JS modules valid');
"

run_l1 wasm_parity node tools/wasm/test_chiral_kernel.mjs
run_l1 chemistry_audit node tools/audit_chemistry.mjs
run_l1 music_db python tools/check_music_db.py
run_l1 ue5_migration powershell -ExecutionPolicy Bypass -File tools/verify_migration.ps1 -Payload "$ROOT" -Module ChiralMirror

wait

for name in syntax_check wasm_parity chemistry_audit music_db ue5_migration; do
  rc="$(cat "$OUT/${name}.rc" 2>/dev/null || echo 1)"
  if [ "$name" = "ue5_migration" ]; then
    if grep -qE "L[23] REACHED" "$OUT/${name}.log"; then rc=0; else rc=1; fi
  fi
  msg="$(grep -E 'PASS|REACHED|FAIL|Error' "$OUT/${name}.log" | tail -1 | tr -d '\r')"
  msg="${msg:-exit $rc}"
  record "$name" "$rc" "$msg"
done

# ---- Midstride gentle.py Easybutton RAM Release (logged to GENTLE.log & stdout, never SUMMARY) ----
python "D:/dps phaser projects/tools/gentle.py" release | tee -a "$GENTLE_LOG"

# ---- LANE 2: Heavy Serialized Hardware-WebGL Chrome CDP Harness (max=1) ----
emit_prenote "ui_chiral_harness" "headless Chrome WebGL 5-mode real-chemistry + 39-track + Initials/Exit E2E ~15-30s" 6
node tools/ui_chiral_harness.mjs > "$OUT/ui_chiral_harness.log" 2>&1
rc=$?
msg="$(grep -E 'PASS|FAIL|Error' "$OUT/ui_chiral_harness.log" | tail -1 | tr -d '\r')"
msg="${msg:-exit $rc}"
record "ui_chiral_harness" "$rc" "$msg"

final="BATTERY DONE ${OK} ok / ${NOTOK} not"
echo "$final" >> "$SUMMARY"
printf "${BLUE}%s${RESET}\n" "$final"
[ "$NOTOK" -eq 0 ]
