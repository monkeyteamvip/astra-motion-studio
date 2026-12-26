#!/usr/bin/env bash
# Astra Motion Studio - environment check and setup
#
#   bash scripts/setup.sh --check           # read-only: show what is installed
#   bash scripts/setup.sh --install-js      # npm install of the starter JS dependencies
#   bash scripts/setup.sh --install-skills  # copy studio skills into .agents/skills and .claude/skills
#   bash scripts/setup.sh --help

set -uo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$ROOT"

if [ -t 1 ]; then
  G=$'\033[32m'; Y=$'\033[33m'; R=$'\033[31m'; B=$'\033[1m'; N=$'\033[0m'
else
  G=""; Y=""; R=""; B=""; N=""
fi

usage() {
  sed -n '2,8p' "$0" | sed 's/^# \{0,1\}//'
}

have() { command -v "$1" >/dev/null 2>&1; }

version_of() {
  case "$1" in
    node) node -v 2>/dev/null ;;
    npm) npm -v 2>/dev/null ;;
    python3) python3 --version 2>&1 | awk '{print $2}' ;;
    ffmpeg) ffmpeg -version 2>/dev/null | head -1 | awk '{print $3}' ;;
    codex) codex --version 2>/dev/null | awk '{print $NF}' ;;
    *) "$1" --version 2>/dev/null | head -1 ;;
  esac
}

row() { # name, status(ok|missing|optional), detail
  local name="$1" st="$2" detail="$3" mark color
  case "$st" in
    ok) mark="[ok]     "; color="$G" ;;
    missing) mark="[missing]"; color="$R" ;;
    *) mark="[optional]"; color="$Y" ;;
  esac
  printf "  %s%s%s %-14s %s\n" "$color" "$mark" "$N" "$name" "$detail"
}

check_bin() { # name, required(yes|no), install hint
  local name="$1" req="$2" hint="$3"
  if have "$name"; then
    row "$name" ok "$(version_of "$name")"
    return 0
  fi
  if [ "$req" = yes ]; then row "$name" missing "$hint"; else row "$name" optional "$hint"; fi
  return 1
}

check_py() { # module, label, hint
  if have python3 && python3 -c "import $1" >/dev/null 2>&1; then
    row "$2" ok "python module $1"
  else
    row "$2" optional "$3"
  fi
}

check_npm_pkg() { # package, label
  if [ -d "node_modules/$1" ]; then
    local v
    v="$(node -p "require('./node_modules/$1/package.json').version" 2>/dev/null)"
    row "$2" ok "node_modules/$1 $v"
  else
    row "$2" optional "not in node_modules (run --install-js)"
  fi
}

do_check() {
  echo "${B}Astra Motion Studio - environment check${N}"
  echo "Folder: $ROOT"
  echo
  echo "${B}Required base${N}"
  local missing=0
  check_bin node yes "install Node.js 22.19+ from https://nodejs.org/" || missing=$((missing+1))
  check_bin npm yes "comes with Node.js" || missing=$((missing+1))
  check_bin ffmpeg yes "brew install ffmpeg  |  sudo apt install ffmpeg" || missing=$((missing+1))
  check_bin python3 no "needed for Whisper, Demucs, Kokoro, Manim"
  if have node; then
    local major minor
    major="$(node -p 'process.versions.node.split(".")[0]')"
    minor="$(node -p 'process.versions.node.split(".")[1]')"
    if [ "$major" -lt 22 ] || { [ "$major" -eq 22 ] && [ "$minor" -lt 19 ]; }; then
      row "node version" optional "HyperFrames needs Node.js >= 22.19, found $(node -v)"
    fi
  fi
  echo
  echo "${B}Agent${N}"
  check_bin codex no "npm install -g @openai/codex"
  check_bin claude no "Claude Code (optional alternative agent)"
  if [ -d ".agents/skills" ]; then row "studio skills" ok ".agents/skills"; else row "studio skills" optional "run --install-skills"; fi
  echo
  echo "${B}JS starter dependencies${N}"
  check_npm_pkg three "three"
  check_npm_pkg gsap "gsap"
  check_npm_pkg motion "motion"
  check_npm_pkg @react-three/fiber "r3f"
  check_npm_pkg @react-three/drei "drei"
  if have npx; then
    if [ -d "node_modules/hyperframes" ]; then row "hyperframes" ok "node_modules/hyperframes"; else row "hyperframes" optional "npx hyperframes init my-video"; fi
  fi
  echo
  echo "${B}Python tools${N}"
  check_bin whisper no "pip install -U openai-whisper"
  check_py whisper "whisper (py)" "pip install -U openai-whisper"
  check_bin demucs no "pip install -U demucs"
  check_py kokoro "kokoro" "pip install \"kokoro>=0.9.4\" soundfile"
  check_bin manim no "pip install manim"
  echo
  echo "${B}Optional 3D${N}"
  check_bin blender no "Blender app, needed by Blender MCP"
  check_bin uvx no "uv, needed by Blender MCP (https://docs.astral.sh/uv/)"
  echo
  if [ "$missing" -eq 0 ]; then
    echo "${G}Base tools are ready.${N} Optional tools can be installed when a task needs them."
  else
    echo "${R}$missing base tool(s) missing.${N} See the hints above."
  fi
  return 0
}

do_install_js() {
  if ! have npm; then echo "npm not found. Install Node.js first."; return 1; fi
  echo "Installing starter JS dependencies..."
  npm install
}

do_install_skills() {
  local count=0
  for target in ".agents/skills" ".claude/skills"; do
    mkdir -p "$target"
    for s in skills/*/; do
      name="$(basename "$s")"
      mkdir -p "$target/$name"
      cp "$s/SKILL.md" "$target/$name/SKILL.md"
      count=$((count+1))
    done
    echo "Copied studio skills to $target"
  done
  echo "Done ($count copies). Codex reads .agents/skills, Claude Code reads .claude/skills."
}

case "${1:---check}" in
  --check) do_check ;;
  --install-js) do_install_js ;;
  --install-skills) do_install_skills ;;
  -h|--help) usage ;;
  *) echo "Unknown option: $1"; usage; exit 1 ;;
esac
