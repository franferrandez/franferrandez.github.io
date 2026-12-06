# Implementation Plan: Stack Architecture Bento

## Overview

Implementación en TypeScript/Astro. Primero se define el token `--core` y los tipos y datos i18n (es/en); después se reescribe `Stack.astro` con banner, capas bento, pills con tooltip y leyenda; por último se elimina el código heredado (`skills`, `stack.levels`, `stack.groups`, `.meter`) y se verifica con vitest, `astro check`, `astro build` y eslint. `fast-check` ya está en `package.json` (4.11.0).

## Tasks

- [x] 1. Añadir el Core_Token al tema
  - [x] 1.1 Definir `--core` en `src/layouts/Layout.astro` junto a `--accent`
    - Tema claro: `29 78 216`; tema oscuro: `96 165 250` (formato `R G B` sin comas)
    - _Requirements: 2.2, 2.5, 8.1_

  - [x] 1.2 Exponer `core: token('core')` en `tailwind.config.mjs`
    - _Requirements: 2.2, 2.4_

  - [x]* 1.3 Write unit tests del token y del contraste
    - Comprobar presencia de `--core` en ambos temas y de `core` en Tailwind
    - Calcular contraste WCAG (luminancia relativa) del texto Core_Pill sobre su fondo ≥ 4.5:1 en claro y oscuro
    - _Requirements: 2.5_

- [x] 2. Modelar y poblar los datos i18n
  - [x] 2.1 Actualizar tipos y datos en `src/i18n/ui.ts`
    - Añadir interfaces `Technology` y `StackLayer`; en `Content.stack` añadir `now`, `layers`, `legend`
    - Eliminar `stack.levels`, `stack.groups`, la exportación `skills` y el tipo `Level` si queda sin uso
    - Rellenar `es` y `en` con 4 capas (6+7+5+6 = 24 tecnologías, 10 core), textos de `now`, `legend` e `intro` sin mención a niveles, según design.md
    - _Requirements: 2.1, 3.1, 4.5, 5.4, 6.1, 6.6, 7.1, 7.2, 7.3, 7.4_

  - [x]* 2.2 Write property test de estructura completa
    - **Property 1: Estructura completa de capas y tecnologías**
    - **Validates: Requirements 1.1, 1.2, 1.3, 2.1, 7.1, 7.2**

  - [x]* 2.3 Write property test de Context_Text no vacío
    - **Property 2: Context_Text no vacío en todos los idiomas**
    - **Validates: Requirements 3.1**

  - [x]* 2.4 Write property test de paridad es/en
    - **Property 3: Paridad es/en**
    - **Validates: Requirements 7.4**

  - [x]* 2.5 Write property test de ausencia de etiquetas de nivel
    - **Property 8: Ausencia de etiquetas de nivel heredadas**
    - **Validates: Requirements 6.1, 6.3, 6.4, 6.6**

  - [x]* 2.6 Write unit tests de textos de banner y leyenda
    - Verificar `stack.now.label` e items en es/en y textos de `legend` no vacíos
    - _Requirements: 4.5, 5.4, 7.5_

- [x] 3. Checkpoint - Ensure all tests pass
  - Ensure all tests pass, ask the user if questions arise.

