// Prepares the About page photos: originals live in the gitignored private/photos/, and only cleaned copies are
// published. Each one is auto-rotated, resized, and re-encoded as WebP with ALL metadata dropped (EXIF, GPS, camera,
// timestamps), then checked so a location can't slip through. Writes apps/web/public/about/<name>.webp and the size
// manifest the site reads (apps/web/src/content/photos.json). Run `npm run photos` after adding or changing a photo,
// then reference it from data/about.yaml as `photo: { file: <name>, alt: ... }`.
//
// GIFs become a short silent looping MP4 (a fraction of the GIF's size) plus a WebP still of the first frame, used
// as the poster and for visitors who turn off motion. That step needs ffmpeg (brew install ffmpeg); its output
// carries no metadata either (-map_metadata -1).
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readdirSync, rmSync, statSync, writeFileSync } from "node:fs";
import { basename, extname, join } from "node:path";
import sharp from "sharp";

const SRC = "private/photos";
const OUT = "apps/web/public/about";
const MANIFEST = "apps/web/src/content/photos.json";
const MAX_WIDTH = 1600;
const INPUT = new Set([".jpg", ".jpeg", ".png", ".webp", ".tif", ".tiff", ".gif"]);

if (!existsSync(SRC)) {
  console.error(`photos: ${SRC}/ doesn't exist. Put the original photos there (it's gitignored), then run this again.`);
  process.exit(1);
}

const files = readdirSync(SRC).filter((f) => !f.startsWith("."));
const skipped = files.filter((f) => !INPUT.has(extname(f).toLowerCase()));
for (const f of skipped) {
  const hint = /\.hei[cf]$/i.test(f) ? " (iPhone HEIC: export it as JPEG first, e.g. in Photos: File → Export)" : "";
  console.warn(`photos: skipped ${f}${hint}`);
}

mkdirSync(OUT, { recursive: true });
const manifest = {};
for (const f of files.filter((f) => INPUT.has(extname(f).toLowerCase())).sort()) {
  const name = basename(f, extname(f)).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
  const out = join(OUT, `${name}.webp`);
  const gif = extname(f).toLowerCase() === ".gif";
  // sharp writes no metadata unless asked to (no .withMetadata()/.keepExif()), and .rotate() bakes in the
  // orientation first so dropping EXIF doesn't turn the photo sideways.
  // For a GIF, sharp reads only the first frame: that's the still.
  const info = await sharp(join(SRC, f)).rotate().resize({ width: MAX_WIDTH, withoutEnlargement: true }).webp({ quality: 80 }).toFile(out);

  const meta = await sharp(out).metadata();
  if (meta.exif || meta.xmp || meta.iptc) throw new Error(`photos: ${out} still has metadata; not publishing it.`);

  manifest[name] = { src: `/about/${name}.webp`, width: info.width, height: info.height };
  console.log(`photos: ${f} → ${out} (${info.width}×${info.height}, ${Math.round(info.size / 1024)} KB, metadata removed)`);

  if (gif) {
    const video = join(OUT, `${name}.mp4`);
    try {
      // H.264 in MP4 plays everywhere; even dimensions and yuv420p keep Safari happy; faststart lets it begin playing
      // before it finishes downloading.
      execFileSync("ffmpeg", ["-v", "error", "-y", "-i", join(SRC, f), "-an", "-map_metadata", "-1", "-movflags", "+faststart",
        "-vf", `scale='min(${MAX_WIDTH},iw)':-2:flags=lanczos,format=yuv420p`, "-c:v", "libx264", "-crf", "26", "-preset", "slow", video]);
    } catch (e) {
      throw new Error(`photos: converting ${f} needs ffmpeg (brew install ffmpeg). ${e.message}`);
    }
    manifest[name].video = `/about/${name}.mp4`;
    console.log(`photos: ${f} → ${video} (${Math.round(statSync(video).size / 1024)} KB looping video, no sound or metadata)`);
  }
}

// Published copies whose original is gone (renamed or removed) come out too, so nothing stale stays public.
const keep = new Set(Object.values(manifest).flatMap((m) => [m.src, m.video].filter(Boolean).map((p) => basename(p))));
for (const f of readdirSync(OUT).filter((f) => !f.startsWith(".") && !keep.has(f))) {
  rmSync(join(OUT, f));
  console.log(`photos: removed ${join(OUT, f)} (no original in ${SRC}/)`);
}

writeFileSync(MANIFEST, JSON.stringify(manifest, null, 2) + "\n");
console.log(`photos: wrote ${MANIFEST} (${Object.keys(manifest).length} photos)`);
