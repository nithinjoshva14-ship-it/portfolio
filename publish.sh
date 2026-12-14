#!/usr/bin/env bash
# One-time helper: creates the GitHub repo, pushes, and deploys to Vercel.
# Requires: gh (logged in: `gh auth login`) and Node. Run from this folder.
set -e
REPO="${1:-nithin-portfolio}"
gh repo create "$REPO" --public --source=. --remote=origin --push
read -rsp "MongoDB URI (with password, database /portfolio): " URI; echo
read -rsp "Admin passcode for Contact List: " KEY; echo
npx vercel link --yes
printf '%s' "$URI" | npx vercel env add MONGODB_URI production
printf '%s' "$KEY" | npx vercel env add ADMIN_KEY production
npx vercel git connect || true
npx vercel --prod
