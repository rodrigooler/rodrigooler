#!/usr/bin/env bash
# Turns the four 5 s clips in .film/ (c1..c4.mp4) into the frame sequences the home page scrubs:
# public/film/d (240 frames, 16:9) and public/film/m (120 frames, portrait crop that follows the subject).
set -euo pipefail
cd "$(dirname "$0")/.."
tmp=$(mktemp -d)
mkdir -p public/film/d public/film/m "$tmp/d" "$tmp/m"
focus=(0.70 0.73 0.53 0.66 0.70) # horizontal subject position at each keyframe
pids=()
for i in 1 2 3 4; do
  a=${focus[$((i - 1))]} b=${focus[$i]}
  ffmpeg -v error -y -t 5 -i ".film/c$i.mp4" -an \
    -vf "fps=12,scale=1600:-2" -frames:v 60 -start_number $(((i - 1) * 60)) "$tmp/d/%03d.png" & pids+=($!)
  ffmpeg -v error -y -t 5 -i ".film/c$i.mp4" -an \
    -vf "fps=6,crop=trunc(ih*0.3)*2:ih:iw*($a+($b-$a)*t/5)-ow/2:0,scale=640:-2" -frames:v 30 -start_number $(((i - 1) * 30)) "$tmp/m/%03d.png" & pids+=($!)
done
for p in "${pids[@]}"; do wait "$p"; done
TMP_FRAMES=$tmp node --input-type=module -e "
import sharp from 'sharp';
import { readdirSync } from 'node:fs';
for (const [k, quality] of [['d', 58], ['m', 55]])
  await Promise.all(readdirSync(process.env.TMP_FRAMES + '/' + k).map((f) =>
    sharp(process.env.TMP_FRAMES + '/' + k + '/' + f).webp({ quality, effort: 5 }).toFile('public/film/' + k + '/' + f.replace('png', 'webp'))));
"
for k in d m; do echo "$k: $(ls public/film/$k | wc -l) frames, $(du -sh public/film/$k | cut -f1)"; done
