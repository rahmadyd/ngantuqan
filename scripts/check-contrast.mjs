import { readFileSync } from "node:fs";

const css = readFileSync(new URL("../src/app/globals.css", import.meta.url), "utf8");
const PALETTE = Object.fromEntries(
  [...css.matchAll(/--([a-z0-9-]+):\s*(#[a-f0-9]{6});/gi)].map(([, key, hex]) => [key, hex]),
);
const PAIRS = ["bg", "surface", "surface-raised"].flatMap((bg) =>
  ["text", "text-muted", "accent"].map((fg) => ({ fg, bg, min: 4.5 })),
);
PAIRS.push({ fg: "on-accent", bg: "accent", min: 4.5 });

PAIRS.push({ fg: "on-accent", bg: "danger", min: 4.5 });
for (const fg of ["success", "warning", "danger", "info"]) {
  PAIRS.push({ fg, bg: fg + "-surface", min: 4.5 });
}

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

for (const { fg, bg, min } of PAIRS) {
  const value = ratio(PALETTE[fg], PALETTE[bg]);
  const pass = value >= min;
  if (!pass) failures += 1;
  console.log(
    `${fg} on ${bg}`.padEnd(34),
    `${value.toFixed(2)}:1`.padEnd(9),
    `${min}:1`.padEnd(6),
    pass ? "PASS" : "FAIL",
  );
}

process.exitCode = failures ? 1 : 0;
