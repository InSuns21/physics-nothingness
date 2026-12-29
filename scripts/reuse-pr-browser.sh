#!/usr/bin/env bash
set -euo pipefail
# All network, missing evidence, or comparison failures are conservative fallbacks.
# Only main push can reuse a successful pull_request run.
base="$1"
if ! prs=$(gh api "repos/$GITHUB_REPOSITORY/commits/$GITHUB_SHA/pulls"); then exit 1; fi
while IFS=$'\t' read -r pr head; do
  [[ "$pr" =~ ^[0-9]+$ && "$head" =~ ^[a-f0-9]{40}$ ]] || continue
  runs=$(gh api "repos/$GITHUB_REPOSITORY/actions/workflows/site.yml/runs?event=pull_request&status=success&head_sha=$head&per_page=20" --jq '.workflow_runs[].id') || continue
  for run in $runs; do
    tmp=$(mktemp -d)
    if gh run download "$run" --repo "$GITHUB_REPOSITORY" --name verified-site-tree --dir "$tmp" &&
       node scripts/ci-proof.mjs verify "$tmp/ci-proof.json" "$head" "$pr" "$base"; then
      rm -rf "$tmp"
      echo "Reusing successful Site quality PR #$pr run $run (identical tree)"
      exit 0
    fi
    rm -rf "$tmp"
  done
done < <(jq -r --arg sha "$GITHUB_SHA" '.[] | select(.merged_at != null and .merge_commit_sha == $sha and .base.ref == "main") | [.number,.head.sha] | @tsv' <<< "$prs")
exit 1
