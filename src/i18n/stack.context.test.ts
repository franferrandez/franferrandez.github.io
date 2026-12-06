import { describe, it, expect } from 'vitest';
import fc from 'fast-check';
import { content } from './ui';

// Feature: stack-architecture-bento, Property 2: Context_Text no vacío en todos los idiomas
// **Validates: Requirements 3.1**
describe('Feature: stack-architecture-bento, Property 2', () => {
  it('every technology has a non-empty context in every language', () => {
    const langs = Object.keys(content) as Array<keyof typeof content>;
    const entries = langs.flatMap((lang) =>
      content[lang].stack.layers.flatMap((layer, l) =>
        layer.techs.map((_tech, t) => ({ lang, l, t })),
      ),
    );
    expect(entries.length).toBeGreaterThan(0);

    fc.assert(
      fc.property(fc.constantFrom(...entries), ({ lang, l, t }) => {
        const ctx = content[lang].stack.layers[l].techs[t].context;
        return typeof ctx === 'string' && ctx.trim().length > 0;
      }),
      { numRuns: 100 },
    );
  });
});
