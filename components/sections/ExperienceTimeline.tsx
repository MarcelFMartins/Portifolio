import SectionHeading from "@/components/ui/SectionHeading";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import type { Locale } from "@/lib/i18n/config";
import type { Experience } from "@/lib/content/career";

type Props = { lang: Locale; dict: Dictionary["experience"]; items: Experience[] };

export default function ExperienceTimeline({ lang, dict, items }: Props) {
  return (
    <section id="experience" aria-labelledby="experience-title" className="section">
      <div className="container-x grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <SectionHeading id="experience-title" index="04" label={dict.label} title={dict.title} size="md" />
          </div>
        </div>

        <ol className="relative lg:col-span-8">
          <span aria-hidden="true" data-draw className="timeline-line absolute bottom-0 left-[5px] top-2 w-px" />
          {items.map((exp) => (
            <li key={exp.company} className="relative pb-14 pl-10 last:pb-0 sm:pl-14" data-reveal>
              <span
                aria-hidden="true"
                className={`absolute left-0 top-[0.45rem] h-[11px] w-[11px] rounded-full border ${
                  exp.current ? "border-fg bg-fg" : "border-silver bg-bg"
                }`}
              />
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                <p className="font-mono text-xs uppercase tracking-[0.1em] text-fg-2">{exp.period[lang]}</p>
                {exp.current && <span className="chip h-6 min-h-6 text-fg">{dict.current}</span>}
              </div>
              <h3 className="mt-3 font-display text-[1.625rem] font-semibold tracking-[-0.03em] sm:text-[1.875rem]">{exp.company}</h3>
              <p className="mt-1 text-[0.9375rem] text-fg">{exp.role[lang]}</p>
              <p className="mt-4 max-w-[62ch] leading-relaxed text-fg-2">{exp.summary[lang]}</p>

              {exp.responsibilities && (
                <div className="mt-6">
                  <h4 className="mono-meta mb-3">{dict.responsibilities}</h4>
                  <ul className="grid gap-x-8 sm:grid-cols-2">
                    {exp.responsibilities[lang].map((r) => (
                      <li key={r} className="flex gap-3 border-t border-line py-2.5 text-[0.9375rem] leading-snug text-fg-2">
                        <span className="mt-[0.6em] h-px w-3 flex-none bg-silver" aria-hidden="true" />
                        {r}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {exp.highlights && (
                <div className="mt-6">
                  <h4 className="mono-meta mb-3">{dict.highlights}</h4>
                  <ul className="grid gap-3 sm:grid-cols-2">
                    {exp.highlights.map((h) => (
                      <li key={h.title.pt} className="rounded-[12px] border border-line bg-surface p-5">
                        <h5 className="font-display text-base font-semibold tracking-[-0.015em]">{h.title[lang]}</h5>
                        <p className="mt-2 text-sm leading-relaxed text-fg-2">{h.text[lang]}</p>
                        {h.tags && (
                          <p className="mt-3 font-mono text-[0.625rem] uppercase tracking-[0.1em] text-silver">{h.tags.join(" · ")}</p>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
