import { describe, it, expect } from "vitest";
import { content } from "./ui";

// **Validates: Requirements 4.5, 5.4, 7.5**
describe("stack banner y leyenda", () => {
  const items = ["Java", "Spring Boot", "Jenkins", "Nexus"];

  it("stack.now.label ES literal", () => {
    expect(content.es.stack.now.label).toBe(
      "ACTIVE_ENV · Actualmente en producción @ GISS (Castellón)"
    );
  });

  it("stack.now.label EN literal", () => {
    expect(content.en.stack.now.label).toBe(
      "ACTIVE_ENV · Currently in production @ GISS (Castellón)"
    );
  });

  it("stack.now.items es y en", () => {
    expect(content.es.stack.now.items).toEqual(items);
    expect(content.en.stack.now.items).toEqual(items);
  });

  it.each(["es", "en"] as const)("legend %s no tiene textos vacíos", (lang) => {
    const { core, normal, hint } = content[lang].stack.legend;
    for (const t of [core, normal, hint]) {
      expect(typeof t).toBe("string");
      expect(t.trim().length).toBeGreaterThan(0);
    }
  });

  it("legend.hint literal ES/EN", () => {
    expect(content.es.stack.legend.hint).toBe(
      "Pasa el cursor sobre cualquier tecnología para ver su contexto de uso."
    );
    expect(content.en.stack.legend.hint).toBe(
      "Hover over any technology to inspect usage context."
    );
  });
});
