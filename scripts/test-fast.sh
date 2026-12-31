#!/usr/bin/env bash
# The same tests as `npm test`, run side by side. Build first.
cd "$(dirname "$0")/.." || exit 1
out=$(mktemp -d)
npx vite preview --port 4173 --strictPort >"$out/server.log" 2>&1 &
server=$!
trap 'kill $server 2>/dev/null; rm -rf "$out"' EXIT
for _ in {1..50}; do curl -sf localhost:4173 >/dev/null && break; sleep 0.1; done
npx tsx --test tests/*.test.ts >"$out/unit.log" 2>&1 &
jobs=($!)
for i in 1 2 3; do
  npx playwright test --shard=$i/3 --fully-parallel --workers=2 --output="$out/browser$i" >"$out/browser$i.log" 2>&1 &
  jobs+=($!)
done
failed=0
for job in "${jobs[@]}"; do wait "$job" || failed=1; done
if ((failed)); then cat "$out"/*.log; else grep -hE "^. (pass|fail) |passed" "$out"/*.log; fi
exit $failed
