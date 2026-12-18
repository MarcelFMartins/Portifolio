import Image from "next/image";
import { BrandMark, Icon } from "@/components/ui/Icon";
import SectionHeading from "@/components/ui/SectionHeading";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import type { ArchiveView } from "@/lib/content/localize";

type Props = { dict: Dictionary["archive"]; external: string; items: ArchiveView[] };

export default function ProjectArchive({ dict, external, items }: Props) {
  const linkClass =
    "relative z-[2] inline-flex min-h-10 items-center gap-1.5 rounded-[8px] border border-line px-3 font-mono text-[0.6875rem] uppercase tracking-[0.08em] text-fg-2 transition-colors hover:border-[#4a4a4a] hover:text-fg";

  return (
    <section id="archive" aria-labelledby="archive-title" className="section pt-0">
      <div className="container-x">
        <div className="grid gap-8 border-t border-line pt-14 lg:grid-cols-12">
          <SectionHeading id="archive-title" label={dict.label} title={dict.title} intro={dict.intro} size="md" className="lg:col-span-4" />

          <ul className="lg:col-span-8" data-stagger>
            {items.map((item, idx) => (
              <li key={item.slug} className="border-b border-line first:border-t lg:first:border-t-0">
                <article className="grid grid-cols-[88px_minmax(0,1fr)] gap-x-4 gap-y-3 py-5 sm:grid-cols-[120px_minmax(0,1fr)_auto] sm:items-center sm:gap-x-6">
                  <div className="relative aspect-[16/10] overflow-hidden rounded-[8px] border border-line bg-elevated">
                    {item.image ? (
                      <Image src={item.image} alt="" fill sizes="120px" className="object-cover object-top opacity-90" />
                    ) : (
                      <span className="absolute inset-0 flex items-center justify-center font-display text-lg font-semibold tracking-[-0.04em] text-muted">
                        {item.name
                          .split(/\s+/)
                          .slice(0, 2)
                          .map((w) => w[0])
                          .join("")}
                        <span className="sr-only">{dict.noPreview}</span>
                      </span>
                    )}
                  </div>

                  <div className="min-w-0">
                    <p className="mono-meta mb-1.5 flex items-center gap-2">
                      <span className="text-silver">{String(idx + 1).padStart(2, "0")}</span>
                      <span className="truncate">{item.category}</span>
                    </p>
                    <h3 className="font-display text-lg font-semibold tracking-[-0.02em]">{item.name}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-fg-2">{item.description}</p>
                    <p className="mt-2 font-mono text-[0.625rem] uppercase tracking-[0.1em] text-silver">{item.stack.join(" · ")}</p>
                  </div>

                  <div className="col-span-2 flex flex-wrap gap-2 sm:col-span-1 sm:flex-col sm:items-stretch">
                    {item.live && (
                      <a href={item.live} target="_blank" rel="noopener noreferrer" className={linkClass}>
                        <Icon name="arrow-up-right" size={13} />
                        {dict.site}
                        <span className="sr-only">
                          {item.name} ({external})
                        </span>
                      </a>
                    )}
                    {item.repo &&
                      (item.repo.visibility === "public" ? (
                        <a href={item.repo.url} target="_blank" rel="noopener noreferrer" className={linkClass}>
                          <BrandMark name="github" size={13} />
                          {dict.code}
                          <span className="sr-only">
                            {item.name} ({external})
                          </span>
                        </a>
                      ) : (
                        <span className="inline-flex min-h-10 items-center gap-1.5 rounded-[8px] border border-dashed border-line px-3 font-mono text-[0.6875rem] uppercase tracking-[0.08em] text-silver">
                          <Icon name="lock" size={12} />
                          {dict.privateCode}
                        </span>
                      ))}
                  </div>
                </article>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
