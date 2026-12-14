#!/usr/bin/env bash
# Copy the master files in _shared/ into the guides.
#
#   ./sync-shared.sh                 sync every guide listed below
#   ./sync-shared.sh arcana          sync just one guide (deploy-ftp.sh does this)
#   ./sync-shared.sh --force ...     overwrite even copies that were edited by hand
#
# A guide's copy that is NEWER than the master was probably edited by hand.
# The script won't overwrite it: it shows the difference and stops, so you can
# move the change into _shared/ (or rerun with --force to throw it away).
set -euo pipefail

cd "$(dirname "$0")"

GUIDES=(arcana before-the-CART choosy-guide scrambler-guide simmer-guide
        simulate-tests testimate-guide tests-randomization-lens)

# Paths inside _shared/, copied to the same path inside each guide.
FILES=(_awash-setup.qmd src/awash-functions.js)

FORCE=0
if [[ "${1:-}" == "--force" ]]; then FORCE=1; shift; fi

if [[ $# -gt 0 ]]; then
  targets=("$@")
else
  targets=("${GUIDES[@]}")
fi

conflicts=0
for g in "${targets[@]}"; do
  if [[ ! -f "$g/_quarto.yml" ]]; then
    echo "sync-shared: '$g' is not a guide folder" >&2
    exit 1
  fi
  for f in "${FILES[@]}"; do
    master="_shared/$f"
    copy="$g/$f"
    if [[ -f "$copy" ]] && cmp -s "$master" "$copy"; then
      continue                                  # already identical
    fi
    if [[ -f "$copy" && "$copy" -nt "$master" && $FORCE -eq 0 ]]; then
      echo "sync-shared: $copy was edited after $master. Not overwriting it:"
      diff -u "$master" "$copy" || true
      conflicts=1
      continue
    fi
    mkdir -p "$(dirname "$copy")"
    cp "$master" "$copy"
    echo "sync-shared: updated $copy"
  done
done

if [[ $conflicts -ne 0 ]]; then
  echo "sync-shared: copy the change into _shared/ (or rerun with --force to discard it)." >&2
  exit 1
fi
