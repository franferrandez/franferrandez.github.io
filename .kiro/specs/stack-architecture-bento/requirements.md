# Requirements Document

## Introduction

La sección Stack del portfolio (`src/components/Stack.astro`) muestra hoy las tecnologías agrupadas por categoría con un medidor de nivel (Básico / Medio / Alto). Esta funcionalidad la sustituye por un diseño "bento" de arquitectura en 4 capas con 24 tecnologías. Cada tecnología indica si es parte del núcleo (core) y ofrece un texto de contexto en un tooltip. La sección incluye un banner ACTIVE_ENV con las tecnologías actuales y una leyenda inferior. Los datos antiguos (`skills`, `stack.levels`, `stack.groups`) se eliminan y la nueva estructura de capas vive en `src/i18n/ui.ts` por idioma (es/en). Los estilos usan los tokens del proyecto (`--line`, `--accent`, `text-muted`) y un token nuevo para el azul del core.

## Glossary

- **Stack_Section**: Componente `src/components/Stack.astro` que renderiza la sección Stack.
- **Content_Store**: Módulo `src/i18n/ui.ts` que contiene los textos por idioma (`es`, `en`) y los datos de la sección.
- **Layer**: Una de las 4 agrupaciones de tecnologías de la arquitectura, con título propio.
- **Technology**: Elemento mostrado como pill dentro de una Layer. Hay 24 en total.
- **Pill**: Representación visual de una Technology (borde, texto y fondo).
- **Core_Flag**: Atributo booleano de una Technology que indica que pertenece al núcleo.
- **Core_Pill**: Pill de una Technology con Core_Flag verdadero.
- **Context_Text**: Texto descriptivo breve por Technology, por idioma.
- **Tooltip**: Panel que muestra el Context_Text de una Technology.
- **ACTIVE_ENV_Banner**: Banner que muestra la etiqueta `stack.now.label` y los elementos de `stack.now.items` (Java, Spring Boot, Jenkins, Nexus).
- **Legend**: Leyenda en la parte inferior de la sección que explica los elementos visuales (al menos Core_Pill y Pill normal).
- **Project_Tokens**: Tokens de diseño existentes: `border-line`, `text-accent`, `text-muted`, `--line`, `--accent`.
- **Core_Token**: Token de color azul para el core, definido como variable CSS en `src/layouts/Layout.astro` con valores para tema claro y oscuro y expuesto en `tailwind.config.mjs`.
- **Touch_Device**: Dispositivo cuyo puntero principal es táctil, o ventana por debajo del breakpoint `md` de Tailwind.
- **Desktop**: Dispositivo con puntero fino y ventana igual o superior al breakpoint `md`.
- **Legacy_Level_Labels**: Los textos "Alto", "Medio" y "Básico" y sus equivalentes en inglés usados como niveles de dominio.

## Requirements

### Requirement 1: Capas bento

**User Story:** Como visitante, quiero ver el stack organizado en 4 capas de arquitectura, para entender cómo encajan las tecnologías del autor.

#### Acceptance Criteria

1. THE Stack_Section SHALL renderizar exactamente 4 Layers en un diseño bento.
2. THE Stack_Section SHALL renderizar exactamente 24 Technologies repartidas entre las 4 Layers.
3. THE Stack_Section SHALL mostrar el título y el subtítulo de cada Layer en el idioma de la página.
4. THE Stack_Section SHALL mostrar cada Technology como un Pill dentro de su Layer.
5. WHILE el ancho de la ventana es inferior al breakpoint `sm`, THE Stack_Section SHALL apilar las Layers en una sola columna.
6. WHILE el ancho de la ventana es igual o superior al breakpoint `md`, THE Stack_Section SHALL disponer las Layers en una cuadrícula bento de al menos 2 columnas.

### Requirement 2: Tecnologías core

**User Story:** Como visitante, quiero distinguir las tecnologías del núcleo, para saber en cuáles se centra el autor.

#### Acceptance Criteria

1. THE Content_Store SHALL definir un Core_Flag para cada una de las 24 Technologies.
2. WHEN una Technology tiene Core_Flag verdadero, THE Stack_Section SHALL renderizar su Pill como Core_Pill con color azul tomado del Core_Token.
3. WHEN una Technology tiene Core_Flag falso, THE Stack_Section SHALL renderizar su Pill con los Project_Tokens `border-line` y `text-muted`.
4. THE Stack_Section SHALL aplicar a los bordes, degradados y brillo (glow) de las Layers y Pills los Project_Tokens o el Core_Token, sin colores zinc ni emerald literales.
5. THE Core_Token SHALL definir un valor para el tema claro y otro para el tema oscuro con un contraste mínimo de 4.5:1 del texto del Core_Pill sobre su fondo.
6. THE Stack_Section SHALL comunicar el estado core también mediante un indicador no basado solo en el color.

### Requirement 3: Tooltips de contexto

**User Story:** Como visitante, quiero leer un texto de contexto de cada tecnología, para saber cómo la usa el autor.

#### Acceptance Criteria

