# Design Document

## Overview

El rediseño sustituye la cuadrícula `dl` de `About.astro` por dos bloques independientes: un Visor tipo inspector de código (pestañas JSON, YAML y UI) y un Panel_Automatización con tres píldoras. El componente se renderiza por completo en el servidor (SSR de Astro): las tres vistas del Visor y las tres descripciones de caso están en el HTML, y un script cliente pequeño solo alterna su visibilidad. Sin JavaScript se ve la vista JSON y la primera descripción de caso.

Decisiones principales:

- Todo el texto vive en `src/i18n/ui.ts`. Los datos del perfil son un objeto por idioma; el JSON se genera con una función pura, no se escribe a mano.
- El resaltado de sintaxis es una función pura propia (`tokenize` + `renderTokens`) que corre en el frontmatter de Astro y emite `span` con clases Tailwind. No hay librerías.
- Los helpers puros (formateo, tokenizado, navegación por teclado, selección de pestañas) viven en `src/lib/inspector.ts`. `About.astro` sigue siendo el único componente y las páginas no cambian.
- El Visor y el Panel_Automatización usan la misma lógica de pestañas ARIA (patrón «tabs» de APG) con instancias de estado separadas. Ninguno lee ni modifica el estado del otro.
- El botón Copy lee el texto del `pre` JSON o YAML visible, o el del JSON cuando la vista es UI. No se usa almacenamiento del navegador.

## Architecture

```mermaid
flowchart TD
  UI[ui.ts es/en: about] --> About[About.astro frontmatter]
  About --> Lib[src/lib/inspector.ts]
  Lib --> FJ[formatJson]
  Lib --> TK[tokenizeJson / tokenizeYaml]
  Lib --> RT[renderTokens]
  About --> HTML[HTML SSR: 3 vistas + 3 casos]
  HTML --> Script[Script cliente: tabs + copy]
  Script --> Lib2[nextIndex / textToCopy]
```

Flujo de datos:

1. El frontmatter obtiene `lang` con `getLangFromUrl` y `about` con `useContent`.
2. Calcula `jsonText = formatJson(about.inspector.profile)` y `yamlText = about.inspector.yaml` (cadena ya formateada o generada con `formatYaml`).
3. Genera el HTML resaltado con `highlightJson(jsonText)` y `highlightYaml(yamlText)`.
4. El script cliente gestiona la selección de pestañas y la copia.

Disposición (Tailwind):

```html
<section id="about" class="mx-auto max-w-page px-5 py-24 md:px-8 md:py-32">
  <SectionHeading index="01" title={about.title} />
  <div class="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
    <div class="space-y-10 lg:col-span-7"> <!-- párrafos + Panel_Automatización --> </div>
    <div class="min-w-0 lg:col-span-5"> <!-- Visor --> </div>
  </div>
</section>
```

El `min-w-0` del contenedor derecho evita que el `pre` fuerce el ancho de la rejilla en móvil.

## Components and Interfaces

### Modelo de datos en `ui.ts`

```ts
type Profile = {
  [key: string]: string | number | string[] | Record<string, string>;
};

about: {
  title: string;
  paragraphs: readonly [
    { before: string; strong: string },
    string,
    string,
  ];
  automation: {
    title: string;
    ariaCases: string;
    cases: readonly { id: "billing" | "cloud" | "cicd"; label: string; description: string }[];
  };
  inspector: {
    ariaViews: string;
    copy: string;
    status: string;                 // "200 OK · Castellón, ES"
    views: { json: string; yaml: string; ui: string };
    profile: Profile;               // claves traducidas, orden fijo
    yaml: string;                   // texto YAML completo
    cards: readonly { label: string; value: string }[]; // 4 tarjetas
  };
};
```

`es` define `const es = {...}` y `en: Content = typeof es`, de modo que el compilador exige la misma forma. Para que `Content` acepte las claves distintas de `profile` en `en`, `profile` se tipa como `Profile` (ver sección de riesgos).

Se eliminan `about.facts` y el primer párrafo como cadena. Se reutiliza `contact.copied` como Etiqueta_Copiado.

### `src/lib/inspector.ts`

