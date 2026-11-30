#!/usr/bin/env bash
# Renders the installer images from their SVG sources. WiX needs 24-bit BMPs of exactly these sizes.
# Requires resvg (or rsvg-convert) and ImageMagick.
set -euo pipefail
cd "$(dirname "$0")"

for name in dialog banner; do
  if command -v resvg >/dev/null; then
    resvg "$name.svg" "$name.png"
  else
    rsvg-convert "$name.svg" -o "$name.png"
  fi
  magick "$name.png" -background white -flatten -type TrueColor "BMP3:$name.bmp"
  rm "$name.png"
done
