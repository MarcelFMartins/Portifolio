import type { L } from "@/lib/i18n/config";

export const site = {
  url: "https://www.marcelmartins.site",
  ogImage: "/og.png",
} as const;

export const profile = {
  name: "Marcel Ferreira Martins",
  shortName: "Marcel Martins",
  role: { pt: "Desenvolvedor de Soluções Digitais", en: "Digital Solutions Developer" } satisfies L,
  positioning: "AI-First Developer",
  location: { pt: "União da Vitória — PR, Brasil", en: "União da Vitória — PR, Brazil" } satisfies L,
  email: "martinsmarcel544@gmail.com",
  whatsapp: {
    display: "+55 49 99809-7267",
    url: "https://wa.me/5549998097267",
  },
  github: { handle: "MarcelFMartins", url: "https://github.com/MarcelFMartins" },
  linkedin: { handle: "marcelf-martins", url: "https://www.linkedin.com/in/marcelf-martins/" },
  resume: {
    /** The original PDF, served untouched. */
    file: "/documents/curriculo.pdf",
    downloadName: "Marcel-Ferreira-Martins-Curriculo.pdf",
    preview: "/documents/curriculo-preview.webp",
  },
} as const;
