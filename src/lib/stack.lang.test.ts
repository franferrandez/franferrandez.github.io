import fc from "fast-check";
import { describe, expect, it } from "vitest";
import { content, languages, type Lang } from "../i18n/ui";
import { getLangFromUrl, localizedPath, useContent } from "../i18n/utils";

// Feature: stack-architecture-bento, Property 6: Idioma del contexto mostrado
// **Validates: Requirements 3.8**

const codes = languages.map((l) => l.code) as Lang[];
const other = (lang: Lang) => codes.find((c) => c !== lang) as Lang;

/** Contextos que Stack.astro pinta para un idioma (lang → useContent → stack.layers[].techs[].context). */
const renderedContexts = (url: URL) => {
  const lang = getLangFromUrl(url);
  return { lang, stack: useContent(lang).stack };
};

const langArb = fc.constantFrom(...codes);
const positions = codes.flatMap((lang) =>
  content[lang].stack.layers.flatMap((layer, l) => layer.techs.map((_, t) => ({ l, t }))),
);

describe("Property 6: Idioma del contexto mostrado", () => {
  it("el contexto mostrado viene de content[lang] y pertenece al idioma correcto", () => {
    fc.assert(
      fc.property(
        langArb,
        fc.nat(),
        fc.nat(),
        (lang, a, b) => {
          const layers = content[lang].stack.layers;
          const l = a % layers.length;
          const t = b % layers[l].techs.length;

          const { stack } = renderedContexts(new URL(`https://x.test${localizedPath(lang)}`));
          const shown = stack.layers[l].techs[t];
          const own = content[lang].stack.layers[l].techs[t];
          const foreign = content[other(lang)].stack.layers[l]?.techs[t];

          expect(shown.context).toBe(own.context);
          expect(shown.context.length).toBeGreaterThan(0);
          // Misma tecnología en el otro idioma: si su texto difiere, no se muestra
          if (foreign && foreign.context !== own.context) {
            expect(shown.context).not.toBe(foreign.context);
          }
        },
      ),
      { numRuns: 100 },
    );
  });

  it("ambos idiomas tienen la misma estructura de capas/tecnologías y al menos un contexto difiere", () => {
    expect(positions.length).toBeGreaterThan(0);
    const [a, b] = codes;
    const flat = (lang: Lang) => content[lang].stack.layers.flatMap((x) => x.techs.map((t) => t.context));
    expect(flat(a)).toHaveLength(flat(b).length);
    expect(flat(a).some((c, i) => c !== flat(b)[i])).toBe(true);
  });
});
