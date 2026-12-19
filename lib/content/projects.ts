import type { L } from "@/lib/i18n/config";

import { shots, type Shot } from "./shots";

export type RepoLink = {
  label: L;
  url: string;
  /** Private repositories are listed without a link, so visitors never hit a 404. */
  visibility: "public" | "private";
};

export type { Shot };
export type StackGroup = { label: L; items: string[] };

/** Bento cell shape on desktop. Tablet and mobile get their own simpler layout. */
export type BentoSize = "feature" | "side" | "half" | "wide" | "narrow" | "panorama";

export type FeaturedProject = {
  slug: string;
  number: string;
  name: string;
  category: L;
  summary: L;
  description: L;
  /** Only filled when the need is documented by the product itself. */
  problem?: L;
  solution: L;
  features: L<string[]>;
  stack: StackGroup[];
  cardTech: string[];
  live?: string;
  repos: RepoLink[];
  note?: L;
  /** What I did on the project (shown as "Minha participação"). */
  participation: L;
  /** Screens captured in a local demo environment with fictitious data. */
  demo?: boolean;
  images: Shot[];
  size: BentoSize;
};

const FRONT: L = { pt: "Front-end", en: "Front-end" };
const BACK: L = { pt: "Back-end", en: "Back-end" };
const INFRA: L = { pt: "Testes e entrega", en: "Testing & delivery" };

