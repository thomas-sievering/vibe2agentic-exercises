#!/usr/bin/env bash
# Minimal Ralph loop: run pi against PROMPT.md until TODO.md is fully checked.
# Safety cap: 6 iterations. The check (node --test) is the metric; TODO.md is the state.
set -euo pipefail
cd "$(dirname "$0")"

for i in $(seq 1 6); do
  echo "── Ralph iteration $i ───────────────────────────────"

  # >>> Adjust this line to your pi version's headless / prompt flag. <<<
  pi -p "$(cat PROMPT.md)"

  if ! grep -q '\[ \]' TODO.md; then
    echo "✅ All TODO items checked. Ralph finished after $i iteration(s)."
    node --test
    exit 0
  fi
done

echo "⏹ Hit the 6-iteration safety cap. Open TODO.md and see what's left."
