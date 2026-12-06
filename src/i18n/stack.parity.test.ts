import { describe, it, expect } from "vitest";
import fc from "fast-check";
import { content } from "./ui";

// Feature: stack-architecture-bento, Property 3: Paridad es/en
// **Validates: Requirements 7.4**
describe("Feature: stack-architecture-bento, Property 3: Paridad es/en", () => {
  const es = content.es.stack.layers;
  const en = content.en.stack.layers;

  it("es y en tienen el mismo número de capas", () => {
    expect(es.length).toBe(en.length);
  });

  it("para cualquier capa i y tecnología j, es y en coinciden en conteo, name y core", () => {
    fc.assert(
      fc.property(
        fc.nat({ max: es.length - 1 }),
        fc.nat({ max: 1000 }),
        (i, seed) => {
          expect(es[i].techs.length).toBe(en[i].techs.length);
          const j = seed % es[i].techs.length;
          expect(es[i].techs[j].name).toBe(en[i].techs[j].name);
          expect(es[i].techs[j].core).toBe(en[i].techs[j].core);
        },
      ),
      { numRuns: 100 },
    );
  });
});
