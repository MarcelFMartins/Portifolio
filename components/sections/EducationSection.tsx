import SectionHeading from "@/components/ui/SectionHeading";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import type { Locale } from "@/lib/i18n/config";
import { courses, degree, languages } from "@/lib/content/career";

type Props = { lang: Locale; dict: Dictionary["education"] };

export default function EducationSection({ lang, dict }: Props) {
  return (
    <section id="education" aria-labelledby="education-title" className="section pt-0">
      <div className="container-x">
        <div className="border-t border-line pt-14">
          <SectionHeading id="education-title" label={dict.label} title={dict.title} size="md" className="mb-12" />

          <div className="grid gap-4 lg:grid-cols-2 lg:gap-6">
            {/* Degree */}
            <article data-reveal className="card relative flex flex-col justify-between gap-12 overflow-hidden p-7 sm:p-9">
              <div>
                <p className="mono-meta">{dict.degree}</p>
                <h3 className="mt-5 font-display text-[clamp(1.875rem,3.4vw,2.75rem)] font-semibold leading-none tracking-[-0.04em]">
                  {degree.title[lang]}
                </h3>
                <p className="mt-4 text-fg-2">{degree.school}</p>
              </div>
              <div>
                <p className="font-display text-[clamp(2rem,8.5vw,5.5rem)] whitespace-nowrap font-semibold leading-none tracking-[-0.05em] text-silver tabular-nums">
                  {degree.period}
                </p>
                <div className="mt-6 flex border-t border-line pt-5">
                  <p className="chip text-fg">{degree.status[lang]}</p>
                </div>
              </div>
            </article>

            {/* Technical and complementary */}
            <div data-reveal className="card p-7 sm:p-9">
              <h3 className="mono-meta mb-5">{dict.complementary}</h3>
              <ul>
                {courses.map((c) => (
                  <li key={c.title.pt} className="grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-x-6 gap-y-1 border-t border-line py-3.5">
                    <span className="font-display text-[1.0625rem] font-medium tracking-[-0.015em] text-fg">{c.title[lang]}</span>
                    <span className="font-mono text-xs text-fg-2">{c.school}</span>
                    <span className="col-span-2 text-sm text-fg-2">{c.detail[lang]}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 border-t border-line pt-5">
                <h3 className="mono-meta mb-3">{dict.languages}</h3>
                <ul className="flex flex-wrap gap-2">
                  {languages.map((l) => (
                    <li key={l.name.pt} className="chip text-fg">
                      {l.name[lang]} <span className="ml-2 text-fg-2">· {l.level[lang]}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
