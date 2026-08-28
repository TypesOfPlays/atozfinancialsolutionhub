/**
 * Image pipeline.  Run with:  node image-pipeline.mjs
 *
 * Sources live in source-images/. Everything the site actually loads is
 * generated into public/img/ as WebP at two widths. Re-run this after dropping
 * new photography into source-images/.
 *
 * The two hero portraits are cropped out of the client's promotional posters —
 * the posters' navy-and-gold artwork is discarded, only the photography is kept.
 */

import sharp from "sharp";
import { mkdir, readdir, unlink } from "node:fs/promises";
import { existsSync } from "node:fs";

const SRC = "source-images";
const OUT = "public/img";

/** name -> { file, crop?, widths, grade? } */
const ASSETS = {
  // Hero. Cut from the "My Mission" poster: advocate coat and bands, already
  // sitting on a dark ground, which is why it works on the ink canvas.
  "portrait-advocate": {
    file: "poster-mission.jpg",
    // Cropped shorter than the full figure on purpose: the hero is sized by
    // its content, so a tall portrait would be cropped from the top and cut
    // her head off. Losing frame at the chest costs nothing.
    crop: { left: 585, top: 70, width: 495, height: 600 },
    widths: [900],
  },
  // Secondary headshot, cut from the insurance-partners poster.
  "portrait-green": {
    file: "poster-insurance.jpg",
    crop: { left: 520, top: 80, width: 495, height: 480 },
    widths: [720],
  },
  // The original full-length photograph outside the Bhubaneswar Bar Association.
  "portrait-full": {
    file: "santwana-bar-association.png",
    widths: [1060],
  },
};

async function main() {
  await mkdir(OUT, { recursive: true });

  // Clear previously generated files so removed assets do not linger.
  for (const f of await readdir(OUT)) {
    if (/\.webp$/.test(f)) await unlink(`${OUT}/${f}`);
  }

  for (const [name, spec] of Object.entries(ASSETS)) {
    const path = `${SRC}/${spec.file}`;
    if (!existsSync(path)) {
      console.warn(`  skip ${name} — missing ${path}`);
      continue;
    }

    for (const w of spec.widths) {
      const suffix = w === Math.max(...spec.widths) ? "" : `@${w}`;
      const dest = `${OUT}/${name}${suffix}.webp`;

      let img = sharp(path);
      if (spec.crop) img = img.extract(spec.crop);

      await img
        .resize({ width: w, withoutEnlargement: true })
        // A light unifying grade so three photographs from three sources read
        // as one body of work on the ink ground.
        .modulate({ saturation: 0.9, brightness: 1.01 })
        .webp({ quality: 82, effort: 6 })
        .toFile(dest);

      console.log(`  ${dest}`);
    }
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});

/* ------------------------------------------------------------------ logo
 * The supplied logo is flattened onto opaque white. Knock the white out to
 * alpha so the mark can sit on the ink ground, then crop to the graphic —
 * the logo's own "A to Z" lettering would duplicate the site's wordmark, and
 * its grey subtitle is illegible on a dark page.
 */

const LOGO_SRC = `${SRC}/atoz-logo.png`;
/** The graphic only: bars, growth arrow, and the A/Z monogram. */
const LOGO_MARK_CROP = { left: 235, top: 185, width: 550, height: 405 };

async function buildLogo() {
  if (!existsSync(LOGO_SRC)) {
    console.warn(`  skip logo — missing ${LOGO_SRC}`);
    return;
  }

  const { data, info } = await sharp(LOGO_SRC)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const px = Buffer.from(data);
  for (let i = 0; i < px.length; i += info.channels) {
    const r = px[i], g = px[i + 1], b = px[i + 2];
    const lum = 0.299 * r + 0.587 * g + 0.114 * b;
    // Soft ramp so antialiased edges do not go jagged.
    let a = 255;
    if (lum >= 246) a = 0;
    else if (lum > 224) a = Math.round(255 * (1 - (lum - 224) / 22));
    px[i + 3] = a;
  }

  const cut = sharp(px, {
    raw: { width: info.width, height: info.height, channels: info.channels },
  }).png();

  const cutBuf = await cut.toBuffer();

  for (const [name, crop, widths] of [["logo-mark", LOGO_MARK_CROP, [192]]]) {
    for (const w of widths) {
      const suffix = w === Math.max(...widths) ? "" : `@${w}`;
      let img = sharp(cutBuf);
      if (crop) img = img.extract(crop);
      await img
        .resize({ width: w, withoutEnlargement: true })
        .webp({ quality: 92, effort: 6, alphaQuality: 100 })
        .toFile(`${OUT}/${name}${suffix}.webp`);
      console.log(`  ${OUT}/${name}${suffix}.webp`);
    }
  }

  // Favicon source: the mark on the ink ground, squared.
  await sharp(cutBuf)
    .extract(LOGO_MARK_CROP)
    .resize({ width: 180, height: 180, fit: "contain", background: { r: 11, g: 11, b: 12, alpha: 1 } })
    .flatten({ background: { r: 11, g: 11, b: 12 } })
    .png()
    .toFile("app/icon.png");
  console.log("  app/icon.png");
}

await buildLogo();

/* ---------------------------------------------------------------- stock
 * One licensed photograph per service, from Unsplash (Unsplash Licence:
 * free for commercial use, no attribution required). Originals live in
 * source-images/stock and are not published.
 *
 * They are graded hard — desaturated, contrast lifted, slightly cooled — so
 * three photographs from three different photographers read as one body of
 * work on the ink ground and never compete with the jade accent.
 *
 * Nothing here carries country-specific paperwork: an earlier tax frame was a
 * US IRS form, which would have been wrong on an Indian site.
 */
const STOCK = {
  "service-investments": {
    // A rising candlestick chart. Deliberately a rising one: the same search
    // returns as many falling charts, and a declining market is the wrong
    // thing to put on an investments page.
    file: "inv-c.jpg",
    crop: { left: 0, top: 0, width: 1400, height: 933 },
  },
  "service-insurance": {
    file: "ins-a.jpg",
    crop: { left: 0, top: 420, width: 1400, height: 1180 },
  },
  "service-tax": {
    // A calculator on handwritten ledger columns: reads as filing and
    // calculation without any country-specific form text, and it is
    // object-led like the other two so the set holds together.
    file: "tax-d.jpg",
    crop: { left: 0, top: 140, width: 1400, height: 1620 },
  },
};

async function buildStock() {
  for (const [name, spec] of Object.entries(STOCK)) {
    const src = `${SRC}/stock/${spec.file}`;
    if (!existsSync(src)) {
      console.warn(`  skip ${name} — missing ${src}`);
      continue;
    }
    for (const w of [720, 1200]) {
      const suffix = w === 1200 ? "" : `@${w}`;
      await sharp(src)
        .extract(spec.crop)
        .resize({ width: w, withoutEnlargement: true })
        .greyscale()
        .linear(1.18, -18)
        // A cool jade-leaning cast, so the photographs belong to the palette.
        .tint({ r: 196, g: 224, b: 212 })
        .modulate({ brightness: 0.94 })
        .webp({ quality: 80, effort: 6 })
        .toFile(`${OUT}/${name}${suffix}.webp`);
      console.log(`  ${OUT}/${name}${suffix}.webp`);
    }
  }
}

await buildStock();