- [x] 4. Reescribir la sección Stack
  - [x] 4.1 Extraer helpers puros de marcado (`pillClasses(core)`, `tipId(l, t)`)
    - Crear módulo en `src/lib/` (p. ej. `stack.ts`) usado por `Stack.astro`
    - `pillClasses` usa `border-core/40 bg-core/10 text-core` para core y `border-line bg-surface text-muted` en otro caso, más foco visible y variantes `motion-reduce:`
    - _Requirements: 2.2, 2.3, 2.4, 8.2, 8.3_

  - [x] 4.2 Reescribir `src/components/Stack.astro`
    - Usar `useContent(lang).stack`; conservar `id={ids.stack}`, `SectionHeading` índice "04" y `data-reveal`
    - Banner ACTIVE_ENV antes de las capas, con `stack.now.label` e items como pills con tokens del proyecto
    - Grid `grid-cols-1 md:grid-cols-2 gap-6` con 4 tarjetas de capa (título, subtítulo, `ul.relative.flex.flex-wrap`), sin `overflow-hidden`
    - Pill con `tabindex="0"`, `aria-describedby`, indicador `●` aria-hidden y texto `sr-only` de `legend.core`; tooltip `role="tooltip"` con `group-hover`/`group-focus-within` en Desktop y bloque en línea en < `md`
    - Leyenda inferior con muestras Core_Pill y Pill normal (mismas clases) y `legend.hint`
    - Eliminar `.meter`, la lista de medidores y el `<dl>` de niveles; sin `zinc`/`emerald` literales
    - _Requirements: 1.1, 1.2, 1.3, 1.4, 1.5, 1.6, 2.2, 2.3, 2.4, 2.6, 3.2, 3.3, 3.4, 3.5, 3.6, 3.7, 3.8, 4.1, 4.2, 4.3, 4.4, 5.1, 5.2, 5.3, 6.2, 6.3, 8.1, 8.2, 8.3, 8.4_

  - [x]* 4.3 Write property test de clases del pill según Core_Flag
    - **Property 4: Clases del pill según el Core_Flag**
    - **Validates: Requirements 2.2, 2.3, 2.4, 2.6**

  - [x]* 4.4 Write property test de accesibilidad del pill y tooltip
    - **Property 5: Accesibilidad del pill y su tooltip**
    - Verificar unicidad de `tipId(l, t)` para todas las capas y tecnologías
    - **Validates: Requirements 3.4, 3.7**

  - [x]* 4.5 Write property test del idioma del contexto
    - **Property 6: Idioma del contexto mostrado**
    - **Validates: Requirements 3.8**

  - [x]* 4.6 Write property test de pills por capa
    - **Property 7: Cada tecnología aparece como pill en su capa**
    - **Validates: Requirements 1.4**

  - [x]* 4.7 Write unit tests de `Stack.astro`
    - Ausencia de `zinc-`/`emerald-` y de `.meter`; presencia de `grid-cols-1 md:grid-cols-2 gap-6`, `group-hover`, `group-focus-within`, `id`, `data-reveal` e índice "04"
    - _Requirements: 1.5, 1.6, 2.4, 3.2, 3.3, 6.2, 8.4_

- [x] 5. Limpieza y verificación final
  - [x] 5.1 Eliminar usos restantes de `skills`, `stack.levels`, `stack.groups` y Legacy_Level_Labels en `src/` y pruebas
    - Buscar en `src/` y actualizar cualquier dependencia a la nueva estructura
    - _Requirements: 6.1, 6.4, 6.5, 7.6_

  - [x] 5.2 Ejecutar `astro check`, `astro build`, `eslint` y `vitest --run` y corregir errores
    - _Requirements: 6.5, 7.5, 8.5_

- [x] 6. Final checkpoint - Ensure all tests pass
  - Ensure all tests pass, ask the user if questions arise.

## Notes

- Tasks marked with `*` are optional and can be skipped for faster MVP
- Each task references specific requirements for traceability
- Checkpoints ensure incremental validation
- Property tests validate universal correctness properties (mínimo 100 iteraciones, etiqueta `Feature: stack-architecture-bento, Property N`)
- Unit tests validate specific examples and edge cases
- La validación visual (degradados, glow, fondo de puntos, ambos temas) es manual

## Task Dependency Graph

```json
{
  "waves": [
    { "id": 0, "tasks": ["1.1", "1.2", "2.1"] },
    { "id": 1, "tasks": ["1.3", "2.2", "2.3", "2.4", "2.5", "2.6", "4.1"] },
    { "id": 2, "tasks": ["3"] },
    { "id": 3, "tasks": ["4.2"] },
    { "id": 4, "tasks": ["4.3", "4.4", "4.5", "4.6", "4.7", "5.1"] },
    { "id": 5, "tasks": ["5.2"] },
    { "id": 6, "tasks": ["6"] }
  ]
}
```
