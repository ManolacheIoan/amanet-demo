#!/bin/sh
# Lighthouse mobil. Folosire: sh scripts/lh.sh <url> <out.json>
CHROME_PATH=$(node -e 'console.log(require("playwright").chromium.executablePath())') npx -y lighthouse@12 "$1" --quiet --chrome-flags="--headless=new" --output=json --output-path="$2" >/dev/null 2>&1
node -e 'const r=require(process.argv[1]);console.log(Object.entries(r.categories).map(([k,v])=>k+" "+Math.round(v.score*100)).join(" | "));for(const id of ["first-contentful-paint","largest-contentful-paint","total-blocking-time","cumulative-layout-shift","speed-index"])console.log(" ",id,r.audits[id].displayValue)' "$2"
