#!/usr/bin/env bash
# Creates GitHub repo, pushes main, and opens issues L1–L20.
# Prerequisite: gh auth login (authenticated as gracemorganmaxwell)

set -euo pipefail

REPO="gracemorganmaxwell/learning-journey-os"
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
GH="${GH:-/opt/homebrew/bin/gh}"

if ! "$GH" auth status &>/dev/null; then
  echo "Error: GitHub CLI not authenticated. Run: gh auth login"
  exit 1
fi

cd "$ROOT"

if ! "$GH" repo view "$REPO" &>/dev/null; then
  echo "Creating $REPO..."
  "$GH" repo create learning-journey-os \
    --public \
    --description "90s Windows-style learning journey portfolio & blog — RedwoodSDK on Cloudflare" \
    --source . \
    --remote origin \
    --push
else
  echo "Repo $REPO already exists."
  if ! git remote get-url origin &>/dev/null; then
    git remote add origin "https://github.com/$REPO.git"
  fi
  git push -u origin main 2>/dev/null || git push -u origin HEAD:main
fi

bash "$ROOT/scripts/create-github-issues.sh" "$REPO"

echo ""
echo "Repository: https://github.com/$REPO"
echo "Issues:     https://github.com/$REPO/issues"
