"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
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

type Img = ProjectView["images"][number];
type GalleryDict = Dictionary["modal"];
const isPortrait = (img: Img) => img.image.height > img.image.width;

/** Horizontal swipe on touch screens: calls back with -1 / 1. */
function useSwipe(onSwipe: (delta: number) => void) {
  const start = useRef<{ x: number; y: number } | null>(null);
  return {
    onTouchStart: (e: React.TouchEvent) => {
      const t = e.touches[0];
      start.current = { x: t.clientX, y: t.clientY };
    },
    onTouchEnd: (e: React.TouchEvent) => {
      const s = start.current;
      start.current = null;
      if (!s) return;
      const t = e.changedTouches[0];
      const dx = t.clientX - s.x;
      if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(t.clientY - s.y) * 1.4) onSwipe(dx < 0 ? 1 : -1);
    },
  };
}

function ArrowButton({ dir, label, onClick, className = "" }: { dir: -1 | 1; label: string; onClick: () => void; className?: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className={`gallery-arrow flex h-11 w-11 items-center justify-center rounded-full border border-line-strong bg-[rgb(17_17_17/0.86)] text-fg backdrop-blur transition-colors hover:border-[#5a5a5a] hover:bg-[#1f1f1f] ${className}`}
    >
      <Icon name="arrow-right" size={16} className={dir < 0 ? "rotate-180" : ""} />
    </button>
  );
}

function Gallery({
  images,
  shot,
  setShot,
  dict,
  note,
  onEnlarge,
}: {
  images: Img[];
  shot: number;
  setShot: (i: number) => void;
  dict: GalleryDict;
  note: string;
  onEnlarge: () => void;
}) {
  const total = images.length;
  const step = useCallback((d: number) => setShot((shot + d + total) % total), [shot, total, setShot]);
  const swipe = useSwipe(step);
  const current = images[shot];
  const portrait = isPortrait(current);

  return (
    <section
      className="mt-7"
      aria-roledescription="carousel"
      aria-label={dict.gallery}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") { e.preventDefault(); step(-1); }
        if (e.key === "ArrowRight") { e.preventDefault(); step(1); }
      }}
    >
      <figure>
        <div
          className="gallery-stage relative aspect-[16/10] overflow-hidden rounded-[14px] border border-line bg-elevated"
          {...swipe}
        >
          <button
            type="button"
            onClick={onEnlarge}
            aria-label={`${dict.enlarge}: ${current.title}`}
            className="absolute inset-0 block h-full w-full cursor-zoom-in"
          >
            <Image
              key={current.image.src}
              src={current.image}
              alt={current.alt}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1200px) 92vw, 1100px"
              placeholder="blur"
              loading="eager"
              className={`shot-in ${portrait ? "object-contain" : "object-cover object-top"}`}
            />
          </button>
          <span className="mono-meta pointer-events-none absolute left-3 top-3 rounded-full border border-[rgb(255_255_255/0.12)] bg-[rgb(17_17_17/0.82)] px-2.5 py-1 tabular-nums text-fg-2 backdrop-blur">
            {String(shot + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
          </span>
          <span className="pointer-events-none absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full border border-[rgb(255_255_255/0.12)] bg-[rgb(17_17_17/0.82)] text-fg-2 backdrop-blur" aria-hidden="true">
            <Icon name="arrow-up-right" size={14} />
          </span>
          {total > 1 && (
            <>
              <ArrowButton dir={-1} label={dict.prevImage} onClick={() => step(-1)} className="absolute left-3 top-1/2 -translate-y-1/2" />
              <ArrowButton dir={1} label={dict.nextImage} onClick={() => step(1)} className="absolute right-3 top-1/2 -translate-y-1/2" />
            </>
          )}
        </div>
        <figcaption className="mt-4 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:gap-4" aria-live="polite">
          <span className="flex-none text-[0.9375rem] font-medium text-fg">{current.title}</span>
          <span className="text-[0.9375rem] leading-relaxed text-fg-2">{current.caption}</span>
        </figcaption>
      </figure>

      {total > 1 && (
        <div className="gallery-thumbs mt-4 flex gap-2.5 overflow-x-auto pb-1" role="group" aria-label={dict.gallery}>
          {images.map((img, i) => (
            <button
              key={img.image.src}
              type="button"
              aria-current={i === shot ? "true" : undefined}
              aria-label={`${dict.viewImage} ${i + 1} ${dict.of} ${total}: ${img.title}`}
              onClick={() => setShot(i)}
              className={`relative aspect-[16/10] w-28 flex-none overflow-hidden rounded-[8px] border bg-elevated transition-[border-color,opacity] sm:w-36 ${
                i === shot ? "border-fg opacity-100" : "border-line opacity-55 hover:opacity-100"
              }`}
            >
              <Image src={img.image} alt="" fill sizes="144px" loading="lazy" className={isPortrait(img) ? "object-contain" : "object-cover object-top"} />
            </button>
          ))}
        </div>
      )}
      <p className="mono-meta mt-3 text-muted">{note}</p>
    </section>
  );
}

