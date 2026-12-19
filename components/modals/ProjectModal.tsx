"use client";

import Image from "next/image";
import { useState } from "react";
import Dialog from "@/components/ui/Dialog";
import { BrandMark, Icon } from "@/components/ui/Icon";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import type { ProjectView } from "@/lib/content/localize";

type Props = {
  projects: ProjectView[];
  initialSlug: string;
  dict: Dictionary["modal"];
  external: string;
  liveLabel: string;
  onClosed: () => void;
};

const host = (url: string) => new URL(url).host.replace(/^www\./, "");

export default function ProjectModal({ projects, initialSlug, dict, external, liveLabel, onClosed }: Props) {
  const [index, setIndex] = useState(() => Math.max(0, projects.findIndex((p) => p.slug === initialSlug)));
  const [shot, setShot] = useState(0);
  const project = projects[index];
  const total = projects.length;
  const titleId = "project-modal-title";
  const descId = "project-modal-desc";

  const go = (delta: number, scroller: HTMLElement | null) => {
    setIndex((i) => (i + delta + total) % total);
    setShot(0);
    scroller?.scrollTo({ top: 0 });
  };

  return (
    <Dialog
      onClosed={onClosed}
      labelledBy={titleId}
      describedBy={descId}
      wrapperClassName="items-stretch justify-center sm:items-center sm:p-6 lg:p-10"
      panelClassName="relative flex h-full w-full max-w-[1180px] flex-col overflow-hidden border-line bg-surface sm:h-[min(92svh,960px)] sm:rounded-[20px] sm:border"
    >
      {(close) => (
        <>
          {/* Header */}
          <header className="flex items-center gap-4 border-b border-line px-5 py-4 sm:px-7">
            <span className="mono-meta tabular-nums">
              {dict.project} {project.number} <span className="text-muted">/ {String(total).padStart(2, "0")}</span>
            </span>
            <span className="hidden h-3 w-px bg-line-strong sm:block" aria-hidden="true" />
            <span className="mono-meta hidden truncate sm:block">{project.category}</span>
            <button
              type="button"
              data-autofocus
              onClick={close}
              className="ml-auto inline-flex h-10 items-center gap-2 rounded-[10px] border border-line-strong px-3 text-sm text-fg-2 transition-colors hover:border-[#4a4a4a] hover:text-fg"
            >
              <span className="hidden sm:inline">{dict.close}</span>
              <Icon name="close" size={16} />
              <span className="sr-only sm:hidden">{dict.close}</span>
            </button>
          </header>

          {/* Body */}
          <div
            data-lenis-prevent
            className="modal-scroll flex-1 overflow-y-auto"
            ref={(el) => {
              if (el) el.dataset.scroller = "project";
            }}
          >
            <div className="px-5 pb-10 pt-7 sm:px-7 lg:px-10 lg:pt-9">
              <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
                <div>
                  <p className="mono-meta mb-3 sm:hidden">{project.category}</p>
                  <h2 id={titleId} className="text-[clamp(2rem,5vw,3.5rem)] font-semibold leading-none tracking-[-0.04em]">
                    {project.name}
                  </h2>
                </div>
                {project.live && (
                  <span className="inline-flex items-center gap-2 font-mono text-[0.6875rem] uppercase tracking-[0.1em] text-fg-2">
                    <span className="live-dot" aria-hidden="true" />
                    {liveLabel} · {host(project.live)}
                  </span>
                )}
              </div>

              {/* Gallery */}
              <figure className="mt-7">
                <div className="relative aspect-[16/10] overflow-hidden rounded-[14px] border border-line bg-elevated">
                  <Image
                    key={`${project.slug}-${shot}`}
                    src={project.images[shot].image}
                    alt={project.images[shot].alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1200px) 92vw, 1100px"
                    placeholder="blur"
                    loading="eager"
                    className="object-cover object-top"
                  />
                </div>
                {project.images.length > 1 && (
                  <div className="mt-3 flex gap-3" role="group" aria-label={dict.gallery}>
                    {project.images.map((img, i) => (
                      <button
                        key={img.image.src}
                        type="button"
                        aria-pressed={i === shot}
                        aria-label={`${dict.viewImage} ${i + 1} ${dict.of} ${project.images.length}: ${img.alt}`}
                        onClick={() => setShot(i)}
                        className={`relative aspect-[16/10] w-24 overflow-hidden rounded-[8px] border transition-[border-color,opacity] sm:w-32 ${
                          i === shot ? "border-fg opacity-100" : "border-line opacity-60 hover:opacity-100"
                        }`}
                      >
                        <Image src={img.image} alt="" fill sizes="128px" className="object-cover object-top" />
                      </button>
                    ))}
                  </div>
                )}
              </figure>

              {/* Content */}
              <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-14">
                <div className="space-y-9">
                  <section>
                    <h3 className="eyebrow mb-3">{dict.overview}</h3>
                    <p id={descId} className="text-[1.0625rem] leading-relaxed text-fg">
                      {project.description}
                    </p>
                  </section>
                  {project.problem && (
                    <section>
                      <h3 className="eyebrow mb-3">{dict.problem}</h3>
                      <p className="leading-relaxed text-fg-2">{project.problem}</p>
                    </section>
                  )}
                  <section>
                    <h3 className="eyebrow mb-3">{dict.solution}</h3>
                    <p className="leading-relaxed text-fg-2">{project.solution}</p>
                  </section>
                  <section>
                    <h3 className="eyebrow mb-4">{dict.features}</h3>
                    <ul className="grid gap-x-8 sm:grid-cols-2">
                      {project.features.map((f) => (
                        <li key={f} className="flex gap-3 border-t border-line py-3 text-[0.9375rem] leading-snug text-fg-2">
                          <span className="mt-[0.55em] h-px w-3 flex-none bg-silver" aria-hidden="true" />
                          {f}
                        </li>
                      ))}
                    </ul>
                  </section>
                </div>

                <aside className="space-y-9 lg:border-l lg:border-line lg:pl-10">
                  <section>
                    <h3 className="eyebrow mb-4">{dict.stack}</h3>
                    <div className="space-y-5">
                      {project.stack.map((group) => (
                        <div key={group.label}>
                          <p className="mb-2 text-sm text-fg">{group.label}</p>
                          <ul className="flex flex-wrap gap-1.5">
                            {group.items.map((t) => (
                              <li key={t} className="chip">
                                {t}
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </section>

                  <section>
                    <h3 className="eyebrow mb-4">{dict.links}</h3>
                    <ul className="space-y-2">
                      {project.live && (
                        <li>
                          <a
                            href={project.live}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn btn-primary w-full justify-between"
                          >
                            <span>{dict.live}</span>
                            <Icon name="arrow-up-right" size={16} className="btn-icon btn-icon-up" />
                            <span className="sr-only">({external})</span>
                          </a>
                        </li>
                      )}
                      {project.repos.map((repo) =>
                        repo.visibility === "public" ? (
                          <li key={repo.url}>
                            <a
                              href={repo.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="btn btn-secondary w-full justify-between"
                            >
                              <span className="flex items-center gap-2.5">
                                <BrandMark name="github" size={16} />
                                GitHub · {repo.label}
                              </span>
                              <Icon name="arrow-up-right" size={16} className="btn-icon btn-icon-up" />
                              <span className="sr-only">({external})</span>
                            </a>
                          </li>
                        ) : (
                          <li
                            key={repo.url}
                            className="flex min-h-12 items-center justify-between gap-3 rounded-[10px] border border-dashed border-line-strong px-5 text-[0.9375rem] text-fg-2"
                          >
                            <span className="flex items-center gap-2.5">
                              <BrandMark name="github" size={16} />
                              {repo.label}
                            </span>
                            <span className="flex items-center gap-1.5 font-mono text-[0.6875rem] uppercase tracking-[0.08em]">
                              <Icon name="lock" size={13} />
                              {dict.privateRepo}
                            </span>
                          </li>
                        ),
                      )}
                      {project.note && (
                        <li className="flex min-h-12 items-center gap-2.5 rounded-[10px] border border-dashed border-line-strong px-5 text-[0.9375rem] text-fg-2">
                          <Icon name="lock" size={14} />
                          {project.note}
                        </li>
                      )}
                    </ul>
                  </section>
                </aside>
              </div>
            </div>
          </div>

          {/* Footer navigation */}
          <footer className="grid grid-cols-2 border-t border-line">
            {[-1, 1].map((delta) => {
              const target = projects[(index + delta + total) % total];
              return (
                <button
                  key={delta}
                  type="button"
                  onClick={(e) => go(delta, e.currentTarget.closest("dialog")?.querySelector<HTMLElement>("[data-scroller]") ?? null)}
                  className={`group flex min-h-16 items-center gap-3 px-5 text-left transition-colors hover:bg-elevated sm:px-7 ${
                    delta > 0 ? "justify-end border-l border-line text-right" : ""
                  }`}
                >
                  {delta < 0 && <Icon name="arrow-right" size={16} className="rotate-180 text-fg-2 transition-transform group-hover:-translate-x-0.5" />}
                  <span className="min-w-0">
                    <span className="mono-meta block">{target.number}</span>
                    <span className="block truncate text-sm text-fg">{target.name}</span>
                  </span>
                  {delta > 0 && <Icon name="arrow-right" size={16} className="text-fg-2 transition-transform group-hover:translate-x-0.5" />}
                </button>
              );
            })}
          </footer>
        </>
      )}
    </Dialog>
  );
}
