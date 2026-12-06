// Feature: stack-architecture-bento, Property 7: Cada tecnología aparece como pill en su capa
// Validates: Requirements 1.4
//
// vitest.config.ts no incluye el plugin de Astro, así que no se puede usar la Container API.
// Se valida leyendo el fuente de Stack.astro (estructura del marcado) y los datos reales.
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import fc from "fast-check";
import { content, type Lang } from "../i18n/ui";
import { pillClasses, tipId } from "./stack";

const source = readFileSync(new URL("../components/Stack.astro", import.meta.url), "utf8");
const langs = Object.keys(content) as Lang[];

/** Emula el marcado de Stack.astro: un pill por cada tech dentro de cada capa. */
function renderPills(lang: Lang): string[][] {
  return content[lang].stack.layers.map((layer, l) =>
    layer.techs.map((tech, t) => `${tipId(l, t)}|${pillClasses(tech.core)}|${tech.name}`),
  );
}

describe("Feature: stack-architecture-bento, Property 7", () => {
  it("el fuente genera un pill por tecnología anidado en el map de capas", () => {
    expect(source).toMatch(/stack\.layers\.map\(\(layer, l\)/);
    expect(source).toMatch(/layer\.techs\.map\(\(tech, t\)/);
    expect(source).toMatch(/aria-describedby=\{tipId\(l, t\)\}/);
    expect(source).toMatch(/class=\{pillClasses\(tech\.core\)\}/);
    expect(source).toMatch(/\{tech\.name\}/);
    // El map de techs va dentro del map de capas
    expect(source.indexOf("stack.layers.map")).toBeLessThan(source.indexOf("layer.techs.map"));
  });

  it("para cualquier idioma hay 24 pills y cada capa tiene tantos como techs", () => {
    fc.assert(
      fc.property(fc.constantFrom(...langs), (lang) => {
        const layers = content[lang].stack.layers;
        const rendered = renderPills(lang);
        expect(rendered.flat()).toHaveLength(24);
        expect(rendered).toHaveLength(layers.length);
        layers.forEach((layer, l) => {
          expect(rendered[l]).toHaveLength(layer.techs.length);
          layer.techs.forEach((tech, t) => {
            expect(rendered[l][t]).toContain(tech.name);
            expect(rendered[l][t].startsWith(tipId(l, t))).toBe(true);
          });
        });
      }),
      { numRuns: 100 },
    );
  });

  it("cualquier capa generada produce exactamente tantos pills como techs", () => {
    fc.assert(
      fc.property(
        fc.array(
          fc.array(fc.record({ name: fc.string({ minLength: 1 }), core: fc.boolean() }), { maxLength: 12 }),
          { minLength: 1, maxLength: 6 },
        ),
        (layers) => {
          const pills = layers.map((techs, l) => techs.map((tech, t) => `${tipId(l, t)}|${pillClasses(tech.core)}`));
          pills.forEach((p, l) => expect(p).toHaveLength(layers[l].length));
          // ids únicos en toda la sección
          const ids = pills.flat().map((s) => s.split("|")[0]);
          expect(new Set(ids).size).toBe(ids.length);
        },
      ),
      { numRuns: 100 },
    );
  });
});
