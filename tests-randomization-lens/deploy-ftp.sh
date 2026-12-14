#!/usr/bin/env bash
set -euo pipefail

# Where THIS guide lives on the server. Hard-coded on purpose:
# the mirror below uses --delete, so a wrong folder wipes another guide.
# Do not read this from the environment.
REMOTE_DIR="public_html/guides/tests-randomization-lens"

# Credentials come from the environment (set in ~/.zprofile).
FTP_HOST="${FTP_HOST:-chi206.greengeeks.net}"
FTP_USER="${FTP_USER:-}"
FTP_PASS="${FTP_PASS:-}"

if [[ -z "$FTP_HOST" || -z "$FTP_USER" || -z "$FTP_PASS" ]]; then
  echo "Missing FTP credentials. Run: source ~/.zprofile"
  exit 1
fi

if ! command -v quarto >/dev/null 2>&1; then
  echo "Quarto is not installed or not on PATH."
  exit 1
fi

if ! command -v lftp >/dev/null 2>&1; then
  echo "lftp is not installed. Install it first:  brew install lftp"
  exit 1
fi

cd "$(dirname "$0")"
../sync-shared.sh "$(basename "$PWD")"   # bring in the master files from _shared/
quarto render

echo "Deploying $(basename "$PWD") to $REMOTE_DIR"

lftp -e "
  set ftp:ssl-allow no
  open $FTP_HOST
  user $FTP_USER $FTP_PASS
  lcd _site
  mkdir -p $REMOTE_DIR
  cd $REMOTE_DIR
  mirror -R --delete --verbose . .
  bye
"
