#!/usr/bin/env bash
# ============================================================
# init-repo.sh — wotr-books
# Run once from the root of this folder to initialize git,
# set up branches, and push to GitHub.
#
# Usage:
#   chmod +x init-repo.sh
#   ./init-repo.sh
# ============================================================

set -e

REMOTE="https://github.com/PaulOverbite/wotr-PF2E-Conversion.git"

echo "==> Initializing git in $(pwd)"
git init

# Initial commit on main
git add .
git commit -m "feat: initial scaffold — all 6 books + wotr-complete"

echo "==> Creating dev branch"
git checkout -b dev
git commit --allow-empty -m "chore: open dev branch"

echo "==> Creating release branch (orphan — built packs only)"
git checkout --orphan release
git reset --hard
git commit --allow-empty -m "chore: open release branch (built LevelDB packs only)"

# Return to dev for active work
git checkout dev

echo "==> Adding remote"
git remote add origin "$REMOTE"

echo ""
echo "==> All set. When ready to push:"
echo "    git push -u origin main"
echo "    git push -u origin dev"
echo "    git push -u origin release"
echo ""
echo "==> Per-book feature branch conventions:"
echo "    git checkout -b feature/book1-actors dev"
echo "    git checkout -b feature/book1-journals dev"
echo "    git checkout -b feature/book2-army-rules dev"
echo "    git checkout -b feature/book3-hex-crawl dev"
echo "    git checkout -b feature/shared-campaign-traits dev"
echo ""
echo "==> Merge completed features back to dev (not main):"
echo "    git checkout dev && git merge --no-ff feature/book1-actors"
