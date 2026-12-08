/**
 * Contrast audit for the palette in src/app/globals.css.
 *
 * The ratios quoted in DESIGN.md and in the comment block at the bottom of
 * globals.css come from this script, so they are reproducible rather than
 * copied from a screenshot of some other tool.
 *
 *   node scripts/check-contrast.mjs
 *
 * Exits 1 when a pair that carries text drops below its minimum. Pairs marked
 * "large" are allowed 3:1 because they are only used at 24px and above.
 */
const PALETTE = {
  white: "#ffffff",
  ink: "#111111",
  plate: "#f2f0eb",
  muted: "#4d4d4d",
  mutedForeground: "#6b6b6b",
  accent: "#e85002",
  accentInk: "#c43e00",
  success: "#0e7a4a",
  warning: "#8a5a00",
  danger: "#b42318",
};

/** Pairs that carry text, with the minimum ratio that applies to them. */
const PAIRS = [
  { fg: "ink", bg: "white", min: 4.5 },
  { fg: "white", bg: "ink", min: 4.5 },
  { fg: "ink", bg: "plate", min: 4.5 },
  { fg: "muted", bg: "white", min: 4.5 },
  { fg: "muted", bg: "plate", min: 4.5 },
  { fg: "mutedForeground", bg: "white", min: 4.5 },
  { fg: "mutedForeground", bg: "plate", min: 4.5 },
  { fg: "accentInk", bg: "white", min: 4.5 },
  { fg: "accentInk", bg: "plate", min: 4.5 },
  { fg: "ink", bg: "accent", min: 4.5 },
  { fg: "accent", bg: "ink", min: 4.5 },
  { fg: "accent", bg: "white", min: 3, large: true },
  { fg: "accent", bg: "plate", min: 3, large: true },
  { fg: "success", bg: "white", min: 4.5 },
  { fg: "warning", bg: "white", min: 4.5 },
  { fg: "danger", bg: "white", min: 4.5 },
];

/** Combinations the system forbids outright. Both must stay below 4.5:1. */
const FORBIDDEN = [{ fg: "white", bg: "accent" }];

function channelToLinear(value) {
  const c = value / 255;
  return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
}

function luminance(hex) {
  const clean = hex.replace("#", "");
  const [r, g, b] = [0, 2, 4].map((i) =>
    channelToLinear(parseInt(clean.slice(i, i + 2), 16)),
  );
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function ratio(a, b) {
  const la = luminance(a);
  const lb = luminance(b);
  const [high, low] = la > lb ? [la, lb] : [lb, la];
  return (high + 0.05) / (low + 0.05);
}

let failures = 0;

console.log("pair".padEnd(34), "ratio".padEnd(9), "min".padEnd(6), "result");
console.log("-".repeat(66));

for (const { fg, bg, min, large } of PAIRS) {
  const value = ratio(PALETTE[fg], PALETTE[bg]);
  const pass = value >= min;
  if (!pass) failures += 1;
  const note = large ? `large only` : "";
  console.log(
    `${fg} on ${bg}`.padEnd(34),
    `${value.toFixed(2)}:1`.padEnd(9),
    `${min}:1`.padEnd(6),
    pass ? `PASS ${note}` : `FAIL ${note}`,
  );
}

for (const { fg, bg } of FORBIDDEN) {
  const value = ratio(PALETTE[fg], PALETTE[bg]);
  const safe = value < 4.5;
  if (safe) {
    console.log(
      `${fg} on ${bg}`.padEnd(34),
      `${value.toFixed(2)}:1`.padEnd(9),
      `${"n/a"}`.padEnd(6),
      "PASS forbidden keeps failing AA",
    );
  } else {
    failures += 1;
    console.log(
      `${fg} on ${bg}`.padEnd(34),
      `${value.toFixed(2)}:1`.padEnd(9),
      `${"n/a"}`.padEnd(6),
      "FAIL forbidden pair now passes, re-review the rule",
    );
  }
}

console.log("-".repeat(66));
console.log(failures === 0 ? "PASS all pairs" : `FAIL ${failures} pair(s)`);
process.exit(failures === 0 ? 0 : 1);
