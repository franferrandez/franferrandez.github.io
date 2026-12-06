# Design Document

## Overview

Se sustituye la sección Stack (medidores de nivel por categoría) por un diseño bento de 4 capas de arquitectura con 24 tecnologías. Cada tecnología es un pill enfocable; las del núcleo (core, 10 de 24) se distinguen con el color azul del nuevo `Core_Token` y con un indicador `●` no basado solo en color. El contexto de uso aparece en un tooltip CSS puro (hover/foco en Desktop) o en línea (Touch_Device). Un banner `ACTIVE_ENV` precede a las capas y una leyenda las cierra.

Decisiones principales:

- **Core_Token = `--core`** (utilidad Tailwind `core`), definido en `src/layouts/Layout.astro` junto al resto de tokens (formato `R G B` sin comas) y expuesto en `tailwind.config.mjs` con el helper `token('core')`, igual que `accent`.
- **Datos por idioma** en `src/i18n/ui.ts` (`stack.layers`), tipados en `Content`. Se eliminan `skills`, `stack.levels` y `stack.groups`.
- **Sin JavaScript** para tooltips: `group-hover`, `group-focus-within` y `focus-visible`.
- **Sin colores zinc/emerald literales**: las superficies usan `surface`, `line`, `fg`, `muted`, `accent` y `core`.
- El tooltip de Desktop se ancla al `<ul>` de la capa (`relative`), no al pill, con `inset-x-0`, de modo que siempre queda dentro del ancho de la capa y no se recorta. Las capas no usan `overflow-hidden`.

## Architecture

```mermaid
flowchart LR
    UI[src/i18n/ui.ts<br/>Content.stack] -->|useContent lang| ST[Stack.astro]
    UT[src/i18n/utils.ts] --> ST
    LY[Layout.astro<br/>--core, --line, --accent] -->|CSS vars| TW[tailwind.config.mjs<br/>core, line, accent]
    TW --> ST
    ST --> SH[SectionHeading 04]
    ST --> BN[ACTIVE_ENV banner]
    ST --> LA[4 x Layer bento card]
    LA --> PL[Pill + Tooltip]
    ST --> LG[Legend]
```

Estructura de `Stack.astro`:

1. `SectionHeading index="04"`.
2. Banner `ACTIVE_ENV` (`mb-6`).
3. `div.grid.grid-cols-1.md:grid-cols-2.gap-6` con fondo opcional de puntos, que contiene 4 tarjetas de capa.
4. Leyenda.

Los bloques animados conservan `data-reveal` y la sección conserva `id={ids.stack}`.

## Components and Interfaces

### Tipos (`src/i18n/ui.ts`)

```ts
export interface Technology {
  name: string;
  core: boolean;
  context: string;
}

export interface StackLayer {
  title: string;     // p. ej. "01 // BACKEND & APIS"
  subtitle: string;
  techs: Technology[];
}

// En Content:
stack: {
  title: string;
  intro: string;
  now: { label: string; items: string[] };
  layers: StackLayer[];
  legend: { core: string; normal: string; hint: string };
};
```

Se eliminan de `Content`: `stack.levels` y `stack.groups`; y la exportación `skills`.

### Core_Token

`src/layouts/Layout.astro` (junto a `--accent`):

```css
/* tema claro */  --core: 29 78 216;    /* blue-700 */
/* tema oscuro */ --core: 96 165 250;   /* blue-400 */
```

`tailwind.config.mjs`:

```js
core: token('core'),
```

Contraste estimado (a verificar en pruebas con una función de luminancia relativa WCAG): claro `29 78 216` sobre `255 255 255` ≈ 6.7:1 (sobre la mezcla `core/10` con `surface` sigue > 4.5:1); oscuro `96 165 250` sobre `21 20 19` ≈ 7.6:1.

### Marcado de un Pill

```astro
<li class="group contents md:static">
  <div
    tabindex="0"
    aria-describedby={tipId}
    class:list={[
      "inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 font-mono text-xs",
      "shadow-2xs transition-transform hover:-translate-y-0.5",
      "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
      core
        ? "border-core/40 bg-core/10 text-core"
        : "border-line bg-surface text-muted",
    ]}
  >
    {core && <span aria-hidden="true">●</span>}
    {name}
    {core && <span class="sr-only">core</span>}
  </div>
  <span
    id={tipId}
    role="tooltip"
    class="hidden w-full basis-full rounded-md border border-line bg-surface px-3 py-2 text-xs text-muted
           group-focus-within:block
           md:absolute md:inset-x-0 md:top-full md:z-10 md:mt-2 md:shadow-md
           md:group-hover:block"
  >{context}</span>
</li>
```

