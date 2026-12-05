#!/usr/bin/env bash
# Mirror every canonical Skill in skills/<name>/SKILL.md to .agents/skills/<name>/SKILL.md.
set -euo pipefail
ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
MODE="${1:-sync}"
shopt -s nullglob
sources=("$ROOT"/skills/*/SKILL.md)
if [[ ${#sources[@]} -eq 0 ]]; then echo "No canonical Skills found under skills/" >&2; exit 1; fi
case "$MODE" in
  sync)
    for src in "${sources[@]}"; do
      name="$(basename "$(dirname "$src")")"
      mkdir -p "$ROOT/.agents/skills/$name"
      cp "$src" "$ROOT/.agents/skills/$name/SKILL.md"
    done
    echo "Synchronized ${#sources[@]} agent Skill mirror(s) from canonical project Skills."
    ;;
  --check)
    fail=0
    for src in "${sources[@]}"; do
      name="$(basename "$(dirname "$src")")"
      mirror="$ROOT/.agents/skills/$name/SKILL.md"
      if [[ ! -f "$mirror" ]] || ! cmp -s "$src" "$mirror"; then
        echo "Skill mirror is missing or out of sync: $name" >&2
        fail=1
      fi
    done
    if [[ $fail -ne 0 ]]; then echo "Run: bash scripts/sync-skills.sh" >&2; exit 1; fi
    echo "All ${#sources[@]} canonical Skills and agent mirrors are identical."
    ;;
  *) echo "Usage: bash scripts/sync-skills.sh [--check]" >&2; exit 2 ;;
esac
