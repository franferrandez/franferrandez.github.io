export const defaultLang = "es";

export const languages = [
  { code: "es", label: "Español", short: "ES" },
  { code: "en", label: "English", short: "EN" },
] as const;

export type Lang = (typeof languages)[number]["code"];

// Las claves del perfil cambian por idioma, así que se tipan con firma de índice.
type Profile = {
  [key: string]: string | number | string[] | Record<string, string>;
};

export interface Technology {
  name: string;
  core: boolean;
  context: string;
}

export interface StackLayer {
  title: string;
  subtitle: string;
  techs: Technology[];
}

type AboutParagraphs = [{ before: string; strong: string }, string, string];

// Idéntico en es y en
const YAML_CAREER = `pipeline: career-evolution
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
    focus: [Java, SpringBoot, Jenkins, Nexus]`;

const es = {
  meta: {
    title: "Francisco Ferrández · Ingeniero informático",
    description:
      "Francisco Ferrández, ingeniero informático en Castellón. Desarrollo backend con Java, Spring Boot y .NET.",
  },
  seo: {
    jobTitle: "Analista de software",
    ogAlt: "Francisco Ferrández · Backend & CI/CD",
  },
  notFound: {
    title: "Página no encontrada · Francisco Ferrández",
    description: "Esta página no existe.",
    heading: "Esta página no existe",
    text: "Puede que el enlace esté mal escrito o que la página se haya movido.",
    cta: "Volver al inicio",
  },
  nav: {
    about: "Sobre mí",
    experience: "Experiencia",
    projects: "Proyectos",
    stack: "Stack",
    contact: "Contacto",
    label: "Navegación principal",
    menu: "Abrir menú",
    theme: "Cambiar tema",
    language: "Cambiar idioma",
  },
  // Ids de sección (anclas de la URL) en el idioma de la página
  ids: {
    about: "sobre-mi",
    experience: "experiencia",
    projects: "proyectos",
    stack: "stack",
    contact: "contacto",
  },
  hero: {
    badge: "Analista de software @ GISS · Castellón",
    role: "Backend & CI/CD",
    tagline:
      "Ingeniero informático. Diseño servicios robustos con Java y .NET, siguiendo buenas prácticas.",
    ctaPrimary: "Ver proyectos",
    ctaSecondary: "Hablemos",
    social: {
      github: "GitHub",
      linkedin: "LinkedIn",
    },
    pipeline: {
      label: "Ejemplo de pipeline de integración y despliegue continuo",
      title: "pipeline · production-deploy",
      badge: "v2026.06 · passing",
      steps: [
        { name: "01 · git push", detail: "feat: spring-boot service", status: "" },
        { name: "02 · build & test", detail: "Jenkins · mvn verify", status: "✓ 100%" },
        { name: "03 · production", detail: "GISS · Seguridad Social", status: "200 OK · active" },
      ],
    },
  },
  about: {
    title: "Sobre mí",
    paragraphs: [
      {
        before:
          "Soy ingeniero informático por la Universidad de Alicante. Disfruto diseñando servicios backend robustos y sigo las buenas prácticas y principios del software: ",
        strong: "código limpio, SOLID y pruebas.",
      },
      "Empecé dando soporte IT en planta industrial, pasé por el desarrollo full stack con Angular y .NET, migré APIs bancarias críticas a Azure y, desde junio de 2026, trabajo como analista de software en la Gerencia Informática de la Seguridad Social (Castellón) tras aprobar la oposición.",
      "Me muevo cómodo entre arquitecturas limpias, integración continua y entornos donde la fiabilidad importa, cuidando tanto el código como el proceso que lo lleva a producción.",
    ] as AboutParagraphs,
    inspector: {
      ariaViews: "Vista del perfil",
      status: "200 OK · Castellón, ES",
      views: { json: "JSON", yaml: "YAML", ui: "UI" },
      profile: {
        nombre: "Francisco Ferrández",
        rol_actual: "Analista de software @ GISS",
        especialidad: ["Backend", "CI/CD", "Cloud"],
        experiencia_anios: 4,
        formacion: "Ing. Informática · UA (2019–2023)",
        ubicacion: "Castellón, ES",
        idiomas: { es: "Nativo", va: "C1", en: "B1" },
        filosofia: "Buenas prácticas",
      } as Profile,
      yaml: YAML_CAREER,
      cards: [
        { label: "Experiencia", value: "4+ años" },
        { label: "Formación", value: "Ing. Informática · UA" },
        { label: "Idiomas", value: "ES · VA (C1) · EN (B1)" },
        { label: "Ubicación", value: "Castellón" },
      ],
    },
  },
  experience: {
    title: "Experiencia",
    achievements: "Logros técnicos",
    items: [
      {
        tag: "HEAD -> main",
        company: "Gerencia Informática de la Seguridad Social (GISS)",
        role: "Analista de software",
        place: "Castellón",
        mode: "Presencial",
        period: "jun 2026 — actualidad",
        description:
          "Desarrollo servicios backend con Java y Spring Boot en un entorno de integración continua con Jenkins y Nexus.",
        achievements: [
          "Desarrollo de servicios backend en Java y Spring Boot para la Unidad Provincial de Informática.",
          "Trabajo en un entorno CI/CD basado en Jenkins, con Nexus como repositorio de artefactos.",
        ],
        stack: ["Java", "Spring Boot", "Jenkins", "Nexus"],
      },
      {
        tag: "v3.0",
        company: "GS Gestión Fintech Apps",
        role: "Desarrollador backend",
        place: "España",
        mode: "Remoto",
        period: "ene 2025 — feb 2026",
        description:
          "Lideré la migración a Azure de 5 servicios bancarios .NET Core, en producción desde diciembre de 2025.",
        achievements: [
          "Migración de 5 servicios bancarios .NET Core a Azure (open banking, panel de administración, envío de ficheros…).",
          "APIs con consultas OData y migraciones de base de datos con Entity Framework.",
          "Procesos en segundo plano con Azure Functions.",
        ],
        projectsLink: "Ver 5 proyectos →",
        projectsFilter: "gs",
        stack: [".NET Core", "Entity Framework", "Azure", "OData", "Azure Functions"],
      },
      {
        tag: "v2.0",
        company: "Akra Informática Coop. V.",
        role: "Desarrollador de software",
        place: "Alicante",
        mode: "Híbrido",
        period: "ene 2023 — dic 2024",
        description:
          "Desarrollo full stack de un ERP web con Angular y .NET, reportes con Spring Boot y cumplimiento normativo.",
        achievements: [
          "ERP web full stack con Angular y .NET.",
          "API de informes con Spring Boot.",
          "Facturación electrónica conforme a FACe y VeriFactu.",
          "Participación desde el análisis hasta la atención al cliente.",
        ],
        projectsLink: "Ver 6 proyectos →",
        projectsFilter: "akra",
        stack: ["Angular", ".NET", "Spring Boot", "Docker", "SQL Server"],
      },
      {
        tag: "v1.0",
        company: "Smurfit Kappa",
        role: "Técnico de TI · Prácticas",
        place: "San Vicente del Raspeig",
        mode: "Presencial",
        period: "jun 2022 — dic 2022",
        description:
          "Soporte técnico en una planta industrial con más de 150 puestos de trabajo.",
        achievements: [
          "Soporte técnico a más de 150 puestos en entorno industrial.",
          "Administración de usuarios y equipos en Active Directory.",
          "Aplicación a medida para el registro de lectura de códigos de barras.",
        ],
        stack: ["Windows", "Active Directory", "LAN/WAN"],
      },
    ],
  },
  projects: {
    title: "Proyectos",
    intro: "Lo que he construido, por empresa.",
    source: "Ver código",
    all: "Todos",
    filterLabel: "Filtrar proyectos",
    featured: "Destacado",
    problem: "Reto",
    solution: "Solución",
    groups: [
      {
        id: "gs",
        tab: "GS Gestión",
        company: "GS Gestión Fintech Apps",
        period: "2025 — 2026",
        note: "APIs .NET migradas a Azure y en producción desde diciembre de 2025.",
        items: [
          {
            title: "OpenBanking API",
            featured: true,
            problem: "La API de open banking seguía en la infraestructura antigua y había que llevarla a la nube.",
            solution: "La migré a .NET en Azure, con consultas OData y migraciones de base de datos desde el código.",
            stack: [".NET Core", "Entity Framework", "OData", "Azure"],
          },
          {
            title: "PanelAdmin API",
            problem: "El panel de administración de clientes necesitaba un backend en Azure con permisos más finos.",
            solution: "Migré la API y la protegí con autorización por scopes. Se alimenta de OpenBanking API.",
            stack: [".NET Core", "OData", "Azure"],
          },
          {
            title: "BankFileSender API",
            problem: "Había que enviar ficheros a los bancos y avisar por correo de cada envío.",
            solution: "Una API en Azure que envía los ficheros y delega los avisos en una librería de correo compartida.",
            stack: [".NET Core", "Azure"],
          },
          {
            title: "Azure Functions",
            problem: "Tareas pequeñas y recurrentes que no justificaban una API propia.",
            solution: "Funciones independientes: un bróker que envía correos desde una cola, la sincronización de divisas y el traspaso de datos.",
            stack: ["Azure Functions", "Azure Pipelines", ".NET"],
          },
          {
            title: "Servicios bancarios",
            problem: "El intercambio de ficheros con los bancos (EDITRAN) y un gestor de automatizaciones web seguían en la plataforma antigua.",
            solution: "Migré los dos servicios. EDITRAN está en producción desde diciembre de 2025.",
            stack: [".NET", "EDITRAN"],
          },
        ],
      },
      {
        id: "akra",
        tab: "Akra Informática",
        company: "Akra Informática",
        period: "2023 — 2024",
        note: "Software de gestión y facturación para pymes.",
        items: [
          {
            title: "SGIWeb",
            featured: true,
            problem: "Cada pantalla del ERP repetía la misma lógica para editar datos, ya fuera en formularios o en modales.",
            solution: "Diseñé una base de componentes reutilizables: la misma pieza sirve para editar en línea o en un modal.",
            stack: ["Angular", ".NET", "Docker"],
          },
          {
            title: "API de informes",
            problem: "El ERP necesitaba sacar informes en distintos formatos.",
            solution: "Una API con Spring Boot y JasperReports que genera informes en PDF, Excel o lo que haga falta.",
            stack: ["Spring Boot", "JasperReports", "Docker"],
          },
          {
            title: "AkraFACe",
            problem: "Quien factura a la Administración tiene que enviar facturas electrónicas firmadas a través de FACe.",
            solution: "Una aplicación que toma los datos del programa de facturación, genera la factura FACe y la firma con certificado digital.",
            stack: ["WinForms", ".NET"],
          },
          {
            title: "AkraVeriFactu",
            featured: true,
            problem: "VeriFactu obliga al software de facturación a generar registros y enviarlos a la Agencia Tributaria.",
            solution: "Una plataforma que gestiona esos registros y los presenta, para que los clientes cumplan sin complicaciones.",
            stack: [".NET"],
          },
          {
            title: "MailManager",
            problem: "Responder a mano correos repetitivos consumía mucho tiempo.",
            solution: "Un servicio de Windows que lee el correo de Outlook, responde con plantillas y registra cada respuesta.",
            stack: [".NET", "Entra ID"],
          },
          {
            title: "Módulos a medida",
            problem: "Aplicaciones ya en producción necesitaban una agenda y un stock fiable entre puntos de venta.",
            solution: "Un calendario que coloca los eventos como Google Calendar y una sincronización de TPV con el servidor central para recalcular el stock.",
            stack: ["Visual Basic", "C#"],
          },
        ],
      },
      {
        id: "personal",
        tab: "Personales",
        company: "Personal",
        period: "",
        note: "Proyectos propios y de la universidad.",
        items: [
          {
            title: "Este portfolio",
            problem: "Quería una web propia para enseñar mi trabajo y aprender SEO con un caso real.",
            solution: "Esta web: hecha con Astro, bilingüe, con modo claro y oscuro y publicada automáticamente en GitHub Pages.",
            stack: ["Astro", "Tailwind CSS", "TypeScript"],
            href: "https://github.com/franferrandez/franferrandez.github.io",
          },
          {
            title: "GAN · TFG",
            problem: "Mi Trabajo de Fin de Grado consistía en entender y entrenar redes generativas antagónicas (GAN).",
            solution: "Scripts y notebooks en Python con los experimentos que hice en la Universidad de Alicante.",
            stack: ["Python", "Jupyter"],
            href: "https://github.com/franferrandez/GAN-TFG",
          },
        ],
      },
    ],
  },
  stack: {
    title: "Stack",
    intro: "Tecnologías que uso, organizadas por capas de arquitectura.",
    now: {
      label: "ACTIVE_ENV · Actualmente en producción @ GISS (Castellón)",
      items: ["Java", "Spring Boot", "Jenkins", "Nexus"],
    },
    layers: [
      {
        title: "01 // BACKEND & APIS",
        subtitle: "Diseño de servicios robustos, lógica de negocio e integraciones bancarias.",
        techs: [
          { name: "C#", core: true, context: "APIs bancarias y servicios Windows" },
          { name: ".NET Core", core: true, context: "Migración cloud en GS Gestión y ERP en Akra" },
          { name: "Java", core: true, context: "Servicios en GISS y generación de informes" },
          { name: "Spring Boot", core: true, context: "Microservicios GISS y API JasperReports" },
          { name: "REST / OData", core: false, context: "Consultas dinámicas en OpenBanking API" },
          { name: "SOAP", core: false, context: "Integraciones legacy y servicios bancarios" },
        ],
      },
      {
        title: "02 // CI/CD, CLOUD & DEVOPS",
        subtitle: "Automatización de builds, despliegues y arquitectura en la nube.",
        techs: [
          { name: "Azure", core: true, context: "App Services, arquitectura cloud y seguridad" },
          { name: "Jenkins", core: true, context: "Pipelines de integración y despliegue en GISS" },
          { name: "Nexus", core: true, context: "Gestión de artefactos y dependencias" },
          { name: "Docker", core: false, context: "Contenerización de APIs y entornos" },
          { name: "Azure Functions", core: false, context: "Procesos serverless y colas de correo" },
          { name: "Git", core: true, context: "Control de versiones y flujos CI" },
          { name: "Linux", core: false, context: "Administración de servidores y scripting" },
        ],
      },
      {
        title: "03 // DATOS & PERSISTENCIA",
        subtitle: "Modelado relacional, migraciones desde código y optimización.",
        techs: [
          { name: "SQL Server", core: true, context: "Bases de datos principales en Fintech y ERP" },
          { name: "Entity Framework", core: true, context: "ORM y migraciones code-first en .NET" },
          { name: "MySQL", core: false, context: "Proyectos web y gestión" },
          { name: "Oracle", core: false, context: "Entornos empresariales y administración" },
          { name: "MongoDB", core: false, context: "Almacenamiento documental" },
        ],
      },
      {
        title: "04 // FRONTEND & SCRIPTING",
        subtitle: "Interfaces web modulares y automatización de tareas.",
        techs: [
          { name: "Angular", core: false, context: "ERP web modular SGIWeb" },
          { name: "TypeScript", core: false, context: "Desarrollo frontend tipado y este portfolio" },
          { name: "JavaScript", core: false, context: "Lógica cliente e interactividad" },
          { name: "Astro", core: false, context: "Arquitectura web estática/híbrida de alto rendimiento" },
          { name: "Tailwind CSS", core: false, context: "Sistemas de diseño modernos" },
          { name: "Python", core: false, context: "Scripting, automatización y TFG con redes GAN" },
        ],
      },
    ] as StackLayer[],
    legend: {
      core: "Uso principal en producción",
      normal: "Otras tecnologías",
      hint: "Pasa el cursor sobre cualquier tecnología para ver su contexto de uso.",
    },
  },
  contact: {
    title: "¿Hablamos?",
    text: "¿Tienes un proyecto en mente o quieres hablar de backend? Escríbeme.",
    cta: "Escríbeme",
    copy: "Copiar email",
    copied: "¡Copiado!",
  },
  footer: {
    rights: "Francisco Ferrández Martínez",
    built: "Hecho con Astro y Tailwind CSS",
    top: "Volver arriba",
  },
};

