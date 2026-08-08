export type Lang = "en" | "es";

export interface Project {
  id: string;
  index: string;
  title: string;
  category: string;
  metric: string;
  description: string;
  details: string[];
  stack: string[];
  outcome: string;
}

export interface Role {
  period: string;
  role: string;
  company: string;
  location: string;
  bullets: string[];
}

export interface Metric {
  value: number;
  suffix: string;
  label: string;
}

export interface SkillGroup {
  title: string;
  skills: string[];
}

export interface Content {
  langName: string;
  nav: { work: string; about: string; contact: string; available: string; menu: string; close: string };
  hero: {
    nameTop: string;
    nameBottom: string;
    roleHighlight: string;
    role: string;
    tagline: string;
    location: string;
    available: string;
    since: string;
    scroll: string;
    coords: string;
  };
  about: {
    heading: string;
    statementLead: string;
    statementRest: string;
    highlight: string;
    facts: { label: string; values: string[] }[];
  };
  projects: {
    heading: string;
    count: string;
    openLabel: string;
    closeLabel: string;
    outcomeLabel: string;
    stackLabel: string;
    items: Project[];
  };
  pipeline: {
    heading: string;
    statement: string;
    note: string;
    nodes: { label: string; sub: string }[];
    badge: string;
  };
  metrics: { heading: string; items: Metric[]; footnote: string };
  experience: { heading: string; roles: Role[] };
  skills: { heading: string; groups: SkillGroup[] };
  contact: {
    line1: string;
    line2: string;
    availability: string;
    channels: { label: string; value: string; href: string }[];
    note: string;
  };
  footer: { rights: string; location: string; stack: string; backTop: string };
}

const skillGroups: SkillGroup[] = [
  {
    title: "Development",
    skills: ["TypeScript / JavaScript", "React", "Node.js", "SQL / PostgreSQL", "GitHub", "REST APIs", "JSON"],
  },
  {
    title: "AI & Agent Orchestration",
    skills: [
      "Claude / Anthropic API",
      "OpenAI / Codex",
      "Gemini",
      "OpenRouter",
      "MCP Servers",
      "RAG Pipelines",
      "Prompt Engineering",
      "Vertex AI",
    ],
  },
  {
    title: "Automation & Integrations",
    skills: ["n8n", "Webhooks", "OAuth", "Tampermonkey", "Fireflies.ai", "AI-assisted Workflows"],
  },
  {
    title: "Cloud & Infrastructure",
    skills: ["Google Cloud", "Cloudflare — Access, R2, Workers", "Vercel AI Gateway", "Docker Compose", "Supabase", "Neon"],
  },
  {
    title: "Platforms & IT",
    skills: ["Odoo CRM/ERP", "Google Workspace", "Microsoft 365", "NinjaOne", "Endpoint Management", "ITAM"],
  },
  {
    title: "Networking, Servers & Security",
    skills: ["Tailscale", "VPN / MFA / Duo", "FortiGate / Palo Alto", "Windows Server", "Linux (openSUSE)", "Synology NAS"],
  },
];

const marquee: string[] = [
  "AI Agents",
  "MCP Servers",
  "RAG Pipelines",
  "n8n",
  "Odoo CRM",
  "Cloudflare",
  "Google Cloud",
  "Node.js",
  "Supabase",
  "Automation",
  "Vertex AI",
  "Workflows",
];