Notas:

- `tipId = "stack-tip-{layerIndex}-{techIndex}"`, único en la página.
- El texto `sr-only` del indicador core se toma de `stack.legend.core`, para que no haya texto fuera del `Content_Store`. En el marcado, sustituye al literal `core` del ejemplo.
- En Touch_Device (< `md`) el `li` es `contents` y el tooltip es un bloque `w-full` dentro del `ul.flex.flex-wrap`, por lo que ocupa su propia línea y empuja el contenido siguiente. En Desktop el `li` no genera caja (`contents`) y el tooltip se posiciona respecto al `ul.relative`.
- Con `prefers-reduced-motion: reduce` se anula `hover:-translate-y-0.5` y cualquier transición mediante `motion-reduce:transition-none motion-reduce:hover:translate-y-0`. El tooltip aparece sin animación de movimiento.

### Tarjeta de capa

```astro
<article data-reveal class="rounded-xl border border-line bg-gradient-to-br from-surface to-bg p-5
  shadow-sm transition-all duration-300 hover:shadow-md hover:border-accent/50">
  <h3 class="font-mono text-xs uppercase tracking-wider text-accent">{layer.title}</h3>
  <p class="mt-1 mb-4 text-sm text-muted">{layer.subtitle}</p>
  <ul class="relative flex flex-wrap gap-2">…pills…</ul>
</article>
```

Contenedor opcional de fondo de puntos (sin colores literales):

```css
background-image: radial-gradient(rgb(var(--line)) 1px, transparent 1px);
background-size: 20px 20px;
```

### Banner ACTIVE_ENV

```astro
<div data-reveal class="mb-6 flex flex-wrap items-center gap-x-4 gap-y-2 rounded-lg
  border border-accent/40 bg-accent/5 px-4 py-3">
  <span class="font-mono text-xs uppercase tracking-wider text-accent">{stack.now.label}</span>
  <ul class="flex flex-wrap gap-2">
    {stack.now.items.map((i) => <li class="rounded-md border border-line bg-surface px-2.5 py-1 font-mono text-xs text-fg shadow-2xs transition-transform hover:-translate-y-0.5">{i}</li>)}
  </ul>
</div>
```

### Leyenda

Una fila con una muestra Core_Pill (`● {legend.core}`), una muestra Pill normal (`{legend.normal}`) con las mismas clases que en las capas, y el texto `legend.hint`. Los textos literales ES/EN son `● {core}   ·   {hint}`.

### Limpieza

Se eliminan el bloque `<style>` con `.meter`, la lista de medidores y el `<dl>` de niveles de `Stack.astro`, y los usos de `skills` / `stack.levels` / `stack.groups` en código y pruebas.

## Data Models

Mismas capas en `es` y `en`: 4 capas, 6 + 7 + 5 + 6 = 24 tecnologías, 10 con `core: true` (4 + 4 + 2 + 0). Los nombres y los `core` son idénticos en ambos idiomas; solo cambian títulos de leyenda, subtítulos y contextos. Los títulos de capa (`01 // ...`) se conservan literales en ambos idiomas salvo la capa 03, que se traduce.

### Textos comunes

| Clave | ES | EN |
|---|---|---|
| `stack.title` | `Stack` | `Stack` |
| `stack.intro` | `Tecnologías que uso, organizadas por capas de arquitectura.` | `Technologies I use, organized by architecture layer.` |
| `stack.now.label` | `ACTIVE_ENV · Actualmente en producción @ GISS (Castellón)` | `ACTIVE_ENV · Currently in production @ GISS (Castellón)` |
| `stack.now.items` | `["Java", "Spring Boot", "Jenkins", "Nexus"]` | igual |
| `stack.legend.core` | `Uso principal en producción` | `Primary production stack` |
| `stack.legend.normal` | `Otras tecnologías` | `Other technologies` |
| `stack.legend.hint` | `Pasa el cursor sobre cualquier tecnología para ver su contexto de uso.` | `Hover over any technology to inspect usage context.` |

Leyenda literal: ES `● Uso principal en producción   ·   Pasa el cursor sobre cualquier tecnología para ver su contexto de uso.` EN `● Primary production stack   ·   Hover over any technology to inspect usage context.`

`legend.normal` no figura en el texto literal facilitado; se añade porque el Requirement 5.2 exige una entrada para el Pill normal.

### Datos en español (`es`)

**Layer 01** `01 // BACKEND & APIS` — "Diseño de servicios robustos, lógica de negocio e integraciones bancarias."