```ts
export type Json = string | number | string[] | { [k: string]: Json };

/** JSON con arrays de cadenas en una línea y objetos anidados expandidos. */
export function formatJson(value: { [k: string]: Json }, indent = 0): string {
  const pad = "  ".repeat(indent + 1);
  const end = "  ".repeat(indent);
  const lines = Object.entries(value).map(([k, v]) => {
    const key = JSON.stringify(k);
    if (Array.isArray(v)) return `${pad}${key}: [${v.map((s) => JSON.stringify(s)).join(", ")}]`;
    if (typeof v === "object") return `${pad}${key}: ${formatJson(v as { [k: string]: Json }, indent + 1)}`;
    return `${pad}${key}: ${JSON.stringify(v)}`;
  });
  return `{\n${lines.join(",\n")}\n${end}}`;
}

export type TokenKind = "key" | "string" | "number" | "comment" | "punct" | "plain";
export type Token = { kind: TokenKind; text: string };

export function tokenizeJson(text: string): Token[];
export function tokenizeYaml(text: string): Token[];

const CLASS: Record<TokenKind, string> = {
  key: "text-sky-600 dark:text-sky-300",
  string: "text-emerald-700 dark:text-emerald-300",
  number: "text-amber-700 dark:text-amber-300",
  comment: "text-muted italic",
  punct: "text-muted",
  plain: "",
};

/** Escapa HTML y envuelve cada token en un span con su clase Tailwind. */
export function renderTokens(tokens: Token[]): string;

/** Navegación circular de pestañas (APG). Devuelve el nuevo índice o null si la tecla no aplica. */
export function nextIndex(key: string, current: number, count: number): number | null {
  if (count <= 0) return null;
  switch (key) {
    case "ArrowRight": return (current + 1) % count;
    case "ArrowLeft":  return (current - 1 + count) % count;
    case "Home":       return 0;
    case "End":        return count - 1;
    default:           return null;
  }
}

export type View = "json" | "yaml" | "ui";

/** Texto que copia el botón: YAML solo en la vista YAML; en JSON y UI copia el JSON. */
export function textToCopy(view: View, jsonText: string, yamlText: string): string {
  return view === "yaml" ? yamlText : jsonText;
}
```

Las clases de color usan variantes `dark:` solo si el tema del proyecto las soporta; se confirma contra `tailwind.config.mjs` durante la implementación. Si el tema usa variables CSS, se sustituyen por utilidades de tema existentes para cumplir el contraste 4.5:1.

### Marcado del Visor

```html
<div data-reveal data-inspector class="overflow-hidden rounded-2xl border border-line bg-bg">
  <!-- Barra_Estado + tabs + copy -->
  <div class="flex flex-wrap items-center justify-between gap-2 border-b border-line px-4 py-3">
    <p class="flex items-center gap-2 font-mono text-xs text-muted">
      <span aria-hidden="true" class="h-2 w-2 rounded-full bg-emerald-500"></span>
      {about.inspector.status}
    </p>
    <div class="flex items-center gap-2">
      <div role="tablist" aria-label={about.inspector.ariaViews} class="flex gap-1">
        <button role="tab" id="view-tab-json" aria-controls="view-panel-json"
                aria-selected="true" tabindex="0" data-view="json">JSON</button>
        <button role="tab" id="view-tab-yaml" aria-controls="view-panel-yaml"
                aria-selected="false" tabindex="-1" data-view="yaml">YAML</button>
        <button role="tab" id="view-tab-ui" aria-controls="view-panel-ui"
                aria-selected="false" tabindex="-1" data-view="ui">UI</button>
      </div>
      <button type="button" data-copy class="font-mono text-xs ...">{about.inspector.copy}</button>
      <span class="sr-only" aria-live="polite" data-copy-status></span>
    </div>
  </div>

  <div role="tabpanel" id="view-panel-json" aria-labelledby="view-tab-json">
    <pre tabindex="0" class="overflow-x-auto whitespace-pre p-4 font-mono text-xs leading-relaxed"
         data-code="json"><code set:html={jsonHtml} /></pre>
  </div>
  <div role="tabpanel" id="view-panel-yaml" aria-labelledby="view-tab-yaml" hidden>...</div>
  <div role="tabpanel" id="view-panel-ui" aria-labelledby="view-tab-ui" hidden>
    <!-- 4 tarjetas: grid grid-cols-2 gap-px bg-line -->
  </div>
</div>
```

`text-xs` equivale a 12 px, el mínimo exigido. Las vistas YAML y UI llevan `hidden`; en JSON no. Sin JavaScript queda visible solo JSON.

### Marcado del Panel_Automatización

Título (`h3`), `div role="tablist"` con `flex flex-wrap gap-2`, tres `button role="tab"` con forma de píldora (`rounded-full border border-line px-4 py-1.5 text-sm`) y tres `div role="tabpanel"` con la descripción. La píldora activa usa `bg-fg text-bg`. El primer panel no lleva `hidden`.

### Script cliente

Una única función genérica `initTabs(root)` se aplica al tablist del Visor y al del Panel_Automatización. Cada instancia tiene su propio ámbito, así que no comparten estado.

