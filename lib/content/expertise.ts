import type { L } from "@/lib/i18n/config";
import type { BrandIcon } from "@/lib/brand-icons";

export type Specialty = {
  number: string;
  title: string;
  description: L;
  items: L<string[]>;
  /** Supporting skill rather than a core area. */
  complementary?: boolean;
};

export const specialties: Specialty[] = [
  {
    number: "01",
    title: "AI-Driven Development",
    description: {
      pt: "Desenvolvimento de software com inteligência artificial integrada ao fluxo de trabalho, da ideia à validação.",
      en: "Software development with AI built into the workflow, from the first idea to validation.",
    },
    items: {
      pt: ["Planejamento assistido por IA", "Especificação técnica", "Geração e revisão de código", "Refatoração", "Debugging", "Organização de projetos", "Validação de implementação", "Full Stack assistido por IA"],
      en: ["AI-assisted planning", "Technical specification", "Code generation and review", "Refactoring", "Debugging", "Project organization", "Implementation validation", "AI-assisted full stack"],
    },
  },
  {
    number: "02",
    title: "Prompt Engineering",
    description: {
      pt: "Engenharia de prompts e estruturação de instruções para modelos de IA, com foco em saídas confiáveis.",
      en: "Prompt engineering and instruction design for AI models, focused on reliable outputs.",
    },
    items: {
      pt: ["System prompts", "Papéis e contexto", "Templates reutilizáveis", "Handlebars e variáveis {{ }}", "Saídas estruturadas: JSON, Markdown, PDF", "Few-shot prompting", "Raciocínio estruturado", "Redução de alucinações", "Validação de respostas", "Regras contra invenção de dados", "Context engineering"],
      en: ["System prompts", "Roles and context", "Reusable templates", "Handlebars and {{ }} variables", "Structured outputs: JSON, Markdown, PDF", "Few-shot prompting", "Structured reasoning", "Hallucination reduction", "Response validation", "No-fabrication rules", "Context engineering"],
    },
  },
  {
    number: "03",
    title: "AI Development & Integration",
    description: {
      pt: "Funcionalidades e integrações que colocam modelos de linguagem e IA generativa dentro de produtos e processos.",
      en: "Features and integrations that put language models and generative AI inside products and processes.",
    },
    items: {
      pt: ["APIs de IA", "Agentes inteligentes", "MCP", "Integrações com ferramentas externas", "Aplicações com LLMs", "Assistentes inteligentes", "IA generativa de imagem e vídeo", "Voz e áudio com ElevenLabs"],
      en: ["AI APIs", "Intelligent agents", "MCP", "External tool integrations", "LLM-powered applications", "Smart assistants", "Generative image and video", "Voice and audio with ElevenLabs"],
    },
  },
  {
    number: "04",
    title: "Intelligent Automation",
    description: {
      pt: "Automação de processos empresariais que elimina tarefas manuais e repetitivas.",
      en: "Business process automation that removes manual, repetitive work.",
    },
    items: {
      pt: ["Workflows com n8n", "Integração de APIs", "Planilhas e bancos de dados", "Processamento de dados", "Python", "Playwright", "PyAutoGUI", "Relatórios automatizados", "Agentes que executam operações"],
      en: ["n8n workflows", "API integration", "Spreadsheets and databases", "Data processing", "Python", "Playwright", "PyAutoGUI", "Automated reports", "Agents that run operations"],
    },
  },
  {
    number: "05",
    title: "Full Stack Development",
    description: {
      pt: "Sistemas completos, da interface ao banco de dados, com autenticação, testes e deploy.",
      en: "Complete systems, from interface to database, with authentication, testing and deployment.",
    },
    items: {
      pt: ["Interfaces", "Aplicações web", "APIs REST", "Bancos de dados", "Autenticação", "Controle de acesso", "Integrações", "Arquitetura", "Testes", "Deploy"],
      en: ["Interfaces", "Web applications", "REST APIs", "Databases", "Authentication", "Access control", "Integrations", "Architecture", "Testing", "Deployment"],
    },
  },
  {
    number: "06",
    title: "Infrastructure & Deployment",
    description: {
      pt: "Competência complementar: servidores próprios, publicação e operação das aplicações — inclusive com agentes de IA via MCP.",
      en: "Complementary skill: self-managed servers, shipping and running applications — including with AI agents over MCP.",
    },
    items: {
      pt: ["VPS Linux", "Ubuntu Server", "Dokploy", "Vercel", "Nginx", "PM2", "Git e GitHub", "Serviços self-hosted", "MCP para operações e deploy"],
      en: ["Linux VPS", "Ubuntu Server", "Dokploy", "Vercel", "Nginx", "PM2", "Git and GitHub", "Self-hosted services", "MCP for ops and deployment"],
    },
    complementary: true,
  },
];

