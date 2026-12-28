#!/usr/bin/env bash
# Checks the deployed site against the release rule, so a scheduled release that silently
# did nothing fails the Pages run. Usage: check-live.sh <site url> <build time, ISO 8601 UTC>
# The series intro must be live, every Advent day released by <build time> must be live, every
# later one must be its hidden "not open yet" page (src/lib/preview.ts), and drafts must 404.
set -euo pipefail
cd "$(dirname "$0")/.."

site=${1%/} built=$(date -u -d "$2" +%s)

released() { # same rule as src/lib/content.ts: 05:00 UTC on `date:`, never drafts
  local d; d=$(sed -n 's/^date: *\([0-9-]*\).*/\1/p' "$1" | head -1)
  ! grep -q '^draft: *true' "$1" && (( $(date -u -d "$d 05:00" +%s) <= built ))
}

attempt() {
  local ok=0 f page want got body
  for f in src/content/advent/*/index.yaml; do
    page=advent-of-gemara-$(basename "$(dirname "$f")")
    if grep -q '^draft: *true' "$f"; then want=404
    elif released "$f"; then want=open
    else want=hidden; fi
    body=$(curl -sL -w '\n%{http_code}' "$site/guides/$page")
    code=${body##*$'\n'}
    if [[ $code == 404 ]]; then got=404
    elif [[ $code != 200 ]]; then got="HTTP $code"
    elif grep -q 'data-preview-notice' <<< "$body"; then got=hidden
    else got=open; fi
    [[ $got == "$want" ]] || { echo "  /guides/$page: $got, expected $want"; ok=1; }
  done
  got=$(curl -sL -o /dev/null -w '%{http_code}' "$site/guides/advent-of-gemara")
  [[ $got == 200 ]] || { echo "  /guides/advent-of-gemara: HTTP $got, expected 200"; ok=1; }
  return $ok
}

# The Pages CDN can serve the previous build for a few minutes after a deploy.
for try in 1 2 3 4 5 6 7 8 9 10; do
  echo "check $try against $site (built $2)"
  attempt && { echo "live site matches the release rule"; exit 0; }
  sleep 60
done
echo "live site does not match the release rule after 10 minutes" >&2
exit 1
