import { readdir, readFile, stat, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const PORTFOLIO_ROOT = path.resolve(process.cwd(), "public", "portfolio");
const PNG_COMPRESS_THRESHOLD_BYTES = 1_500_000;
const WEBP_QUALITY = 82;
const WEBP_ALPHA_QUALITY = 90;
const ALPHA_REQUIRED_ASSETS = new Set([
  "boulder-sepia.png",
  "sisyphus-cutout.png",
]);

function getMaxDimension(relativePosixPath) {
  if (relativePosixPath === "boulder-sepia.png") return 900;
  if (relativePosixPath === "sisyphus-cutout.png") return 900;
  if (relativePosixPath === "sisyphus-hero.png") return 1920;
  if (relativePosixPath === "portrait.png") return 800;
  if (relativePosixPath.startsWith("certificates/")) return 1400;
  if (relativePosixPath.startsWith("projects/")) return 1600;
  return 1600;
}

async function collectPngFiles(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const files = [];

  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...(await collectPngFiles(fullPath)));
    } else if (entry.isFile() && entry.name.toLowerCase().endsWith(".png")) {
      files.push(fullPath);
    }
  }

  return files.sort((a, b) => a.localeCompare(b));
}

function formatRatio(width, height) {
  if (!width || !height) return "0:0";
  const gcd = (a, b) => (b === 0 ? a : gcd(b, a % b));
  const divisor = gcd(width, height);
  const decimal = (width / height).toFixed(3);
  return `${width / divisor}:${height / divisor} (${decimal})`;
}

function formatKB(bytes) {
  return `${(bytes / 1024).toFixed(1)} KB`;
}

async function optimizeAsset(pngPath) {
  const relativePosix = path
    .relative(PORTFOLIO_ROOT, pngPath)
    .split(path.sep)
    .join("/");
  const webpPath = pngPath.replace(/\.png$/i, ".webp");
  const maxDim = getMaxDimension(relativePosix);

  const originalBuffer = await readFile(pngPath);
  const originalBytes = originalBuffer.byteLength;
  const sourceMeta = await sharp(originalBuffer).metadata();

  if (!sourceMeta.width || !sourceMeta.height) {
    throw new Error(`Unable to read dimensions for ${relativePosix}`);
  }

  const webpBuffer = await sharp(originalBuffer)
    .resize({
      width: maxDim,
      height: maxDim,
      fit: "inside",
      withoutEnlargement: true,
    })
    .webp({
      quality: WEBP_QUALITY,
      alphaQuality: WEBP_ALPHA_QUALITY,
      effort: 6,
    })
    .toBuffer();

  await writeFile(webpPath, webpBuffer);

  let finalPngBytes = originalBytes;
  let pngCompressed = false;

  if (originalBytes > PNG_COMPRESS_THRESHOLD_BYTES) {
    const compressedPngBuffer = await sharp(originalBuffer)
      .png({
        compressionLevel: 9,
        palette: true,
        quality: 90,
        effort: 10,
      })
      .toBuffer();

    const compressedMeta = await sharp(compressedPngBuffer).metadata();
    const alphaPreserved = !sourceMeta.hasAlpha || Boolean(compressedMeta.hasAlpha);

    if (
      alphaPreserved &&
      compressedPngBuffer.byteLength < originalBytes &&
      compressedMeta.width === sourceMeta.width &&
      compressedMeta.height === sourceMeta.height
    ) {
      await writeFile(pngPath, compressedPngBuffer);
      finalPngBytes = compressedPngBuffer.byteLength;
      pngCompressed = true;
    }
  }

  const [verifiedPngStat, verifiedWebpStat, verifiedPngMeta, verifiedWebpMeta] =
    await Promise.all([
      stat(pngPath),
      stat(webpPath),
      sharp(pngPath).metadata(),
      sharp(webpPath).metadata(),
    ]);

  if (
    verifiedPngStat.size === 0 ||
    verifiedWebpStat.size === 0 ||
    verifiedWebpMeta.format !== "webp" ||
    !verifiedWebpMeta.width ||
    !verifiedWebpMeta.height
  ) {
    throw new Error(`Verification failed for ${relativePosix}`);
  }

  const requiresAlpha = ALPHA_REQUIRED_ASSETS.has(relativePosix);
  let hasTransparency = false;
  if (sourceMeta.hasAlpha) {
    const stats = await sharp(originalBuffer).stats();
    const alphaChannel = stats.channels[3];
    hasTransparency = Boolean(alphaChannel && alphaChannel.min < 255);
  }

  if ((requiresAlpha || hasTransparency) && !verifiedWebpMeta.hasAlpha) {
    throw new Error(`Alpha channel lost on ${relativePosix} WebP output`);
  }

  return {
    asset: relativePosix,
    originalPngBytes: originalBytes,
    pngBytes: verifiedPngStat.size,
    pngCompressed,
    webpBytes: verifiedWebpStat.size,
    pngWidth: verifiedPngMeta.width,
    pngHeight: verifiedPngMeta.height,
    webpWidth: verifiedWebpMeta.width,
    webpHeight: verifiedWebpMeta.height,
    aspectRatio: formatRatio(verifiedWebpMeta.width, verifiedWebpMeta.height),
    hasAlpha: Boolean(verifiedWebpMeta.hasAlpha),
  };
}

async function main() {
  const pngFiles = await collectPngFiles(PORTFOLIO_ROOT);
  if (pngFiles.length === 0) {
    throw new Error(`No PNG assets found under ${PORTFOLIO_ROOT}`);
  }

  const results = [];
  for (const pngPath of pngFiles) {
    results.push(await optimizeAsset(pngPath));
  }

  const totalOrigPng = results.reduce((sum, r) => sum + r.originalPngBytes, 0);
  const totalFinalPng = results.reduce((sum, r) => sum + r.pngBytes, 0);
  const totalWebp = results.reduce((sum, r) => sum + r.webpBytes, 0);

  console.log(
    JSON.stringify(
      {
        count: results.length,
        totals: {
          originalPng: formatKB(totalOrigPng),
          finalPng: formatKB(totalFinalPng),
          webp: formatKB(totalWebp),
          webpSavingsPct: `${(((totalOrigPng - totalWebp) / totalOrigPng) * 100).toFixed(1)}%`,
        },
        assets: results,
      },
      null,
      2,
    ),
  );
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
