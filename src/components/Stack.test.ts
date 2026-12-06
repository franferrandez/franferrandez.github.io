import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const source = readFileSync(
  fileURLToPath(new URL("./Stack.astro", import.meta.url)),
  "utf-8",
);

describe("Stack.astro (lectura del fuente)", () => {
  it("no usa clases zinc- ni emerald- (Req 1.5, 1.6)", () => {
    expect(source).not.toMatch(/\bzinc-/);
    expect(source).not.toMatch(/\bemerald-/);
  });

  it("no contiene el medidor .meter (Req 2.4)", () => {
    expect(source).not.toMatch(/\.meter\b/);
    expect(source).not.toMatch(/class="[^"]*\bmeter\b/);
  });

  it("usa rejilla grid-cols-1 md:grid-cols-2 gap-6 (Req 3.2)", () => {
    expect(source).toMatch(/grid-cols-1/);
    expect(source).toMatch(/md:grid-cols-2/);
    expect(source).toMatch(/gap-6/);
  });

  it("tooltips con group-hover y group-focus-within (Req 3.3, 6.2)", () => {
    expect(source).toContain("group-hover");
    expect(source).toContain("group-focus-within");
  });

  it("la sección tiene id y data-reveal (Req 8.4)", () => {
    expect(source).toMatch(/<section id=\{/);
    expect(source).toContain("data-reveal");
  });

  it('muestra el índice "04" (Req 8.4)', () => {
    expect(source).toMatch(/index="04"/);
  });
});
