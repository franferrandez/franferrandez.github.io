import { describe, it, expect } from "vitest";
import fc from "fast-check";
import { pillClasses } from "./stack";

// Feature: stack-architecture-bento, Property 4: Clases del pill según el Core_Flag
describe("Feature: stack-architecture-bento, Property 4", () => {
  it("core=true usa border-core/bg-core/text-core; core=false usa border-line/text-muted; nunca zinc/emerald", () => {
    // **Validates: Requirements 2.2, 2.3, 2.4, 2.6**
    fc.assert(
      fc.property(fc.boolean(), (core) => {
        const tokens = pillClasses(core).split(/\s+/);
        const has = (prefix: string) =>
          tokens.some((t) => t === prefix || t.startsWith(`${prefix}/`));

        if (core) {
          expect(has("border-core")).toBe(true);
          expect(has("bg-core")).toBe(true);
          expect(has("text-core")).toBe(true);
          expect(has("border-line")).toBe(false);
          expect(has("text-muted")).toBe(false);
        } else {
          expect(has("border-line")).toBe(true);
          expect(has("text-muted")).toBe(true);
          expect(has("border-core")).toBe(false);
          expect(has("bg-core")).toBe(false);
          expect(has("text-core")).toBe(false);
        }
        const out = pillClasses(core);
        expect(out).not.toContain("zinc");
        expect(out).not.toContain("emerald");
        // El indicador ● es marcado, no una clase.
        expect(out).not.toContain("●");
      }),
      { numRuns: 100 },
    );
  });
});
