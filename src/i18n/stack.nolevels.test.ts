import fc from "fast-check";
import { describe, expect, it } from "vitest";
import { content, languages, type Lang } from "./ui";

// Feature: stack-architecture-bento, Property 8: Ausencia de etiquetas de nivel heredadas
// **Validates: Requirements 6.1, 6.3, 6.4, 6.6**

const LEGACY_LABELS: Record<Lang, string[]> = {
  es: ["Alto", "Medio", "Básico", "Basico"],
  en: ["High", "Medium", "Basic"],
};

const normalize = (s: string) => s.trim().toLowerCase();

function collectStrings(value: unknown, out: string[] = []): string[] {
  if (typeof value === "string") out.push(value);
  else if (Array.isArray(value)) value.forEach((v) => collectStrings(v, out));
  else if (value && typeof value === "object")
    Object.values(value).forEach((v) => collectStrings(v, out));
  return out;
}

function collectKeys(value: unknown, out: string[] = []): string[] {
  if (Array.isArray(value)) value.forEach((v) => collectKeys(v, out));
  else if (value && typeof value === "object") {
    for (const [k, v] of Object.entries(value)) {
      out.push(k);
      collectKeys(v, out);
    }
  }
  return out;
}

const langs = languages.map((l) => l.code) as Lang[];

describe("Property 8: Ausencia de etiquetas de nivel heredadas", () => {
  it("ninguna cadena de stack es una etiqueta de nivel heredada", () => {
    fc.assert(
      fc.property(fc.constantFrom(...langs), fc.nat(), (lang, n) => {
        const strings = collectStrings(content[lang].stack);
        expect(strings.length).toBeGreaterThan(0);
        const s = strings[n % strings.length];
        const legacy = [...LEGACY_LABELS.es, ...LEGACY_LABELS.en].map(normalize);
        expect(legacy).not.toContain(normalize(s));
      }),
      { numRuns: 100 },
    );
  });

  it("stack no contiene las claves levels ni groups (a ningún nivel)", () => {
    fc.assert(
      fc.property(fc.constantFrom(...langs), fc.nat(), (lang, n) => {
        const stack = content[lang].stack as unknown as Record<string, unknown>;
        expect(stack).not.toHaveProperty("levels");
        expect(stack).not.toHaveProperty("groups");
        const keys = collectKeys(stack);
        const k = keys[n % keys.length];
        expect(["levels", "groups"]).not.toContain(k);
      }),
      { numRuns: 100 },
    );
  });
});
