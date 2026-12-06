# Requirements Document

## Introduction

Rediseño de la sección «01 · Sobre mí» del portfolio (`src/components/About.astro`) en un componente llamado AboutInspector. El componente mantiene el título de sección y los tres párrafos, y sustituye la cuadrícula de datos (`dl`) por dos elementos independientes: un visor tipo inspector de código (JSON, YAML y vista UI) y un panel de ejemplos de automatización. El visor muestra un perfil fijo; el panel de automatización no lo modifica. Todo el texto vive en `src/i18n/ui.ts` con la misma forma en `es` y `en`. No se añade ninguna librería de resaltado de sintaxis.

Contexto técnico del componente actual: rejilla `md:grid-cols-[1.4fr_1fr]`, contenedor `max-w-page`, y utilidades de tema `text-fg`, `text-muted`, `border-line`, `bg-bg` y `font-mono`.

## Glossary

- **AboutInspector**: Componente Astro de la sección «Sobre mí» que contiene los párrafos, el panel de automatización y el Visor.
- **Visor**: Bloque visual del AboutInspector con aspecto de inspector de código, compuesto por la Barra_Estado, las Pestaña_Vista, el Botón_Copiar y el área de contenido.
- **Barra_Estado**: Barra superior del Visor con un punto verde y el texto de estado.
- **Pestaña_Vista**: Pestaña del Visor que selecciona la vista (JSON, YAML o UI).
- **Vista_Activa**: Vista seleccionada en las Pestaña_Vista; su valor inicial es JSON.
- **Bloque_Código**: Elemento `pre`/`code` del Visor que contiene el texto del perfil (JSON) o de la carrera (YAML).
- **Vista_UI**: Vista del Visor con cuatro tarjetas resumen del perfil.
- **Botón_Copiar**: Botón del Visor que copia texto al portapapeles.
- **Panel_Automatización**: Bloque del AboutInspector, independiente del Visor, con un título, tres Pastilla_Caso y la descripción del caso seleccionado.
- **Pastilla_Caso**: Píldora seleccionable del Panel_Automatización que selecciona un Caso_Automatización.
- **Caso_Automatización**: Ejemplo de automatización con una etiqueta y una descripción.
- **Caso_Activo**: Caso_Automatización seleccionado; su valor inicial es el primero de la lista.
- **Diccionario_UI**: Archivo `src/i18n/ui.ts` que contiene los textos en `es` y `en`.
- **Etiqueta_Copiado**: Texto `contact.copied` del Diccionario_UI («¡Copiado!» / «Copied!»).
- **Atributo_Reveal**: Atributo `data-reveal` que activa la animación de aparición existente.
- **Viewport_Móvil**: Ancho de ventana inferior a 1024 px (por debajo del breakpoint `lg`).

## Requirements

### Requirement 1: Estructura y maquetación

**User Story:** Como visitante, quiero ver el perfil presentado junto a un inspector de código, para entender de un vistazo quién es Francisco y a qué se dedica.

#### Acceptance Criteria

1. THE AboutInspector SHALL renderizar el encabezado de sección con índice «01» y el título `about.title` del Diccionario_UI.
2. THE AboutInspector SHALL usar una rejilla con las clases `grid-cols-1 lg:grid-cols-12`.
3. THE AboutInspector SHALL colocar los párrafos y el Panel_Automatización en la columna izquierda con la clase `lg:col-span-7`, y el Visor en la columna derecha con la clase `lg:col-span-5`.
4. WHILE el ancho de ventana es igual o superior a 1024 px, THE AboutInspector SHALL mostrar las dos columnas en la misma fila.
5. WHILE la ventana es un Viewport_Móvil, THE AboutInspector SHALL disponer todos los bloques en una sola columna, en el orden párrafos, Panel_Automatización, Visor.
6. THE AboutInspector SHALL conservar el contenedor `max-w-page` y las utilidades `text-fg`, `text-muted`, `border-line`, `bg-bg` y `font-mono` para el color, el borde, el fondo y la tipografía.
7. THE AboutInspector SHALL aplicar el Atributo_Reveal a cada párrafo, al Panel_Automatización y al Visor, con el retardo escalonado `--delay` que usa el componente actual.

### Requirement 2: Párrafos con frase destacada

**User Story:** Como visitante, quiero que el primer párrafo destaque una frase clave, para captar el mensaje principal sin leer todo el texto.

