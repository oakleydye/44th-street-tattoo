#!/usr/bin/env bash
# Prepares artist gallery photos in public/artists/<slug>/ for the web (macOS only; uses `sips`).
#
#  - Converts iPhone HEIC/HEIF photos to JPG (browsers other than Safari can't show HEIC).
#  - Shrinks anything wider or taller than 2000px.
#
# Originals are never deleted: before a file is converted or shrunk, the untouched copy
# is moved to .gallery-originals/<slug>/ (ignored by git).
#
# Usage: npm run gallery
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
GALLERY_DIR="$ROOT/public/artists"
ORIGINALS_DIR="$ROOT/.gallery-originals"
MAX_PX=2000

if ! command -v sips >/dev/null 2>&1; then
  echo "This script needs macOS (sips). Convert HEIC photos to JPG some other way and try again." >&2
  exit 1
fi

shopt -s nullglob nocaseglob
changed=0

for artist_dir in "$GALLERY_DIR"/*/; do
  slug="$(basename "$artist_dir")"

  for file in "$artist_dir"*; do
    [ -f "$file" ] || continue
    name="$(basename "$file")"
    ext="$(printf '%s' "${name##*.}" | tr '[:upper:]' '[:lower:]')"
    base="${name%.*}"

    case "$ext" in
      heic|heif)
        mkdir -p "$ORIGINALS_DIR/$slug"
        mv "$file" "$ORIGINALS_DIR/$slug/$name"
        sips -s format jpeg -s formatOptions 85 -Z "$MAX_PX" \
          "$ORIGINALS_DIR/$slug/$name" --out "$artist_dir$base.jpg" >/dev/null
        echo "converted  $slug/$name -> $base.jpg"
        changed=$((changed + 1))
        ;;
      jpg|jpeg|png|webp)
        w="$(sips -g pixelWidth "$file" | awk '/pixelWidth/ {print $2}')"
        h="$(sips -g pixelHeight "$file" | awk '/pixelHeight/ {print $2}')"
        if [ "${w:-0}" -gt "$MAX_PX" ] || [ "${h:-0}" -gt "$MAX_PX" ]; then
          mkdir -p "$ORIGINALS_DIR/$slug"
          cp "$file" "$ORIGINALS_DIR/$slug/$name"
          sips -Z "$MAX_PX" "$file" >/dev/null
          echo "resized    $slug/$name (${w}x${h})"
          changed=$((changed + 1))
        fi
        ;;
    esac
  done
done

echo "Done. $changed file(s) updated."
