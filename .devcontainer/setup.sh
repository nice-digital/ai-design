#!/usr/bin/env bash
# Runs once inside the container after it is created.
set -euo pipefail

# Packages must come from NICE's CodeArtifact registry, set in ~/.npmrc. The
# lockfile names registry.npmjs.org, but npm swaps that for the configured
# registry (replace-registry-host=npmjs, the default). Without the login npm
# would quietly use public npm instead, so stop here. Prints the address only,
# never the token.
registry="$(npm config get registry)"
case "$registry" in
	*.codeartifact.*.amazonaws.com/*) echo "Installing from CodeArtifact: $registry" ;;
	*)
		echo "~/.npmrc does not point npm at NICE's CodeArtifact registry (it is using $registry). Log in to CodeArtifact on the machine running the container, then run: bash .devcontainer/setup.sh"
		exit 1
		;;
esac

if ! npm ci; then
	echo "npm ci failed. If it could not find @nice-digital packages, the CodeArtifact login in ~/.npmrc on the machine running the container is missing or expired (tokens last up to 12 hours). Refresh it, then run: bash .devcontainer/setup.sh"
	exit 1
fi
npx playwright install chromium

# The NICE projects in sources.json are public: fetch them over HTTPS so no SSH key is needed
git config --global url."https://github.com/".insteadOf "git@github.com:"
npm run sources -- sync || echo "Source sync failed: run 'npm run sources -- sync' again"