#### Acceptance Criteria

1. THE Diccionario_UI SHALL definir el primer párrafo de `about.paragraphs` como una estructura con dos campos de texto, `before` y `strong`, en `es` y en `en`.
2. THE AboutInspector SHALL renderizar el campo `strong` del primer párrafo dentro de un elemento `strong`, a continuación del campo `before`.
3. THE AboutInspector SHALL renderizar el segundo y el tercer párrafo como texto plano.
4. THE Diccionario_UI SHALL definir en `en` la misma forma de datos que en `es` para `about.paragraphs`.
5. THE Diccionario_UI SHALL usar para los tres párrafos exactamente el texto del apartado «Copy de referencia» de este documento.

### Requirement 3: Visor con pestañas JSON, YAML y UI

**User Story:** Como visitante, quiero cambiar entre JSON, YAML y una vista resumen, para ver el perfil en el formato que prefiera.

#### Acceptance Criteria

1. THE Visor SHALL mostrar tres Pestaña_Vista con las etiquetas «JSON», «YAML» y «UI», en ese orden.
2. WHEN la página se carga, THE Visor SHALL establecer JSON como Vista_Activa.
3. WHEN el visitante selecciona una Pestaña_Vista, THE Visor SHALL mostrar el contenido de esa vista y ocultar el de las demás.
4. THE Visor SHALL mostrar en la vista JSON el perfil completo y fijo definido en el apartado «Copy de referencia», sin la clave `automation`.
5. THE Visor SHALL mostrar en la vista YAML la carrera profesional definida en el apartado «Copy de referencia».
6. THE Visor SHALL mostrar en la Vista_UI cuatro tarjetas con las etiquetas y valores del apartado «Copy de referencia».
7. WHEN el visitante selecciona un Caso_Automatización, THE Visor SHALL mantener su contenido sin cambios.
8. WHEN la página se recarga, THE Visor SHALL restablecer JSON como Vista_Activa, sin leer ni escribir `localStorage`, `sessionStorage` ni cookies.
9. THE Bloque_Código SHALL mostrar el texto sin librerías de resaltado de sintaxis.

### Requirement 4: Barra de estado

**User Story:** Como visitante, quiero ver una barra de estado en el visor, para reconocer de inmediato el estilo de inspector.

#### Acceptance Criteria

1. THE Visor SHALL mostrar la Barra_Estado en la parte superior, con un punto verde seguido del texto «200 OK · Castellón, ES».
2. THE Visor SHALL mostrar las Pestaña_Vista y el Botón_Copiar dentro del Visor, junto a la Barra_Estado.
3. THE Diccionario_UI SHALL definir el texto de la Barra_Estado, con el mismo valor en `es` y en `en`.
4. THE Visor SHALL marcar el punto verde como decorativo con `aria-hidden="true"`.

### Requirement 5: Panel de automatización independiente

**User Story:** Como visitante, quiero elegir un ejemplo de automatización, para ver qué he automatizado en cada área.

#### Acceptance Criteria

1. THE Panel_Automatización SHALL mostrar el título «Ejemplos reales de automatización» en `es` y «Real automation examples» en `en`.
2. THE Panel_Automatización SHALL mostrar tres Pastilla_Caso, con las etiquetas definidas en el apartado «Copy de referencia».
3. WHEN la página se carga, THE Panel_Automatización SHALL establecer la primera Pastilla_Caso como Caso_Activo.
4. WHEN el visitante selecciona una Pastilla_Caso, THE Panel_Automatización SHALL mostrar la descripción de ese Caso_Automatización y ocultar las demás.
5. WHEN el visitante selecciona una Pastilla_Caso, THE Panel_Automatización SHALL marcar esa Pastilla_Caso como seleccionada y desmarcar las demás.
6. THE Panel_Automatización SHALL funcionar sin depender del estado del Visor, y el Visor SHALL funcionar sin depender del estado del Panel_Automatización.
7. THE Diccionario_UI SHALL definir las etiquetas y descripciones de los Caso_Automatización según el apartado «Copy de referencia».

### Requirement 6: Copiar código

**User Story:** Como visitante, quiero copiar el código mostrado, para reutilizarlo fuera de la página.

#### Acceptance Criteria