const en: Content = {
  langName: "EN",
  nav: {
    work: "Work",
    about: "About",
    contact: "Contact",
    available: "Available for work",
    menu: "Menu",
    close: "Close",
  },
  hero: {
    nameTop: "ARTURO",
    nameBottom: "GALLARDO",
    roleHighlight: "AI-First",
    role: " Technology Builder & Automation Engineer",
    tagline:
      "I turn business objectives into production-ready AI and automation — shipped end to end, autonomously, and measured in operational impact.",
    location: "Guadalajara, MX",
    available: "Available for work",
    since: "Building since 2017",
    scroll: "Scroll",
    coords: "20.67°N · 103.35°W",
  },
  about: {
    heading: "About",
    statementLead:
      "I’m a technology builder with a hands-on, autonomous profile. I take a business objective and independently ship a working, production-ready solution — integrating ERP/CRM platforms, AI models, cloud infrastructure, and automation, ",
    statementRest: "without relying on external development teams.",
    highlight: "end to end",
    facts: [
      {
        label: "Education",
        values: [
          "Systems / Computer Engineering — Tecnológico Superior de Jalisco Zapopan · 2016–2022",
          "Informatic Technologist — CETI · 2012–2016",
        ],
      },
      { label: "Languages", values: ["Spanish — native", "English — B2 professional"] },
      { label: "Based in", values: ["Guadalajara, Jalisco, Mexico", "Remote-friendly"] },
    ],
  },
  projects: {
    heading: "Selected Work",
    count: "06",
    openLabel: "Open case",
    closeLabel: "Close",
    outcomeLabel: "Outcome",
    stackLabel: "Stack",
    items: [
      {
        id: "mcp-odoo",
        index: "01",
        title: "Custom MCP for Odoo",
        category: "AI · Integration",
        metric: "Real-time ERP access for AI agents",
        description:
          "A Model Context Protocol server that lets AI agents query and interact with live Odoo ERP/CRM data — a RAG-style architecture grounding generative AI in real business context.",
        details: [
          "MCP server exposing live Odoo business data",
          "RAG-style context augmentation for AI agents",
          "Bridges generative AI with operational business context",
        ],
        stack: ["Node.js", "MCP", "Odoo", "RAG", "Anthropic API"],
        outcome: "AI agents query production ERP/CRM data in real time.",
      },
      {
        id: "linkedin-pipeline",
        index: "02",
        title: "LinkedIn → n8n → AI → Odoo",
        category: "Automation Pipeline",
        metric: "4h manual → ~8s per lead",
        description:
          "An end-to-end prospecting automation: a Tampermonkey button extracts public LinkedIn data, triggers an n8n pipeline, AI cleans and enriches it, and the lead registers directly in Odoo CRM.",
        details: [
          "From 4 hours of manual daily work to ~8 seconds per lead",
          "10–20 leads processed per week",
          "Lead registered directly in Odoo CRM",
        ],
        stack: ["Tampermonkey", "n8n", "Odoo CRM", "OpenRouter", "AI cleaning"],
        outcome: "Prospecting time collapsed from hours to seconds.",
      },
      {
        id: "fullstack-ai",
        index: "03",
        title: "Full-Stack AI Systems",
        category: "AI Applications",
        metric: "Design → production, autonomously",
        description:
          "Frontend and backend AI applications architected and deployed autonomously, from design to production — for real business workflows.",
        details: [
          "Full-stack architecture and deployment",
          "Cloud-native: Workers, Supabase, Neon",
          "AI-assisted development, AI-first design",
        ],
        stack: ["Node.js", "Cloudflare Workers", "Supabase", "Neon", "Claude Code", "OpenRouter", "Orca", "StageWise"],
        outcome: "AI-first applications shipped from design to production.",
      },
      {
        id: "html-signatures",
        index: "04",
        title: "Corporate HTML Signatures",
        category: "Internal Tool",
        metric: "~1 week → under 1 minute",
        description:
          "A corporate email signature generator powered by Google Sheets and Drive, with assets hosted on Cloudflare R2 — individual and batch generation.",
        details: [
          "From ~1 week of manual work to seconds",
          "Individual and batch generation",
          "Assets served from Cloudflare R2",
        ],
        stack: ["Google Sheets", "Google Drive", "Cloudflare R2", "HTML/CSS"],
        outcome: "A one-week process now takes seconds.",
      },
      {
        id: "ninjaone",
        index: "05",
        title: "NinjaOne Endpoint Management",
        category: "IT Operations",
        metric: "~100 endpoints · 5 policies",
        description:
          "Central endpoint management platform deployed for ~100 endpoints — 80 Mac, 20 Windows, iPhone — with 5 management policies and negotiated commercial terms.",
        details: [
          "~100 endpoints: 80 Mac, 20 Windows, iPhone",
          "5 management policies designed",
          "ITAM module negotiated at near-zero cost",
        ],
        stack: ["NinjaOne", "ITAM", "MDM", "Windows", "macOS"],
        outcome: "Full endpoint visibility and control in one platform.",
      },
      {
        id: "hr-incidents",
        index: "06",
        title: "HR Incidents Form",
        category: "Internal Automation",
        metric: "Pilot · ~15 leaders",
        description:
          "An internal HR incidents form built with n8n Forms and Cloudflare Access — leader-only access, automatic user detection, and dynamic employee synchronization from Google Sheets.",
        details: [
          "Leader-only access via Cloudflare Access",
          "Automatic user detection",
          "Dynamic employee sync from Google Sheets",
        ],
        stack: ["n8n Forms", "Cloudflare Access", "Google Sheets"],
        outcome: "~15 leaders running HR incident intake in pilot.",
      },
    ],
  },
  pipeline: {
    heading: "From Objective to Production",
    statement:
      "One pipeline, live in production: public data in, a clean business record out — in seconds. A signature automation from the current role at 121 LLC.",
    note: "LinkedIn → n8n → AI → Odoo CRM · loop",
    nodes: [
      { label: "LinkedIn", sub: "Public prospect data" },
      { label: "n8n", sub: "Trigger · clean" },
      { label: "AI", sub: "Enrich · score" },
      { label: "Odoo CRM", sub: "Lead registered" },
    ],
    badge: "~8s",
  },
  metrics: {
    heading: "Measured Impact",
    items: [
      { value: 8, suffix: "s", label: "per lead — from 4h of manual daily work" },
      { value: 100, suffix: "+", label: "endpoints managed under one platform" },
      { value: 96, suffix: "%", label: "SLA compliance at Toka Internacional" },
      { value: 30, suffix: "+", label: "meetings summarized per month, one license" },
    ],
    footnote: "Email signatures: from ~1 week to under 1 minute. Energy: ~20% saved in the Synology migration.",
  },
  experience: {
    heading: "Experience",
    roles: [
      {
        period: "Dec 2025 — Present",
        role: "IT & AI Systems Builder",
        company: "121 LLC USA",
        location: "Hybrid",
        bullets: [
          "Shipped production AI and automation end to end — from prospecting pipelines to internal tools",
          "Custom MCP server for Odoo; RAG-style AI grounded in live business data",
          "Self-hosted n8n as the internal automation platform; NinjaOne deployed for ~100 endpoints",
        ],
      },
      {
        period: "Jan 2024 — Dec 2025",
        role: "IT Engineer",
        company: "GNP",
        location: "Guadalajara",
        bullets: [
          "Administered Google Workspace across the organization",
          "Windows technical support: performance, security, and functionality",
          "Preventive and corrective maintenance to keep equipment available",
        ],
      },
      {
        period: "Jun 2022 — Jan 2024",
        role: "IT Support Engineer",
        company: "Toka Internacional",
        location: "Guadalajara",
        bullets: [
          "Administered Active Directory, user accounts, and permissions",
          "Specialized support: GlobalProtect, Duo, Microsoft Authenticator, Microsoft 365",
          "96% SLA compliance; top-tier ticket resolution volume",
        ],
      },
      {
        period: "Feb 2017 — Feb 2021",
        role: "IT Manager",
        company: "Asia Robótica",
        location: "Guadalajara",
        bullets: [
          "Formalized the IT department; servers, networks, hosting, and databases",
          "Implemented network infrastructure: FortiGate, Ubiquiti, TP-Link, Asus",
          "Data migration to Synology NAS — ~20% energy reduction",
        ],
      },
    ],
  },
  skills: {
    heading: "Capabilities",
    groups: skillGroups,
  },
  contact: {
    line1: "Let’s",
    line2: "Build",
    availability: "Currently available for new projects and opportunities.",
    channels: [
      { label: "Email", value: "arturogallardojr@hotmail.com", href: "mailto:arturogallardojr@hotmail.com" },
      { label: "WhatsApp / Phone", value: "+52 33 3958 2488", href: "https://wa.me/523339582488" },
      {
        label: "LinkedIn",
        value: "in/arturo-javier-gallardo-ruvalcaba",
        href: "https://www.linkedin.com/in/arturo-javier-gallardo-ruvalcaba/",
      },
      { label: "GitHub", value: "github.com/ArturoGallardoR", href: "https://github.com/ArturoGallardoR" },
    ],
    note: "No CV download — the work speaks here.",
  },
  footer: {
    rights: "© 2026 Arturo Javier Gallardo Ruvalcaba",
    location: "Guadalajara, Jalisco, Mexico",
    stack: "React · GSAP · Lenis · Remotion",
    backTop: "Back to top",
  },
};

