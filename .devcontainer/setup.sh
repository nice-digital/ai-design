#!/usr/bin/env bash
# Runs once inside the container after it is created.
set -euo pipefail

npm ci
npx playwright install chromium

# The NICE projects in sources.json are public: fetch them over HTTPS so no SSH key is needed
git config --global url."https://github.com/".insteadOf "git@github.com:"
npm run sources -- sync || echo "Source sync failed: run 'npm run sources -- sync' again"