1. THE Visor SHALL mostrar un Botón_Copiar con la etiqueta `about.inspector.copy` del Diccionario_UI.
2. WHILE la Vista_Activa es JSON, WHEN el visitante activa el Botón_Copiar, THE Botón_Copiar SHALL copiar al portapapeles el texto íntegro del JSON.
3. WHILE la Vista_Activa es YAML, WHEN el visitante activa el Botón_Copiar, THE Botón_Copiar SHALL copiar al portapapeles el texto íntegro del YAML.
4. WHILE la Vista_Activa es UI, WHEN el visitante activa el Botón_Copiar, THE Botón_Copiar SHALL copiar al portapapeles el texto íntegro del JSON.
5. WHEN el Botón_Copiar copia el texto con éxito, THE Visor SHALL mostrar la Etiqueta_Copiado durante 2000 ms y después restaurar la etiqueta original.
6. THE AboutInspector SHALL obtener la Etiqueta_Copiado de `contact.copied` del Diccionario_UI, sin definir un texto nuevo para ese mensaje.
7. WHEN el Botón_Copiar muestra la Etiqueta_Copiado, THE Visor SHALL anunciar el cambio a tecnologías de apoyo mediante una región `aria-live="polite"`.
8. IF el navegador rechaza la escritura en el portapapeles, THEN THE Visor SHALL conservar la etiqueta original del Botón_Copiar y no mostrar la Etiqueta_Copiado.

### Requirement 7: Contenido bilingüe

**User Story:** Como visitante bilingüe, quiero que el inspector aparezca en mi idioma, para leer claves y valores sin mezcla de idiomas.

#### Acceptance Criteria

1. THE Diccionario_UI SHALL contener todo el texto visible y accesible del AboutInspector (párrafos, etiquetas de pestañas, pastillas, botón, tarjetas, claves, valores y nombres ARIA), sin literales en `About.astro`.
2. THE Diccionario_UI SHALL definir en `en` la misma forma de datos que en `es` para la clave `about`, de modo que `const en: Content` compile sin errores de tipo.
3. WHEN la página se muestra en español, THE Visor SHALL mostrar las claves y los valores del apartado «Copy de referencia (ES)».
4. WHEN la página se muestra en inglés, THE Visor SHALL mostrar las claves y los valores del apartado «Copy de referencia (EN)».
5. THE Diccionario_UI SHALL generar el texto del JSON a partir de una única estructura de datos por idioma, y el texto de las tarjetas de la Vista_UI a partir de campos propios de `about.inspector`.
6. THE AboutInspector SHALL elegir el idioma con `getLangFromUrl` y `useContent` de `@i18n/utils`.

### Requirement 8: Accesibilidad

**User Story:** Como usuario de tecnologías de apoyo, quiero que las pestañas y el botón sean accesibles, para usar el inspector con teclado y lector de pantalla.

#### Acceptance Criteria

1. THE Visor SHALL exponer las Pestaña_Vista dentro de un contenedor con `role="tablist"` y un `aria-label` del Diccionario_UI.
2. THE Panel_Automatización SHALL exponer las Pastilla_Caso dentro de un contenedor con `role="tablist"` y un `aria-label` del Diccionario_UI.
3. THE AboutInspector SHALL asignar `role="tab"` a cada Pestaña_Vista y a cada Pastilla_Caso, con `aria-selected="true"` en la seleccionada y `aria-selected="false"` en las demás.
4. THE AboutInspector SHALL asignar `role="tabpanel"` a cada contenedor de contenido (vistas del Visor y descripciones de casos), con `aria-labelledby` que referencie su pestaña.
5. THE AboutInspector SHALL asignar `tabindex="0"` a la pestaña seleccionada y `tabindex="-1"` a las demás dentro de cada tablist.
6. WHEN el foco está en una pestaña y el visitante pulsa ArrowRight o ArrowLeft, THE AboutInspector SHALL mover el foco y la selección a la pestaña siguiente o anterior del mismo tablist, de forma circular.
7. WHEN el foco está en una pestaña y el visitante pulsa Home o End, THE AboutInspector SHALL mover el foco y la selección a la primera o a la última pestaña del mismo tablist.
8. THE AboutInspector SHALL mostrar un indicador de foco visible en cada pestaña y en el Botón_Copiar.
9. THE Bloque_Código SHALL ser accesible con teclado mediante `tabindex="0"` para permitir el desplazamiento horizontal.
10. WHILE `prefers-reduced-motion: reduce` está activo, THE AboutInspector SHALL cambiar de pestaña sin transiciones animadas.

