/*
  content.js — every text and every piece of data of the portfolio, in Spanish and English.
  Edit this file only; index.html, styles.css and app.js never need to change for new content.
  How to add a project, a video or a research link: see README.md (section "Edit the content").

  Conventions
  - A text is either a plain string (same in both languages) or { es: "...", en: "..." }.
  - Every fact here comes from the owner's CVs and profile documents. Do not add numbers,
    dates, clients or links that you cannot back up.
*/
window.CONTENT = {

  meta: {
    name: "Fabián Rosales",
    alias: "Arcane Coder",
    initials: "FR",
    title: {
      es: "Fabián Rosales · AI Engineer | AI-Native Software Engineer",
      en: "Fabián Rosales · AI Engineer | AI-Native Software Engineer"
    },
    description: {
      es: "AI Engineer e ingeniero de software AI-native en Costa Rica. Productos completos con agentes de IA: backend, web, Android nativo y cloud.",
      en: "AI Engineer and AI-native software engineer in Costa Rica. Complete products built with AI agents: backend, web, native Android and cloud."
    }
  },

  /* Every outgoing link lives here, so a URL changes in one place. */
  links: {
    whatsapp: "https://wa.me/50683461166",
    phone: "+506 8346 1166",
    email: "fabianr7593@gmail.com",
    linkedin: "https://www.linkedin.com/in/frosales-softdev/",
    github: "https://github.com/fabian7593",
    youtube: "https://www.youtube.com/@VortexVIP-r8z",
    /* The photos in About (4:5). With two, they take turns behind a blue "digital rain".
       Leave [] and the section shows the initials. */
    photo: ["assets/foto-retrato.jpg", "assets/foto-arcane.jpg"],
    cv: { es: "assets/cv/CV-Fabian-Rosales-ES-2027.pdf", en: "assets/cv/CV-Fabian-Rosales-EN-2027.pdf" }
  },

  /* ------------------------------------------------------------------ */
  ui: {
    skip: { es: "Saltar al contenido", en: "Skip to content" },
    nav: {
      experience: { es: "Experiencia", en: "Experience" },
      projects: { es: "Proyectos", en: "Projects" },
      research: { es: "Investigaciones", en: "Research" },
      videos: { es: "Videos", en: "Videos" },
      services: { es: "Servicios", en: "Services" },
      education: { es: "Formación", en: "Education" },
      about: { es: "Sobre mí", en: "About" },
      contact: { es: "Contacto", en: "Contact" },
      sections: { es: "Secciones", en: "Sections" },
      language: { es: "Idioma", en: "Language" },
      quick: { es: "Vista rápida", en: "Quick view" },
      full: { es: "Portafolio completo", en: "Full portfolio" }
    },
    project: {
      open: { es: "Abrir", en: "Open" },
      details: { es: "Ver detalles", en: "Details" },
      video: { es: "Video", en: "Video" },
      videos: { es: "Videos", en: "Videos" }
    },
    videos: {
      watch: { es: "Ver en YouTube", en: "Watch on YouTube" },
      play: { es: "Reproducir", en: "Play" }
    },
    cv: {
      print: { es: "Imprimir o guardar como PDF", en: "Print or save as PDF" },
      summary: { es: "Resumen", en: "Summary" },
      highlights: { es: "Logros", en: "Highlights" },
      experience: { es: "Experiencia", en: "Experience" },
      projects: { es: "Proyectos", en: "Projects" },
      skills: { es: "Tecnologías", en: "Skills" },
      education: { es: "Formación y certificaciones", en: "Education and certifications" }
    }
  },

  /* ------------------------------------------------------------------ */
  hero: {
    line: {
      es: "Construyo productos completos, desde toma de requerimientos a producción, con agentes de IA y criterio técnico de 13 años en la industria de software.",
      en: "I build complete products, from requirements gathering to production, with AI agents and the technical judgment of 13 years in the software industry."
    },
    ctaProjects: { es: "Ver proyectos", en: "See projects" },
    ctaContact: { es: "Contacto", en: "Contact" },
    facts: [
      { es: "AI Engineer | AI-Native Software Engineer", en: "AI Engineer | AI-Native Software Engineer" },
      { es: "Banca, fintech, salud, gobierno y streaming", en: "Banking, fintech, healthcare, government and streaming" },
      { es: "Costa Rica · UTC−6, en horario de EE. UU.", en: "Costa Rica · UTC−6, overlaps U.S. hours" }
    ]
  },

  /* ------------------------------ Experience ------------------------------ */
  experience: {
    title: { es: "Experiencia.", en: "Experience." },
    sub: {
      es: "13 años de software en producción para banca, fintech, salud, gobierno y streaming.",
      en: "13 years of production software for banking, fintech, healthcare, government and streaming."
    },
    more: { es: "Perfil en LinkedIn", en: "LinkedIn profile" },
    items: [
      {
        org: "Grupo Visión",
        role: { es: "Desarrollador de software senior", en: "Senior Software Developer" },
        place: { es: "Costa Rica · remoto", en: "Costa Rica · remote" },
        period: { es: "Mar 2024 – actual", en: "Mar 2024 – Present" },
        points: [
          {
            es: "Construí un sistema de preventa con IA (plugin y skills de Claude Code) sobre **más de 1 400 cotizaciones** anteriores: la preparación pasó de **4–8 horas a unos 20 minutos** (detalle en Proyectos).",
            en: "Built an AI pre-sales system (Claude Code plugin and skills) grounded in **1,400+ past quotes**: preparation dropped from **4–8 hours to about 20 minutes** (details in Projects)."
          },
          {
            es: "Con agentes de IA entrego en **4–5 días hábiles** funcionalidades que podían tomar un mes; produje el video de capacitación interna sobre plugins e IA.",
            en: "With AI coding agents, I deliver in **4–5 business days** features that could take a month; produced the company's training video on plugins and AI."
          },
          {
            es: "Construí **6 microservicios multi-tenant en C# (.NET 8) sobre AWS** (usuarios y roles, archivos, correos y medios de pago); administro la infraestructura en AWS, los pipelines de CI/CD y los entornos en Docker.",
            en: "Engineered **6 multi-tenant microservices in C# (.NET 8) on AWS** (users and roles, files, e-mail and payment methods); I manage the AWS infrastructure, CI/CD pipelines and Docker environments."
          },
          {
            es: "Relancé los tableros de una plataforma de identidad del **Gobierno de Jamaica**: **más de 40 módulos** rediseñados sobre cientos de miles de registros en SQL Server; corregí **hallazgos de pentest** y apoyé a sus equipos de backend, web y escritorio.",
            en: "Relaunched the dashboards of a **Government of Jamaica** identity platform: **40+ modules** redesigned over hundreds of thousands of SQL Server records; remediated **penetration-test findings** and supported its backend, web and desktop teams."
          },
          {
            es: "Participé en la construcción de Xentury Sign, una aplicación de firma digital, y de una app interna de gestión integral que abarca viáticos, contabilidad y tickets, con IA de uso interno sobre Groq.",
            en: "Co-built Xentury Sign, a digital-signature application, and an internal all-in-one management app covering travel expenses, accounting and tickets, with in-house AI on Groq."
          }
        ]
      },
      {
        org: "Totem Tech",
        role: { es: "Ingeniero de software senior", en: "Senior Software Engineer" },
        place: { es: "Costa Rica · remoto, por contrato", en: "Costa Rica · remote, contract" },
        period: "Oct 2023 – Mar 2024",
        links: [{ url: "https://halassetlocator.com/", label: "halassetlocator.com" }],
        points: [
          {
            es: "Entregué una prueba de concepto en Android (Kotlin, Jetpack Compose) para receptores GNSS con RTK por Bluetooth, con **menos de 20 cm de error**; la demostración ayudó al equipo a ganar un **contrato de siete cifras en Estados Unidos**.",
            en: "Delivered an Android proof of concept (Kotlin, Jetpack Compose) for RTK GNSS receivers over Bluetooth, with **sub-20 cm accuracy**; the demo helped the team win a **seven-figure U.S. contract**."
          },
          {
            es: "Construí **todo el frontend inicial de HAL Asset Locator** en Next.js: la plataforma completa, no solo la landing page.",
            en: "Built **the whole initial front end of HAL Asset Locator** in Next.js: the full platform, not just the landing page."
          },
          {
            es: "Construí una prueba de concepto en .NET y PostgreSQL para subir y descargar archivos muy grandes por chunks.",
            en: "Built a .NET and PostgreSQL proof of concept for chunked upload and download of very large files."
          },
          {
            es: "Dirigí la inducción técnica sobre RTK y GNSS para desarrolladores, UX y QA.",
            en: "Led the technical onboarding on RTK and GNSS positioning for developers, UX and QA."
          }
        ]
      },
      {
        org: "Pengyi Labs",
        role: { es: "Desarrollador backend senior", en: "Senior Backend Developer" },
        place: { es: "Costa Rica · remoto, por contrato", en: "Costa Rica · remote, contract" },
        period: "Sep 2021 – Sep 2023",
        links: [{ url: "https://vitalink.cr/", label: "vitalink.cr" }],
        points: [
          {
            es: "**Único ingeniero de backend**, en un equipo de tres, de **Vitalink**, un marketplace de salud en línea que conecta pacientes con especialistas, financiamiento y reservas: la API completa, de los requisitos a producción en AWS, con Node.js, TypeScript y MariaDB.",
            en: "**Sole backend engineer**, in a team of three, for **Vitalink**, a live healthcare marketplace that connects patients with specialists, financing and bookings: the whole API, from requirements to production on AWS, with Node.js, TypeScript and MariaDB."
          },
          {
            es: "Sobre la primera versión de Tenshi: **20 entidades y unas 150 rutas de API**, con acceso por roles (JWT) para la web, el móvil y el panel de administración.",
            en: "On the first version of Tenshi: **20 entities and about 150 API routes**, with role-based access (JWT) for web, mobile and the admin panel."
          },
          {
            es: "Pagos con tarjeta por **Banco Promerica y CyberSource**; infraestructura en AWS (EC2, S3, IAM, RDS), NGINX y SSL.",
            en: "Card payments via **Banco Promerica and CyberSource**; infrastructure on AWS (EC2, S3, IAM, RDS), NGINX and SSL."
          }
        ]
      },
      {
        org: "Gleamark",
        role: { es: "Desarrollador senior móvil y backend", en: "Senior Mobile & Backend Developer" },
        place: { es: "Costa Rica · híbrido", en: "Costa Rica · hybrid" },
        period: "Sep 2017 – Sep 2021",
        links: [{ url: "https://payabl.com/", label: "payabl.com" }],
        points: [
          {
            es: "Desarrollé y publiqué una app fintech de compra de oro y transferencias entre personas (Android e iOS, con Kotlin, Java y Swift), desde la arquitectura hasta su publicación en Play Store y App Store. Alcanzó **más de 32 000 descargas**, con tipos de cambio en tiempo real y monitoreo de errores con Firebase.",
            en: "Developed and launched a fintech gold trading and peer-to-peer fund transfer app (Android and iOS, Kotlin/Java/Swift), from architecture through Play Store and App Store deployment. It reached **32,000+ downloads**, with real-time exchange rates and Firebase-based error monitoring."
          },
          {
            es: "Construí OriolTech, una app nativa para Android e iOS de facturación electrónica para odontólogos, con dictado por voz y corrección con vocabulario médico propio, publicada en ambas tiendas.",
            en: "Built OriolTech, a native Android and iOS electronic invoicing app for dental professionals, with voice-to-text dictation and custom medical vocabulary correction, deployed to production on both stores."
          },
          {
            es: "Integré Firebase Analytics y Crashlytics en Android e iOS para decidir mejoras de experiencia con datos, lo que contribuyó a una calificación de más de 4,2 en Play Store con más de 32 000 instalaciones.",
            en: "Integrated Firebase Analytics and Crashlytics across Android and iOS, enabling data-driven UX decisions that contributed to a 4.2+ Play Store rating across 32,000+ installs."
          },
          {
            es: "Hice la **integración completa en el backend** de la API GraphQL bancaria de **LexisNexis** en la plataforma de pagos de **payabl.**, una fintech europea (.NET Framework 4.5) para automatizar la validación de riesgo crediticio en tiempo real y la revisión de listas negras dentro del flujo de aprobación de préstamos, expuesta por una API REST a los clientes web y móvil.",
            en: "Built the **full back-end integration** of the **LexisNexis** banking GraphQL API into the payment platform of **payabl.**, a European fintech (.NET Framework 4.5) to automate real-time credit-risk validation and blacklist screening inside the loan-approval workflow, exposed through a REST API to web and mobile clients."
          }
        ]
      },
      {
        org: "Apptividad",
        role: { es: "Desarrollador de software móvil", en: "Mobile Software Developer" },
        place: { es: "Costa Rica · híbrido", en: "Costa Rica · hybrid" },
        period: "Jun 2015 – Sep 2017",
        points: [
          {
            es: "Mantuve y mejoré **5 aplicaciones bancarias** en producción para Android e iOS de **BAC San José** (BAC Ubicanos, Vivienda BAC, Casa BAC, Mi Promo BAC), en plataformas con **más de 220 000 descargas** acumuladas.",
            en: "Maintained and enhanced **5 production Android and iOS banking apps** for **BAC San José** (BAC Ubicanos, Vivienda BAC, Casa BAC, Mi Promo BAC), contributing to platforms with **220,000+ cumulative downloads**."
          },
          {
            es: "Desarrollé una app móvil nativa para iOS y Android de préstamos y tarjetas de crédito, con verificación de identidad en tiempo real y flujos automáticos de elegibilidad para el personal del banco.",
            en: "Developed a native iOS and Android mobile app for loans and credit cards, with real-time identity verification and automated eligibility workflows for internal banking staff."
          },
          {
            es: "Mejoré la velocidad de respuesta de las apps al ejecutar en paralelo las llamadas asíncronas a la API, en lugar de esperar una tras otra.",
            en: "Improved app responsiveness by parallelizing asynchronous API calls and removing sequential await bottlenecks."
          },
          {
            es: "Integré API REST de terceros en esas aplicaciones bancarias para funciones en tiempo real y flujos de atención al cliente.",
            en: "Integrated third-party RESTful APIs into those banking applications to support real-time features and customer-facing workflows."
          }
        ]
      },
      {
        org: "ECOM Coffee Group",
        role: { es: "Desarrollador de software junior", en: "Junior Software Developer" },
        place: { es: "Costa Rica · presencial", en: "Costa Rica · on-site" },
        period: "Oct 2013 – Mar 2015",
        points: [
          {
            es: "Desarrollé una aplicación nativa para Android e iOS de medición en campo con GPS, para trazar los límites de fincas agrícolas: captura de datos sin conexión y sincronización en segundo plano para estimar cosechas en zonas con poca señal.",
            en: "Developed a native Android and iOS GPS field-measurement application for agricultural farm boundary mapping, with offline data capture and background sync for crop yield estimation in low-connectivity environments."
          }
        ]
      }
    ]
  },

  /* ------------------------------------------------------------------
     Skills: every technology in the CVs, by group.
  ------------------------------------------------------------------ */
  skills: {
    title: { es: "Tecnologías.", en: "Skills." },
    sub: { es: "Lo que uso en cada etapa, del diseño al despliegue.", en: "What I use at each stage, from design to deployment." },
    groups: [
      {
        name: { es: "IA aplicada al desarrollo", en: "AI-native engineering" },
        items: [
          "Claude Code (skills, plugins, sub-agents, hooks)", "Spec-driven development",
          { es: "Flujos multiagente con ciclos de revisión", en: "Multi-agent workflows with review loops" },
          { es: "Manejo de contexto y de tokens", en: "Context and token-budget management" }
        ]
      },
      {
        name: { es: "IA en el producto", en: "AI in the product" },
        items: [
          { es: "Agentes y orquestación", en: "Agents and orchestration" }, { es: "RAG con citas", en: "RAG with citations" },
          { es: "Servidor y cliente MCP", en: "MCP server and client" }, { es: "Guardrails para LLM (OWASP LLM Top 10)", en: "LLM guardrails (OWASP LLM Top 10)" },
          { es: "LLMs locales y en la nube (Anthropic, Gemini, OpenAI, Ollama)", en: "Local and cloud LLMs (Anthropic, Gemini, OpenAI, Ollama)" },
          { es: "Prompts versionados y evals", en: "Versioned prompts and evals" }
        ]
      },
      {
        name: { es: "IA generativa y 3D", en: "Generative AI and 3D" },
        items: ["Higgsfield", "Seedance", "Kling", "Suno", "ElevenLabs", "Blender", "VRoid Studio", "Mixamo", "ffmpeg"]
      },
      {
        name: "Backend",
        items: ["TypeScript", "Node.js", "Express", "C# (.NET 10, .NET 8, .NET Framework)", "ASP.NET", { es: "Python (scripts y automatización)", en: "Python (scripting and automation)" },
          "REST", "GraphQL", "OpenAPI", "JWT", "RBAC"]
      },
      {
        name: { es: "Arquitectura y patrones de diseño", en: "Architecture and design patterns" },
        items: [{ es: "Multi-tenant", en: "Multi-tenant" }, { es: "Microservicios", en: "Microservices" }, { es: "Monolito modular", en: "Modular monolith" },
          { es: "Arquitectura por capas", en: "Layered architecture" }, "Clean Architecture", "MVVM", "SOLID",
          "Repository", "Unit of Work", "Adapter", "Factory", "Strategy", "Builder", { es: "Observer (Event Bus)", en: "Observer (event bus)" },
          "Chain of Responsibility", "State Machine", "Outbox", "Circuit Breaker",
          { es: "Colas y tareas programadas", en: "Job queues and scheduled jobs" }, "Webhooks", { es: "Facturación por uso", en: "Usage-based billing" }]
      },
      {
        name: "Frontend",
        items: ["Next.js", "React", "Tailwind CSS", "Bootstrap", "Razor MVC"]
      },
      {
        name: { es: "Móvil y TV", en: "Mobile and TV" },
        items: ["Kotlin", "Jetpack Compose", "Android TV", "Fire TV", "Java", "Swift", "Media3/ExoPlayer", "LibVLC", "Coroutines", "Retrofit", "Room", "Firebase", "BLE", "GNSS/RTK"]
      },
      {
        name: { es: "Testing y QA", en: "Testing and QA" },
        items: [{ es: "Pruebas unitarias, de integración y end-to-end", en: "Unit, integration and end-to-end tests" },
          { es: "Meta: 90 % de cobertura", en: "Target: 90% coverage" }, "Jest", "Vitest", "Playwright", "JUnit",
          { es: "Pruebas instrumentadas y de Compose UI", en: "Instrumented and Compose UI tests" }, "Postman", "JMeter"]
      },
      {
        name: { es: "Cloud y DevOps", en: "Cloud and DevOps" },
        items: ["AWS (EC2, S3, IAM, RDS)", { es: "VPS con Linux (Ubuntu Server)", en: "Linux VPS (Ubuntu Server)" }, "Docker", "NGINX", "PM2",
          { es: "Balanceo de carga", en: "Load balancing" }, "CDN", "Vercel", "Netlify", "GitHub Actions", "CI/CD", { es: "Despliegues zero-downtime", en: "Zero-downtime deployments" }, "SSL/TLS"]
      },
      {
        name: { es: "Datos", en: "Data" },
        items: ["PostgreSQL", "MariaDB", "MySQL", "SQL Server", "SQLite", "TypeORM", { es: "Migraciones versionadas", en: "Versioned migrations" }]
      }
    ]
  },

  /* ------------------------------------------------------------------
     Projects. The first one that shows is the big featured card. Keep a
     project only if it has something public to show: a repository, a site or
     a video. Fields: kind, year, name (the project's own name), short
     (one line for the Quick view), text, stats, facts, note, stack, and links:
     `url` + `linkLabel`, `linkKey` (a key of `links`), `links` (extra links).
     Optional: `logo` + `slogan` (shown next to the name), `videos` (YouTube
     ids with a title, shown as thumbnails) and `process` (title, text, facts,
     videos, plus the shots marked `phase: "process"`), shown in the sheet.
  ------------------------------------------------------------------ */
  projects: {
    title: { es: "Proyectos.", en: "Projects." },
    sub: {
      es: "Productos propios, código abierto y sistemas en producción.",
      en: "My own products, open source and systems in production."
    },
    items: [
      {
        kind: { es: "Producto propio · SaaS multi-tenant white label", en: "Own product · White-label multi-tenant SaaS" },
        year: { es: "2024 – actual", en: "2024 – present" },
        name: "Vortex",
        logo: "assets/vortex-logo.png",
        slogan: {
          es: "Tecnología de streaming para organizaciones dueñas de su contenido.",
          en: "Streaming technology for organizations that own their content."
        },
        lead: {
          es: "Mi proyecto principal: lo diseñé, lo construí y lo opero solo desde 2024, y está en producción con su primer cliente. Hoy lo desarrollo con agentes de IA, bajo mi dirección.",
          en: "My main project: I designed it, built it and have run it on my own since 2024, and it is in production with its first client. Today I build it with AI agents, under my direction."
        },
        short: {
          es: "Plataforma white label para lanzar un servicio de streaming propio en televisor, celular y tableta. Escala en horizontal con balanceadores de carga.",
          en: "A white-label platform to launch your own streaming service on TV, phone and tablet. It scales out with load balancers."
        },
        text: {
          es: "Con Vortex, una organización lanza su propio servicio de streaming, con su marca. Son 4 aplicaciones: la API, la consola del administrador, la web de registro y pagos, y la app nativa para Android TV, Fire TV, celular y tableta. Un servidor central coordina balanceadores de carga que guardan el contenido y lo transmiten directo a cada cliente: el ancho de banda se reparte, no hay cuellos de botella aunque miles de personas vean a la vez, y la plataforma crece en horizontal sumando servidores. Corre sobre Tenshi.",
          en: "With Vortex, an organization launches its own streaming service, under its own brand. Four applications: the API, the administrator console, the sign-up and payment web app, and the native app for Android TV, Fire TV, phone and tablet. A central server coordinates load balancers that hold the content and stream it straight to each viewer: bandwidth is spread out, there are no bottlenecks even with thousands watching at once, and the platform scales out by adding servers. It runs on Tenshi."
        },
        stats: [
          { v: "4", k: { es: "aplicaciones en producción", en: "applications in production" } },
          { v: "534", k: { es: "rutas de API", en: "API routes" } },
          { v: { es: "~1 890", en: "~1,890" }, k: { es: "pruebas de backend", en: "backend tests" } },
          { v: { es: "~1 190", en: "~1,190" }, k: { es: "pruebas de Android", en: "Android tests" } }
        ],
        facts: [
          { es: "**Arquitectura que escala en horizontal:** un servidor central coordina balanceadores de carga que guardan el contenido y lo transmiten directo; se suman servidores a medida que crece la audiencia", en: "**Architecture that scales out:** a central server coordinates load balancers that hold the content and stream it directly; servers are added as the audience grows" },
          { es: "**Una sola app aprobada en las tiendas** que toma la marca de cada servicio al entrar con su código: logo, colores y branding, sin publicar una app por cliente", en: "**One store-approved app** that takes on each service's brand when you enter its code: logo, colors and branding, without publishing an app per client" },
          { es: "App en Kotlin y Jetpack Compose para Android TV, Fire TV, celular y tableta, sobre Wizard Player: perfiles con historial, perfil infantil y PIN, seguir viendo, Chromecast, audio y subtítulos en varios idiomas e inicio de sesión con QR", en: "A Kotlin/Jetpack Compose app for Android TV, Fire TV, phone and tablet, on Wizard Player: profiles with history, a kids profile and PIN, continue watching, Chromecast, multi-language audio and subtitles, and QR sign-in" },
          { es: "Consola del administrador en Next.js 16, en 3 idiomas: planes, cobros, renovaciones, revendedores, correos, métricas de audiencia, y el menú y el inicio de la app configurables (canales de TV, cursos, colecciones)", en: "Administrator console in Next.js 16, in 3 languages: plans, billing, renewals, resellers, e-mails, audience metrics, and the app's menu and home screen configurable (TV channels, courses, collections)" },
          { es: "**Red de revendedores** con su propio portal: prepago o con límite de crédito, comisiones y bonos configurables, y su propia marca para sus clientes", en: "**Reseller network** with its own portal: prepaid or with a credit limit, configurable commissions and bonuses, and their own brand for their customers" },
          { es: "Cobros con métodos locales (transferencias, PayPal, Payoneer), avisos de vencimiento con botón de pago y renovación al confirmar el comprobante; la app no muestra precios, como piden las tiendas", en: "Payments with local methods (bank transfers, PayPal, Payoneer), expiry notices with a pay button and renewal once the receipt is confirmed; the app never shows prices, as the stores require" },
          { es: "Facturación por cuenta activa y por día, más tareas programadas de cobro, avisos de vencimiento y sincronización del catálogo, con una cola de correos", en: "Billing per active account and per day, plus scheduled jobs for billing, expiry notices and catalog sync, with an e-mail queue" },
          { es: "Web 100 % white label con el dominio propio de cada cliente, para registrarse con días de prueba y enviar el comprobante de pago", en: "A 100% white-label web app on each client's own domain, to sign up with free trial days and send the payment receipt" },
          { es: "API multi-tenant en una base de datos compartida, con 90+ migraciones versionadas, sesiones JWT revocables, RBAC y rate limiting", en: "A multi-tenant API on a shared database, with 90+ versioned migrations, revocable JWT sessions, RBAC and rate limiting" },
          { es: "Spec-driven development: 40 specs y 97 tareas con criterios de aceptación y revisión de cada cambio", en: "Spec-driven development: 40 specs and 97 tasks with acceptance criteria and a review of every change" },
          { es: "Despliegues zero-downtime con GitHub Actions, PM2 y NGINX en un VPS privado con Linux Ubuntu Server, con balanceo de carga y CDN", en: "Zero-downtime deploys with GitHub Actions, PM2 and NGINX on a private Linux Ubuntu Server VPS, with load balancing and a CDN" }
        ],
        stack: ["TypeScript", "Node.js", "Tenshi", "Next.js", "Kotlin", "Jetpack Compose", "NGINX", "PM2"],
        url: "https://www.vortexvip.org/",
        linkLabel: "vortexvip.org",
        links: [{ url: "https://www.youtube.com/@VortexVIP-r8z", label: "YouTube" }],
        /* YouTube videos of the project: thumbnails that open YouTube (nothing is embedded) */
        videos: [
          { id: "ddxbi4hFlpw", title: { es: "Qué es Vortex y cómo funciona", en: "What Vortex is and how it works (in Spanish)" } },
          { id: "g5cmZnBCBkQ", title: { es: "La consola del administrador", en: "The administrator console (in Spanish)" } }
        ],
        shots: [
          { src: "assets/shots/vortex-1.jpg", alt: { es: "Sitio de Vortex: lance su propio servicio de streaming", en: "Vortex website: launch your own streaming service" } },
          { src: "assets/shots/vortex-2.jpg", alt: { es: "Apps con la marca del cliente en televisor, laptop, teléfono y tableta", en: "Branded apps on TV, laptop, phone and tablet" } }
        ]
      },
      {
        kind: { es: "Código abierto · AI SaaS Framework", en: "Open source · AI SaaS framework" },
        year: { es: "2024 – actual", en: "2024 – present" },
        name: "Tenshi",
        short: {
          es: "AI SaaS Framework de código abierto en TypeScript, con arquitectura de monolito modular: más de 20 módulos que se encienden o se apagan, con la IA incluida. Base de Vortex.",
          en: "An open-source AI SaaS framework in TypeScript, built as a modular monolith: 20+ modules you turn on or off, with AI built in. The base of Vortex."
        },
        text: {
          es: "Un backend en TypeScript (Express 5 y TypeORM) con todo lo que necesita un SaaS serio, para que solo se escriban las reglas del negocio: login con 2FA, roles, multi-tenant, planes, pagos, créditos de IA, caché, colas y archivos. Y con la IA incluida: agentes que se reanudan, RAG con citas, servidor y cliente MCP, prompts con evals y guardrails para el OWASP LLM Top 10.",
          en: "A TypeScript back end (Express 5 and TypeORM) with everything a serious SaaS needs, so you only write the business rules: login with 2FA, roles, multi-tenant, plans, payments, AI credits, cache, queues and files. And with AI built in: resumable agents, RAG with citations, MCP server and client, prompts with evals and guardrails for the OWASP LLM Top 10."
        },
        stats: [
          { v: "20+", k: { es: "módulos que se encienden o se apagan", en: "modules you turn on or off" } },
          { v: { es: "1\u202f600+", en: "1,600+" }, k: { es: "pruebas en CI", en: "tests in CI" } },
          { v: "3", k: { es: "versiones de Node.js en CI", en: "Node.js versions in CI" } },
          { v: "13", k: { es: "patrones de diseño documentados", en: "documented design patterns" } }
        ],
        facts: [
          { es: "**v1, sin IA:** el framework de backend sobre el que corren Vitalink y Vortex", en: "**v1, without AI:** the back-end framework Vitalink and Vortex run on" },
          { es: "**v2.0 (noviembre 2026)**, hecha con spec-driven development y agentes de IA: se convierte en AI SaaS Framework", en: "**v2.0 (November 2026)**, built with spec-driven development and AI agents: it becomes an AI SaaS framework" },
          { es: "**Monolito modular:** cada módulo se declara una vez, se enciende o se apaga por configuración y se comunica por eventos y colas, así que más adelante cualquiera se puede separar como microservicio", en: "**Modular monolith:** each module is declared once, turned on or off in the configuration and talks through events and queues, so any of them can later be split out as a microservice" },
          { es: "Módulos: auth con 2FA y OAuth, roles y permisos, organizaciones multi-tenant, planes y cupones, pagos (Stripe, PayPal, Tilopay), créditos de IA, caché con Redis, colas y cron, archivos reanudables en disco o S3, webhooks firmados, auditoría y privacidad", en: "Modules: auth with 2FA and OAuth, roles and permissions, multi-tenant organizations, plans and coupons, payments (Stripe, PayPal, Tilopay), AI credits, Redis cache, queues and cron, resumable uploads to disk or S3, signed webhooks, audit and privacy" },
          { es: "IA: agentes que se reanudan tras una caída, RAG con búsqueda híbrida y citas obligatorias, servidor y cliente MCP, prompts versionados con A/B y evals, y guardrails para el OWASP LLM Top 10", en: "AI: agents that resume after a crash, RAG with hybrid search and mandatory citations, MCP server and client, versioned prompts with A/B tests and evals, and guardrails for the OWASP LLM Top 10" },
          { es: "**Seguro por defecto:** Idempotency-Key obligatoria en pagos, con conciliación; aislamiento de tenants que falla cerrado; webhooks firmados y cliente MCP con protección contra SSRF", en: "**Safe by default:** a mandatory Idempotency-Key on payments, with reconciliation; tenant isolation that fails closed; signed webhooks and an MCP client with SSRF protection" },
          { es: "**Generador:** un comando escribe un módulo completo desde un spec JSON (entidad, migración, servicio, rutas, pruebas y OpenAPI)", en: "**Generator:** one command writes a whole module from a JSON spec (entity, migration, service, routes, tests and OpenAPI)" },
          { es: "Contrato de API generado desde el código: OpenAPI 3.1, Swagger, colección de Postman y cliente en TypeScript", en: "API contract generated from the code: OpenAPI 3.1, Swagger, a Postman collection and a TypeScript client" },
          { es: "CI en Node.js 22, 24 y 26 con MariaDB: recorridos end-to-end, pruebas de carga, prueba contra inyección SQL y pruebas que vigilan la arquitectura por capas", en: "CI on Node.js 22, 24 and 26 with MariaDB: end-to-end journeys, load tests, a SQL-injection guard test and tests that enforce the layered architecture" },
          { es: "Listo para producción: clúster nativo de Node o PM2, apagado ordenado, chequeos de salud y Docker", en: "Production-ready: a native Node cluster or PM2, graceful shutdown, health checks and Docker" },
          { es: "Hecho para trabajar con agentes: skills de Claude, AGENTS.md y un mapa del proyecto en un solo archivo para que un LLM lo lea primero", en: "Built to work with agents: Claude skills, AGENTS.md and a one-file project map for an LLM to read first" },
          { es: "Guías de cada módulo, decisiones de arquitectura (ADR), ruta de aprendizaje y licencia Apache-2.0", en: "Guides for every module, architecture decision records (ADR), a learning path and the Apache-2.0 license" }
        ],
        stack: ["TypeScript", "Express 5", "TypeORM", "MariaDB", "Redis", "Agents", "RAG", "MCP"],
        url: "https://fabian7593.github.io/Tenshi-Website/",
        linkLabel: { es: "Sitio web", en: "Website" },
        links: [
          { url: "https://github.com/fabian7593/Tenshi-Backend", label: "GitHub" },
          /* the course on YouTube, one playlist per language */
          { url: "https://www.youtube.com/playlist?list=PLZrl4KoBHYuY", label: { es: "Curso en YouTube (inglés)", en: "YouTube course (English)" } },
          { url: "https://www.youtube.com/playlist?list=PLAxHOXGXs_nQ", label: { es: "Curso en YouTube (español)", en: "YouTube course (Spanish)" } }
        ],
        shots: [{ src: "assets/shots/tenshi-logo.jpg", alt: { es: "Logo de Tenshi", en: "Tenshi logo" }, logo: true }]
      },
      {
        kind: { es: "Código abierto · Plugin para Claude y ChatGPT", en: "Open source · Plugin for Claude and ChatGPT" },
        year: "2026",
        name: "Cinematic Skills",
        short: {
          es: "20 skills para que Claude o ChatGPT hagan video animado con código, de tipografía a 3D realista.",
          en: "20 skills that let Claude or ChatGPT make animated video with code, from typography to realistic 3D."
        },
        text: {
          es: "Un plugin de código abierto con 20 skills: una por estilo de animación, más la música y un director que reparte la historia en escenas. Se pide el video en lenguaje normal y la IA lo programa, lo renderiza y lo revisa con el método de cada skill.",
          en: "An open-source plugin with 20 skills: one per animation style, plus the music and a director that splits the story into scenes. You ask for the video in your own words and the AI codes it, renders it and checks it with the method in each skill."
        },
        facts: [
          { es: "**18 estilos:** tipografía cinética, infografía, pixel art, dibujo animado, partículas, metal líquido, cine 2.5D, producto que se desarma y más", en: "**18 styles:** kinetic typography, infographics, pixel art, cartoon, particles, liquid metal, 2.5D cinema, exploded product views and more" },
          { es: "Sale de una película de 5 min 56 s hecha con código y dirigida por mí: 10 680 cuadros y 6 h 51 min de render en un servidor sin tarjeta gráfica", en: "It comes from a 5 min 56 s film made in code under my direction: 10,680 frames and 6 h 51 min of rendering on a server with no graphics card" },
          { es: "El mismo formato de skills sirve en Claude y en ChatGPT; la instalación se comprobó en Claude Code y en Codex", en: "The same skill format works in Claude and ChatGPT; installation was verified in Claude Code and in Codex" }
        ],
        stack: ["Claude Code", "Skills", "Plugins", "Three.js", "ISPC", "Blender"],
        url: "https://github.com/fabian7593/cinematic-skills",
        linkLabel: "GitHub",
        shots: [
          { src: "assets/shots/skills-1.jpg", alt: { es: "Los 18 estilos de la película hecha con código", en: "The 18 styles of the film made with code" } },
          { src: "assets/shots/skills-2.jpg", alt: { es: "Tabla de estilos: para qué sirve cada uno, su skill y su tiempo de render", en: "Table of styles: what each one is for, its skill and its render time" } }
        ]
      },
      {
        kind: { es: "Código abierto · Librería Android · Activa", en: "Open source · Android library · Active" },
        year: { es: "2022 – actual", en: "2022 – present" },
        name: "Wizard Player",
        short: {
          es: "Reproductor de video para Android TV y teléfonos con VLC adentro; se recupera de los cortes de red y es el de la app de Vortex.",
          en: "A VLC-powered video player for Android TV and phones; it recovers from network drops and is the player in the Vortex app."
        },
        text: {
          es: "Un reproductor listo para integrar en cualquier app Android: una sola función de Jetpack Compose con el motor de VLC. Abre lo que abre VLC (MP4, MKV, AVI, HLS, RTSP) y trae lo que un reproductor necesita, en televisor, teléfono y tableta.",
          en: "A player ready to drop into any Android app: one Jetpack Compose function with the VLC engine inside. It opens what VLC opens (MP4, MKV, AVI, HLS, RTSP) and brings everything a player needs, on TV, phone and tablet."
        },
        facts: [
          { es: "**VLC por dentro** (LibVLC 3.7.2): abre MP4, MKV, AVI, HLS, RTSP y más, con sus pistas de audio y subtítulos", en: "**VLC inside** (LibVLC 3.7.2): opens MP4, MKV, AVI, HLS, RTSP and more, with their audio tracks and subtitles" },
          { es: "Una sola función de Jetpack Compose, WizardVideoPlayer: se integra con una dependencia de JitPack", en: "A single Jetpack Compose function, WizardVideoPlayer: one JitPack dependency to integrate it" },
          { es: "Hecho para el control remoto (foco y paneles pensados para Android TV) y para el dedo (−10/+10 y doble toque que suma)", en: "Made for the remote (focus and panels designed for Android TV) and for touch (−10/+10 and a double tap that adds up)" },
          { es: "Audio, subtítulos e imagen en paneles laterales sin detener el video; reconoce idiomas por nombre o código, distingue el español latino del de España y recuerda el idioma para los siguientes episodios", en: "Audio, subtitles and picture in side panels without stopping the video; recognizes languages by name or code, tells Latin American Spanish from Spain's and remembers the language for the next episodes" },
          { es: "Seguir viendo en el segundo guardado, «empezar de nuevo», lista de reproducción y reproducción automática", en: "Continue watching at the saved second, \u201cstart over\u201d, playlists and autoplay" },
          { es: "**Aguanta redes malas:** reabre el stream donde iba después de un corte, un congelamiento o una pausa larga, y puede pedir una dirección alternativa", en: "**Survives bad networks:** reopens the stream where it was after a cut, a freeze or a long pause, and can ask for an alternative address" },
          { es: "Subtítulos a gusto (tamaño, borde, sombra y color), picture-in-picture, cast y eventos para medir el uso", en: "Subtitles your way (size, outline, shadow and color), picture-in-picture, cast and events to track usage" },
          { es: "La marca de su app (color, paneles y logo) y todos los textos como parámetros, en cualquier idioma", en: "Your app's brand (color, panels and logo) and every text as a parameter, in any language" },
          { es: "App de ejemplo para probar cada ajuste con el control remoto o con el dedo, sin escribir código", en: "A sample app to try every setting with the remote or with your fingers, without writing code" },
          { es: "Versión 1.0 (diciembre 2026), desde Android 7.0, con las reglas de R8 incluidas; es el reproductor de la app de Vortex", en: "Version 1.0 (December 2026), Android 7.0 and later, with R8 rules included; it is the player in the Vortex app" }
        ],
        stack: ["Kotlin", "Jetpack Compose", "LibVLC"],
        url: "https://fabian7593.github.io/Wizard-Player/",
        linkLabel: { es: "Sitio web", en: "Website" },
        links: [{ url: "https://github.com/fabian7593/Wizard-Player", label: "GitHub" }],
        videos: [
          /* lang: the language spoken in the video; the one in the visitor's language comes first */
          { id: "PEVWQtA4hkM", lang: "en", title: { es: "Reproductor de video para Android TV y celular con Jetpack Compose (en inglés)", en: "Android TV and phone video player with Jetpack Compose (in English)" } },
          { id: "wUU6l5rL3GI", lang: "es", title: { es: "Reproductor de video para Android TV y celular con Jetpack Compose (en español)", en: "Android TV and phone video player with Jetpack Compose (in Spanish)" } }
        ],
        shots: [
          { src: "assets/shots/wizard-logo.jpg", alt: { es: "Logo de Wizard Player", en: "Wizard Player logo" }, logo: true },
          { src: "assets/shots/wizard-1.jpg", alt: { es: "Wizard Player en un teléfono, con controles de audio y subtítulos", en: "Wizard Player on a phone, with audio and subtitle controls" } },
          { src: "assets/shots/wizard-2.jpg", alt: { es: "Ajustes de subtítulos en Android TV, con el control remoto", en: "Subtitle settings on Android TV, driven with the remote" } }
        ]
      },
      {
        kind: { es: "Guía interactiva", en: "Interactive guide" },
        year: "2026",
        name: "Cinematic Helper",
        short: {
          es: "Guía interactiva de producción de video con IA, en tres idiomas.",
          en: "An interactive guide to AI video production, in three languages."
        },
        text: {
          es: "Guía interactiva de producción de video con IA: un generador de prompts que mantiene la coherencia de personajes y lugares, un laboratorio de cámara en 3D y videos hechos con código en 18 estilos, con el prompt y la skill para hacer cada uno. En español, inglés y portugués.",
          en: "An interactive guide to AI video production: a prompt generator that keeps characters and locations consistent, a 3D camera lab, and videos made with code in 18 styles, with the prompt and the skill to make each one. In Spanish, English and Portuguese."
        },
        url: "https://fabian7593.github.io/cinematic-helper/",
        linkLabel: { es: "Abrir la guía", en: "Open the guide" },
        shots: [{ src: "assets/shots/cinematic-1.jpg", alt: { es: "Cinematic Helper: el lenguaje del cine explicado con animaciones 3D", en: "Cinematic Helper: the film language explained with 3D animations" } },
          { src: "assets/shots/cinematic-2.jpg", alt: { es: "Video hecho con código: cada estilo salta a su momento", en: "Video made with code: each style jumps to its moment" } }]
      },
      {
        kind: { es: "Código abierto · Librería Android · Deprecada", en: "Open source · Android library · Deprecated" },
        year: "2016",
        name: "MagicalCamera",
        short: {
          es: "Librería de cámara para Android: 339 estrellas y 90 forks. Hoy se recomienda CameraX.",
          en: "An Android camera library: 339 stars and 90 forks. CameraX is the recommendation today."
        },
        text: {
          es: "Fue importante en su momento: una librería de cámara y selector de imágenes para Android (Java) que resolvía en pocas líneas la captura de fotos, el reconocimiento facial, la conversión de imágenes, el EXIF y los permisos. Llegó a 339 estrellas y 90 forks sin promoción pagada y aparece en Android Arsenal. Hoy está deprecada: para proyectos nuevos recomiendo CameraX, la librería oficial de Android.",
          en: "It mattered in its day: an Android camera and image-picker library (Java) that solved photo capture, face detection, image conversion, EXIF and permissions in a few lines. It reached 339 stars and 90 forks with no paid promotion and is listed on Android Arsenal. It is deprecated now: for new projects I recommend CameraX, Android's official library."
        },
        stack: ["Android", "Java"],
        url: "https://github.com/fabian7593/MagicalCamera",
        linkLabel: "GitHub",
        shots: [{ src: "assets/shots/magicalcamera-logo.jpg", alt: { es: "Logo de MagicalCamera", en: "MagicalCamera logo" }, logo: true }]
      },
      {
        kind: { es: "Claude Code · En producción", en: "Claude Code · In production" },
        year: "2026",
        name: { es: "Plugins y skills para áreas de la empresa", en: "Plugins and skills for business teams" },
        short: {
          es: "Plugins y skills de Claude Code que automatizan el trabajo de un área. En preventa: de 4–8 horas a unos 20 minutos por cotización.",
          en: "Claude Code plugins and skills that automate a team's work. In pre-sales: from 4–8 hours to about 20 minutes per quote."
        },
        text: {
          es: "Convierto el trabajo repetitivo de un área en skills y plugins de Claude Code, conectados por MCP a los sistemas que el equipo ya usa. La regla: el LLM lee y empareja; el código decide cada número.",
          en: "I turn a team's repetitive work into Claude Code skills and plugins, connected through MCP to the systems the team already uses. The rule: the LLM reads and matches; code decides every number."
        },
        facts: [
          { es: "En producción en preventa, sobre más de 1 400 cotizaciones anteriores: cuando el asesor aprueba el resumen, prepara la cotización de principio a fin; pasó de 4–8 horas a unos 20 minutos", en: "In production in pre-sales, grounded in 1,400+ past quotes: once the advisor approves the summary, it prepares the quote end to end; from 4–8 hours to about 20 minutes" },
          { es: "Skills para revisar el entorno, armar la cotización en el formato de la empresa, dar seguimiento por correo y sincronizar con el CRM", en: "Skills to check the environment, build the quote in the company's format, follow up by e-mail and sync with the CRM" },
          { es: "Plugin privado: el equipo lo instala con un comando", en: "A private plugin: the team installs it with one command" }
        ],
        note: {
          es: "El mismo enfoque sirve para otras áreas: contabilidad, soporte, compras o marketing.",
          en: "The same approach works for other teams: accounting, support, purchasing or marketing."
        },
        stack: ["Claude Code", "Skills", "Plugins", "MCP"],
        /* Drawn panel on the card (no screenshot: the plugin is private). Its own words, as an illustration. */
        art: {
          title: { es: "Plugin de preventa · skills", en: "Pre-sales plugin · skills" },
          lines: [
            { es: "Revisar el entorno", en: "Check the environment" },
            { es: "Armar la cotización en el formato de la empresa", en: "Build the quote in the company's format" },
            { es: "Dar seguimiento por correo", en: "Follow up by e-mail" },
            { es: "Sincronizar con el CRM", en: "Sync with the CRM" }
          ]
        }
      },
      {
        kind: { es: "Proyecto audiovisual · Animación 2.5D con IA", en: "Audiovisual project · 2.5D animation with AI" },
        year: { es: "2026 – actual", en: "2026 – present" },
        name: { es: "Las aventuras de Ari y Orbi", en: "The Adventures of Ari and Orbi" },
        short: {
          es: "Serie animada de ciencia para niños, hecha con mi estudio de animación con IA: cada cuadro lo dibuja código, en un estilo 2.5D pintado.",
          en: "An animated science series for kids, made with my AI animation studio: every frame is drawn by code, in a painted 2.5D style."
        },
        text: {
          es: "Una serie animada de ciencia para niños de 7 a 14 años y sus familias. El estilo oficial es 2.5D pintado: cada personaje y cada objeto es un modelo con volumen, hay parallax en todas las tomas y lo dibuja una página web que se filma cuadro por cuadro, sin Blender. Un plugin de Claude Code lleva el proceso completo: busca en la biblioteca, crea lo que falta y lo enseña girando en 360°, propone el guion y las tomas, arma la escena, la revisa y entrega el borrador. Yo apruebo cada etapa.",
          en: "An animated science series for kids aged 7 to 14 and their families. The official style is painted 2.5D: every character and object is a model with volume, every shot has parallax, and it is drawn by a web page filmed frame by frame, with no Blender. A Claude Code plugin runs the whole process: it searches the library, creates what is missing and shows it turning 360°, proposes the script and the shots, builds the scene, reviews it and delivers the draft. I approve every stage."
        },
        facts: [
          { es: "**Estilo oficial: 2.5D pintado**, elegido después de probar 16 estilos entre noviembre y diciembre de 2026", en: "**Official style: painted 2.5D**, chosen after testing 16 styles between November and December 2026" },
          { es: "Motor propio en JavaScript: cámara, luz, volumen, parallax y desenfoque de movimiento, dibujados en Canvas y filmados con Chrome", en: "Its own JavaScript engine: camera, light, volume, parallax and motion blur, drawn on Canvas and filmed with Chrome" },
          { es: "Biblioteca de assets oficiales: personajes, naves, objetos, fondos y sonidos, cada uno con su ficha, su hoja de ángulos y su video de 360°", en: "A library of official assets: characters, ships, objects, backgrounds and sounds, each with its sheet, its angle chart and its 360° video" },
          { es: "Control de calidad medido antes de entregar: cero parpadeo, como máximo 3 destellos por segundo y nada que atraviese a nada", en: "Quality checks measured before delivery: zero flicker, at most 3 flashes per second and nothing passing through anything" },
          { es: "Borradores a 480p para gastar menos; la versión Full HD se hace al final", en: "Drafts at 480p to spend less; the Full HD version is made at the end" },
          { es: "Listos: el intro de la serie y el capítulo 1, «¿Hay otra Tierra?», con su prólogo «El gran despegue»", en: "Done: the series intro and chapter 1, \"Is there another Earth?\", with its prologue \"The great launch\"" }
        ],
        note: {
          es: "Las imágenes de arriba son del estilo actual; las del proceso, de los estilos que se probaron antes.",
          en: "The images above are in the current style; the ones in the process, in the styles tested before."
        },
        stack: ["Claude Code", "JavaScript", "Canvas", "Python", "ffmpeg", "Suno"],
        shots: [
          { src: "assets/shots/ari-intro.jpg", alt: { es: "Portada del intro: Ari, ORBI y la nave ALPHA-777 en el estilo 2.5D pintado", en: "Intro cover: Ari, ORBI and the ALPHA-777 in the painted 2.5D style" } },
          { src: "assets/shots/ari-cap1.jpg", alt: { es: "Capítulo 1: «¿Hay otra Tierra?»", en: "Chapter 1: \"Is there another Earth?\"" } },
          { src: "assets/shots/ari-prologo.jpg", alt: { es: "Prólogo del capítulo 1: «El gran despegue»", en: "Chapter 1 prologue: \"The great launch\"" } },
          { src: "assets/shots/ari-360.jpg", alt: { es: "Ari en 2.5D vista desde 8 ángulos, con el traje de vuelo y el traje espacial", en: "2.5D Ari seen from 8 angles, in her flight suit and her space suit" } },
          { src: "assets/shots/ari-volumen.jpg", alt: { es: "El dibujo aprobado de Ari y el mismo dibujo con volumen", en: "Ari's approved drawing and the same drawing with volume" } },
          { src: "assets/shots/ari-estilos.jpg", phase: "process", alt: { es: "Prueba de estilos: la misma toma en 3D con Blender, 2D con contornos, 2D pintado y 2.5D, el estilo oficial", en: "Style test: the same shot in 3D with Blender, 2D with outlines, painted 2D and 2.5D, the official style" } },
          { src: "assets/shots/ari-3d-intro.jpg", phase: "process", alt: { es: "Prueba de estilo 3D: el intro hecho en Blender", en: "3D style test: the intro made in Blender" } },
          { src: "assets/shots/ari-1.jpg", phase: "process", alt: { es: "Prueba de estilo 3D: Ari a bordo de la nave ALPHA-777 (Blender 5)", en: "3D style test: Ari aboard the ALPHA-777 (Blender 5)" } },
          { src: "assets/shots/ari-ficha.jpg", phase: "process", alt: { es: "Prueba de estilo 3D: ficha de Ari en VRoid, cuatro vestuarios en cuatro vistas", en: "3D style test: Ari's VRoid character sheet, four outfits in four views" } },
          { src: "assets/shots/ari-astronauta.jpg", phase: "process", alt: { es: "Prueba de estilo 3D: Ari con el traje de lanzamiento", en: "3D style test: Ari in her launch suit" } },
          { src: "assets/shots/ari-orbi.jpg", phase: "process", alt: { es: "Prueba de estilo 3D: ORBI, el compañero de Ari, modelado con código", en: "3D style test: ORBI, Ari's companion, modeled in code" } },
          { src: "assets/shots/ari-reactor.jpg", phase: "process", alt: { es: "Prueba de estilo 3D: la sala del reactor de la nave", en: "3D style test: the ship's reactor room" } },
          { src: "assets/shots/ari-despegue.jpg", phase: "process", alt: { es: "Prueba de estilo 3D: el despegue visto desde abajo, con luz de cine", en: "3D style test: the launch seen from below, with film lighting" } },
          { src: "assets/shots/ari-estacion.jpg", phase: "process", alt: { es: "Prueba de estilo 3D: la estación espacial sobre la Tierra, con el cielo calculado para la fecha real", en: "3D style test: the space station above Earth, with the sky computed for the real date" } }
        ],
        /* The road to the official style: shown in the sheet under its own heading, with the shots marked phase: "process" */
        process: {
          title: { es: "El proceso: pruebas de estilo", en: "The process: style tests" },
          text: {
            es: "Antes de elegir el estilo probé 16. Empecé con 2D por código en el episodio de Interstellar y terminé con 3D completo en Blender, con Ari hecha en VRoid: el intro y la primera parte del capítulo 1 quedaron aprobados en ese estilo. Lo cambié por el 2.5D pintado porque llama más la atención de los niños.",
            en: "Before choosing the style I tested 16. I started with 2D in code in the Interstellar episode and ended with full 3D in Blender, with Ari made in VRoid: the intro and the first part of chapter 1 were approved in that style. I switched to painted 2.5D because it catches kids' attention more."
          },
          facts: [
            { es: "Estudio de animación 3D con 6 skills de Claude Code y 10 etapas con puntos de aprobación: guion, voces, tiempos medidos de la voz, look, escenas, clips de aprobación, render por bloques, acabado, QA y entrega", en: "A 3D animation studio with 6 Claude Code skills and 10 stages with approval gates: script, voices, measured voice timing, look, scenes, approval clips, block rendering, finishing, QA and delivery" },
            { es: "Ari en 3D estilo anime, creada en VRoid Studio (modelo VRM), vestida en Blender y animada con esqueletos y movimientos de Mixamo", en: "An anime-style 3D Ari, created in VRoid Studio (VRM model), dressed in Blender and animated with Mixamo rigs and motions" },
            { es: "Blender controlado por MCP para armar, posar e iluminar las escenas", en: "Blender driven through MCP to build, pose and light the scenes" },
            { es: "QA automático de cada clip: fotosensibilidad por zonas (WCAG 2.3.1), sonoridad a −14 LUFS y detección de parpadeo", en: "Automated QA of every clip: zone-based photosensitivity (WCAG 2.3.1), loudness at −14 LUFS and flicker detection" },
            { es: "Crítica independiente: un subagente que no vio el proceso revisa cuadros reales con una rúbrica", en: "Independent critique: a sub-agent that did not see the process reviews real frames against a rubric" }
          ],
          videos: [
            { id: "796_B60m0cw", title: { es: "¿Interstellar es ciencia real? (2D por código)", en: "Is Interstellar real science? (2D in code, in Spanish)" } }
          ]
        }
      },
      {
        kind: { es: "Código abierto", en: "Open source" },
        year: "2026",
        name: "CRTaxes + Cotizador",
        short: {
          es: "Herramientas de código abierto para independientes en Costa Rica: impuestos y cotizaciones.",
          en: "Open-source tools for independent workers in Costa Rica: taxes and quotes."
        },
        text: {
          es: "Calculadora de impuestos de código abierto para trabajadores independientes en Costa Rica. Modela los tramos de la seguridad social, las bandas del impuesto sobre la renta y las reglas del IVA, con tipo de cambio en vivo y una referencia escrita de la legislación detrás de cada cálculo.",
          en: "An open-source tax calculator for independent workers in Costa Rica. It models social-security brackets, income-tax bands and VAT rules, with live exchange rates and a full written reference of the legislation behind each calculation."
        },
        facts: [
          {
            es: "**Cotizador:** arma cotizaciones de software, video con IA y automatizaciones en 7 pasos, con cronograma y PDF para el cliente. Lee las reglas vigentes de CRTaxes para mostrar lo que queda después de renta y CCSS, y todo se queda en el navegador",
            en: "**Cotizador:** builds quotes for software, AI video and AI automation in 7 steps, with a timeline and a PDF for the client. It reads CRTaxes' current rules to show what is left after income tax and social security, and everything stays in the browser"
          },
          {
            es: "**Alcance claro:** define cuántas rondas de cambios incluye la cotización, qué cuenta como cambio y qué se cotiza aparte, con condiciones editables, y la presenta en 40 monedas con el tipo de cambio del día",
            en: "**Clear scope:** sets how many change rounds the quote includes, what counts as a change and what is quoted separately, with editable terms, and presents it in 40 currencies at the day's exchange rate"
          }
        ],
        url: "https://crtaxes.vercel.app",
        linkLabel: "CRTaxes",
        links: [{ url: "https://fabian7593.github.io/cotizador/", label: "Cotizador" }],
        shots: [
          { src: "assets/shots/crtaxes-1.jpg", alt: { es: "CRTaxes: calculadora de impuestos para trabajadores independientes en Costa Rica", en: "CRTaxes: tax calculator for independent workers in Costa Rica" } },
          { src: "assets/shots/cotizador-1.jpg", alt: { es: "Cotizador: cotización paso a paso con el total y lo que queda después de impuestos", en: "Cotizador: a step-by-step quote with the total and what is left after taxes" } }
        ]
      }
    ]
  },

  /* ------------------------------------------------------------------
     Research: hidden while `items` is empty.
     Videos I made: the reel (content-ai.js) and then each item. All are on
     YouTube and play right on the page.
  ------------------------------------------------------------------ */
  research: {
    title: { es: "Investigaciones.", en: "Research." },
    sub: { es: "Lo que estudio y publico.", en: "What I study and publish." },
    items: []
  },
  videos: {
    title: { es: "Videos creados por mí.", en: "Videos I made." },
    sub: { es: "Del guion al render final.", en: "From the script to the final render." },
    /* Each video is on YouTube and plays right here (the reel above them is in content-ai.js).
       yt: the YouTube id, poster: the picture before it plays, link: where to see more. */
    items: [
      {
        yt: "gK1CB1qC6CE",
        poster: "assets/video-un-pixel.jpg",
        kind: { es: "Animación con código · 5:56", en: "Animation made with code · 5:56" },
        title: { es: "Un píxel: 18 estilos", en: "One pixel: 18 styles" },
        text: {
          es: "Un punto de luz atraviesa 18 maneras de animar, de la tipografía cinética a una toma macro fotorrealista. Claude Opus 5.6 escribió el código que dibuja cada uno de los 10 680 cuadros: sin modelos de imagen ni de video.",
          en: "A point of light travels through 18 ways to animate, from kinetic type to a photorealistic macro shot. Claude Opus 5.6 wrote the code that draws each of the 10,680 frames: no image or video model."
        },
        link: { url: "https://fabian7593.github.io/cinematic-helper/#videos-codigo", label: { es: "Los 18 estilos y sus skills", en: "The 18 styles and their skills" } }
      },
      {
        yt: "BedxYQghHCY",
        poster: "assets/video-7-herramientas.jpg",
        kind: { es: "Comparativa · 7 versiones · 5:32", en: "Comparison · 7 versions · 5:32" },
        title: { es: "La misma escena en 7 herramientas", en: "The same scene in 7 tools" },
        text: {
          es: "Una escena de 27,5 s hecha 7 veces por agentes de Claude Code, cada vez con otra herramienta: Canvas, Three.js, Remotion y Blender, en 2D y en 3D. Cuánto tardó y gastó cada una, y cuál conviene según el uso.",
          en: "A 27.5-second scene made 7 times by Claude Code agents, each time with a different tool: Canvas, Three.js, Remotion and Blender, in 2D and 3D. How long each one took, what it cost, and which one fits each use."
        },
        link: { url: "https://fabian7593.github.io/cinematic-helper/#videos", label: { es: "Las 7 versiones, con tiempos y costos", en: "The 7 versions, with times and costs" } }
      }
    ]
  },

  /* ------------------------------------------------------------------ */
  services: {
    title: { es: "Servicios.", en: "Services." },
    sub: {
      es: "Tomo el proceso más lento y manual de una empresa y lo dejo automático.",
      en: "I take the slowest, most manual process of a company and make it automatic."
    },
    intro: {
      es: "Llevo un proceso de cero a cien: tomo los requerimientos con el equipo, mido cuánto cuesta el problema, construyo la solución completa (una automatización con IA, una integración o un software a la medida) y la dejo en producción. Si hace falta, también apoyo a marketing con videos y publicaciones automatizadas.",
      en: "I take a process from zero to one hundred: I gather the requirements with the team, measure what the problem costs, build the complete solution (an AI automation, an integration or custom software) and put it in production. If needed, I also help marketing with videos and automated posts."
    },
    groups: [
      {
        name: { es: "Automatización con IA", en: "AI automation" },
        text: {
          es: "Tareas de horas convertidas en tareas de minutos.",
          en: "Tasks that take hours become tasks that take minutes."
        },
        items: [
          {
            name: { es: "Cotizaciones en minutos", en: "Quotes in minutes" },
            text: {
              es: "El vendedor carga la solicitud y recibe la propuesta armada, con los precios del catálogo y el formato de la empresa. Solo revisa y envía.",
              en: "The salesperson loads the request and receives the finished proposal, with catalog prices and the company's format. They only review and send."
            }
          },
          {
            name: { es: "Asistente de WhatsApp", en: "WhatsApp assistant" },
            text: {
              es: "Responde en un minuto a cualquier hora, contesta lo frecuente, califica al interesado y agenda. Pasa la conversación a una persona cuando no sabe.",
              en: "It answers in one minute at any hour, handles the frequent questions, qualifies the lead and books a time. It hands the conversation to a person when it does not know."
            }
          },
          {
            name: { es: "Recordatorios y confirmación de citas", en: "Appointment reminders and confirmations" },
            text: {
              es: "Menos citas perdidas, y el cliente puede reagendar sin llamar.",
              en: "Fewer missed appointments, and the customer can reschedule without calling."
            }
          },
          {
            name: { es: "Documentos a datos", en: "Documents to data" },
            text: {
              es: "Facturas, órdenes o formularios que hoy se digitan a mano pasan solos a Excel o al sistema, con revisión de los casos dudosos.",
              en: "Invoices, orders or forms that are typed by hand today go to Excel or to the system on their own, with a review of the doubtful cases."
            }
          },
          {
            name: { es: "Informes que se arman solos", en: "Reports that build themselves" },
            text: {
              es: "El informe de ventas del lunes llega hecho, con los mismos números de siempre.",
              en: "The Monday sales report arrives ready, with the same numbers as always."
            }
          },
          {
            name: { es: "Asistente interno", en: "Internal assistant" },
            text: {
              es: "El equipo pregunta por manuales, precios y políticas, y recibe la respuesta con su fuente.",
              en: "The team asks about manuals, prices and policies, and gets the answer with its source."
            }
          }
        ]
      },
      {
        name: { es: "Software a la medida, de cero a producción", en: "Custom software, from zero to production" },
        text: {
          es: "Del requerimiento al sistema en producción: elijo la tecnología, lo construyo, lo despliego y lo mantengo.",
          en: "From the requirement to the system in production: I choose the technology, build it, deploy it and maintain it."
        },
        items: [
          {
            name: { es: "Producto completo o MVP", en: "A complete product or MVP" },
            text: {
              es: "Backend, frontend web, apps móviles y la infraestructura, de punta a punta y con una sola persona responsable.",
              en: "Backend, web front end, mobile apps and the infrastructure, end to end, with one person accountable."
            }
          },
          {
            name: { es: "SaaS multi-tenant y white label", en: "Multi-tenant and white-label SaaS" },
            text: {
              es: "Una plataforma que varias organizaciones usan con su marca y su propio dominio, con cobros por uso.",
              en: "A platform that several organizations use under their own brand and domain, with usage-based billing."
            }
          },
          {
            name: { es: "Backends y APIs", en: "Backends and APIs" },
            text: {
              es: "APIs seguras con roles, pagos y auditoría, en Node.js y TypeScript o en .NET.",
              en: "Secure APIs with roles, payments and auditing, in Node.js and TypeScript or in .NET."
            }
          },
          {
            name: { es: "Apps móviles y para TV", en: "Mobile and TV apps" },
            text: {
              es: "Android nativo en Kotlin y Jetpack Compose, para teléfono, tableta y televisor.",
              en: "Native Android in Kotlin and Jetpack Compose, for phone, tablet and TV."
            }
          },
          {
            name: { es: "Integraciones a la medida", en: "Custom integrations" },
            text: {
              es: "Facturación electrónica, pasarela de pago, CRM o ERP hablando entre sí.",
              en: "Electronic invoicing, a payment gateway, a CRM or an ERP talking to each other."
            }
          },
          {
            name: { es: "Mejorar un sistema existente", en: "Improving an existing system" },
            text: {
              es: "Mapeo el código que ya existe y lo mejoro siguiendo su stack, sin empezar de cero.",
              en: "I map the code that already exists and improve it within its stack, without starting over."
            }
          }
        ]
      },
      {
        name: { es: "Sitios web y contenido", en: "Websites and content" },
        text: {
          es: "Sitios, tiendas en línea y contenido para empresas, en días y no en semanas.",
          en: "Websites, online stores and content for companies, in days and not in weeks."
        },
        items: [
          {
            name: { es: "Sitio web o tienda en línea", en: "Website or online store" },
            text: {
              es: "Catálogo, carrito, pagos y un panel para administrarlo, listo para crecer.",
              en: "Catalog, cart, payments and a panel to run it, ready to grow."
            }
          },
          {
            name: { es: "Landing en 72 horas", en: "Landing page in 72 hours" },
            text: {
              es: "Una página que explica, convence y recoge contactos. Puede incluir un video.",
              en: "A page that explains, convinces and collects contacts. It can include a video."
            }
          },
          {
            name: { es: "Video explicativo o empresarial", en: "Explainer or company video" },
            text: {
              es: "Un video de 1 a 3 minutos, o un paquete de 4 videos cortos verticales.",
              en: "One video of 1 to 3 minutes, or a pack of 4 short vertical videos."
            }
          },
          {
            name: { es: "Contenido para redes en automático", en: "Automated social media content" },
            text: {
              es: "Calendario mensual, publicaciones y videos cortos producidos y programados.",
              en: "A monthly calendar, posts and short videos, produced and scheduled."
            }
          }
        ]
      },
      {
        name: { es: "Consultoría técnica", en: "Technical consulting" },
        text: {
          es: "Un diagnóstico con números antes de construir cualquier cosa.",
          en: "A diagnosis with numbers before anything is built."
        },
        items: [
          {
            name: { es: "Diagnóstico de automatización", en: "Automation diagnosis" },
            text: {
              es: "Una página con el proceso que más conviene automatizar, cuánto ahorra y cuánto cuesta. Es la puerta de entrada.",
              en: "One page with the process that is most worth automating, how much it saves and how much it costs. This is the starting point."
            }
          },
          {
            name: { es: "Radiografía de procesos", en: "Process review" },
            text: {
              es: "Usted me da acceso a un proceso: cotizaciones, pedidos, facturas, tickets o reportes. Recibe el mapa del proceso, los hallazgos (trabajo duplicado, pasos manuales, datos inconsistentes, oportunidades perdidas) y una página con lo que conviene automatizar y cuánto ahorra. No instala ni cambia nada, y se trabaja con acuerdo de confidencialidad.",
              en: "You give me access to one process: quotes, orders, invoices, tickets or reports. You receive the map of the process, the findings (duplicated work, manual steps, inconsistent data, missed opportunities) and one page with what is worth automating and how much it saves. You install nothing and change nothing, and the work is done under a confidentiality agreement."
            }
          },
          {
            name: { es: "Criterio técnico por horas", en: "Technical judgment by the hour" },
            text: {
              es: "Reviso propuestas de proveedores, ayudo a elegir tecnología y audito seguridad.",
              en: "I review vendor proposals, help choose technology and audit security."
            }
          }
        ]
      }
    ],
    /* How the work goes, in four steps. */
    steps: [
      {
        name: { es: "Entender", en: "Understand" },
        text: { es: "Me siento con el equipo y veo cómo trabajan hoy.", en: "I sit with the team and see how they work today." }
      },
      {
        name: { es: "Medir", en: "Measure" },
        text: { es: "Calculo cuánto cuesta el problema.", en: "I work out what the problem costs." }
      },
      {
        name: { es: "Construir", en: "Build" },
        text: { es: "Construyo la solución completa y la despliego.", en: "I build the complete solution and deploy it." }
      },
      {
        name: { es: "Mantener", en: "Maintain" },
        text: { es: "La dejo funcionando, capacito al equipo y le doy mantenimiento.", en: "I leave it running, train the team and maintain it." }
      }
    ],
    cta: { es: "Conversemos por WhatsApp", en: "Talk on WhatsApp" }
  },

  /* ------------------------------------------------------------------
     About, education and languages.
  ------------------------------------------------------------------ */
  about: {
    title: { es: "Sobre mí.", en: "About." },
    photoAlt: { es: "Retrato de Fabián Rosales", en: "Portrait of Fabián Rosales" },
    photoAlt2: { es: "Fabián Rosales como Arcane Coder, en estilo anime", en: "Fabián Rosales as Arcane Coder, in anime style" },
    bio: [
      {
        es: "Soy AI Engineer e ingeniero de software AI-native en Costa Rica. Construyo software con IA integrada: agentes, RAG y guardrails, con LLMs locales o en la nube, siguiendo las reglas de negocio de cada empresa. Y uso agentes de IA a diario para construir más rápido: sitios web, frontend, backend, apps, cloud, SaaS, plugins y skills, y también video.",
        en: "I'm an AI Engineer and AI-native software engineer in Costa Rica. I build software with AI built in: agents, RAG and guardrails, on local or cloud LLMs, following each company's business rules. And I use AI agents daily to build faster: websites, front end, back end, apps, cloud, SaaS, plugins and skills, and video too."
      },
      {
        es: "Detrás hay 13 años construyendo sistemas en producción para banca, fintech, salud, gobierno y streaming (OTT): backends en TypeScript/Node.js y .NET, frontends web, apps nativas para Android y Android TV, y la infraestructura cloud que los sostiene.",
        en: "Behind that are 13 years building production systems for banking, fintech, healthcare, government and streaming (OTT): TypeScript/Node.js and .NET backends, web front ends, native Android and Android TV apps, and the cloud infrastructure behind them."
      },
      {
        es: "En un equipo me integro donde haga falta: dirijo un proyecto completo o tomo una parte (backend, móvil, IA o infraestructura) y la entrego probada, documentada y en producción.",
        en: "In a team I fit where I'm needed: I lead a whole project or take one part (backend, mobile, AI or infrastructure) and deliver it tested, documented and in production."
      }
    ],
    facts: [
      { k: { es: "Ubicación", en: "Location" }, v: { es: "Costa Rica (UTC−6)", en: "Costa Rica (UTC−6)" } },
      { k: { es: "Idiomas", en: "Languages" }, v: { es: "Español (nativo) · Inglés (B2)", en: "Spanish (native) · English (B2)" } },
      { k: { es: "Alias", en: "Alias" }, v: { es: "Arcane Coder — mi marca para open source y trabajo creativo", en: "Arcane Coder — my brand for open source and creative work" }, cv: { es: "Alias: Arcane Coder", en: "Alias: Arcane Coder" } }
    ],
    educationTitle: { es: "Formación.", en: "Education." },
    formalTitle: { es: "Títulos y certificaciones", en: "Degrees and certifications" },
    coursesTitle: { es: "Aprendizaje continuo", en: "Continuous learning" },
    /* course: true puts an item under "Continuous learning"; the rest are education and certifications. */
    education: [
      { year: "2026", name: { es: "Claude Code, Skills y Plugins", en: "Claude Code, Skills and Plugins" }, org: "Udemy", course: true },
      { year: "2026", name: { es: "AI Video School: Complete Beginner to Pro (Veo, Seedance, Kling)", en: "AI Video School: Complete Beginner to Pro (Veo, Seedance, Kling)" }, org: "Udemy", course: true },
      { year: "2025", name: { es: "Diseño creativo de UX/UI", en: "Creative UX/UI Design" }, org: "LCI Education Network", course: true },
      { year: "2023", name: { es: "Especialización en ciberseguridad", en: "Cybersecurity Specialization" }, org: "UFidelitas" },
      { year: "2023", name: { es: "Certificación en desarrollo Android con Kotlin", en: "Android Kotlin Development Certification" }, org: "Google Developers" },
      { year: "2018", name: { es: "Desarrollador certificado en Xamarin", en: "Certified Xamarin Developer" }, org: "Microsoft Developer Program" },
      { year: "2017", name: { es: "Certificación en desarrollo de aplicaciones móviles", en: "Certified Mobile Application Development" }, org: "ULACIT" },
      { year: "2013", name: { es: "Diplomado en programación de sistemas", en: "Diploma in Systems Programming" }, org: "Colegio Universitario de Cartago" }
    ]
  },

  /* ------------------------------------------------------------------ */
  contact: {
    title: { es: "Hablemos.", en: "Let's talk." },
    text: {
      es: "¿Busca a alguien para su equipo, o en su empresa hay una tarea que todos odian y nadie tiene tiempo de arreglar? Escríbame. La primera conversación son 20 minutos y le asesoro sobre lo que su proceso necesita.",
      en: "Hiring for your team, or does your company have a task that everybody hates and nobody has time to fix? Write to me. The first conversation takes 20 minutes, and I'll advise you on what your process needs."
    },
    whatsapp: "WhatsApp",
    email: { es: "Correo", en: "E-mail" },
    footer: ""
  },

  /* ------------------------------------------------------------------
     Quick view (one-screen CV): its summary and its highlights.
  ------------------------------------------------------------------ */
  cv: {
    summary: {
      es: "AI Engineer e ingeniero de software AI-native con 13 años entregando software en producción para banca, fintech, salud, gobierno y streaming. Spec-driven development con agentes de IA, flujos multiagente e IA sobre documentos y datos. Llevo productos de cero a producción: backend, web, Android nativo, infraestructura cloud y CI/CD. Único ingeniero de Vortex, un PaaS multi-tenant en producción, y creador de Tenshi, un AI SaaS Framework de código abierto con RAG, agentes de IA y servidor MCP.",
      en: "AI Engineer and AI-native software engineer with 13 years shipping production software for banking, fintech, healthcare, government and streaming. Spec-driven development with AI coding agents, multi-agent workflows and AI grounded in documents and data. I take products from zero to production: backend, web, native Android, cloud infrastructure and CI/CD. Sole engineer of Vortex, a multi-tenant PaaS in production, and creator of Tenshi, an open-source AI SaaS framework with RAG, AI agents and an MCP server."
    },
    highlights: [
      {
        es: "Sistema de preventa con IA (plugin y skills de Claude Code) sobre 1 400+ cotizaciones: de 4–8 horas a unos 20 minutos por cotización.",
        en: "AI pre-sales system (Claude Code plugin and skills) grounded in 1,400+ quotes: from 4–8 hours to about 20 minutes per quote."
      },
      {
        es: "Vortex: único ingeniero; 4 aplicaciones en producción, ~1 890 pruebas de backend y ~1 190 de Android, despliegues zero-downtime.",
        en: "Vortex: sole engineer; 4 applications in production, ~1,890 backend and ~1,190 Android tests, zero-downtime deploys."
      },
      {
        es: "Tenshi 2.0: AI SaaS Framework de código abierto con RAG, agentes que se reanudan, MCP y 1 600+ pruebas en CI, con un curso en video en español e inglés.",
        en: "Tenshi 2.0: open-source AI SaaS framework with RAG, resumable agents, MCP and 1,600+ tests in CI, plus a video course in English and Spanish."
      },
      {
        es: "Tableros de una plataforma de identidad del Gobierno de Jamaica: 40+ módulos rediseñados y hallazgos de pentest corregidos.",
        en: "Dashboards of a Government of Jamaica identity platform: 40+ modules redesigned and penetration-test findings remediated."
      },
      {
        es: "6 microservicios multi-tenant en C# (.NET 8) sobre AWS, usados por clientes Android, iOS y web.",
        en: "6 multi-tenant microservices in C# (.NET 8) on AWS, used by Android, iOS and web clients."
      },
      {
        es: "Único ingeniero de backend de Vitalink, un marketplace de salud: ~150 rutas, JWT/RBAC, pagos con CyberSource, AWS.",
        en: "Sole backend engineer of Vitalink, a healthcare marketplace: ~150 routes, JWT/RBAC, CyberSource payments, AWS."
      },
      {
        es: "Prueba de concepto RTK/GNSS en Android con menos de 20 cm de error, que ayudó a ganar un contrato de siete cifras.",
        en: "An RTK/GNSS Android proof of concept with under 20 cm accuracy that helped win a seven-figure contract."
      },
      {
        es: "App fintech con 32 000+ descargas y apps bancarias con 220 000+ descargas acumuladas.",
        en: "A fintech app with 32,000+ downloads and banking apps with 220,000+ cumulative downloads."
      },
      {
        es: "Las aventuras de Ari y Orbi: serie animada de ciencia dibujada con código en 2.5D, con un plugin de Claude Code que lleva el proceso del guion a la entrega; antes probé 16 estilos, incluido 3D completo en Blender. Ya están la intro y el capítulo 1.",
        en: "The Adventures of Ari and Orbi: an animated science series drawn in code in 2.5D, with a Claude Code plugin that runs the process from script to delivery; before that I tested 16 styles, including full 3D in Blender. The intro and chapter 1 are done."
      }
    ]
  }
};
