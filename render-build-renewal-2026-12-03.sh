#!/usr/bin/env bash
set -euo pipefail
release_url="https://github.com/cenktepegoz/zenith-porcelain-render-test/releases/download/renewal-light-2026-12-03/zenith-renewal-light-2026-12-03.tar.gz"
archive=$(mktemp /tmp/zenith-renewal.XXXXXX)
trap 'rm -f "$archive"' EXIT
curl -fsSL --retry 3 --connect-timeout 20 --max-time 600 "$release_url" -o "$archive"
printf '%s  %s\n' "7f99642d564e99d4492a1c1b1c697fab20e3b881c591957efcda165a5a8e9a8d" "$archive" | sha256sum -c -
mkdir -p web
tar -xzf "$archive" -C web
node geo-2026-12-10/apply.cjs "$PWD/web"
cd web
npm ci --include=dev
npm run build
