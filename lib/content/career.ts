import type { L } from "@/lib/i18n/config";

export type Highlight = { title: L; text: L; tags?: string[] };

export type Experience = {
  company: string;
  role: L;
  period: L;
  current?: boolean;
  summary: L;
  responsibilities?: L<string[]>;
  highlights?: Highlight[];
};

export const experiences: Experience[] = [
  {
    company: "HelpTech / Help Multas",
    role: { pt: "Desenvolvedor Web", en: "Web Developer" },
    period: { pt: "Mar 2026 — Atual", en: "Mar 2026 — Present" },
    current: true,
    summary: {
      pt: "Atuação no desenvolvimento do Agiliza, sistema interno da Help Multas, em funcionalidades de front-end e back-end com inteligência artificial integrada ao fluxo de programação. Também realizo suporte e acompanhamento do Turbo CRM, produto da HelpTech.",
      en: "Building Agiliza, Help Multas' internal system, across front-end and back-end features with AI built into the programming workflow. I also support and follow up on Turbo CRM, a HelpTech product.",
    },
    responsibilities: {
      pt: [
        "Desenvolvimento e manutenção do Agiliza",
        "Desenvolvimento Full Stack assistido por IA",
        "Ferramentas de IA como parte central do processo de programação",
        "Suporte ao Turbo CRM",
        "Automação de processos internos",
        "Participação em soluções e melhorias tecnológicas",
        "Apoio na produção de criativos e conteúdos com IA generativa",
      ],
      en: [
        "Building and maintaining Agiliza",
        "AI-assisted full stack development",
        "AI tools as a core part of the programming process",
        "Turbo CRM support",
        "Internal process automation",
        "Contributing to technology solutions and improvements",
        "Helping produce creatives and content with generative AI",
      ],
    },
  },
  {
    company: "Freelancer",
    role: { pt: "Desenvolvedor Full Stack e Automação com IA", en: "Full Stack & AI Automation Developer" },
    period: { pt: "Atual", en: "Present" },
    current: true,
    summary: {
      pt: "Projetos independentes de desenvolvimento, automação e IA aplicados a empresas reais.",
      en: "Independent development, automation and AI projects for real businesses.",
    },
    highlights: [
      {
        title: { pt: "Prompt de análise de DRE", en: "Income statement analysis prompt" },
        text: {
          pt: "Template de prompt reutilizável com metodologia de projeção sazonal, regras para evitar invenção de dados e saída padronizada em dois relatórios PDF. Aplicado em diferentes empresas.",
          en: "Reusable prompt template with a seasonal projection method, rules against fabricated data and standardized output as two PDF reports. Applied across different companies.",
        },
        tags: ["Prompt Engineering", "PDF"],
      },
      {
        title: { pt: "Dashboards executivos", en: "Executive dashboards" },
        text: {
          pt: "Pipeline em Python e Playwright que gera relatórios PDF com gráficos e valida automaticamente os totais antes da entrega.",
          en: "Python and Playwright pipeline that generates PDF reports with charts and automatically validates totals before delivery.",
        },
        tags: ["Python", "Playwright"],
      },
      {
        title: { pt: "Vogel Assessoria Contábil", en: "Vogel Assessoria Contábil" },
        text: {
          pt: "Site comercial com adequações à LGPD, participação em um ERP contábil multiempresa em Laravel implementado em fases com auxílio de IA e um CRM em Node.js, TypeScript e Prisma.",
          en: "Business website with LGPD compliance, contribution to a multi-company accounting ERP in Laravel built in phases with AI assistance, and a CRM in Node.js, TypeScript and Prisma.",
        },
        tags: ["Laravel", "Node.js", "Prisma"],
      },
      {
        title: { pt: "Bot de automação contábil", en: "Accounting automation bot" },
        text: {
          pt: "Automação em Python com Playwright e PyAutoGUI que executa login, autenticação em dois fatores e exportação de relatórios contábeis.",
          en: "Python automation with Playwright and PyAutoGUI that handles login, two-factor authentication and accounting report exports.",
        },
        tags: ["Python", "PyAutoGUI"],
      },
      {
        title: { pt: "Deploy com agentes de IA", en: "Deployment with AI agents" },
        text: {
          pt: "VPS própria com Dokploy integrada a agentes de IA via MCP, permitindo operações de deploy assistidas por IA, além de um servidor RustDesk self-hosted.",
          en: "Self-managed VPS with Dokploy connected to AI agents over MCP, enabling AI-assisted deployments, plus a self-hosted RustDesk server.",
        },
        tags: ["Linux", "Dokploy", "MCP"],
      },
      {
        title: { pt: "Automações com n8n", en: "n8n automations" },
        text: {
          pt: "Workflows que integram APIs, planilhas e bancos de dados. Exemplo: coleta das campanhas pela API da Meta Ads, cálculo de connect rate e taxa de conversão, gravação no Supabase e atualização do Google Sheets que alimenta o dashboard de resultados.",
          en: "Workflows connecting APIs, spreadsheets and databases. Example: pulling campaign data from the Meta Ads API, computing connect rate and conversion rate, storing it in Supabase and updating the Google Sheets that feeds the results dashboard.",
        },
        tags: ["n8n", "Meta API", "Supabase"],
      },
    ],
  },
  {
    company: "Chitko Soluções em Informática",
    role: { pt: "Estagiário", en: "Intern" },
    period: { pt: "Jan 2026 — Fev 2026", en: "Jan 2026 — Feb 2026" },
    summary: {
      pt: "Experiência prática em ambiente de TI e infraestrutura.",
      en: "Hands-on experience in an IT and infrastructure environment.",
    },
    responsibilities: {
      pt: ["Manutenção de computadores", "Formatação e instalação de sistemas", "Suporte técnico"],
      en: ["Computer maintenance", "System formatting and installation", "Technical support"],
    },
  },
  {
    company: "Vogel Assessoria Contábil",
    role: { pt: "Estagiário · Administrativo", en: "Intern · Administration" },
    period: { pt: "2025 — 2026", en: "2025 — 2026" },
    summary: {
      pt: "Vivência administrativa em um escritório contábil, que também abriu espaço para desenvolver as primeiras soluções digitais do escritório.",
      en: "Administrative experience at an accounting firm, which also opened the door to building the firm's first digital solutions.",
    },
    responsibilities: {
      pt: ["Rotinas administrativas", "Organização", "Atendimento e suporte ao funcionamento diário", "Participação no desenvolvimento de soluções digitais para o escritório"],
      en: ["Administrative routines", "Organization", "Customer service and day-to-day support", "Helping build digital solutions for the firm"],
    },
  },
];

