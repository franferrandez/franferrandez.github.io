import { describe, it, expect } from "vitest";
import fc from "fast-check";
import { content, languages, type Lang } from "./ui";

const langs = languages.map((l) => l.code) as Lang[];

describe("Feature: stack-architecture-bento, Property 1: Estructura completa de capas y tecnologías", () => {
  /**
   * **Validates: Requirements 1.1, 1.2, 1.3, 2.1, 7.1, 7.2**
   */
  it("cada idioma tiene 4 capas, 24 tecnologías y campos válidos", () => {
    fc.assert(
      fc.property(fc.constantFrom(...langs), (lang) => {
        const layers = content[lang].stack.layers;
        expect(layers).toHaveLength(4);
        const total = layers.reduce((n, l) => n + l.techs.length, 0);
        expect(total).toBe(24);
        for (const layer of layers) {
          expect(layer.title.trim().length).toBeGreaterThan(0);
          expect(layer.subtitle.trim().length).toBeGreaterThan(0);
          for (const tech of layer.techs) {
            expect(tech.name.trim().length).toBeGreaterThan(0);
            expect(typeof tech.core).toBe("boolean");
          }
        }
      }),
      { numRuns: 100 },
    );
  });

  it("para cualquier capa y tecnología elegidas, los campos son válidos y hay 10 core", () => {
    fc.assert(
      fc.property(
        fc.constantFrom(...langs),
        fc.nat(),
        fc.nat(),
        (lang, li, ti) => {
          const layers = content[lang].stack.layers;
          const layer = layers[li % layers.length];
          const tech = layer.techs[ti % layer.techs.length];
          expect(layer.title.trim()).not.toBe("");
          expect(layer.subtitle.trim()).not.toBe("");
          expect(tech.name.trim()).not.toBe("");
          expect(typeof tech.core).toBe("boolean");
          const core = layers.flatMap((l) => l.techs).filter((t) => t.core);
          expect(core).toHaveLength(10);
        },
      ),
      { numRuns: 100 },
    );
  });
});
