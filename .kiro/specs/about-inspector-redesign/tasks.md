# Implementation Plan: about-inspector-redesign

## Overview

Se implementa en TypeScript y Astro, sin librerías de resaltado ni dependencias de producción. El orden es: preparar el entorno de pruebas, mover todo el texto a `src/i18n/ui.ts`, crear los helpers puros en `src/lib/inspector.ts`, reescribir `src/components/About.astro` (maquetación, Visor, Panel_Automatización) y conectar el script cliente de pestañas y copia. `src/pages/index.astro` y `src/pages/en/index.astro` no se modifican.

## Tasks

- [x] 1. Preparar el entorno de pruebas
  - [x] 1.1 Añadir `vitest` y `fast-check` como `devDependencies` con versiones exactas, y el script `"test": "vitest --run"` en `package.json`
    - No añadir nada a `dependencies`
    - Configurar el alias `@i18n` para que los tests puedan importar `src/i18n/*` (si hace falta, en `vitest.config.ts`)
    - _Requirements: 10.1_

- [x] 2. Modelo de datos i18n
  - [x] 2.1 Reescribir la clave `about` en `src/i18n/ui.ts` para `es` y `en`
    - Primer párrafo como `{ before, strong }`; segundo y tercero como cadenas, con el texto de «Copy de referencia»
    - Añadir `about.automation` (`title`, `ariaCases`, `cases` con `billing`, `cloud`, `cicd`) y `about.inspector` (`ariaViews`, `copy`, `status`, `views`, `profile`, `yaml`, `cards`)
    - Tipar `profile` con una firma de índice (`Profile`) para que `const en: Content` compile con claves distintas
    - Eliminar `about.facts`; reutilizar `contact.copied` sin definir un texto nuevo
    - `profile` sin la clave `automation` y con el orden de claves de referencia; `yaml` idéntico en ambos idiomas
    - _Requirements: 2.1, 2.4, 2.5, 3.4, 3.5, 3.6, 4.3, 5.1, 5.2, 5.7, 6.1, 6.6, 7.1, 7.2, 7.3, 7.4, 7.5_

  - [ ]* 2.2 Escribir tests de datos del diccionario en `src/i18n/ui.test.ts`
    - **Property 4: Perfil por idioma sin clave `automation`**
    - Verificar claves y valores exactos de `es` y `en`, ausencia de `automation`, y misma forma de `about` en ambos idiomas
    - **Validates: Requirements 3.4, 3.7, 7.3, 7.4**

- [x] 3. Helpers puros en `src/lib/inspector.ts`
  - [x] 3.1 Crear `src/lib/inspector.ts` con tipos y funciones de lógica
    - `formatJson` (arrays de cadenas en una línea, objetos anidados expandidos)
    - `nextIndex` (ArrowRight/ArrowLeft circulares, Home, End, `null` para otras teclas)
    - `textToCopy` (YAML solo en la vista yaml; JSON en json y ui)
    - `selectTab` (modelo puro de selección única de pestaña)
    - _Requirements: 3.3, 3.4, 5.4, 5.5, 6.2, 6.3, 6.4, 7.5, 8.6, 8.7_

  - [x] 3.2 Añadir tokenizado y renderizado al mismo archivo
    - `tokenizeJson`, `tokenizeYaml` y `renderTokens`, que escapa HTML y envuelve cada token en un `span` con clases Tailwind
    - Confirmar contra `tailwind.config.mjs` si el tema soporta `dark:`; si no, usar utilidades de tema existentes (`text-muted`, etc.)
    - Invariante: la concatenación de los textos de los tokens es igual al texto de entrada
    - _Requirements: 3.9, 9.5, 10.2_

  - [ ]* 3.3 Escribir property test de round trip del JSON en `src/lib/inspector.format.test.ts`
    - **Property 3: Round trip del JSON del perfil**
    - **Validates: Requirements 3.4, 7.3, 7.4, 7.5**

  - [ ]* 3.4 Escribir property test de navegación por teclado en `src/lib/inspector.keyboard.test.ts`
    - **Property 2: Navegación por teclado circular**
    - **Validates: Requirements 8.6, 8.7**

  - [ ]* 3.5 Escribir property test del texto copiado en `src/lib/inspector.copy.test.ts`
    - **Property 6: Texto copiado según la vista**
    - **Validates: Requirements 6.2, 6.3, 6.4**

  - [ ]* 3.6 Escribir property test de fidelidad del resaltado en `src/lib/inspector.tokens.test.ts`
    - **Property 5: Fidelidad del resaltado**
    - Incluir un caso con caracteres `<`, `&` y `"` para el escape HTML
    - **Validates: Requirements 3.9, 10.2**

- [x] 4. Checkpoint - Verificar helpers y diccionario
  - Ensure all tests pass, ask the user if questions arise.