/** Generic line glyphs for tools whose logos aren't used (no brand marks are recreated by hand). */
export type ToolGlyph = "spark" | "chat" | "terminal" | "trace" | "agents";

export type Tool = { name: string; brand?: BrandIcon; glyph?: ToolGlyph };
export type ToolGroup = { title: string; tools: Tool[] };

export const toolkit: ToolGroup[] = [
  {
    title: "AI Coding & Development",
    tools: [
      { name: "Claude Code", brand: "claude" },
      { name: "OpenAI Codex", glyph: "terminal" },
      { name: "Cursor", brand: "cursor" },
    ],
  },
  {
    title: "AI Assistants & Models",
    tools: [
      { name: "Claude", brand: "claude" },
      { name: "ChatGPT", glyph: "chat" },
      { name: "Gemini", brand: "gemini" },
    ],
  },
  {
    title: "AI Engineering & Integrations",
    tools: [
      { name: "ElevenLabs", brand: "elevenlabs" },
      { name: "Langfuse", glyph: "trace" },
      { name: "MCP", brand: "mcp" },
      { name: "AI Agents", glyph: "agents" },
      { name: "Generative AI", glyph: "spark" },
    ],
  },
];

export type StackCategory = { id: string; title: L; items: string[] };

export const stackCategories: StackCategory[] = [
  {
    id: "frontend",
    title: { pt: "Front-end", en: "Front-end" },
    items: ["React", "Next.js", "TypeScript", "JavaScript", "HTML", "CSS", "Tailwind CSS", "GSAP", "Lenis", "Framer Motion", "Three.js", "React Three Fiber"],
  },
  {
    id: "backend",
    title: { pt: "Back-end", en: "Back-end" },
    items: ["Node.js", "Express", "Python", "Laravel", "Prisma", "JWT", "RBAC"],
  },
  {
    id: "data",
    title: { pt: "Banco de dados e dados", en: "Databases & data" },
    items: ["PostgreSQL", "MySQL", "SQLite", "Supabase", "Firebase"],
  },
  {
    id: "automation",
    title: { pt: "Automação e integração", en: "Automation & integration" },
    items: ["n8n", "Playwright", "PyAutoGUI", "Meta Ads API", "Google Sheets", "MCP"],
  },
  {
    id: "tools",
    title: { pt: "Testes e ferramentas", en: "Testing & tools" },
    items: ["Jest", "Playwright", "Streamlit", "SheetJS", "Chart.js", "Remotion"],
  },
];

export type InfraGroup = { title: L; items: L<string[]> };

/** Complementary skill, kept apart from the programming stack. */
export const infrastructure: InfraGroup[] = [
  { title: { pt: "Servidores", en: "Servers" }, items: { pt: ["VPS Linux", "Ubuntu Server", "Nginx", "PM2"], en: ["Linux VPS", "Ubuntu Server", "Nginx", "PM2"] } },
  { title: { pt: "Publicação", en: "Deployment" }, items: { pt: ["Vercel", "Dokploy", "Docker"], en: ["Vercel", "Dokploy", "Docker"] } },
  { title: { pt: "Versionamento", en: "Version control" }, items: { pt: ["Git", "GitHub"], en: ["Git", "GitHub"] } },
  { title: { pt: "Operação", en: "Operations" }, items: { pt: ["Serviços self-hosted", "MCP para operações e deploy"], en: ["Self-hosted services", "MCP for ops and deployment"] } },
];
