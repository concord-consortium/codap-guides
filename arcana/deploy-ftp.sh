#!/usr/bin/env bash
set -euo pipefail

FTP_HOST="${FTP_HOST:-chi206.greengeeks.net}"
FTP_USER="${FTP_USER:-}"
FTP_PASS="${FTP_PASS:-}"
FTP_REMOTE_DIR="${FTP_REMOTE_DIR:-public_html/arcana}"

if [[ -z "$FTP_HOST" || -z "$FTP_USER" || -z "$FTP_PASS" ]]; then
  echo "Missing FTP credentials."
  echo "Set these environment variables before running:"
  echo "  export FTP_HOST='ftp.example.com'"
  echo "  export FTP_USER='username'"
  echo "  export FTP_PASS='password'"
  echo "  export FTP_REMOTE_DIR='public_html/arcana'"
  exit 1
fi

if ! command -v quarto >/dev/null 2>&1; then
  echo "Quarto is not installed or not on PATH."
  exit 1
fi

if ! command -v lftp >/dev/null 2>&1; then
  echo "lftp is not installed. Install it first:"
  echo "  brew install lftp"
  exit 1
fi

cd "$(dirname "$0")"
quarto render

lftp -e "
  set ftp:ssl-allow no
  open $FTP_HOST
  user $FTP_USER $FTP_PASS
  lcd _site
  mkdir -p $FTP_REMOTE_DIR
  cd $FTP_REMOTE_DIR
  mirror -R --delete --verbose . .
  bye
" 