```ts
import { nextIndex, textToCopy, type View } from "../lib/inspector";

function initTabs(list: HTMLElement, onSelect?: (tab: HTMLElement) => void) {
  const tabs = Array.from(list.querySelectorAll<HTMLElement>('[role="tab"]'));
  const select = (i: number, focus = false) => {
    tabs.forEach((t, j) => {
      const on = i === j;
      t.setAttribute("aria-selected", String(on));
      t.tabIndex = on ? 0 : -1;
      const panel = document.getElementById(t.getAttribute("aria-controls")!);
      if (panel) panel.hidden = !on;
    });
    if (focus) tabs[i].focus();
    onSelect?.(tabs[i]);
  };
  tabs.forEach((t, i) => t.addEventListener("click", () => select(i)));
  list.addEventListener("keydown", (e) => {
    const cur = tabs.indexOf(document.activeElement as HTMLElement);
    const next = nextIndex(e.key, cur, tabs.length);
    if (next !== null && cur !== -1) { e.preventDefault(); select(next, true); }
  });
}
```

Copia:

```ts
async function copy(btn: HTMLButtonElement, status: HTMLElement, text: string, done: string) {
  const original = btn.textContent;
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    return; // conserva la etiqueta original
  }
  btn.textContent = done;
  status.textContent = done;
  setTimeout(() => { btn.textContent = original; status.textContent = ""; }, 2000);
}
```

La Etiqueta_Copiado se pasa desde el servidor con `data-copied={t.contact.copied}` en el botón. El texto a copiar es `textToCopy(view, pre_json.textContent, pre_yaml.textContent)`. Si se pulsa Copy dos veces antes de 2000 ms, se cancela el temporizador previo para no restaurar una etiqueta equivocada.

### Estilos de movimiento

`prefers-reduced-motion` ya es respetado por el sistema `data-reveal`. Las pestañas no usan transiciones de contenido; solo `transition-colors`, que se anula con `motion-reduce:transition-none`.

## Data Models

Perfil ES (orden de claves significativo):

```ts
profile: {
  nombre: "Francisco Ferrández",
  rol_actual: "Analista de software @ GISS",
  especialidad: ["Backend", "CI/CD", "Cloud"],
  experiencia_anios: 4,
  formacion: "Ing. Informática · UA (2019–2023)",
  ubicacion: "Castellón, ES",
  idiomas: { es: "Nativo", va: "C1", en: "B1" },
  filosofia: "Automate everything",
}
```

Perfil EN: `name`, `current_role` («Software Analyst @ GISS»), `specialty`, `years_experience`, `education` («Computer Eng. · UA (2019–2023)»), `location`, `languages` (`Native`, `C1`, `B1`), `philosophy`. No existe la clave `automation` en ningún idioma.

YAML (idéntico en ambos idiomas) se guarda como cadena en `about.inspector.yaml`, con la forma indicada en «Copy de referencia». Las cuatro tarjetas de la Vista_UI son datos propios (`cards`) y no se derivan del perfil.

Tokenizado:

- JSON: cadena entre comillas seguida de `:` es `key`; otra cadena es `string`; dígitos son `number`; `{ } [ ] , :` son `punct`; el resto es `plain` (espacios, saltos de línea).
- YAML: texto antes de `:` en cada línea es `key`; `# ...` hasta fin de línea es `comment`; valores entre `[ ]` y escalares son `string`, salvo números, que son `number`; `- `, `[`, `]` y `,` son `punct`.

Invariante: la concatenación de `token.text` es igual al texto de entrada.

## Error Handling

- Portapapeles rechazado o no disponible (`navigator.clipboard` indefinido, contexto no seguro, permiso denegado): el `catch` conserva la etiqueta original y no anuncia nada.
- Sin JavaScript: las vistas YAML y UI y los casos 2 y 3 permanecen con `hidden`; se ve JSON y el primer caso. Los botones de pestañas y Copy quedan inertes; se aceptan como degradación.
- Elementos ausentes en el DOM (`querySelector` devuelve `null`): el script sale sin lanzar excepciones.
- Texto con caracteres HTML (`<`, `&`, `"`): `renderTokens` escapa cada token antes de insertarlo con `set:html`.
- Tecla fuera de las cuatro soportadas: `nextIndex` devuelve `null` y no se llama a `preventDefault`.
- Navegación con `Astro` view transitions: el script se registra al cargar; si el proyecto usa `astro:page-load` se engancha ahí. Se comprueba en implementación (el repo no parece usar `ClientRouter`).

### Riesgos

- `Content = typeof es` obliga a la misma forma en `en`, pero las claves de `profile` difieren por idioma. Se resuelve tipando `profile` con firma de índice (`Profile`) antes de inferir `Content`, de modo que `es` y `en` compilen.
- El contraste de los colores de resaltado debe verificarse en ambos temas.

