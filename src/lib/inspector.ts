/**
 * Helpers puros del AboutInspector (sin DOM ni dependencias de i18n).
 * Los tipos son estructurales para no depender de `src/i18n/ui.ts`.
 */

export type Json = string | number | string[] | { [k: string]: Json };

export type JsonObject = { [k: string]: Json };

/** JSON con arrays de cadenas en una línea y objetos anidados expandidos. */
export function formatJson(value: JsonObject, indent = 0): string {
  const entries = Object.entries(value);
  if (entries.length === 0) return "{}";

  const pad = "  ".repeat(indent + 1);
  const end = "  ".repeat(indent);
  const lines = entries.map(([k, v]) => {
    const key = JSON.stringify(k);
    if (Array.isArray(v)) {
      return `${pad}${key}: [${v.map((s) => JSON.stringify(s)).join(", ")}]`;
    }
    if (typeof v === "object") {
      return `${pad}${key}: ${formatJson(v, indent + 1)}`;
    }
    return `${pad}${key}: ${JSON.stringify(v)}`;
  });
  return `{\n${lines.join(",\n")}\n${end}}`;
}

/**
 * Navegación circular de pestañas (patrón APG).
 * Devuelve el nuevo índice, o null si la tecla no aplica o no hay pestañas.
 */
export function nextIndex(key: string, current: number, count: number): number | null {
  if (count <= 0) return null;
  switch (key) {
    case "ArrowRight":
      return (current + 1) % count;
    case "ArrowLeft":
      return (current - 1 + count) % count;
    case "Home":
      return 0;
    case "End":
      return count - 1;
    default:
      return null;
  }
}

export type View = "json" | "yaml" | "ui";

/** Texto que copia el botón: YAML solo en la vista yaml; en json y ui copia el JSON. */
export function textToCopy(view: View, jsonText: string, yamlText: string): string {
  return view === "yaml" ? yamlText : jsonText;
}

/** Estado de un tablist: pestaña seleccionada y número total de pestañas. */
export type TabsState = { readonly selected: number; readonly count: number };

/** Estado derivado de cada pestaña y su panel. */
export type TabView = {
  selected: boolean;
  /** Valor de `tabindex` de la pestaña (0 la activa, -1 las demás). */
  tabIndex: 0 | -1;
  /** Valor de `hidden` del panel asociado. */
  panelHidden: boolean;
};

/** Crea el estado inicial de un tablist (primera pestaña seleccionada). */
export function initialTabs(count: number): TabsState {
  return { selected: 0, count: Math.max(0, count) };
}

/**
 * Selecciona la pestaña `index` (selección única).
 * Un índice fuera de rango o no entero deja el estado sin cambios.
 * Cada tablist tiene su propio estado, por lo que son independientes entre sí.
 */
export function selectTab(state: TabsState, index: number): TabsState {
  if (!Number.isInteger(index) || index < 0 || index >= state.count) return state;
  return { selected: index, count: state.count };
}

/** Proyección del estado a atributos por pestaña (aria-selected, tabindex, hidden del panel). */
export function tabViews(state: TabsState): TabView[] {
  return Array.from({ length: state.count }, (_, i) => {
    const on = i === state.selected;
    return { selected: on, tabIndex: on ? 0 : -1, panelHidden: !on };
  });
}

export type TokenKind = "key" | "string" | "number" | "comment" | "punct" | "plain";
export type Token = { kind: TokenKind; text: string };

const NUMBER_RE = /^-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?$/;

function push(out: Token[], kind: TokenKind, text: string): void {
  if (text !== "") out.push({ kind, text });
}

/**
 * Tokeniza JSON. Cadena seguida de `:` es clave; otras cadenas son string;
 * números son number; `{ } [ ] , :` son punct; el resto es plain.
 * La concatenación de los textos de los tokens es igual a la entrada.
 */
