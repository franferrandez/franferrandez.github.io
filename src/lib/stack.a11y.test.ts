import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import fc from "fast-check";
import { describe, expect, it } from "vitest";
import { content } from "@i18n/ui";
import { tipId } from "./stack";

const source = readFileSync(
  fileURLToPath(new URL("../components/Stack.astro", import.meta.url)),
  "utf8",
);

const langs = ["es", "en"] as const;

// Todas las parejas (capa, tecnología) de ambos idiomas.
const pairs = langs.flatMap((lang) =>
  content[lang].stack.layers.flatMap((layer, l) => layer.techs.map((_, t) => ({ lang, l, t }))),
);

// Feature: stack-architecture-bento, Property 5: Accesibilidad del pill y su tooltip
describe("Feature: stack-architecture-bento, Property 5", () => {
  it("tipId(l, t) es único para todas las capas y tecnologías", () => {
    const ids = pairs.filter((p) => p.lang === "es").map(({ l, t }) => tipId(l, t));
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("tipId es inyectivo para índices arbitrarios", () => {
    fc.assert(
      fc.property(
        fc.tuple(fc.nat(50), fc.nat(50)),
        fc.tuple(fc.nat(50), fc.nat(50)),
        ([l1, t1], [l2, t2]) => {
          fc.pre(l1 !== l2 || t1 !== t2);
          expect(tipId(l1, t1)).not.toBe(tipId(l2, t2));
        },
      ),
      { numRuns: 200 },
    );
  });

  it("para cualquier capa/tecnología el id es no vacío y válido como id HTML", () => {
    fc.assert(
      fc.property(fc.constantFrom(...pairs), ({ l, t }) => {
        expect(tipId(l, t)).toMatch(/^[A-Za-z][\w-]*$/);
      }),
      { numRuns: 100 },
    );
  });

  it("Stack.astro asigna tabindex=0, aria-describedby con tipId y role=tooltip con el mismo id", () => {
    expect(source).toMatch(/tabindex="0"/);
    expect(source).toMatch(/aria-describedby=\{tipId\(l, t\)\}/);
    expect(source).toMatch(/id=\{tipId\(l, t\)\}\s+role="tooltip"/);
    // El pill y el tooltip usan la misma expresión de id
    const describedBy = source.match(/aria-describedby=\{(tipId\([^)]*\))\}/)?.[1];
    const tooltipId = source.match(/id=\{(tipId\([^)]*\))\}\s+role="tooltip"/)?.[1];
    expect(describedBy).toBeDefined();
    expect(describedBy).toBe(tooltipId);
  });

  it("el tooltip muestra el context de la tecnología", () => {
    expect(source).toMatch(/\{tech\.context\}/);
  });
});
