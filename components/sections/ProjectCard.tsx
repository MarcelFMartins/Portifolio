import Image from "next/image";
import { Icon } from "@/components/ui/Icon";
import { OpenProjectButton } from "@/components/modals/ModalProvider";
import type { ProjectView } from "@/lib/content/localize";

type Props = { project: ProjectView; liveLabel: string; openLabel: string; screensLabel: string; priority?: boolean };

const mediaHeight: Record<ProjectView["size"], string> = {
  feature: "aspect-[16/10] lg:aspect-auto lg:min-h-[420px] lg:flex-1",
  side: "aspect-[16/10] lg:aspect-auto lg:min-h-[260px] lg:flex-1",
  half: "aspect-[16/10]",
  wide: "aspect-[16/10] lg:aspect-[16/9]",
  narrow: "aspect-[16/10] lg:aspect-auto lg:flex-1 lg:min-h-[280px]",
  panorama: "aspect-[16/10] lg:aspect-[21/9]",
};

const sizes: Record<ProjectView["size"], string> = {
  feature: "(max-width: 719px) 100vw, (max-width: 1099px) 92vw, 840px",
  side: "(max-width: 719px) 100vw, (max-width: 1099px) 46vw, 420px",
  half: "(max-width: 719px) 100vw, (max-width: 1099px) 46vw, 630px",
  wide: "(max-width: 719px) 100vw, (max-width: 1099px) 46vw, 740px",
  narrow: "(max-width: 719px) 100vw, (max-width: 1099px) 46vw, 530px",
  panorama: "(max-width: 719px) 100vw, 1260px",
};

export default function ProjectCard({ project, liveLabel, openLabel, screensLabel, priority }: Props) {
  const large = project.size === "feature";
  return (
    <article data-size={project.size} className="card project-card group">
      <div className={`project-media ${mediaHeight[project.size]}`}>
        <Image
          src={project.images[0].image}
          alt={project.images[0].alt}
          fill
          sizes={sizes[project.size]}
          placeholder="blur"
          priority={priority}
        />
        <span className="project-count mono-meta" aria-hidden="true">
          {String(project.images.length).padStart(2, "0")} {screensLabel}
        </span>
      </div>

      <div className={`flex flex-col gap-4 p-5 sm:p-6 ${large ? "lg:p-8" : ""}`}>
        <div className="flex items-center justify-between gap-4">
          <span className="mono-meta flex min-w-0 items-center gap-3">
            <span className="text-fg">{project.number}</span>
            <span className="h-px w-5 flex-none bg-line-strong" aria-hidden="true" />
            <span className="truncate">{project.category}</span>
          </span>
          {project.live && (
            <span className="mono-meta flex flex-none items-center gap-2">
              <span className="live-dot" aria-hidden="true" />
              {liveLabel}
            </span>
          )}
        </div>

        <div className="flex items-end justify-between gap-6">
          <div className="min-w-0">
            <h3 className={`font-display font-semibold tracking-[-0.035em] ${large ? "text-[clamp(1.75rem,3vw,2.5rem)]" : "text-[1.625rem]"}`}>
              <OpenProjectButton slug={project.slug} label={`${openLabel} ${project.name}`} className="stretched text-left">
                {project.name}
              </OpenProjectButton>
            </h3>
            <p className={`mt-2 text-[0.9375rem] leading-relaxed text-fg-2 ${large ? "max-w-[56ch]" : "line-clamp-2 max-w-[48ch]"}`}>
              {project.summary}
            </p>
          </div>
          <span
            aria-hidden="true"
            className="project-arrow flex h-10 w-10 flex-none items-center justify-center rounded-full border border-line-strong text-fg"
          >
            <Icon name="arrow-up-right" size={16} />
          </span>
        </div>

        <p className="font-mono text-[0.6875rem] uppercase tracking-[0.12em] text-silver">
          {project.cardTech.join(" · ")}
        </p>
      </div>
    </article>
  );
}