| Nombre | core | Contexto |
|---|---|---|
| C# | true | APIs bancarias y servicios Windows |
| .NET Core | true | Migración cloud en GS Gestión y ERP en Akra |
| Java | true | Servicios en GISS y generación de informes |
| Spring Boot | true | Microservicios GISS y API JasperReports |
| REST / OData | false | Consultas dinámicas en OpenBanking API |
| SOAP | false | Integraciones legacy y servicios bancarios |

**Layer 02** `02 // CI/CD, CLOUD & DEVOPS` — "Automatización de builds, despliegues y arquitectura en la nube."

| Nombre | core | Contexto |
|---|---|---|
| Azure | true | App Services, arquitectura cloud y seguridad |
| Jenkins | true | Pipelines de integración y despliegue en GISS |
| Nexus | true | Gestión de artefactos y dependencias |
| Docker | false | Contenerización de APIs y entornos |
| Azure Functions | false | Procesos serverless y colas de correo |
| Git | true | Control de versiones y flujos CI |
| Linux | false | Administración de servidores y scripting |

**Layer 03** `03 // DATOS & PERSISTENCIA` — "Modelado relacional, migraciones desde código y optimización."

| Nombre | core | Contexto |
|---|---|---|
| SQL Server | true | Bases de datos principales en Fintech y ERP |
| Entity Framework | true | ORM y migraciones code-first en .NET |
| MySQL | false | Proyectos web y gestión |
| Oracle | false | Entornos empresariales y administración |
| MongoDB | false | Almacenamiento documental |

**Layer 04** `04 // FRONTEND & SCRIPTING` — "Interfaces web modulares y automatización de tareas."

| Nombre | core | Contexto |
|---|---|---|
| Angular | false | ERP web modular SGIWeb |
| TypeScript | false | Desarrollo frontend tipado y este portfolio |
| JavaScript | false | Lógica cliente e interactividad |
| Astro | false | Arquitectura web estática/híbrida de alto rendimiento |
| Tailwind CSS | false | Sistemas de diseño modernos |
| Python | false | Scripting, automatización y TFG con redes GAN |

### Datos en inglés (`en`)

**Layer 01** `01 // BACKEND & APIS` — "Robust service design, business logic, and banking integrations."

| Nombre | core | Contexto |
|---|---|---|
| C# | true | Banking APIs and Windows services |
| .NET Core | true | Cloud migration at GS Gestión and ERP at Akra |
| Java | true | Services at GISS and report generation |
| Spring Boot | true | GISS microservices and JasperReports API |
| REST / OData | false | Dynamic queries in the OpenBanking API |
| SOAP | false | Legacy integrations and banking services |

**Layer 02** `02 // CI/CD, CLOUD & DEVOPS` — "Build automation, deployments, and cloud architecture."

| Nombre | core | Contexto |
|---|---|---|
| Azure | true | App Services, cloud architecture, and security |
| Jenkins | true | Integration and deployment pipelines at GISS |
| Nexus | true | Artifact and dependency management |
| Docker | false | Containerization of APIs and environments |
| Azure Functions | false | Serverless processes and mail queues |
| Git | true | Version control and CI workflows |
| Linux | false | Server administration and scripting |

**Layer 03** `03 // DATA & PERSISTENCE` — "Relational modeling, code-first migrations, and optimization."

| Nombre | core | Contexto |
|---|---|---|
| SQL Server | true | Primary databases in Fintech and ERP |
| Entity Framework | true | ORM and code-first migrations in .NET |
| MySQL | false | Web projects and management |
| Oracle | false | Enterprise environments and administration |
| MongoDB | false | Document storage |

**Layer 04** `04 // FRONTEND & SCRIPTING` — "Modular web interfaces and task automation."

| Nombre | core | Contexto |
|---|---|---|
| Angular | false | Modular SGIWeb web ERP |
| TypeScript | false | Typed frontend development and this portfolio |
| JavaScript | false | Client-side logic and interactivity |
| Astro | false | High-performance static/hybrid web architecture |
| Tailwind CSS | false | Modern design systems |
| Python | false | Scripting, automation, and thesis project with GANs |

El título EN de la capa 03 (`03 // DATA & PERSISTENCE`) es una traducción mía de `03 // DATOS & PERSISTENCIA`. Cuenta de verificación: 6 + 7 + 5 + 6 = 24; core: 4 + 4 + 2 + 0 = 10.

## Error Handling

