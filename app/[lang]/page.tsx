import { notFound } from "next/navigation";
import HeaderFloating, { type NavItem } from "@/components/layout/HeaderFloating";
import Footer from "@/components/layout/Footer";
import ModalProvider from "@/components/modals/ModalProvider";
import MotionController from "@/components/motion/MotionController";
import HeroSection from "@/components/sections/HeroSection";
import AboutSection from "@/components/sections/AboutSection";
import ProjectsSection from "@/components/sections/ProjectsSection";
import ProjectArchive from "@/components/sections/ProjectArchive";
import AIFirstSection from "@/components/sections/AIFirstSection";
import AIToolkit from "@/components/sections/AIToolkit";
import TechStack from "@/components/sections/TechStack";
import InfraBlock from "@/components/sections/InfraBlock";
import ExperienceTimeline from "@/components/sections/ExperienceTimeline";
import EducationSection from "@/components/sections/EducationSection";
import ContactSection from "@/components/sections/ContactSection";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { isLocale } from "@/lib/i18n/config";
import { getArchive, getProjects } from "@/lib/content/localize";
import { infrastructure, specialties, stackCategories, toolkit } from "@/lib/content/expertise";
import { experiences } from "@/lib/content/career";

export default async function Home({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();

  const dict = getDictionary(lang);
  const projects = getProjects(lang);

  // Navigation follows the page structure; each item covers the sections that belong to it.
  const nav: NavItem[] = [
    { id: "about", label: dict.nav.about, sections: ["about"] },
    { id: "projects", label: dict.nav.projects, sections: ["projects", "archive"] },
    { id: "stack", label: dict.nav.stack, sections: ["expertise", "toolkit", "stack"] },
    { id: "experience", label: dict.nav.experience, sections: ["experience", "education"] },
    { id: "contact", label: dict.nav.contact, sections: ["contact"] },
  ];

  return (
    <ModalProvider
      lang={lang}
      projects={projects}
      dict={{ modal: dict.modal, resume: dict.resume, contactModal: dict.contactModal, projects: dict.projects, external: dict.external }}
    >
      <a
        href="#main"
        className="fixed left-3 top-3 z-[60] -translate-y-24 rounded-[10px] bg-fg px-4 py-3 text-sm font-medium text-bg transition-transform focus:translate-y-0"
      >
        {dict.skip}
      </a>
      <HeaderFloating lang={lang} dict={{ nav: dict.nav, language: dict.language }} items={nav} />

      <main id="main" tabIndex={-1} className="outline-none">
        <HeroSection dict={dict.hero} />
        <AboutSection dict={dict.about} />
        <ProjectsSection dict={dict.projects} projects={projects} />
        <ProjectArchive dict={dict.archive} external={dict.external} items={getArchive(lang)} />
        <AIFirstSection lang={lang} dict={dict.expertise} specialties={specialties} />
        <AIToolkit dict={dict.toolkit} groups={toolkit} />
        <TechStack dict={dict.stack} categories={stackCategories.map((c) => ({ id: c.id, title: c.title[lang], items: c.items }))}>
          <InfraBlock dict={dict.infra} groups={infrastructure.map((g) => ({ title: g.title[lang], items: g.items[lang] }))} />
        </TechStack>
        <ExperienceTimeline lang={lang} dict={dict.experience} items={experiences} />
        <EducationSection lang={lang} dict={dict.education} />
        <ContactSection lang={lang} dict={dict.contact} external={dict.external} />
      </main>

      <Footer lang={lang} dict={dict.footer} external={dict.external} />
      <MotionController />
    </ModalProvider>
  );
}