type Content = typeof es;

const en: Content = {
  meta: {
    title: "Francisco Ferrández · Software engineer",
    description:
      "Francisco Ferrández, software engineer in Castellón, Spain. I build backends with Java, Spring Boot and .NET.",
  },
  seo: {
    jobTitle: "Software analyst",
    ogAlt: "Francisco Ferrández · Backend & CI/CD",
  },
  notFound: {
    title: "Page not found · Francisco Ferrández",
    description: "This page does not exist.",
    heading: "This page doesn't exist",
    text: "The link may be mistyped or the page may have moved.",
    cta: "Back to home",
  },
  nav: {
    about: "About",
    experience: "Experience",
    projects: "Projects",
    stack: "Stack",
    contact: "Contact",
    label: "Main navigation",
    menu: "Open menu",
    theme: "Toggle theme",
    language: "Change language",
  },
  ids: {
    about: "about",
    experience: "experience",
    projects: "projects",
    stack: "stack",
    contact: "contact",
  },
  hero: {
    badge: "Software Analyst @ GISS · Castellón",
    role: "Backend & CI/CD",
    tagline:
      "Computer Engineer. I design robust backend services with Java and .NET, following good practices.",
    ctaPrimary: "View projects",
    ctaSecondary: "Let's talk",
    social: {
      github: "GitHub",
      linkedin: "LinkedIn",
    },
    pipeline: {
      label: "Sample continuous integration and deployment pipeline",
      title: "pipeline · production-deploy",
      badge: "v2026.06 · passing",
      steps: [
        { name: "01 · git push", detail: "feat: spring-boot service", status: "" },
        { name: "02 · build & test", detail: "Jenkins · mvn verify", status: "✓ 100%" },
        { name: "03 · production", detail: "GISS · Spanish Social Security", status: "200 OK · active" },
      ],
    },
  },
  about: {
    title: "About",
    paragraphs: [
      {
        before:
          "I'm a Computer Engineer from the University of Alicante. I enjoy designing robust backend services and following good practices and principles: ",
        strong: "clean code, SOLID and testing.",
      },
      "I started in IT support at a manufacturing plant, moved into full-stack development with Angular and .NET, migrated critical banking APIs to Azure, and since June 2026 I've been working as a Software Analyst at the Social Security IT Management (GISS) in Castellón after passing the civil service exam.",
      "I thrive around clean architectures, continuous integration, and high-reliability environments—caring as much about the code as the delivery process behind it.",
    ],
    inspector: {
      ariaViews: "Profile view",
      status: "200 OK · Castellón, ES",
      views: { json: "JSON", yaml: "YAML", ui: "UI" },
      profile: {
        name: "Francisco Ferrández",
        current_role: "Software Analyst @ GISS",
        specialty: ["Backend", "CI/CD", "Cloud"],
        years_experience: 4,
        education: "Computer Eng. · UA (2019–2023)",
        location: "Castellón, ES",
        languages: { es: "Native", va: "C1", en: "B1" },
        philosophy: "Good practices",
      },
      yaml: YAML_CAREER,
      cards: [
        { label: "Experience", value: "4+ years" },
        { label: "Education", value: "Computer Eng. · UA" },
        { label: "Languages", value: "ES · VA (C1) · EN (B1)" },
        { label: "Location", value: "Castellón" },
      ],
    },
  },
  experience: {
    title: "Experience",
    achievements: "Technical achievements",
    items: [
      {
        tag: "HEAD -> main",
        company: "Gerencia Informática de la Seguridad Social (GISS)",
        role: "Software analyst",
        place: "Castellón",
        mode: "On-site",
        period: "Jun 2026 — present",
        description:
          "I build backend services with Java and Spring Boot in a continuous integration environment with Jenkins and Nexus.",
        achievements: [
          "Backend services in Java and Spring Boot for the Provincial IT Unit.",
          "Working in a Jenkins-based CI/CD environment, with Nexus as the artifact repository.",
        ],
        stack: ["Java", "Spring Boot", "Jenkins", "Nexus"],
      },
      {
        tag: "v3.0",
        company: "GS Gestión Fintech Apps",
        role: "Backend developer",
        place: "Spain",
        mode: "Remote",
        period: "Jan 2025 — Feb 2026",
        description:
          "I led the migration of 5 banking .NET Core services to Azure, live since December 2025.",
        achievements: [
          "Migrated 5 banking .NET Core services to Azure (open banking, admin panel, file transfers…).",
          "APIs with OData queries and Entity Framework code-first migrations.",
          "Background processing with Azure Functions.",
        ],
        projectsLink: "See 5 projects →",
        projectsFilter: "gs",
        stack: [".NET Core", "Entity Framework", "Azure", "OData", "Azure Functions"],
      },
      {
        tag: "v2.0",
        company: "Akra Informática Coop. V.",
        role: "Software developer",
        place: "Alicante",
        mode: "Hybrid",
        period: "Jan 2023 — Dec 2024",
        description:
          "Full stack development of a web ERP with Angular and .NET, Spring Boot reporting and regulatory compliance.",
        achievements: [
          "Full stack web ERP with Angular and .NET.",
          "Reporting API with Spring Boot.",
          "E-invoicing compliant with FACe and VeriFactu.",
          "Involved from analysis through to customer support.",
        ],
        projectsLink: "See 6 projects →",
        projectsFilter: "akra",
        stack: ["Angular", ".NET", "Spring Boot", "Docker", "SQL Server"],
      },
      {
        tag: "v1.0",
        company: "Smurfit Kappa",
        role: "IT technician · Internship",
        place: "San Vicente del Raspeig",
        mode: "On-site",
        period: "Jun 2022 — Dec 2022",
        description:
          "Technical support at an industrial plant with over 150 workstations.",
        achievements: [
          "Technical support for 150+ workstations in an industrial setting.",
          "User and device administration in Active Directory.",
          "Custom application to log barcode scans.",
        ],
        stack: ["Windows", "Active Directory", "LAN/WAN"],
      },
    ],
  },
  projects: {
    title: "Projects",
    intro: "What I've built, by company.",
    source: "View code",
    all: "All",
    filterLabel: "Filter projects",
    featured: "Featured",
    problem: "Challenge",
    solution: "Solution",
    groups: [
      {
        id: "gs",
        tab: "GS Gestión",
        company: "GS Gestión Fintech Apps",
        period: "2025 — 2026",
        note: ".NET APIs moved to Azure and live since December 2025.",
        items: [
          {
            title: "OpenBanking API",
            featured: true,
            problem: "The open banking API was still on the old infrastructure and had to move to the cloud.",
            solution: "I migrated it to .NET on Azure, with OData queries and code-first database migrations.",
            stack: [".NET Core", "Entity Framework", "OData", "Azure"],
          },
          {
            title: "PanelAdmin API",
            problem: "The customer admin panel needed an Azure backend with finer-grained permissions.",
            solution: "I migrated the API and secured it with scope-based authorisation. It's fed by OpenBanking API.",
            stack: [".NET Core", "OData", "Azure"],
          },
          {
            title: "BankFileSender API",
            problem: "Files had to be sent to banks, with an email notification for each one.",
            solution: "An Azure API that sends the files and hands notifications off to a shared email library.",
            stack: [".NET Core", "Azure"],
          },
          {
            title: "Azure Functions",
            problem: "Small recurring jobs that didn't justify an API of their own.",
            solution: "Standalone functions: a broker that sends emails from a queue, currency syncing and data hand-off.",
            stack: ["Azure Functions", "Azure Pipelines", ".NET"],
          },
          {
            title: "Banking services",
            problem: "The bank file exchange (EDITRAN) and a web automation manager were still on the old platform.",
            solution: "I migrated both services. EDITRAN has been in production since December 2025.",
            stack: [".NET", "EDITRAN"],
          },
        ],
      },
      {
        id: "akra",
        tab: "Akra Informática",
        company: "Akra Informática",
        period: "2023 — 2024",
        note: "Business and invoicing software for small companies.",
        items: [
          {
            title: "SGIWeb",
            featured: true,
            problem: "Every ERP screen repeated the same data editing logic, whether in forms or in modals.",
            solution: "I designed a set of reusable components: the same piece handles inline and modal editing.",
            stack: ["Angular", ".NET", "Docker"],
          },
          {
            title: "Reporting API",
            problem: "The ERP needed reports in several formats.",
            solution: "A Spring Boot and JasperReports API that produces reports as PDF, Excel or whatever is needed.",
            stack: ["Spring Boot", "JasperReports", "Docker"],
          },
          {
            title: "AkraFACe",
            problem: "Anyone invoicing the Spanish public sector must submit signed e-invoices through FACe.",
            solution: "An app that takes data from the invoicing software, creates the FACe invoice and signs it with a digital certificate.",
            stack: ["WinForms", ".NET"],
          },
          {
            title: "AkraVeriFactu",
            featured: true,
            problem: "Spain's VeriFactu rules require invoicing software to create records and send them to the Tax Agency.",
            solution: "A platform that manages and submits those records, so customers stay compliant without hassle.",
            stack: [".NET"],
          },
          {
            title: "MailManager",
            problem: "Answering repetitive emails by hand took a lot of time.",
            solution: "A Windows service that reads Outlook mail, replies from templates and logs every reply.",
            stack: [".NET", "Entra ID"],
          },
          {
            title: "Custom modules",
            problem: "Apps already in production needed a calendar and reliable stock across points of sale.",
            solution: "A calendar that lays out events like Google Calendar, and a POS sync with the central server to recalculate stock.",
            stack: ["Visual Basic", "C#"],
          },
        ],
      },
      {
        id: "personal",
        tab: "Personal",
        company: "Personal",
        period: "",
        note: "Side projects and university work.",
        items: [
          {
            title: "This portfolio",
            problem: "I wanted my own site to show my work and learn SEO on a real case.",
            solution: "This site: built with Astro, bilingual, with light and dark themes and deployed automatically to GitHub Pages.",
            stack: ["Astro", "Tailwind CSS", "TypeScript"],
            href: "https://github.com/franferrandez/franferrandez.github.io",
          },
          {
            title: "GAN · Thesis",
            problem: "My Bachelor's thesis was about understanding and training generative adversarial networks (GANs).",
            solution: "Python scripts and notebooks with the experiments I ran at the University of Alicante.",
            stack: ["Python", "Jupyter"],
            href: "https://github.com/franferrandez/GAN-TFG",
          },
        ],
      },
    ],
  },
  stack: {
    title: "Stack",
    intro: "Technologies I use, organized by architecture layer.",
    now: {
      label: "ACTIVE_ENV · Currently in production @ GISS (Castellón)",
      items: ["Java", "Spring Boot", "Jenkins", "Nexus"],
    },
    layers: [
      {
        title: "01 // BACKEND & APIS",
        subtitle: "Robust service design, business logic, and banking integrations.",
        techs: [
          { name: "C#", core: true, context: "Banking APIs and Windows services" },
          { name: ".NET Core", core: true, context: "Cloud migration at GS Gestión and ERP at Akra" },
          { name: "Java", core: true, context: "Services at GISS and report generation" },
          { name: "Spring Boot", core: true, context: "GISS microservices and JasperReports API" },
          { name: "REST / OData", core: false, context: "Dynamic queries in the OpenBanking API" },
          { name: "SOAP", core: false, context: "Legacy integrations and banking services" },
        ],
      },
      {
        title: "02 // CI/CD, CLOUD & DEVOPS",
        subtitle: "Build automation, deployments, and cloud architecture.",
        techs: [
          { name: "Azure", core: true, context: "App Services, cloud architecture, and security" },
          { name: "Jenkins", core: true, context: "Integration and deployment pipelines at GISS" },
          { name: "Nexus", core: true, context: "Artifact and dependency management" },
          { name: "Docker", core: false, context: "Containerization of APIs and environments" },
          { name: "Azure Functions", core: false, context: "Serverless processes and mail queues" },
          { name: "Git", core: true, context: "Version control and CI workflows" },
          { name: "Linux", core: false, context: "Server administration and scripting" },
        ],
      },
      {
        title: "03 // DATA & PERSISTENCE",
        subtitle: "Relational modeling, code-first migrations, and optimization.",
        techs: [
          { name: "SQL Server", core: true, context: "Primary databases in Fintech and ERP" },
          { name: "Entity Framework", core: true, context: "ORM and code-first migrations in .NET" },
          { name: "MySQL", core: false, context: "Web projects and management" },
          { name: "Oracle", core: false, context: "Enterprise environments and administration" },
          { name: "MongoDB", core: false, context: "Document storage" },
        ],
      },
      {
        title: "04 // FRONTEND & SCRIPTING",
        subtitle: "Modular web interfaces and task automation.",
        techs: [
          { name: "Angular", core: false, context: "Modular SGIWeb web ERP" },
          { name: "TypeScript", core: false, context: "Typed frontend development and this portfolio" },
          { name: "JavaScript", core: false, context: "Client-side logic and interactivity" },
          { name: "Astro", core: false, context: "High-performance static/hybrid web architecture" },
          { name: "Tailwind CSS", core: false, context: "Modern design systems" },
          { name: "Python", core: false, context: "Scripting, automation, and thesis project with GANs" },
        ],
      },
    ],
    legend: {
      core: "Primary production stack",
      normal: "Other technologies",
      hint: "Hover over any technology to inspect usage context.",
    },
  },
  contact: {
    title: "Let's talk",
    text: "Got a project in mind or want to talk backend? Drop me a line.",
    cta: "Email me",
    copy: "Copy email",
    copied: "Copied!",
  },
  footer: {
    rights: "Francisco Ferrández Martínez",
    built: "Built with Astro and Tailwind CSS",
    top: "Back to top",
  },
};

export const content: Record<Lang, Content> = { es, en };

export const analytics = {
  // Token público de Cloudflare Web Analytics (vacío = desactivado)
  cloudflareToken: "9b5cb1522f774359be90e0ac54f6aed6",
};

export const profile = {
  name: "Francisco Ferrández",
  email: "franciscoferrandezmartinez@gmail.com",
  github: "https://github.com/franferrandez",
  linkedin: "https://www.linkedin.com/in/franferrandez/",
};