function Lightbox({
  images,
  shot,
  setShot,
  dict,
  onClose,
}: {
  images: Img[];
  shot: number;
  setShot: (i: number) => void;
  dict: GalleryDict;
  onClose: () => void;
}) {
  const total = images.length;
  const step = useCallback((d: number) => setShot((shot + d + total) % total), [shot, total, setShot]);
  const swipe = useSwipe(step);
  const closeRef = useRef<HTMLButtonElement>(null);
  const [host, setHost] = useState<HTMLElement | null>(null);
  const current = images[shot];

  // Rendered into the <dialog> itself: the panel is transformed, which would trap `fixed`.
  useEffect(() => setHost(document.querySelector<HTMLElement>("dialog[open]")), []);

  useEffect(() => {
    if (host) closeRef.current?.focus({ preventScroll: true });
  }, [host]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { e.preventDefault(); e.stopPropagation(); onClose(); }
      else if (e.key === "ArrowLeft") { e.preventDefault(); step(-1); }
      else if (e.key === "ArrowRight") { e.preventDefault(); step(1); }
    };
    window.addEventListener("keydown", onKey, true);
    return () => window.removeEventListener("keydown", onKey, true);
  }, [onClose, step]);

  if (!host) return null;
  return createPortal(
    <div
      data-lightbox
      role="group"
      aria-roledescription="lightbox"
      aria-label={`${current.title} — ${shot + 1} ${dict.of} ${total}`}
      className="lightbox fixed inset-0 z-[70] flex flex-col bg-[rgb(10_10_10/0.97)]"
    >
      <div className="flex items-center gap-4 px-4 py-3 sm:px-6">
        <span className="mono-meta tabular-nums">
          {String(shot + 1).padStart(2, "0")} <span className="text-muted">/ {String(total).padStart(2, "0")}</span>
        </span>
        <span className="truncate text-sm text-fg">{current.title}</span>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          className="ml-auto inline-flex h-10 items-center gap-2 rounded-[10px] border border-line-strong px-3 text-sm text-fg-2 transition-colors hover:text-fg"
        >
          <span className="hidden sm:inline">{dict.closeEnlarged}</span>
          <span className="sr-only sm:hidden">{dict.closeEnlarged}</span>
          <Icon name="close" size={16} />
        </button>
      </div>
      <div className="relative min-h-0 flex-1" {...swipe} onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
        <Image
          key={current.image.src}
          src={current.image}
          alt={current.alt}
          fill
          sizes="100vw"
          loading="eager"
          className="shot-in object-contain px-2 sm:px-16"
        />
        {total > 1 && (
          <>
            <ArrowButton dir={-1} label={dict.prevImage} onClick={() => step(-1)} className="absolute left-3 top-1/2 -translate-y-1/2 sm:left-5" />
            <ArrowButton dir={1} label={dict.nextImage} onClick={() => step(1)} className="absolute right-3 top-1/2 -translate-y-1/2 sm:right-5" />
          </>
        )}
      </div>
      <p className="mx-auto max-w-[80ch] px-5 pb-5 pt-3 text-center text-[0.9375rem] leading-relaxed text-fg-2" aria-live="polite">
        {current.caption}
      </p>
    </div>,
    host,
  );
}

export default function ProjectModal({ projects, initialSlug, dict, external, liveLabel, onClosed }: Props) {
  const [index, setIndex] = useState(() => Math.max(0, projects.findIndex((p) => p.slug === initialSlug)));
  const [shot, setShot] = useState(0);
  const [enlarged, setEnlarged] = useState(false);
  const enlargeOpener = useRef<HTMLElement | null>(null);
  const openEnlarged = () => {
    enlargeOpener.current = document.activeElement as HTMLElement | null;
    setEnlarged(true);
  };
  const closeEnlarged = useCallback(() => {
    setEnlarged(false);
    // Focus returns once the modal content is no longer inert.
    requestAnimationFrame(() => enlargeOpener.current?.focus({ preventScroll: true }));
  }, []);
  const project = projects[index];
  const total = projects.length;
  const titleId = "project-modal-title";
  const descId = "project-modal-desc";

  const go = (delta: number, scroller: HTMLElement | null) => {
    setIndex((i) => (i + delta + total) % total);
    setShot(0);
    setEnlarged(false);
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
          <div className="contents" inert={enlarged || undefined}>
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

              {/* Context */}
              <p id={descId} className="mt-5 max-w-[72ch] text-[1.0625rem] leading-relaxed text-fg-2">
                <span className="sr-only">{dict.context}: </span>
                {project.description}
              </p>

              {/* Gallery */}
              <Gallery
                key={project.slug}
                images={project.images}
                shot={shot}
                setShot={setShot}
                dict={dict}
                note={project.demo ? dict.demoNote : dict.liveNote}
                onEnlarge={openEnlarged}
              />

              {/* Content */}
              <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-14">
                <div className="space-y-9">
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
                  <section className="rounded-[14px] border border-line bg-elevated/60 p-5 sm:p-6">
                    <h3 className="eyebrow mb-3">{dict.participation}</h3>
                    <p className="leading-relaxed text-fg">{project.participation}</p>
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
                            <span className="flex items-center gap-2.5 whitespace-nowrap">
                              <BrandMark name="github" size={16} />
                              {repo.label}
                            </span>
                            <span className="flex items-center gap-1.5 text-right font-mono text-[0.6875rem] uppercase tracking-[0.08em]">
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
          </div>
          {enlarged && (
            <Lightbox
              images={project.images}
              shot={shot}
              setShot={setShot}
              dict={dict}
              onClose={closeEnlarged}
            />
          )}
        </>
      )}
    </Dialog>
  );
}