export function tokenizeJson(text: string): Token[] {
  const out: Token[] = [];
  const re = /"(?:[^"\\\n]|\\.)*"|-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?|[{}\[\],:]/g;
  let last = 0;
  for (const m of text.matchAll(re)) {
    const start = m.index ?? 0;
    push(out, "plain", text.slice(last, start));
    const tok = m[0];
    last = start + tok.length;
    if (tok[0] === '"') {
      const isKey = /^\s*:/.test(text.slice(last));
      push(out, isKey ? "key" : "string", tok);
    } else if (/^[{}\[\],:]$/.test(tok)) {
      push(out, "punct", tok);
    } else {
      push(out, "number", tok);
    }
  }
  push(out, "plain", text.slice(last));
  return out;
}

/** Tokeniza el valor de una línea YAML (escalares, `[ ] ,` y comentarios). */
function tokenizeYamlValue(rest: string, out: Token[]): void {
  let i = 0;
  while (i < rest.length) {
    const ch = rest[i];
    if (/\s/.test(ch)) {
      let j = i;
      while (j < rest.length && /\s/.test(rest[j])) j++;
      // Un `#` tras espacios (o al inicio) abre un comentario hasta fin de línea.
      if (rest[j] === "#") {
        push(out, "plain", rest.slice(i, j));
        push(out, "comment", rest.slice(j));
        return;
      }
      push(out, "plain", rest.slice(i, j));
      i = j;
    } else if (ch === "#" && i === 0) {
      push(out, "comment", rest.slice(i));
      return;
    } else if (ch === "[" || ch === "]" || ch === ",") {
      push(out, "punct", ch);
      i++;
    } else {
      let j = i;
      while (j < rest.length && !"[],".includes(rest[j]) && !/\s/.test(rest[j])) j++;
      // Escalar con espacios internos: se extiende mientras no haya `#`, `,` ni corchetes.
      for (;;) {
        let k = j;
        while (k < rest.length && /\s/.test(rest[k])) k++;
        if (k === j || k >= rest.length || rest[k] === "#" || "[],".includes(rest[k])) break;
        j = k;
        while (j < rest.length && !"[],".includes(rest[j]) && !/\s/.test(rest[j])) j++;
      }
      const word = rest.slice(i, j);
      push(out, NUMBER_RE.test(word) ? "number" : "string", word);
      i = j;
    }
  }
}

/**
 * Tokeniza YAML línea a línea: texto antes de `:` es clave, `# ...` es comentario,
 * escalares son string (o number), `- [ ] , :` son punct.
 * La concatenación de los textos de los tokens es igual a la entrada.
 */
export function tokenizeYaml(text: string): Token[] {
  const out: Token[] = [];
  for (const line of text.split(/(\n)/)) {
    if (line === "\n" || line === "") {
      push(out, "plain", line);
      continue;
    }
    const lead = /^\s*/.exec(line)![0];
    let body = line.slice(lead.length);
    push(out, "plain", lead);

    if (body.startsWith("#")) {
      push(out, "comment", body);
      continue;
    }
    if (/^-(\s|$)/.test(body)) {
      push(out, "punct", "-");
      const gap = /^\s*/.exec(body.slice(1))![0];
      push(out, "plain", gap);
      body = body.slice(1 + gap.length);
    }
    const key = /^([^\s#:\[\]"'][^:#]*?)(:)(?=\s|$)/.exec(body);
    if (key) {
      push(out, "key", key[1]);
      push(out, "punct", key[2]);
      body = body.slice(key[0].length);
    }
    tokenizeYamlValue(body, out);
  }
  return out;
}

const CLASS: Record<TokenKind, string> = {
  key: "text-sky-700 dark:text-sky-300",
  string: "text-emerald-700 dark:text-emerald-300",
  number: "text-amber-700 dark:text-amber-300",
  comment: "text-muted italic",
  punct: "text-muted",
  plain: "",
};

function escapeHtml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/** Escapa HTML y envuelve cada token en un `span` con su clase Tailwind. */
export function renderTokens(tokens: Token[]): string {
  return tokens
    .map((t) => {
      const cls = CLASS[t.kind];
      const text = escapeHtml(t.text);
      return cls ? `<span class="${cls}">${text}</span>` : `<span>${text}</span>`;
    })
    .join("");
}