const es: Content = {
  langName: "ES",
  nav: {
    work: "Proyectos",
    about: "Sobre mí",
    contact: "Contacto",
    available: "Disponible para trabajar",
    menu: "Menú",
    close: "Cerrar",
  },
  hero: {
    nameTop: "ARTURO",
    nameBottom: "GALLARDO",
    roleHighlight: "AI-First",
    role: " Technology Builder & Automation Engineer",
    tagline:
      "Convierto objetivos de negocio en soluciones de IA y automatización listas para producción — entregadas de principio a fin, de forma autónoma y medibles en impacto operativo.",
    location: "Guadalajara, MX",
    available: "Disponible para trabajar",
    since: "Construyendo desde 2017",
    scroll: "Desliza",
    coords: "20.67°N · 103.35°W",
  },
  about: {
    heading: "Sobre mí",
    statementLead:
      "Soy un technology builder con perfil práctico y autónomo. Tomo un objetivo de negocio y entrego de forma independiente una solución funcional y lista para producción — integrando plataformas ERP/CRM, modelos de IA, infraestructura en la nube y automatización, ",
    statementRest: "sin depender de equipos externos de desarrollo.",
    highlight: "de principio a fin",
    facts: [
      {
        label: "Educación",
        values: [
          "Ingeniería en Sistemas Computacionales — Tecnológico Superior de Jalisco Zapopan · 2016–2022",
          "Técnico en Informática — CETI · 2012–2016",
        ],
      },
      { label: "Idiomas", values: ["Español — nativo", "Inglés — B2 profesional"] },
      { label: "Ubicación", values: ["Guadalajara, Jalisco, México", "Remoto-friendly"] },
    ],
  },
  projects: {
    heading: "Trabajo Seleccionado",
    count: "06",
    openLabel: "Abrir caso",
    closeLabel: "Cerrar",
    outcomeLabel: "Resultado",
    stackLabel: "Stack",
    items: [
      {
        id: "mcp-odoo",
        index: "01",
        title: "MCP personalizado para Odoo",
        category: "IA · Integración",
        metric: "Acceso ERP en tiempo real para agentes de IA",
        description:
          "Un servidor de Model Context Protocol que permite a los agentes de IA consultar e interactuar con datos vivos del ERP/CRM Odoo — una arquitectura estilo RAG que ancla la IA generativa en el contexto real del negocio.",
        details: [
          "Servidor MCP que expone datos vivos de negocio de Odoo",
          "Aumento de contexto estilo RAG para agentes de IA",
          "Conecta la IA generativa con el contexto operativo del negocio",
        ],
        stack: ["Node.js", "MCP", "Odoo", "RAG", "Anthropic API"],
        outcome: "Los agentes de IA consultan datos de ERP/CRM en producción en tiempo real.",
      },
      {
        id: "linkedin-pipeline",
        index: "02",
        title: "LinkedIn → n8n → IA → Odoo",
        category: "Pipeline de automatización",
        metric: "4h manual → ~8s por lead",
        description:
          "Una automatización de prospección de principio a fin: un botón de Tampermonkey extrae datos públicos de LinkedIn, dispara un pipeline en n8n, la IA limpia y enriquece la información, y el lead se registra directamente en Odoo CRM.",
        details: [
          "De 4 horas de trabajo manual diario a ~8 segundos por lead",
          "10–20 leads procesados por semana",
          "Lead registrado directamente en Odoo CRM",
        ],
        stack: ["Tampermonkey", "n8n", "Odoo CRM", "OpenRouter", "Limpieza con IA"],
        outcome: "El tiempo de prospección pasó de horas a segundos.",
      },
      {
        id: "fullstack-ai",
        index: "03",
        title: "Sistemas Full-Stack de IA",
        category: "Aplicaciones de IA",
        metric: "Diseño → producción, de forma autónoma",
        description:
          "Aplicaciones de IA frontend y backend diseñadas y desplegadas de forma autónoma, del diseño a la producción — para flujos de trabajo reales de negocio.",
        details: [
          "Arquitectura y despliegue full-stack",
          "Cloud-native: Workers, Supabase, Neon",
          "Desarrollo asistido por IA, diseño AI-first",
        ],
        stack: ["Node.js", "Cloudflare Workers", "Supabase", "Neon", "Claude Code", "OpenRouter", "Orca", "StageWise"],
        outcome: "Aplicaciones AI-first entregadas del diseño a la producción.",
      },
      {
        id: "html-signatures",
        index: "04",
        title: "Firmas HTML Corporativas",
        category: "Herramienta interna",
        metric: "~1 semana → menos de 1 minuto",
        description:
          "Un generador de firmas de correo corporativas impulsado por Google Sheets y Drive, con activos alojados en Cloudflare R2 — generación individual y por lotes.",
        details: [
          "De ~1 semana de trabajo manual a segundos",
          "Generación individual y por lotes",
          "Activos servidos desde Cloudflare R2",
        ],
        stack: ["Google Sheets", "Google Drive", "Cloudflare R2", "HTML/CSS"],
        outcome: "Un proceso de una semana ahora toma segundos.",
      },
      {
        id: "ninjaone",
        index: "05",
        title: "Gestión de Endpoints con NinjaOne",
        category: "Operaciones de TI",
        metric: "~100 endpoints · 5 políticas",
        description:
          "Plataforma central de gestión de endpoints desplegada para ~100 endpoints — 80 Mac, 20 Windows, iPhone — con 5 políticas de gestión y términos comerciales negociados.",
        details: [
          "~100 endpoints: 80 Mac, 20 Windows, iPhone",
          "5 políticas de gestión diseñadas",
          "Módulo ITAM negociado a costo casi nulo",
        ],
        stack: ["NinjaOne", "ITAM", "MDM", "Windows", "macOS"],
        outcome: "Visibilidad y control total de endpoints en una sola plataforma.",
      },
      {
        id: "hr-incidents",
        index: "06",
        title: "Formulario de Incidentes de RH",
        category: "Automatización interna",
        metric: "Piloto · ~15 líderes",
        description:
          "Un formulario interno de incidentes de RH construido con n8n Forms y Cloudflare Access — acceso solo para líderes, detección automática de usuario y sincronización dinámica de empleados desde Google Sheets.",
        details: [
          "Acceso solo para líderes vía Cloudflare Access",
          "Detección automática de usuario",
          "Sincronización dinámica de empleados desde Google Sheets",
        ],
        stack: ["n8n Forms", "Cloudflare Access", "Google Sheets"],
        outcome: "~15 líderes usando la captura de incidentes de RH en piloto.",
      },
    ],
  },
  pipeline: {
    heading: "Del Objetivo a la Producción",
    statement:
      "Un pipeline, vivo en producción: entran datos públicos, sale un registro limpio de negocio — en segundos. Una automatización insignia del rol actual en 121 LLC.",
    note: "LinkedIn → n8n → IA → Odoo CRM · loop",
    nodes: [
      { label: "LinkedIn", sub: "Datos públicos de prospectos" },
      { label: "n8n", sub: "Trigger · limpieza" },
      { label: "IA", sub: "Enriquecer · puntuar" },
      { label: "Odoo CRM", sub: "Lead registrado" },
    ],
    badge: "~8s",
  },
  metrics: {
    heading: "Impacto Medido",
    items: [
      { value: 8, suffix: "s", label: "por lead — desde 4h de trabajo manual diario" },
      { value: 100, suffix: "+", label: "endpoints gestionados bajo una sola plataforma" },
      { value: 96, suffix: "%", label: "cumplimiento de SLA en Toka Internacional" },
      { value: 30, suffix: "+", label: "reuniones resumidas al mes, una sola licencia" },
    ],
    footnote: "Firmas de correo: de ~1 semana a menos de 1 minuto. Energía: ~20% ahorrado en la migración a Synology.",
  },
  experience: {
    heading: "Experiencia",
    roles: [
      {
        period: "Dic 2025 — Actual",
        role: "IT & AI Systems Builder",
        company: "121 LLC USA",
        location: "Híbrido",
        bullets: [
          "Entregó IA y automatización en producción de principio a fin — de pipelines de prospección a herramientas internas",
          "Servidor MCP personalizado para Odoo; IA estilo RAG anclada en datos vivos del negocio",
          "n8n autogestionado como plataforma de automatización interna; NinjaOne desplegado para ~100 endpoints",
        ],
      },
      {
        period: "Ene 2024 — Dic 2025",
        role: "Ingeniero de TI",
        company: "GNP",
        location: "Guadalajara",
        bullets: [
          "Administró Google Workspace en toda la organización",
          "Soporte técnico Windows: rendimiento, seguridad y funcionalidad",
          "Mantenimiento preventivo y correctivo para mantener la disponibilidad de los equipos",
        ],
      },
      {
        period: "Jun 2022 — Ene 2024",
        role: "Ingeniero de Soporte TI",
        company: "Toka Internacional",
        location: "Guadalajara",
        bullets: [
          "Administró Active Directory, cuentas de usuario y permisos",
          "Soporte especializado: GlobalProtect, Duo, Microsoft Authenticator, Microsoft 365",
          "96% de cumplimiento de SLA; entre los mejores en volumen de tickets resueltos",
        ],
      },
      {
        period: "Feb 2017 — Feb 2021",
        role: "Gerente de TI",
        company: "Asia Robótica",
        location: "Guadalajara",
        bullets: [
          "Formalizó el departamento de TI; servidores, redes, hosting y bases de datos",
          "Implementó infraestructura de red: FortiGate, Ubiquiti, TP-Link, Asus",
          "Migración de datos a Synology NAS — ~20% de ahorro energético",
        ],
      },
    ],
  },
  skills: {
    heading: "Capacidades",
    groups: skillGroups,
  },
  contact: {
    line1: "Construyamos",
    line2: "Algo Grande",
    availability: "Actualmente disponible para nuevos proyectos y oportunidades.",
    channels: [
      { label: "Correo", value: "arturogallardojr@hotmail.com", href: "mailto:arturogallardojr@hotmail.com" },
      { label: "WhatsApp / Teléfono", value: "+52 33 3958 2488", href: "https://wa.me/523339582488" },
      {
        label: "LinkedIn",
        value: "in/arturo-javier-gallardo-ruvalcaba",
        href: "https://www.linkedin.com/in/arturo-javier-gallardo-ruvalcaba/",
      },
      { label: "GitHub", value: "github.com/ArturoGallardoR", href: "https://github.com/ArturoGallardoR" },
    ],
    note: "Sin descarga de CV — el trabajo habla aquí.",
  },
  footer: {
    rights: "© 2026 Arturo Javier Gallardo Ruvalcaba",
    location: "Guadalajara, Jalisco, México",
    stack: "React · GSAP · Lenis · Remotion",
    backTop: "Volver arriba",
  },
};

export const content: Record<Lang, Content> = { en, es };
export const marqueeItems = marquee;
