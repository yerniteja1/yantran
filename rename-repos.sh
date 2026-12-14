#!/usr/bin/env bash
set -euo pipefail

OWNER="yerniteja1"

# List non-archived repos starting with "yantran-"
gh repo list "$OWNER" --limit 500 --json name,isArchived \
  --jq '.[] | select(.isArchived == false) | .name | select(startswith("yantran-"))' |
while IFS= read -r repo; do
  new_name="yantran-${repo#yantran-}"
  echo "Renaming $OWNER/$repo -> $OWNER/$new_name"
  gh repo rename "$new_name" --repo "$OWNER/$repo" -y
done