export const featuredProjects: FeaturedProject[] = [
  {
    slug: "nodumbarber",
    number: "01",
    name: "NodumBarber",
    category: { pt: "SaaS · Gestão para barbearias", en: "SaaS · Barbershop management" },
    summary: {
      pt: "Agenda por barbeiro sem conflito de horário, checkout com pagamento dividido, planos de créditos, comissões e relatórios.",
      en: "Per-barber scheduling with no double bookings, split-payment checkout, credit plans, commissions and reports.",
    },
    description: {
      pt: "Sistema de gestão para barbearias, com foco em agenda, clientes, profissionais e operação financeira. Funciona como SaaS: cada barbearia cria a própria conta, testa por 14 dias e assina pelo próprio sistema.",
      en: "Management system for barbershops, focused on scheduling, clients, staff and financial operations. It runs as a SaaS: each shop creates its own account, gets a 14-day trial and subscribes from inside the app.",
    },
    problem: {
      pt: "Reunir agenda, caixa, clientes, planos e equipe em um só lugar, sem depender de planilhas — para o barbeiro cuidar do que importa: a cadeira.",
      en: "Bring scheduling, cash register, clients, plans and staff into one place, with no spreadsheets — so barbers can focus on what matters: the chair.",
    },
    solution: {
      pt: "Arquitetura separada em dois repositórios. O front-end em Next.js, publicado na Vercel, repassa as chamadas /api ao back-end, que concentra as regras de negócio e é o único a acessar o PostgreSQL, rodando em VPS com Dokploy. Como o navegador só conversa com o domínio do front, os cookies de sessão ficam no mesmo domínio, sem CORS.",
      en: "Split into two repositories. The Next.js front-end, hosted on Vercel, proxies /api calls to the back-end, which holds the business rules and is the only layer that touches PostgreSQL, running on a VPS with Dokploy. Since the browser only talks to the front-end domain, session cookies stay first-party, with no CORS.",
    },
    features: {
      pt: [
        "Agenda por barbeiro com prevenção de conflitos de horário no banco de dados",
        "Agendamento online feito pelo próprio cliente",
        "Checkout com pagamento dividido entre formas de pagamento",
        "Planos de pacotes com créditos e extrato por cliente",
        "Comissões, estoque, relatórios e dashboard",
        "Mensagens prontas para WhatsApp",
        "Níveis de acesso para dono, gerente e barbeiro",
        "Assinatura do SaaS com cobrança integrada ao Mercado Pago",
      ],
      en: [
        "Per-barber schedule with double-booking prevention enforced in the database",
        "Online booking made by the clients themselves",
        "Checkout with payments split across methods",
        "Package plans with credits and a per-client statement",
        "Commissions, inventory, reports and dashboard",
        "Ready-made WhatsApp messages",
        "Access levels for owner, manager and barber",
        "SaaS subscription with Mercado Pago billing",
      ],
    },
    stack: [
      { label: FRONT, items: ["Next.js 15", "React 19", "TypeScript", "Tailwind CSS 4", "Radix UI", "React Hook Form", "Zod"] },
      { label: BACK, items: ["Next.js Route Handlers", "Prisma", "PostgreSQL", "JWT", "Mercado Pago", "Web Push"] },
      { label: INFRA, items: ["Jest", "Playwright", "Vercel", "Docker", "Dokploy"] },
    ],
    cardTech: ["Next.js", "Prisma", "PostgreSQL"],
    live: "https://barber.nodumsolucoes.com/",
    repos: [
      { label: FRONT, url: "https://github.com/MarcelFMartins/barber-frontend", visibility: "private" },
      { label: BACK, url: "https://github.com/MarcelFMartins/barber-backend", visibility: "private" },
    ],
    participation: {
      pt: "Desenvolvimento de ponta a ponta, com IA no centro do processo: modelagem das regras de negócio, arquitetura em dois repositórios, front-end, back-end, testes, cobrança e publicação.",
      en: "End-to-end development with AI at the core of the process: business rules, two-repository architecture, front-end, back-end, tests, billing and deployment.",
    },
    demo: true,
    images: shots.nodumbarber,
    size: "feature",
  },
  {
    slug: "nodumstudio",
    number: "02",
    name: "NodumStudio",
    category: { pt: "SaaS · Gestão para estúdios", en: "SaaS · Beauty studio management" },
    summary: {
      pt: "Gestão completa para estúdios de beleza: agenda por profissional, financeiro, estoque com vendas e controle de acesso.",
      en: "End-to-end management for beauty studios: per-professional scheduling, finances, inventory with sales and access control.",
    },
    description: {
      pt: "Sistema completo de gestão para estúdios de beleza — manicure, salão, sobrancelhas, estética. O ramo escolhido no cadastro adapta o vocabulário e os serviços iniciais, sobre a mesma base de agenda, clientes, profissionais e controle administrativo.",
      en: "Complete management system for beauty studios — nails, hair salons, brows, aesthetics. The business type chosen at sign-up adapts the vocabulary and starter services, on top of a shared core of scheduling, clients, staff and administration.",
    },
    solution: {
      pt: "Evolução do NodumBarber para outros segmentos, com a mesma arquitetura em dois repositórios: front-end Next.js na Vercel e back-end com as regras de negócio e o PostgreSQL em VPS com Dokploy. Cobertura de testes unitários, de integração e ponta a ponta.",
      en: "An evolution of NodumBarber for other segments, sharing the same two-repository architecture: Next.js front-end on Vercel, and a back-end with the business rules and PostgreSQL on a VPS with Dokploy. Covered by unit, integration and end-to-end tests.",
    },
    features: {
      pt: [
        "Agenda por profissional com prevenção de conflitos de agendamento",
        "Agendamento online para clientes",
        "Comissões e pagamentos divididos",
        "Estoque integrado às vendas",
        "Planos de pacote",
        "Financeiro e relatórios",
        "Controle de acesso por níveis",
        "Vocabulário e serviços adaptados ao ramo do estabelecimento",
      ],
      en: [
        "Per-professional schedule with booking-conflict prevention",
        "Online booking for clients",
        "Commissions and split payments",
        "Inventory tied to sales",
        "Package plans",
        "Finance and reports",
        "Role-based access control",
        "Vocabulary and services adapted to each type of business",
      ],
    },
    stack: [
      { label: FRONT, items: ["Next.js 15", "React 19", "TypeScript", "Tailwind CSS 4", "Radix UI", "Framer Motion", "Zod"] },
      { label: BACK, items: ["Next.js Route Handlers", "Prisma", "PostgreSQL", "JWT", "Mercado Pago", "Web Push"] },
      { label: INFRA, items: ["Jest", "Playwright", "Vercel", "Docker", "Dokploy"] },
    ],
    cardTech: ["Next.js", "Tailwind 4", "Jest"],
    live: "https://studio.nodumsolucoes.com/",
    repos: [
      { label: FRONT, url: "https://github.com/MarcelFMartins/studio-frontend", visibility: "private" },
      { label: BACK, url: "https://github.com/MarcelFMartins/studio-backend", visibility: "private" },
    ],
    participation: {
      pt: "Desenvolvimento de ponta a ponta, adaptando a base do NodumBarber a outros segmentos: regras de negócio, front-end, back-end, testes e publicação, com IA no centro do processo.",
      en: "End-to-end development, adapting the NodumBarber core to other segments: business rules, front-end, back-end, tests and deployment, with AI at the core of the process.",
    },
    demo: true,
    images: shots.nodumstudio,
    size: "side",
  },
  {
    slug: "agenda-interna",
    number: "03",
    name: "Agenda Interna",
    category: { pt: "Sistema · Gestão de tarefas", en: "System · Task management" },
    summary: {
      pt: "Tarefas em tabela, quadro kanban e gráficos, com prazos, produtividade da equipe, CRM e financeiro no mesmo lugar.",
      en: "Tasks as a table, kanban board and charts, with deadlines, team productivity, CRM and finance in one place.",
    },
    description: {
      pt: "Sistema interno de gestão de tarefas e organização de equipes, com uma experiência inspirada em ferramentas modernas de produtividade. Com o uso diário, passou a reunir também CRM e controle financeiro, atendendo mais de uma empresa no mesmo ambiente.",
      en: "Internal system for task management and team organization, with an experience inspired by modern productivity tools. Through daily use it grew to include CRM and financial control, serving more than one company in the same workspace.",
    },
    problem: {
      pt: "Dar a cada tarefa um responsável e um prazo visíveis, para que atrasos e vencimentos apareçam antes de estourar.",
      en: "Give every task a visible owner and deadline, so delays and due dates surface before they blow up.",
    },
    solution: {
      pt: "Front-end estático em HTML, CSS e JavaScript puro, sem etapa de build, publicado na Vercel. As chamadas /api são repassadas a uma API em Express e PostgreSQL empacotada em Docker no Dokploy, mantendo a sessão em cookie httpOnly na mesma origem.",
      en: "Static front-end in plain HTML, CSS and JavaScript — no build step — hosted on Vercel. /api calls are proxied to an Express and PostgreSQL API packaged with Docker on Dokploy, keeping the session in a same-origin httpOnly cookie.",
    },
    features: {
      pt: [
        "Painel com gráficos e visão da equipe",
        "Tarefas em tabela, quadro kanban com arrastar e soltar e gráficos",
        "Controle de prazos, recorrências e etapas",
        "Relatório de produtividade com exportação em CSV",
        "Gestão de equipe, projetos e múltiplas empresas",
        "CRM com funil de vendas e conversas de WhatsApp",
        "Contas a pagar e a receber",
        "Sessões seguras com cookie httpOnly, senhas com bcrypt e limite de tentativas",
      ],
      en: [
        "Dashboard with charts and a team overview",
        "Tasks as a table, drag-and-drop kanban board and charts",
        "Deadlines, recurrences and stages",
        "Productivity report with CSV export",
        "Team, project and multi-company management",
        "CRM with a sales pipeline and WhatsApp conversations",
        "Accounts payable and receivable",
        "Secure sessions with httpOnly cookies, bcrypt passwords and rate limiting",
      ],
    },
    stack: [
      { label: FRONT, items: ["HTML", "CSS", "JavaScript"] },
      { label: BACK, items: ["Node.js", "Express", "PostgreSQL", "bcrypt"] },
      { label: INFRA, items: ["Vercel", "Docker", "Dokploy"] },
    ],
    cardTech: ["Node.js", "Express", "PostgreSQL"],
    live: "https://tarefas.vogelassessoriacontabil.com/",
    repos: [
      { label: FRONT, url: "https://github.com/MarcelFMartins/tarefas-front-end", visibility: "private" },
      { label: BACK, url: "https://github.com/MarcelFMartins/tarefas-back-end", visibility: "private" },
    ],
    participation: {
      pt: "Desenvolvimento de ponta a ponta, com IA no centro do processo: front-end sem framework, API em Express e PostgreSQL, segurança de sessão e publicação, evoluindo o sistema conforme o uso diário da equipe.",
      en: "End-to-end development with AI at the core of the process: framework-free front-end, Express and PostgreSQL API, session security and deployment, evolving the system with the team's daily use.",
    },
    demo: true,
    images: shots["agenda-interna"],
    size: "half",
  },
  {
    slug: "painel-dre",
    number: "04",
    name: "Painel DRE",
    category: { pt: "Dashboard · Gestão financeira", en: "Dashboard · Financial management" },
    summary: {
      pt: "Painel executivo que transforma planilhas e PDFs contábeis em indicadores, gráficos e comparativos entre períodos.",
      en: "Executive dashboard that turns accounting spreadsheets and PDFs into KPIs, charts and period comparisons.",
    },
    description: {
      pt: "Painel executivo de indicadores financeiros para análise de resultados empresariais a partir da DRE. Hoje funciona também como SaaS: cada escritório ou empresa cria a própria conta, com dados isolados.",
      en: "Executive dashboard of financial indicators for analyzing business results from income statements (DRE). It now also runs as a SaaS: each firm or company creates its own account, with isolated data.",
    },
    problem: {
      pt: "Acompanhar receita, custos, margens e o resultado de cada empresa a partir das DREs mensais — tudo em um só painel.",
      en: "Track revenue, costs, margins and each company's results from monthly income statements — all in one dashboard.",
    },
    solution: {
      pt: "Back-end em Node.js e Express com parsers que localizam as contas pelos rótulos de texto, e não pela posição das linhas, então seguem funcionando quando uma empresa tem mais ou menos subcontas. Os dados ficam em PostgreSQL (a primeira versão usava SQLite) e o front-end usa Chart.js sem dependência de CDN.",
      en: "A Node.js and Express back-end with parsers that find accounts by their text labels rather than row positions, so they keep working when a company has more or fewer sub-accounts. Data lives in PostgreSQL (the first version used SQLite) and the front-end uses Chart.js with no CDN dependency.",
    },
    features: {
      pt: [
        "Importação de planilhas e PDFs contábeis",
        "Filtros por empresa, uma ou várias ao mesmo tempo",
        "Filtros por trimestre, semestre, ano ou período personalizado",
        "Comparação com o mesmo período do ano anterior ou com o período anterior",
        "Indicadores financeiros e visualização gráfica de resultados",
        "Contas isoladas por assinante, com período de teste e cobrança",
      ],
      en: [
        "Import of accounting spreadsheets and PDFs",
        "Filter by company, one or several at once",
        "Filter by quarter, half-year, year or custom range",
        "Comparison with the same period last year or the previous period",
        "Financial indicators and charted results",
        "Isolated accounts per subscriber, with trial and billing",
      ],
    },
    stack: [
      { label: BACK, items: ["Node.js", "Express", "PostgreSQL", "SheetJS", "pdf-parse"] },
      { label: FRONT, items: ["HTML", "CSS", "JavaScript", "Chart.js"] },
    ],
    cardTech: ["Node.js", "SheetJS", "Chart.js"],
    live: "https://dre.vogelassessoriacontabil.com/",
    repos: [],
    note: {
      pt: "Código-fonte privado.",
      en: "Source code is private.",
    },
    participation: {
      pt: "Desenvolvimento de ponta a ponta, com IA no centro do processo: parsers de planilhas e PDFs, cálculo dos indicadores, painel com gráficos, migração de SQLite para PostgreSQL e a camada de assinatura.",
      en: "End-to-end development with AI at the core of the process: spreadsheet and PDF parsers, KPI calculations, the charted dashboard, the SQLite-to-PostgreSQL migration and the subscription layer.",
    },
    demo: true,
    images: shots["painel-dre"],
    size: "half",
  },
  {
    slug: "trotter",
    number: "05",
    name: "Trotter Turismo",
    category: { pt: "Plataforma web · Turismo", en: "Web platform · Tourism" },
    summary: {
      pt: "Pontos turísticos, restaurantes, hotéis e serviços essenciais ao redor do visitante, no mapa e em painéis.",
      en: "Attractions, restaurants, hotels and essential services around the visitor, on a map and in panels.",
    },
    description: {
      pt: "Plataforma de turismo que, a partir da localização do visitante, reúne pontos turísticos, restaurantes, hotéis, locadoras, farmácias e serviços essenciais — com preços, horários e destaques, no mapa e em painéis.",
      en: "Tourism platform that, based on the visitor's location, brings together attractions, restaurants, hotels, rentals, pharmacies and essential services — with prices, opening hours and highlights, on a map and in panels.",
    },
    solution: {
      pt: "A versão publicada foi construída em Next.js e pode ser instalada como app (PWA). O repositório público corresponde à versão 2, em HTML, CSS e JavaScript, com autenticação e banco no Firebase e busca de lugares na API Overpass do OpenStreetMap.",
      en: "The live version is built with Next.js and can be installed as an app (PWA). The public repository holds version 2, in HTML, CSS and JavaScript, with Firebase authentication and database, and place search via OpenStreetMap's Overpass API.",
    },
    features: {
      pt: [
        "Busca baseada na localização, com raio de 500 m a 10 km",
        "Categorias para comer, dormir, visitar e serviços essenciais",
        "Resultados no mapa e em painéis",
        "Conta de usuário",
        "Interface em português e inglês",
      ],
      en: [
        "Location-based search with a 500 m to 10 km radius",
        "Categories for eating, sleeping, sightseeing and essential services",
        "Results on a map and in panels",
        "User accounts",
        "Interface in Portuguese and English",
      ],
    },
    stack: [
      { label: { pt: "Versão publicada", en: "Live version" }, items: ["Next.js", "PWA"] },
      { label: { pt: "Versão 2 (repositório)", en: "Version 2 (repository)" }, items: ["HTML", "CSS", "JavaScript", "Firebase", "OpenStreetMap"] },
    ],
    cardTech: ["Next.js", "Firebase", "OpenStreetMap"],
    live: "https://trotterturismo.com.br/",
    repos: [{ label: { pt: "Repositório (v2)", en: "Repository (v2)" }, url: "https://github.com/TROTTER-Turismo/Trotter-V2", visibility: "public" }],
    participation: {
      pt: "Desenvolvimento da plataforma: interface, busca por localização com OpenStreetMap, contas de usuário e publicação.",
      en: "Platform development: interface, location search with OpenStreetMap, user accounts and deployment.",
    },
    images: shots.trotter,
    size: "wide",
  },
  {
    slug: "help-multas-franquias",
    number: "06",
    name: "Help Multas Franquias",
    category: { pt: "Landing page · Conversão", en: "Landing page · Conversion" },
    summary: {
      pt: "Landing page de expansão da rede, com candidatura de franqueados enviada direto ao CRM de expansão.",
      en: "Franchise expansion landing page, with franchisee applications sent straight to the expansion CRM.",
    },
    description: {
      pt: "Landing page desenvolvida para apresentar o modelo de franquias da Help Multas e captar interessados, com estrutura comercial orientada à conversão.",
      en: "Landing page built to present the Help Multas franchise model and capture prospects, with a sales structure designed for conversion.",
    },
    solution: {
      pt: "Aplicação React com Vite e TypeScript. O formulário de candidatura é enviado por uma função serverless na Vercel, que cria o negócio no módulo de expansão do CRM da rede (Sults) sem expor o token de acesso no navegador.",
      en: "A React app built with Vite and TypeScript. The application form goes through a Vercel serverless function that creates the deal in the network's expansion CRM (Sults), without exposing the access token to the browser.",
    },
    features: {
      pt: [
        "Apresentação comercial do mercado, do modelo e das opções de investimento",
        "Formulário de candidatura integrado ao CRM de expansão",
        "Estrutura orientada à conversão, com CTAs ao longo da página",
        "Animações de scroll com GSAP e rolagem suave com Lenis",
        "Experiência responsiva",
        "Comunicação visual alinhada à marca",
      ],
      en: [
        "Sales presentation of the market, business model and investment options",
        "Application form integrated with the expansion CRM",
        "Conversion-driven structure with CTAs throughout the page",
        "Scroll animations with GSAP and smooth scrolling with Lenis",
        "Responsive experience",
        "Visual communication aligned with the brand",
      ],
    },
    stack: [
      { label: FRONT, items: ["React", "Vite", "TypeScript", "Tailwind CSS 4", "GSAP", "Lenis"] },
      { label: { pt: "Integração", en: "Integration" }, items: ["Vercel Functions", "Sults API"] },
    ],
    cardTech: ["React", "GSAP", "Tailwind 4"],
    live: "https://franquias.helpmultas.com.br/",
    repos: [{ label: { pt: "Repositório", en: "Repository" }, url: "https://github.com/MarcelFMartins/lp-help-multas-v2", visibility: "public" }],
    participation: {
      pt: "Desenvolvimento da landing page e da integração serverless que envia as candidaturas ao CRM de expansão.",
      en: "Built the landing page and the serverless integration that sends applications to the expansion CRM.",
    },
    images: shots["help-multas"],
    size: "narrow",
  },
  {
    slug: "help-turbo",
    number: "07",
    name: "Help Turbo",
    category: { pt: "Website institucional", en: "Corporate website" },
    summary: {
      pt: "Site institucional de marketing e performance, com captação de leads e SEO técnico preparado para buscadores e IA.",
      en: "Marketing and performance company website, with lead capture and technical SEO ready for search engines and AI.",
    },
    description: {
      pt: "Website institucional da HelpTurbo, empresa que trabalha com estratégias de marketing e performance — gestão de tráfego, conteúdo, CRM e dados para transformar investimento em oportunidades reais de venda.",
      en: "Corporate website for HelpTurbo, a company working with marketing and performance strategy — traffic management, content, CRM and data to turn marketing spend into real sales opportunities.",
    },
    solution: {
      pt: "Next.js com App Router e TypeScript. O conteúdo fica em um arquivo de dados que alimenta a página, o JSON-LD e o /llms.txt ao mesmo tempo, e o formulário de leads passa por uma rota de API que repassa os dados a um webhook.",
      en: "Next.js with the App Router and TypeScript. Content lives in one data file that feeds the page, the JSON-LD and /llms.txt at once, and the lead form goes through an API route that forwards the data to a webhook.",
    },
    features: {
      pt: [
        "Formulário de leads com rota de API e campo anti-robô",
        "SEO técnico: metadados, Open Graph, JSON-LD, sitemap e llms.txt",
        "Animações com GSAP ScrollTrigger e rolagem suave com Lenis",
        "Menu mobile e atalhos flutuantes para WhatsApp",
        "Conteúdo centralizado em um único arquivo de dados",
      ],
      en: [
        "Lead form with an API route and a bot trap field",
        "Technical SEO: metadata, Open Graph, JSON-LD, sitemap and llms.txt",
        "GSAP ScrollTrigger animations and Lenis smooth scrolling",
        "Mobile menu and floating WhatsApp shortcuts",
        "Content centralized in a single data file",
      ],
    },
    stack: [{ label: { pt: "Aplicação", en: "Application" }, items: ["Next.js 16", "React", "TypeScript", "GSAP", "Lenis", "Vercel"] }],
    cardTech: ["Next.js 16", "GSAP", "Lenis"],
    live: "https://www.helpturbo.com.br/",
    repos: [{ label: { pt: "Repositório", en: "Repository" }, url: "https://github.com/MarcelFMartins/SiteHelpTurbo", visibility: "private" }],
    participation: {
      pt: "Desenvolvimento do site: estrutura de conteúdo, animações, formulário de leads e SEO técnico.",
      en: "Built the website: content structure, animations, lead form and technical SEO.",
    },
    images: shots["help-turbo"],
    size: "narrow",
  },
  {
    slug: "notoria",
    number: "08",
    name: "Notoria",
    category: { pt: "Website · Arquitetura e Interiores", en: "Website · Architecture & Interiors" },
    summary: {
      pt: "Site de um escritório de arquitetura e interiores, com portfólio em galerias e página própria para cada projeto.",
      en: "Website for an architecture and interiors studio, with a gallery portfolio and a dedicated page for each project.",
    },
    description: {
      pt: "Website institucional para a Notória, escritório de arquitetura e interiores de Balneário Piçarras (SC). O site apresenta o escritório, seus serviços e um portfólio de projetos em galerias de fotos.",
      en: "Corporate website for Notória, an architecture and interiors studio in Balneário Piçarras (SC, Brazil). It presents the studio, its services and a portfolio of projects in photo galleries.",
    },
    solution: {
      pt: "Next.js com Tailwind CSS 4. Os projetos ficam em um arquivo de dados, e cada um gera sua própria página com galeria. As animações de revelação, texto e parallax usam GSAP com ScrollTrigger e são limpas automaticamente ao trocar de página.",
      en: "Next.js with Tailwind CSS 4. Projects live in a data file and each one generates its own page with a gallery. Reveal, text and parallax animations use GSAP with ScrollTrigger and are cleaned up automatically on navigation.",
    },
    features: {
      pt: [
        "Portfólio com 16 projetos e página própria para cada um",
        "Índice de projetos com filtros por categoria",
        "Galerias de fotos otimizadas",
        "Animações de revelação, texto e parallax com GSAP",
        "Rolagem suave com Lenis",
        "Sitemap e robots gerados automaticamente",
      ],
      en: [
        "Portfolio of 16 projects, each with its own page",
        "Project index with category filters",
        "Optimized photo galleries",
        "Reveal, text and parallax animations with GSAP",
        "Smooth scrolling with Lenis",
        "Automatically generated sitemap and robots",
      ],
    },
    stack: [{ label: { pt: "Aplicação", en: "Application" }, items: ["Next.js 16", "JavaScript", "Tailwind CSS 4", "GSAP", "Lenis"] }],
    cardTech: ["Next.js 16", "Tailwind 4", "GSAP"],
    live: "https://notoria-navy.vercel.app/",
    repos: [{ label: { pt: "Repositório", en: "Repository" }, url: "https://github.com/MarcelFMartins/SiteNotoria", visibility: "private" }],
    participation: {
      pt: "Desenvolvimento do site: portfólio com página para cada projeto, galerias otimizadas e animações.",
      en: "Built the website: portfolio with a page per project, optimized galleries and animations.",
    },
    images: shots.notoria,
    size: "wide",
  },
];
