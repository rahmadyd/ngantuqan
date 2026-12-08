/**
 * Generates the DEMO artwork used by the demonstration dataset.
 *
 * These are typographic plates, not depictions of real client work
 * (master_design.md §15 forbids fabricating real projects). Each plate is a
 * Swiss composition on the brand palette: plate tone, two structural
 * hairlines, one orange block, one ink rule. Geometry only, so the artwork does
 * not depend on a font being available inside an <img>.
 *
 * Output is committed to public/images/demo/ and is regenerable with:
 *   node scripts/generate-demo-art.mjs
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const OUT_DIR = join(
  dirname(fileURLToPath(import.meta.url)),
  "..",
  "public",
  "images",
  "demo",
);

/** Brand values only. No colour appears here that is not a token. */
const PALETTE = {
  paper: "#FFFFFF",
  plate: "#F2F0EB",
  ink: "#111111",
  accent: "#E85002",
  line: "#E3E0DA",
};

/** Deterministic hash so each name always yields the same composition. */
function hash(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i += 1) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

function mulberry(seed) {
  let t = seed;
  return () => {
    t += 0x6d2b79f5;
    let r = Math.imul(t ^ (t >>> 15), 1 | t);
    r ^= r + Math.imul(r ^ (r >>> 7), 61 | r);
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * A wide plate: three columns divided by hairlines, one orange block sitting on
 * the baseline of one column, one ink rule under the composition.
 */
function wide(name, w, h) {
  const rnd = mulberry(hash(name));
  const bg = rnd() > 0.55 ? PALETTE.plate : PALETTE.paper;
  const column = Math.floor(rnd() * 3);
  const gap = Math.round(w * 0.035);
  const colW = Math.round(w / 3);
  const blockH = Math.round(h * (0.28 + rnd() * 0.38));
  const blockX = column * colW + gap;
  const blockW = colW - gap * 2;
  const blockY = h - blockH - gap;
  const ruleW = Math.round(w * (0.12 + rnd() * 0.18));

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="${name} demo plate">
  <rect width="${w}" height="${h}" fill="${bg}"/>
  <g stroke="${PALETTE.line}" stroke-width="1">
    <line x1="${colW}" y1="0" x2="${colW}" y2="${h}"/>
    <line x1="${colW * 2}" y1="0" x2="${colW * 2}" y2="${h}"/>
  </g>
  <rect x="${blockX}" y="${blockY}" width="${blockW}" height="${blockH}" fill="${PALETTE.accent}"/>
  <rect x="${gap}" y="${h - gap - 6}" width="${ruleW}" height="6" fill="${PALETTE.ink}"/>
</svg>
`;
}

/** A square plate: the same grammar on one column. */
function square(name, size) {
  const rnd = mulberry(hash(name + "sq"));
  const bg = rnd() > 0.55 ? PALETTE.plate : PALETTE.paper;
  const gap = Math.round(size * 0.07);
  const half = Math.round(size / 2);
  const blockH = Math.round(size * (0.26 + rnd() * 0.3));
  const blockW = half - gap;
  const blockY = size - blockH - gap;
  const ruleW = Math.round(size * (0.18 + rnd() * 0.2));

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}" width="${size}" height="${size}" role="img" aria-label="${name} demo plate">
  <rect width="${size}" height="${size}" fill="${bg}"/>
  <line x1="${half}" y1="0" x2="${half}" y2="${size}" stroke="${PALETTE.line}" stroke-width="1"/>
  <rect x="${gap}" y="${blockY}" width="${blockW}" height="${blockH}" fill="${PALETTE.accent}"/>
  <rect x="${gap}" y="${gap}" width="${ruleW}" height="6" fill="${PALETTE.ink}"/>
</svg>
`;
}

/** The hero plate: one composition, fixed, in the brand grammar. */
function heroPlate(w, h) {
  const gap = Math.round(w * 0.05);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="Placeholder artwork">
  <rect width="${w}" height="${h}" fill="${PALETTE.plate}"/>
  <line x1="${w / 2}" y1="0" x2="${w / 2}" y2="${h}" stroke="${PALETTE.line}" stroke-width="1"/>
  <line x1="0" y1="${h / 3}" x2="${w}" y2="${h / 3}" stroke="${PALETTE.line}" stroke-width="1"/>
  <rect x="${gap}" y="${gap}" width="${Math.round(w * 0.3)}" height="18" fill="${PALETTE.ink}"/>
  <rect x="${gap}" y="${h - Math.round(h * 0.34)}" width="${Math.round(w / 2 - gap * 2)}" height="${Math.round(h * 0.34) - gap}" fill="${PALETTE.accent}"/>
  <rect x="${Math.round(w / 2 + gap)}" y="${Math.round(h * 0.42)}" width="${Math.round(w / 2 - gap * 2)}" height="10" fill="${PALETTE.ink}"/>
</svg>
`;
}

const files = [];

const wideNames = [
  "aurora-cover",
  "aurora-01",
  "aurora-02",
  "aurora-03",
  "kiln-cover",
  "kiln-01",
  "kiln-02",
  "northwind-cover",
  "northwind-01",
  "northwind-02",
  "verde-cover",
  "verde-01",
  "lumen-cover",
  "lumen-01",
  "lumen-02",
  "halcyon-cover",
  "halcyon-01",
  "service-social",
  "service-banner",
  "service-branding",
  "service-presentation",
  "service-uiux",
  "product-story-01",
  "product-story-02",
  "product-deck-01",
  "product-poster-01",
  "product-canva-01",
  "product-icons-01",
  "product-brandkit-01",
];

const squareNames = [
  "product-story",
  "product-deck",
  "product-poster",
  "product-canva",
  "product-icons",
  "product-brandkit",
];

mkdirSync(OUT_DIR, { recursive: true });

for (const name of wideNames) {
  files.push([`${name}.svg`, wide(name, 1200, 750)]);
}
for (const name of squareNames) {
  files.push([`${name}.svg`, square(name, 900)]);
}

/* The hero plate. Portrait, because it sits in five columns next to seven
   columns of type. It is a labelled placeholder, and it is in the brand
   palette, so it never pretends to be a photograph. */
files.push(["../../assets/hero-plate.svg", heroPlate(1200, 1500)]);

for (const [file, content] of files) {
  writeFileSync(join(OUT_DIR, file), content, "utf8");
}

console.log(`Generated ${files.length} demo artwork plates in public/images/demo/`);