export type Course = { title: L; school: string; detail: L };

export const degree = {
  title: { pt: "Engenharia de Software", en: "Software Engineering" } satisfies L,
  level: { pt: "Graduação", en: "Bachelor's degree" } satisfies L,
  school: "UGV — Centro Universitário Vale do Iguaçu",
  period: "2026 — 2029",
  status: { pt: "Cursando · 2º período", en: "In progress · 2nd semester" } satisfies L,
};

export const courses: Course[] = [
  { title: { pt: "Técnico em Informática", en: "IT Technician" }, school: "COLTEC", detail: { pt: "1.360 horas", en: "1,360 hours" } },
  { title: { pt: "Ensino Médio Completo", en: "High School Diploma" }, school: "SESI", detail: { pt: "2025", en: "2025" } },
  { title: { pt: "Gestão em Cooperativismo", en: "Cooperative Management" }, school: "SESI", detail: { pt: "1.212 horas", en: "1,212 hours" } },
  { title: { pt: "Assistente Administrativo", en: "Administrative Assistant" }, school: "SENAC", detail: { pt: "160 horas", en: "160 hours" } },
  {
    title: { pt: "Projeto de Robótica", en: "Robotics Project" },
    school: "SESI",
    detail: { pt: "Representou o colégio na etapa nacional", en: "Represented the school at the national stage" },
  },
];

export const languages = [
  { name: { pt: "Português", en: "Portuguese" } satisfies L, level: { pt: "Nativo", en: "Native" } satisfies L },
  { name: { pt: "Inglês", en: "English" } satisfies L, level: { pt: "Básico", en: "Basic" } satisfies L },
];