### Requirement 9: Diseño responsive

**User Story:** Como visitante en móvil, quiero leer el código sin romper la maquetación, para consultar el inspector en pantallas estrechas.

#### Acceptance Criteria

1. THE Bloque_Código SHALL usar `overflow-x-auto` y `whitespace-pre` para desplazar horizontalmente las líneas largas.
2. WHILE la ventana es un Viewport_Móvil, THE Visor SHALL ocupar el ancho del contenedor sin generar desplazamiento horizontal en la página.
3. WHILE la ventana es un Viewport_Móvil, THE contenedor de Pastilla_Caso SHALL permitir que las pastillas pasen a la línea siguiente.
4. THE Bloque_Código SHALL usar `font-mono` y un tamaño de fuente mínimo de 12 px.
5. THE Visor SHALL mantener un contraste de color de texto de al menos 4.5:1 sobre su fondo en el tema claro y en el oscuro, usando las utilidades de tema existentes.

### Requirement 10: Ligereza e integración

**User Story:** Como mantenedor, quiero que la implementación sea ligera y encaje en el proyecto, para no añadir dependencias ni romper el resto de la web.

#### Acceptance Criteria

1. THE AboutInspector SHALL funcionar sin añadir dependencias de producción a `package.json`.
2. THE AboutInspector SHALL colorear claves, cadenas, números y comentarios con clases de Tailwind CSS y elementos `span`, sin librerías de resaltado.
3. THE AboutInspector SHALL permanecer en `src/components/About.astro`, de modo que `src/pages/index.astro` y `src/pages/en/index.astro` no requieran cambios.
4. THE AboutInspector SHALL mantener `id="about"` en la sección, para que el enlace de navegación `nav.about` siga funcionando.
5. IF el JavaScript del navegador no está disponible, THEN THE AboutInspector SHALL mostrar el Bloque_Código con JSON y la descripción del primer Caso_Automatización.
6. WHEN se ejecuta `astro check` y `npm run build`, THE proyecto SHALL completar ambos comandos sin errores.

## Copy de referencia

Este apartado reproduce el copy de la solicitud original y prevalece sobre el texto actual de `src/i18n/ui.ts`. Estructura de datos por idioma: `about.paragraphs` (tres elementos, el primero con `before` y `strong`), `about.automation` (`title`, `ariaCases`, `cases`) y `about.inspector` (`ariaViews`, `copy`, `status`, `views`, `profile`, `yaml`, `cards`).

### Párrafos

**ES**

- P1: `before` = «Soy ingeniero informático por la Universidad de Alicante. Disfruto diseñando servicios backend robustos y automatizando el camino hasta producción: ». `strong` = «si una tarea se repite dos veces, acabo escribiendo un script o un pipeline para que ocurra sola.»
- P2: «Empecé dando soporte IT en planta industrial, pasé por el desarrollo full stack con Angular y .NET, migré APIs bancarias críticas a Azure y, desde junio de 2026, trabajo como analista de software en la Gerencia Informática de la Seguridad Social (Castellón) tras aprobar la oposición.»
- P3: «Me muevo cómodo entre arquitecturas limpias, integración continua y entornos donde la fiabilidad importa, cuidando tanto el código como el proceso que lo lleva a producción.»

**EN**

- P1: `before` = «I'm a Computer Engineer from the University of Alicante. I enjoy designing robust backend services and automating the path to production: ». `strong` = «if a task repeats twice, I end up writing a script or a pipeline so it runs on its own.»
- P2: «I started in IT support at a manufacturing plant, moved into full-stack development with Angular and .NET, migrated critical banking APIs to Azure, and since June 2026 I've been working as a Software Analyst at the Social Security IT Management (GISS) in Castellón after passing the civil service exam.»
- P3: «I thrive around clean architectures, continuous integration, and high-reliability environments—caring as much about the code as the delivery process behind it.»

### Panel de automatización

Título: «Ejemplos reales de automatización» (ES) / «Real automation examples» (EN).

