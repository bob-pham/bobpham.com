#!/usr/bin/env bash
# Rebuild app/fonts/*.woff2 from an unpacked JetBrainsMono Nerd Font release.
# Needs pyftsubset: pip install fonttools brotli
# Usage: scripts/subset-font.sh path/to/unpacked/JetBrainsMono
set -euo pipefail

src="${1:?usage: subset-font.sh <font dir>}"
out="$(cd "$(dirname "$0")/.." && pwd)/app/fonts"

# Latin, punctuation, arrows, box drawing and shapes.
text="U+0000-024F,U+2000-206F,U+20AC,U+2122,U+2190-21FF,U+2500-25FF"
# Exactly the icons listed in components/Icon.tsx.
icons="$(grep -oE '\\uf[0-9a-f]{3}' "$out/../../components/Icon.tsx" | sed 's/^\\u/U+/' | paste -sd, -)"

for weight in Regular Bold; do
  pyftsubset "$src/JetBrainsMonoNerdFontMono-$weight.ttf" \
    --unicodes="$text,$icons" \
    --layout-features='kern,mark,mkmk,ccmp' \
    --flavor=woff2 \
    --output-file="$out/JetBrainsMonoNerd-$weight.woff2"
done
