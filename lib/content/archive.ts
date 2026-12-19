import type { StaticImageData } from "next/image";
import type { L } from "@/lib/i18n/config";

import conexao from "@/public/projects/conexao.webp";
import casamento from "@/public/projects/casamento.webp";
import lumacut from "@/public/projects/lumacut.webp";
import sharkstreet from "@/public/projects/sharkstreet.webp";
import vogel from "@/public/projects/vogel.webp";
import nodum from "@/public/projects/nodum.webp";
import escape from "@/public/projects/escape.webp";

export type ArchiveProject = {
  slug: string;
  name: string;
  category: L;
  description: L;
  stack: string[];
  live?: string;
  repo?: { url: string; visibility: "public" | "private" };
  image?: StaticImageData;
};

export const archiveProjects: ArchiveProject[] = [
  {
    slug: "conexao",
    name: "Conexão",
    category: { pt: "Landing page · Mentoria comercial", en: "Landing page · Sales mentoring" },
    description: {
      pt: "Landing de conversão para uma mentoria comercial voltada a pequenas e médias empresas do Sul do Brasil.",
      en: "Conversion landing page for a sales mentoring program aimed at small and mid-sized businesses in southern Brazil.",
    },
    stack: ["Next.js", "TypeScript", "Tailwind CSS 4", "GSAP", "Lenis"],
    live: "https://conexao-mu-flame.vercel.app/",
    repo: { url: "https://github.com/MarcelFMartins/SiteConexao", visibility: "private" },
    image: conexao,
  },
  {
    slug: "casamento",
    name: "Site de Casamento",
    category: { pt: "Website · Evento", en: "Website · Event" },
    description: {
      pt: "Site do casamento de Marlon e Catia, com informações para os convidados, lista de presentes e mural de recados.",
      en: "Wedding website for Marlon and Catia, with guest information, a gift list and a message board.",
    },
    stack: ["HTML", "CSS", "JavaScript", "Firebase"],
    live: "https://marlonecatia.com/",
    repo: { url: "https://github.com/MarcelFMartins/Site_Casamento", visibility: "public" },
    image: casamento,
  },
  {
    slug: "lumacut",
    name: "LumaCut",
    category: { pt: "Website · Audiovisual", en: "Website · Video production" },
    description: {
      pt: "Site-portfólio de uma produtora de audiovisual e social media.",
      en: "Portfolio website for a video production and social media studio.",
    },
    stack: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS 4", "GSAP", "Lenis"],
    live: "https://lumacut-one.vercel.app/",
    repo: { url: "https://github.com/MarcelFMartins/PortifolioLumaCut", visibility: "private" },
    image: lumacut,
  },
  {
    slug: "vogel",
    name: "Vogel Assessoria Contábil",
    category: { pt: "Website · Contabilidade", en: "Website · Accounting" },
    description: {
      pt: "Site comercial com adequações à LGPD e área Trabalhe Conosco: candidatura com currículo, teste DISC e painel de RH.",
      en: "Business website with LGPD (Brazilian data protection) compliance and a careers area: applications with résumé, DISC test and an HR panel.",
    },
    stack: ["HTML", "CSS", "JavaScript", "Node.js", "Express"],
    live: "https://www.vogelassessoriacontabil.com/",
    repo: { url: "https://github.com/MarcelFMartins/VogelAssessoria", visibility: "public" },
    image: vogel,
  },
  {
    slug: "nodum",
    name: "Nodum Soluções",
    category: { pt: "Website institucional", en: "Corporate website" },
    description: {
      pt: "Site da Nodum, consultoria de gestão e tecnologia para pequenas e médias empresas.",
      en: "Website for Nodum, a management and technology consultancy for small and mid-sized businesses.",
    },
    stack: ["Next.js", "Tailwind CSS", "Framer Motion"],
    live: "https://nodumsolucoes.com/",
    repo: { url: "https://github.com/MarcelFMartins/NodumSite", visibility: "public" },
    image: nodum,
  },
  {
    slug: "sharkstreet",
    name: "SharkStreet",
    category: { pt: "Front-end · E-commerce", en: "Front-end · E-commerce" },
    description: {
      pt: "Front-end de uma loja de vestuário streetwear, com catálogo por categoria.",
      en: "Front-end for a streetwear clothing store, with a catalog by category.",
    },
    stack: ["HTML", "CSS", "JavaScript"],
    live: "https://marcelfmartins.github.io/Site_SharkStreet/",
    repo: { url: "https://github.com/MarcelFMartins/Site_SharkStreet", visibility: "public" },
    image: sharkstreet,
  },
  {
    slug: "ihub",
    name: "iHub Brasil",
    category: { pt: "Landing page · Varejo", en: "Landing page · Retail" },
    description: {
      pt: "Landing page de uma revenda de produtos Apple, convertida para Next.js preservando as imagens e fontes originais.",
      en: "Landing page for an Apple products reseller, converted to Next.js while preserving the original images and fonts.",
    },
    stack: ["Next.js 16", "Tailwind CSS 4", "Lenis"],
    repo: { url: "https://github.com/HELP-TURBO/ihub-landing-page", visibility: "public" },
  },
  {
    slug: "central-de-dados",
    name: "Central de Dados",
    category: { pt: "Dashboard · Tráfego pago", en: "Dashboard · Paid traffic" },
    description: {
      pt: "Painel de tráfego e funil a partir dos eventos da Meta, com leads por UTM.",
      en: "Traffic and funnel dashboard built from Meta events, with leads by UTM.",
    },
    stack: ["HTML", "CSS", "JavaScript"],
    repo: { url: "https://github.com/MarcelFMartins/Logs-Events-Meta", visibility: "public" },
  },
  {
    slug: "editor-de-planejamento",
    name: "Editor de Planejamento",
    category: { pt: "Ferramenta interna", en: "Internal tool" },
    description: {
      pt: "Editor de planejamento para agência de marketing, com exportação em JSON e PDF.",
      en: "Planning editor for a marketing agency, with JSON and PDF export.",
    },
    stack: ["HTML", "CSS", "JavaScript"],
    repo: { url: "https://github.com/MarcelFMartins/Editor-de-Planejamento", visibility: "public" },
  },
  {
    slug: "estoque",
    name: "Estoque & Fluxo de Caixa",
    category: { pt: "Aplicação web · Dados", en: "Web app · Data" },
    description: {
      pt: "Controle de estoque e fluxo de caixa com gráficos e filtro por período.",
      en: "Inventory and cash flow control with charts and period filters.",
    },
    stack: ["Python", "Streamlit"],
    repo: { url: "https://github.com/MarcelFMartins/Estoque", visibility: "public" },
  },
  {
    slug: "escape-room",
    name: "Escape Room",
    category: { pt: "Jogo · Navegador", en: "Game · Browser" },
    description: {
      pt: "Jogo de navegador com três níveis e menu inicial.",
      en: "Browser game with three levels and a start menu.",
    },
    stack: ["HTML", "CSS", "JavaScript"],
    live: "https://marcelfmartins.github.io/Javascript_EscapeRoom/",
    repo: { url: "https://github.com/MarcelFMartins/Javascript_EscapeRoom", visibility: "public" },
    image: escape,
  },
];