- **Tipado:** `Content` obliga a que `es` y `en` tengan `layers` completas; `astro check` falla si falta algo o si queda una referencia a `skills`, `stack.levels` o `stack.groups`.
- **Datos incoherentes:** las pruebas de paridad (4 capas, 24 tecnologías, mismos nombres y `core`, contextos no vacíos) fallan antes del build si hay desviación.
- **Sin JS:** tooltips y estados funcionan sin JavaScript; sin JS `data-reveal` ya deja el contenido visible (regla `.js [data-reveal]` existente).
- **Indicador core:** `●` con `aria-hidden` más `title` y texto `sr-only` tomado de `stack.legend.core`, para no depender solo del color.
- **Identificadores:** `tipId` se deriva de índices de capa y tecnología, evitando colisiones aunque los nombres tengan espacios o símbolos (`C#`, `.NET Core`).
- **Movimiento reducido:** variantes `motion-reduce:` desactivan translaciones y transiciones.

## Testing Strategy

- **Unitarias (vitest, `vitest --run`)**: ejemplos de banner (etiqueta, 4 ítems), leyenda (texto literal ES/EN, muestras core y normal), ausencia de `zinc-`/`emerald-` en `Stack.astro`, ausencia de `.meter` y de etiquetas de nivel en `stack`, presencia de `--core` en ambos temas y `core` en Tailwind, contraste ≥ 4.5:1 calculado con luminancia relativa, clases responsive (`grid-cols-1 md:grid-cols-2 gap-6`), clases de tooltip (`group-hover`, `group-focus-within`), `id`/`data-reveal`/índice "04" conservados.
- **Propiedades**: sobre los datos de `Content` y sobre una función pura de marcado de pill (`pillClasses(core)`/`tipId(l, t)`), con `fast-check` y mínimo 100 iteraciones por propiedad. Etiqueta: **Feature: stack-architecture-bento, Property N: …**. Si `fast-check` no está en `package.json`, se añade como devDependency con versión fija.
- **Humo**: `astro check`, `astro build`, `eslint`, y búsqueda en `src/` de las etiquetas de nivel heredadas.
- La parte visual (degradados, glow, fondo de puntos) se valida manualmente en ambos temas; no se prueba con PBT.

## Correctness Properties

*A property is a characteristic or behavior that should hold true across all valid executions of a system-essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.*

### Property 1: Estructura completa de capas y tecnologías

For any idioma `lang` en {es, en}, `content[lang].stack.layers` tiene exactamente 4 capas, la suma de sus tecnologías es 24, y cada capa tiene título y subtítulo no vacíos y cada tecnología un nombre no vacío y un `core` booleano.

**Validates: Requirements 1.1, 1.2, 1.3, 2.1, 7.1, 7.2**

### Property 2: Context_Text no vacío en todos los idiomas

For any idioma y any tecnología de cualquier capa, el `context` es una cadena no vacía (tras `trim`).

**Validates: Requirements 3.1**

### Property 3: Paridad es/en

For any capa de índice `i` y any tecnología de índice `j`, `es` y `en` tienen el mismo número de capas y de tecnologías por capa, el mismo `name` y el mismo `core`.

**Validates: Requirements 7.4**

### Property 4: Clases del pill según el Core_Flag

For any tecnología, el pill renderizado usa `border-core`, `bg-core` y `text-core` y contiene el indicador `●` si y solo si `core` es verdadero; si es falso usa `border-line` y `text-muted` y no contiene el indicador; y en ningún caso aparecen `zinc` ni `emerald` en sus clases.

**Validates: Requirements 2.2, 2.3, 2.4, 2.6**

### Property 5: Accesibilidad del pill y su tooltip

For any capa y any tecnología renderizadas, el pill tiene `tabindex="0"`, su `aria-describedby` referencia un elemento existente con `role="tooltip"` cuyo texto es el `context` de esa tecnología, y los `id` de tooltip son únicos en toda la sección.

**Validates: Requirements 3.4, 3.7**

### Property 6: Idioma del contexto mostrado

For any idioma y any tecnología, la sección renderizada en ese idioma contiene el `context` de ese idioma y no contiene el `context` del otro idioma para esa misma tecnología.

**Validates: Requirements 3.8**

### Property 7: Cada tecnología aparece como pill en su capa

For any idioma, el número de pills renderizados es 24 y cada capa contiene exactamente tantos pills como tecnologías define su lista.

**Validates: Requirements 1.4**

### Property 8: Ausencia de etiquetas de nivel heredadas

For any idioma y any cadena contenida en `stack` (título, introducción, banner, capas, leyenda), ninguna es una Legacy_Level_Label usada como nivel ("Alto", "Medio", "Básico" en ES; sus equivalentes en EN) y `stack` no contiene las claves `levels` ni `groups`.

**Validates: Requirements 6.1, 6.3, 6.4, 6.6**