- [x] 5. Componente `About.astro`
  - [x] 5.1 Reescribir el frontmatter, la rejilla, los párrafos y el Panel_Automatización
    - Usar `getLangFromUrl` y `useContent` de `@i18n/utils`; mantener `id="about"`, `max-w-page` y `SectionHeading` con índice «01»
    - Rejilla `grid-cols-1 lg:grid-cols-12`; columna izquierda `lg:col-span-7` (párrafos y panel), derecha `lg:col-span-5` con `min-w-0`
    - Primer párrafo con `before` y `<strong>{strong}</strong>`; segundo y tercero como texto plano
    - Panel con `h3`, `role="tablist"` con `aria-label`, tres píldoras `role="tab"` (`flex flex-wrap`), tres `role="tabpanel"` con `aria-labelledby`; solo el primero visible
    - `data-reveal` con `--delay` escalonado en párrafos, panel y Visor
    - Sin literales de texto en el componente
    - _Requirements: 1.1, 1.2, 1.3, 1.4, 1.5, 1.6, 1.7, 2.2, 2.3, 5.1, 5.2, 5.3, 5.4, 5.5, 7.1, 7.6, 8.2, 8.3, 8.4, 8.5, 9.3, 10.3, 10.4, 10.5_

  - [x] 5.2 Añadir el marcado del Visor en `About.astro`
    - Barra_Estado con punto `aria-hidden="true"` y `about.inspector.status`
    - `role="tablist"` con `aria-label`, pestañas JSON, YAML y UI, Botón_Copiar con `data-copied={contact.copied}` y región `aria-live="polite"` (`sr-only`)
    - Paneles JSON y YAML con `pre` (`tabindex="0"`, `overflow-x-auto whitespace-pre font-mono text-xs`) y HTML de `renderTokens` vía `set:html`
    - Panel UI con cuatro tarjetas desde `about.inspector.cards`; YAML y UI con `hidden`
    - Indicador de foco visible en pestañas y botón, y `motion-reduce:transition-none`
    - _Requirements: 3.1, 3.2, 3.4, 3.5, 3.6, 3.9, 4.1, 4.2, 4.4, 6.1, 6.7, 8.1, 8.3, 8.4, 8.5, 8.8, 8.9, 8.10, 9.1, 9.2, 9.4, 9.5, 10.2_

  - [x] 5.3 Añadir el script cliente en `About.astro`
    - `initTabs(list)` independiente para el tablist del Visor y para el del Panel_Automatización, usando `nextIndex` y `selectTab`
    - Copia con `navigator.clipboard.writeText`, etiqueta `contact.copied` durante 2000 ms, cancelación del temporizador previo y `catch` que conserva la etiqueta original
    - El texto copiado sale de `textToCopy` con el `textContent` de los `pre` JSON y YAML
    - Sin `localStorage`, `sessionStorage` ni cookies; salir sin error si faltan elementos
    - _Requirements: 3.3, 3.7, 3.8, 5.4, 5.5, 5.6, 6.2, 6.3, 6.4, 6.5, 6.7, 6.8, 8.6, 8.7_

  - [ ]* 5.4 Escribir property tests de pestañas en `src/lib/inspector.tabs.test.ts`
    - **Property 1: Selección única de pestaña**
    - **Property 7: Independencia entre Visor y Panel_Automatización**
    - **Validates: Requirements 3.3, 3.7, 5.4, 5.5, 5.6, 8.3, 8.5**

  - [ ]* 5.5 Escribir tests de ejemplo del componente en `src/components/About.test.ts`
    - Copia con `navigator.clipboard` simulado y temporizadores falsos: éxito (etiqueta cambia y se restaura a 2000 ms) y rechazo (sin cambios ni anuncio)
    - HTML por idioma: `strong` en el párrafo 1, cuatro tarjetas, barra de estado, título y tres píldoras
    - Sin JavaScript: solo JSON y el primer caso sin `hidden`
    - _Requirements: 2.2, 3.6, 4.1, 5.2, 6.5, 6.8, 10.5_

- [x] 6. Checkpoint final - Verificar build y tipos
  - Ejecutar `npm run test`, `astro check` y `npm run build` sin errores
  - Confirmar que `src/pages` no tiene cambios y que no hay `localStorage`, `sessionStorage` ni `document.cookie` en el componente
  - Ensure all tests pass, ask the user if questions arise.

## Notes

- Las tareas marcadas con `*` son opcionales y se pueden omitir para un MVP más rápido
- Cada tarea referencia requisitos concretos para trazabilidad
- Los checkpoints validan el avance de forma incremental
- Los property tests validan propiedades universales; los tests de ejemplo validan casos concretos
- La revisión visual (375 px y 1280 px, temas claro y oscuro) y las pruebas con tecnologías de apoyo quedan fuera de este plan por requerir verificación manual

## Task Dependency Graph

```json
{
  "waves": [
    { "id": 0, "tasks": ["1.1"] },
    { "id": 1, "tasks": ["2.1", "3.1"] },
    { "id": 2, "tasks": ["2.2", "3.2"] },
    { "id": 3, "tasks": ["3.3", "3.4", "3.5", "3.6"] },
    { "id": 4, "tasks": ["4"] },
    { "id": 5, "tasks": ["5.1"] },
    { "id": 6, "tasks": ["5.2"] },
    { "id": 7, "tasks": ["5.3"] },
    { "id": 8, "tasks": ["5.4", "5.5"] },
    { "id": 9, "tasks": ["6"] }
  ]
}
```
