#!/bin/sh
# Pushes this project to a new public repo and triggers the stills workflow.
# The token never appears here: it is read from the private file the vault wrote.
set -e
TOKEN_FILE="$1"
REPO="${2:-kael-ep1-render}"
OWNER_FILE="$3"
OWNER=$(cat "$OWNER_FILE")
cd "$(dirname "$0")/.."
export GIT_TERMINAL_PROMPT=0
git config --local credential.helper "store --file=.git-credentials-local"
# build the credential line without printing it
printf 'https://%s:%s@github.com\n' "$OWNER" "$(cat "$TOKEN_FILE")" > .git-credentials-local
chmod 600 .git-credentials-local
git remote remove origin 2>/dev/null || true
git remote add origin "https://github.com/$OWNER/$REPO.git"
# create the repo (idempotent: ignore "already exists")
curl -s -o /dev/null -X POST -H "Authorization: Bearer $(cat "$TOKEN_FILE")" \
  -H "Accept: application/vnd.github+json" https://api.github.com/user/repos \
  -d "{\"name\":\"$REPO\",\"private\":false}" || true
git push -u origin HEAD
echo "pushed to https://github.com/$OWNER/$REPO"