## Correctness Properties

*A property is a characteristic or behavior that should hold true across all valid executions of a system-essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.*

### Property 1: Selección única de pestaña

For any tablist con n ≥ 1 pestañas y cualquier secuencia de selecciones, tras cada selección exactamente una pestaña tiene `aria-selected="true"` y `tabindex="0"`, las demás tienen `aria-selected="false"` y `tabindex="-1"`, y solo el panel de la pestaña seleccionada es visible.

**Validates: Requirements 3.3, 5.4, 5.5, 8.3, 8.5**

### Property 2: Navegación por teclado circular

For any número de pestañas n ≥ 1 y cualquier índice actual i en [0, n), `nextIndex` devuelve un índice en [0, n); ArrowRight devuelve (i+1) mod n, ArrowLeft devuelve (i−1+n) mod n, Home devuelve 0, End devuelve n−1, y cualquier otra tecla devuelve `null`. Además, aplicar ArrowRight n veces regresa al índice inicial.

**Validates: Requirements 8.6, 8.7**

### Property 3: Round trip del JSON del perfil

For any perfil válido (objeto de claves de texto con valores cadena, número, array de cadenas u objeto de cadenas), `JSON.parse(formatJson(perfil))` es profundamente igual al perfil original y conserva el orden de claves.

**Validates: Requirements 3.4, 7.3, 7.4, 7.5**

### Property 4: Perfil por idioma sin clave `automation`

For any idioma en {es, en}, el JSON generado a partir de `about.inspector.profile` contiene exactamente las claves de ese idioma definidas en «Copy de referencia», no contiene la clave `automation` y es idéntico independientemente del Caso_Activo.

**Validates: Requirements 3.4, 3.7, 7.3, 7.4**

### Property 5: Fidelidad del resaltado

For any texto JSON producido por `formatJson` o texto YAML, la concatenación de los textos de `tokenize*(texto)` es igual al texto de entrada, y el HTML de `renderTokens` contiene solo elementos `span` y que, tras eliminar etiquetas y decodificar entidades, reproduce el texto de entrada.

**Validates: Requirements 3.9, 10.2**

### Property 6: Texto copiado según la vista

For any Vista_Activa en {json, yaml, ui} y cualquier par de textos JSON y YAML, `textToCopy` devuelve el texto YAML si la vista es `yaml` y el texto JSON si la vista es `json` o `ui`.

**Validates: Requirements 6.2, 6.3, 6.4**

### Property 7: Independencia entre Visor y Panel_Automatización

For any secuencia de acciones sobre el Visor y el Panel_Automatización, la Vista_Activa solo depende de las acciones sobre el Visor y el Caso_Activo solo depende de las acciones sobre el Panel_Automatización.

**Validates: Requirements 3.7, 5.6**

## Testing Strategy

El proyecto no tiene framework de pruebas. Se propone añadir `vitest` y `fast-check` como `devDependencies` (no afectan a las dependencias de producción, según 10.1) y un script `test` con `vitest --run`. Si el usuario prefiere no añadir nada, las propiedades se cubren con comprobaciones manuales y el build.

Enfoque dual:

- Pruebas de propiedades (mínimo 100 iteraciones cada una, con `fast-check`) para las Propiedades 1 a 7. Los tests del DOM usan un modelo puro del estado de pestañas (`select(state, i)`) o `happy-dom` para la Propiedad 1 y 7.
- Pruebas de ejemplo:
  - Copia con `navigator.clipboard` simulado: éxito (etiqueta cambia a `contact.copied` y se restaura a los 2000 ms con timers falsos) y rechazo (etiqueta sin cambios, sin anuncio).
  - HTML generado por idioma: párrafo 1 con `strong`, cuatro tarjetas, barra «200 OK · Castellón, ES», título y tres píldoras.
  - Sin JavaScript: en el HTML de `dist` solo JSON y el primer caso no tienen `hidden`.
- Comprobaciones de humo: `astro check`, `npm run build`, ausencia de `localStorage`, `sessionStorage` y `document.cookie` en el componente, y `git diff` sin cambios en `src/pages`.
- Revisión visual manual a 375 px y 1280 px, en tema claro y oscuro: sin desplazamiento horizontal de página, `pre` con scroll horizontal, píldoras que pasan de línea y contraste de colores.

Etiqueta de cada prueba de propiedad: **Feature: about-inspector-redesign, Property {número}: {texto de la propiedad}**.

El criterio de WCAG completo requiere pruebas manuales con tecnologías de apoyo y revisión experta; las propiedades solo cubren la parte automatizable (roles, estados y teclado).
