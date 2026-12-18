"use client";

import dynamic from "next/dynamic";
import { createContext, useCallback, useContext, useMemo, useState } from "react";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import type { Locale } from "@/lib/i18n/config";
import type { ProjectView } from "@/lib/content/localize";

// Modals are split into their own chunks and only downloaded when first opened.
const ProjectModal = dynamic(() => import("./ProjectModal"), { ssr: false });
const ResumeModal = dynamic(() => import("./ResumeModal"), { ssr: false });
const ContactModal = dynamic(() => import("./ContactModal"), { ssr: false });

type ModalState = { kind: "project"; slug: string } | { kind: "resume" } | { kind: "contact" } | null;

type ModalApi = {
  openProject: (slug: string) => void;
  openResume: () => void;
  openContact: () => void;
};

const ModalContext = createContext<ModalApi | null>(null);

export function useModals(): ModalApi {
  const api = useContext(ModalContext);
  if (!api) throw new Error("useModals must be used inside <ModalProvider>");
  return api;
}

type Props = {
  lang: Locale;
  dict: Pick<Dictionary, "modal" | "resume" | "contactModal" | "projects" | "external">;
  projects: ProjectView[];
  children: React.ReactNode;
};

export default function ModalProvider({ lang, dict, projects, children }: Props) {
  const [state, setState] = useState<ModalState>(null);
  const close = useCallback(() => setState(null), []);

  const api = useMemo<ModalApi>(
    () => ({
      openProject: (slug) => setState({ kind: "project", slug }),
      openResume: () => setState({ kind: "resume" }),
      openContact: () => setState({ kind: "contact" }),
    }),
    [],
  );

  return (
    <ModalContext.Provider value={api}>
      {children}
      {state?.kind === "project" && (
        <ProjectModal
          key="project"
          projects={projects}
          initialSlug={state.slug}
          dict={dict.modal}
          external={dict.external}
          liveLabel={dict.projects.live}
          onClosed={close}
        />
      )}
      {state?.kind === "resume" && <ResumeModal lang={lang} dict={dict.resume} closeLabel={dict.modal.close} onClosed={close} />}
      {state?.kind === "contact" && <ContactModal dict={dict.contactModal} closeLabel={dict.modal.close} onClosed={close} />}
    </ModalContext.Provider>
  );
}

/** Small client buttons that open a modal from otherwise server-rendered sections. */
export function OpenResumeButton({ className, children }: { className?: string; children: React.ReactNode }) {
  const { openResume } = useModals();
  return (
    <button type="button" className={className} aria-haspopup="dialog" onClick={openResume}>
      {children}
    </button>
  );
}

export function OpenContactButton({ className, children }: { className?: string; children: React.ReactNode }) {
  const { openContact } = useModals();
  return (
    <button type="button" className={className} aria-haspopup="dialog" onClick={openContact}>
      {children}
    </button>
  );
}

export function OpenProjectButton({
  slug,
  className,
  label,
  children,
}: {
  slug: string;
  className?: string;
  label: string;
  children: React.ReactNode;
}) {
  const { openProject } = useModals();
  return (
    <button type="button" className={className} aria-haspopup="dialog" aria-label={label} onClick={() => openProject(slug)}>
      {children}
    </button>
  );
}
