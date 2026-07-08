#!/usr/bin/env bash
set -euo pipefail

ROOT="${1:-$(pwd)}"

run_npm_test() {
  local dir="$1"
  if [ ! -f "$dir/package.json" ]; then
    return 1
  fi

  if node -e "const p=require(process.argv[1]); process.exit(p.scripts && p.scripts.test ? 0 : 1)" "$dir/package.json"; then
    echo "Running npm test in $dir"
    npm test --prefix "$dir"
    return 0
  fi

  return 1
}

if [ -d "$ROOT/server" ] && run_npm_test "$ROOT/server"; then
  exit 0
fi

if run_npm_test "$ROOT"; then
  exit 0
fi

echo "No npm test script found in $ROOT or $ROOT/server" >&2
exit 1
