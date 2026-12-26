cd "$(dirname "$0")" && npx esbuild web/src/main.js --bundle --format=iife --target=es2020 ${DEV:-} --outfile=web/game.js 2>&1 | grep -v -E "^$|Done|game.js"
