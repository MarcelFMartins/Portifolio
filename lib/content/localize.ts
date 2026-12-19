import type { StaticImageData } from "next/image";
import type { Locale } from "@/lib/i18n/config";
import { featuredProjects, type BentoSize } from "./projects";
import { archiveProjects } from "./archive";

/** Featured project with every field resolved to one language (safe to hand to client components). */
export type ProjectView = {
  slug: string;
  number: string;
  name: string;
  category: string;
  summary: string;
  description: string;
  problem?: string;
  solution: string;
  features: string[];
  stack: { label: string; items: string[] }[];
  cardTech: string[];
  live?: string;
  repos: { label: string; url: string; visibility: "public" | "private" }[];
  note?: string;
  participation: string;
  demo: boolean;
  images: { image: StaticImageData; title: string; caption: string; alt: string }[];
  size: BentoSize;
};

export type ArchiveView = {
  slug: string;
  name: string;
  category: string;
  description: string;
  stack: string[];
  live?: string;
  repo?: { url: string; visibility: "public" | "private" };
  image?: StaticImageData;
};

export function getProjects(lang: Locale): ProjectView[] {
  return featuredProjects.map((p) => ({
    slug: p.slug,
    number: p.number,
    name: p.name,
    category: p.category[lang],
    summary: p.summary[lang],
    description: p.description[lang],
    problem: p.problem?.[lang],
    solution: p.solution[lang],
    features: p.features[lang],
    stack: p.stack.map((g) => ({ label: g.label[lang], items: g.items })),
    cardTech: p.cardTech,
    live: p.live,
    repos: p.repos.map((r) => ({ label: r.label[lang], url: r.url, visibility: r.visibility })),
    note: p.note?.[lang],
    participation: p.participation[lang],
    demo: Boolean(p.demo),
    images: p.images.map((s) => ({
      image: s.image,
      title: s.title[lang],
      caption: s.caption[lang],
      alt: `${p.name} — ${s.title[lang]}. ${s.caption[lang]}`,
    })),
    size: p.size,
  }));
}

export function getArchive(lang: Locale): ArchiveView[] {
  return archiveProjects.map((p) => ({
    slug: p.slug,
    name: p.name,
    category: p.category[lang],
    description: p.description[lang],
    stack: p.stack,
    live: p.live,
    repo: p.repo,
    image: p.image,
  }));
}
