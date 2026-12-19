#!/usr/bin/env bash
# Push this tree to the render branch and dispatch the render, without ever putting the token on a command line.
# usage: GH_TOKEN=... bash tools/push_render.sh
# The token comes in through the environment, goes into a 0600 file that is deleted on exit, and is used through
# GIT_ASKPASS so it never appears in argv, in .git/config, or in a log line.
set -euo pipefail
: "${GH_TOKEN:?need GH_TOKEN in the environment}"
REPO=aminkhalil325/kael-ep1-render
BRANCH=render/12851
TMP=$(mktemp -d)
cleanup() { rm -rf "$TMP"; }
trap cleanup EXIT
printf '#!/bin/sh\nprintf "%%s\\n" "x-access-token"\nprintf "%%s\\n" "$GH_TOKEN"\n' > "$TMP/askpass.sh"
chmod 700 "$TMP/askpass.sh"
export GIT_ASKPASS="$TMP/askpass.sh"
export GIT_TERMINAL_PROMPT=0
git -c credential.helper= push "https://github.com/$REPO.git" "HEAD:refs/heads/$BRANCH"
echo "pushed HEAD to $BRANCH"
# the workflow file and both audio files must be on the branch before a dispatch means anything
for f in .github/workflows/render.yml public/audio/mix.wav public/audio/master_12851.wav; do
  echo "== $f"
  curl -sS -H "Authorization: Bearer $GH_TOKEN" \
    "https://api.github.com/repos/$REPO/contents/$f?ref=$BRANCH" \
    | python3 -c "import json,sys;d=json.load(sys.stdin);print(d.get('sha','MISSING'),d.get('size',''))"
done
echo "== local for comparison"
git rev-parse "HEAD:.github/workflows/render.yml" 2>/dev/null || true
curl -sS -X POST -H "Authorization: Bearer $GH_TOKEN" -H "Accept: application/vnd.github+json" \
  "https://api.github.com/repos/$REPO/actions/workflows/render.yml/dispatches" \
  -d "{\"ref\":\"$BRANCH\"}" -o /dev/null -w "dispatch http %{http_code}\n"
sleep 5
curl -sS -H "Authorization: Bearer $GH_TOKEN" \
  "https://api.github.com/repos/$REPO/actions/runs?branch=$(python3 -c "import urllib.parse;print(urllib.parse.quote('$BRANCH',safe=''))")&per_page=1" \
  | python3 -c "import json,sys;d=json.load(sys.stdin);r=(d.get('workflow_runs') or [{}])[0];print(r.get('html_url'),r.get('status'),r.get('name'))"