| Caso | Etiqueta ES | Descripción ES | Etiqueta EN | Descripción EN |
| --- | --- | --- | --- | --- |
| `billing` | Facturación & Administración | Generación y firma automática de facturas electrónicas (FACe) y registros VeriFactu. | Billing & Administration | Automatic generation and signing of electronic invoices (FACe) and VeriFactu records. |
| `cloud` | Operaciones Cloud | Cola de envío de correos y sincronización de divisas mediante Azure Functions. | Cloud Operations | Email sending queue and currency synchronization using Azure Functions. |
| `cicd` | CI/CD & Entregas | Pipelines de integración y despliegue continuo con Jenkins, Nexus y Azure Pipelines. | CI/CD & Delivery | Continuous integration and deployment pipelines with Jenkins, Nexus and Azure Pipelines. |

Las etiquetas y descripciones en inglés son una traducción de las españolas de la solicitud.

### Etiquetas de interfaz

| Clave | ES | EN |
| --- | --- | --- |
| `ariaViews` | Vista del perfil | Profile view |
| `ariaCases` | Ejemplos de automatización | Automation examples |
| `copy` | Copiar código | Copy code |
| `status` | 200 OK · Castellón, ES | 200 OK · Castellón, ES |
| `views.json` / `views.yaml` / `views.ui` | JSON / YAML / UI | JSON / YAML / UI |

### Vista JSON (fija, sin clave `automation`)

El texto JSON se genera con arrays de cadenas en una sola línea y objetos anidados expandidos.

| Clave ES | Valor ES | Clave EN | Valor EN |
| --- | --- | --- | --- |
| `nombre` | Francisco Ferrández | `name` | Francisco Ferrández |
| `rol_actual` | Analista de software @ GISS | `current_role` | Software Analyst @ GISS |
| `especialidad` | ["Backend", "CI/CD", "Cloud"] | `specialty` | ["Backend", "CI/CD", "Cloud"] |
| `experiencia_anios` | 4 | `years_experience` | 4 |
| `formacion` | Ing. Informática · UA (2019–2023) | `education` | Computer Eng. · UA (2019–2023) |
| `ubicacion` | Castellón, ES | `location` | Castellón, ES |
| `idiomas` | {"es": "Nativo", "va": "C1", "en": "B1"} | `languages` | {"es": "Native", "va": "C1", "en": "B1"} |
| `filosofia` | Automate everything | `philosophy` | Automate everything |

Salida ES:

```json
{
  "nombre": "Francisco Ferrández",
  "rol_actual": "Analista de software @ GISS",
  "especialidad": ["Backend", "CI/CD", "Cloud"],
  "experiencia_anios": 4,
  "formacion": "Ing. Informática · UA (2019–2023)",
  "ubicacion": "Castellón, ES",
  "idiomas": {
    "es": "Nativo",
    "va": "C1",
    "en": "B1"
  },
  "filosofia": "Automate everything"
}
```

Salida EN:

```json
{
  "name": "Francisco Ferrández",
  "current_role": "Software Analyst @ GISS",
  "specialty": ["Backend", "CI/CD", "Cloud"],
  "years_experience": 4,
  "education": "Computer Eng. · UA (2019–2023)",
  "location": "Castellón, ES",
  "languages": {
    "es": "Native",
    "va": "C1",
    "en": "B1"
  },
  "philosophy": "Automate everything"
}
```

### Vista YAML (igual en ES y EN)

```yaml
pipeline: career-evolution
status: running # GISS · Castellón
stages:
  2022_it_support:
    company: Smurfit Kappa
    focus: [Windows, ActiveDirectory, Scripting]
  2023_fullstack:
    company: Akra Informática
    focus: [Angular, .NET, SpringBoot, Docker]
  2025_cloud_backend:
    company: GS Gestión Fintech
    focus: [.NET Core, Azure, OpenBanking]
  2026_current:
    company: GISS (Oposición)
    focus: [Java, SpringBoot, Jenkins, Nexus]
```

### Vista UI

| Tarjeta | Etiqueta ES | Valor ES | Etiqueta EN | Valor EN |
| --- | --- | --- | --- | --- |
| 1 | Experiencia | 4+ años | Experience | 4+ years |
| 2 | Formación | Ing. Informática · UA | Education | Computer Eng. · UA |
| 3 | Idiomas | ES · VA (C1) · EN (B1) | Languages | ES · VA (C1) · EN (B1) |
| 4 | Ubicación | Castellón | Location | Castellón |