1. THE Content_Store SHALL definir un Context_Text no vacío para cada una de las 24 Technologies en español y en inglés.
2. WHILE un Pill de Desktop recibe el puntero (hover), THE Stack_Section SHALL mostrar el Tooltip flotante con el Context_Text mediante CSS (`group-hover`) sin JavaScript.
3. WHILE un Pill de Desktop tiene el foco de teclado, THE Stack_Section SHALL mostrar el Tooltip flotante con el Context_Text mediante CSS (`group-focus-within` o `focus`) sin JavaScript.
4. THE Stack_Section SHALL asignar `tabindex="0"` a cada Pill para permitir el foco de teclado.
5. WHILE un Pill tiene el foco en un Touch_Device, THE Stack_Section SHALL mostrar el Context_Text en línea, debajo del Pill, desplazando el contenido siguiente.
6. WHEN el Tooltip es visible, THE Stack_Section SHALL mantenerlo dentro del área visible de la Layer sin recortarlo por el contenedor.
7. THE Stack_Section SHALL asociar cada Pill con su Context_Text mediante `aria-describedby` para que los lectores de pantalla lo anuncien.
8. WHEN el usuario cambia el idioma de la página, THE Stack_Section SHALL mostrar el Context_Text en el idioma activo.

### Requirement 4: Banner ACTIVE_ENV

**User Story:** Como visitante, quiero ver el entorno actual del autor, para saber con qué trabaja ahora.

#### Acceptance Criteria

1. THE Stack_Section SHALL mostrar el ACTIVE_ENV_Banner antes de las Layers.
2. THE ACTIVE_ENV_Banner SHALL mostrar los elementos de `stack.now.items`: Java, Spring Boot, Jenkins y Nexus.
3. THE ACTIVE_ENV_Banner SHALL mostrar el texto `ACTIVE_ENV` como identificador visible.
4. THE ACTIVE_ENV_Banner SHALL mostrar cada elemento como pill con los Project_Tokens.
5. THE Content_Store SHALL definir `stack.now.label` como `ACTIVE_ENV · Actualmente en producción @ GISS (Castellón)` en español y `ACTIVE_ENV · Currently in production @ GISS (Castellón)` en inglés, y `stack.now.items` como `["Java", "Spring Boot", "Jenkins", "Nexus"]` en ambos idiomas.

### Requirement 5: Leyenda inferior

**User Story:** Como visitante, quiero una leyenda inferior, para interpretar los elementos visuales de la sección.

#### Acceptance Criteria

1. THE Stack_Section SHALL mostrar la Legend debajo de las Layers.
2. THE Legend SHALL incluir una entrada para Core_Pill y una para Pill normal, cada una con una muestra visual idéntica a la usada en las Layers.
3. THE Legend SHALL incluir la indicación de que el contexto de uso se obtiene al pasar el cursor sobre una tecnología (texto literal de `stack.legend.hint`); el comportamiento por foco y toque queda cubierto por el Requirement 3.
4. THE Content_Store SHALL definir los textos de la Legend en español y en inglés.

### Requirement 6: Eliminación de niveles

**User Story:** Como mantenedor, quiero eliminar los niveles de dominio y los datos antiguos, para que el stack deje de mostrar medidas de nivel.

#### Acceptance Criteria

1. THE Content_Store SHALL eliminar la exportación `skills` y las claves `stack.levels` y `stack.groups` del tipo `Content` y de los objetos `es` y `en`.
2. THE Stack_Section SHALL eliminar el medidor `.meter` y sus estilos.
3. THE Stack_Section SHALL no mostrar ninguna de las Legacy_Level_Labels.
4. WHEN se busca en `src/` el texto de las Legacy_Level_Labels como niveles del stack, THE búsqueda SHALL devolver cero coincidencias.
5. WHEN se ejecuta el type-check (`astro check`) y la compilación (`astro build`), THE proyecto SHALL finalizar sin errores por referencias a `skills`, `stack.levels` o `stack.groups`.
6. THE Content_Store SHALL actualizar el texto de `stack.intro` en ambos idiomas para que no mencione niveles.

### Requirement 7: Estructura de datos i18n

**User Story:** Como mantenedor, quiero la nueva estructura tipada y por idioma, para añadir o editar tecnologías en un único lugar.

#### Acceptance Criteria

1. THE Content_Store SHALL definir en `stack` de cada idioma (`es`, `en`) una lista `layers` de 4 elementos con título, subtítulo y lista de Technologies.
2. THE Content_Store SHALL definir cada Technology con nombre, Core_Flag y Context_Text.
3. THE Content_Store SHALL tipar la estructura en `Content` de modo que el compilador de TypeScript rechace un idioma sin la estructura completa.
4. THE Content_Store SHALL mantener en `es` y `en` el mismo número de Layers, el mismo número de Technologies por Layer, los mismos nombres de Technology y los mismos Core_Flag.
5. WHEN se ejecuta `vitest --run`, THE suite de pruebas SHALL verificar el recuento de 4 Layers y 24 Technologies, la paridad es/en, la presencia de Context_Text no vacío y la ausencia de Legacy_Level_Labels en `stack`.
6. WHEN existan pruebas o usos dependientes de `skills`, `stack.levels` o `stack.groups`, THE proyecto SHALL actualizarlos a la nueva estructura.

### Requirement 8: Accesibilidad y tema

**User Story:** Como visitante con distintas preferencias, quiero que la sección sea accesible y consistente con el tema, para usarla en cualquier contexto.

#### Acceptance Criteria

1. WHEN el usuario alterna entre tema claro y oscuro, THE Stack_Section SHALL actualizar todos sus colores mediante los tokens sin recargar la página.
2. WHILE el usuario tiene activada la preferencia `prefers-reduced-motion: reduce`, THE Stack_Section SHALL mostrar el Tooltip sin transiciones de movimiento.
3. THE Stack_Section SHALL mostrar un anillo de foco visible en cada Pill con foco de teclado.
4. THE Stack_Section SHALL conservar el identificador de sección `ids.stack`, el encabezado `SectionHeading` con índice "04" y el atributo `data-reveal` en los bloques animados.
5. WHEN se ejecuta `eslint` sobre el proyecto, THE Stack_Section SHALL pasar sin errores nuevos.
