import SectionHeading from "@/components/ui/SectionHeading";
import ProjectCard from "./ProjectCard";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import type { ProjectView } from "@/lib/content/localize";

type Props = { dict: Dictionary["projects"]; projects: ProjectView[] };

export default function ProjectsSection({ dict, projects }: Props) {
  return (
    <section id="projects" aria-labelledby="projects-title" className="section pt-8 sm:pt-12">
      <div className="container-x">
        <div className="mb-12 grid gap-8 lg:mb-16 lg:grid-cols-12 lg:items-end">
          <SectionHeading id="projects-title" index="02" label={dict.label} title={dict.title} className="lg:col-span-7" />
          <p data-reveal className="max-w-[46ch] text-[1.0625rem] leading-relaxed text-fg-2 lg:col-span-5 lg:justify-self-end">
            {dict.intro}
          </p>
        </div>

        <div className="bento" data-stagger>
          {projects.map((project) => (
            <ProjectCard key={project.slug} project={project} liveLabel={dict.live} openLabel={dict.open} screensLabel={dict.screens} />
          ))}
        </div>
      </div>
    </section>
  );
}
