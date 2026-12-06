import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const read = (rel: string) => readFileSync(fileURLToPath(new URL(rel, import.meta.url)), "utf8");

const layout = read("../layouts/Layout.astro");
const tailwind = read("../../tailwind.config.mjs");

type RGB = [number, number, number];

/** Extrae el valor `r g b` de una variable CSS dentro del bloque de un selector. */
function tokenIn(selector: RegExp, name: string): RGB {
  const block = layout.match(new RegExp(selector.source + String.raw`\s*\{([^}]*)\}`))?.[1] ?? "";
  const m = block.match(new RegExp(String.raw`--${name}:\s*(\d+)\s+(\d+)\s+(\d+)\s*;`));
  if (!m) throw new Error(`--${name} no encontrado en ${selector}`);
  return [Number(m[1]), Number(m[2]), Number(m[3])];
}

const lin = (c: number) => {
  const s = c / 255;
  return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
};
const luminance = ([r, g, b]: RGB) => 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
const contrast = (a: RGB, b: RGB) => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};
const mix = (fg: RGB, bg: RGB, alpha: number): RGB =>
  fg.map((v, i) => v * alpha + bg[i] * (1 - alpha)) as RGB;

const themes = [
  { name: "claro", selector: /:root/ },
  { name: "oscuro", selector: /\.dark/ },
];

describe("Core_Token: presencia", () => {
  it.each(themes)("define --core en el tema $name", ({ selector }) => {
    expect(tokenIn(selector, "core")).toHaveLength(3);
  });

  it("usa valores distintos en cada tema", () => {
    expect(tokenIn(/:root/, "core")).not.toEqual(tokenIn(/\.dark/, "core"));
  });

  it("expone `core` en tailwind.config.mjs vía la variable --core", () => {
    expect(tailwind).toMatch(/core:\s*token\(\s*['"]core['"]\s*\)/);
  });
});

describe("Core_Pill: contraste WCAG", () => {
  it("calcula correctamente el contraste de referencia (negro/blanco = 21)", () => {
    expect(contrast([0, 0, 0], [255, 255, 255])).toBeCloseTo(21, 5);
  });

  it.each(themes)("texto text-core sobre bg-core/10 ≥ 4.5:1 en tema $name", ({ selector }) => {
    const core = tokenIn(selector, "core");
    const surface = tokenIn(selector, "surface");
    const background = mix(core, surface, 0.1);
    expect(contrast(core, background)).toBeGreaterThanOrEqual(4.5);
  });
});
