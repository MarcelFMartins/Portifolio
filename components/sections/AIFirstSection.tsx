import SectionHeading from "@/components/ui/SectionHeading";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import type { Locale } from "@/lib/i18n/config";
import type { Specialty } from "@/lib/content/expertise";

type Props = { lang: Locale; dict: Dictionary["expertise"]; specialties: Specialty[] };

function Module({ s, lang, side, complementaryLabel }: { s: Specialty; lang: Locale; side: "left" | "right"; complementaryLabel: string }) {
  return (
    <article data-reveal className="card relative p-6 sm:p-7">
      {/* hairline connector toward the core (desktop only) */}
      <span
        aria-hidden="true"
        className={`ai-connector hidden lg:block ${side === "left" ? "left-full" : "right-full rotate-180"}`}
      />
      <div className="mb-4 flex items-center justify-between gap-4">
        <span className="font-mono text-xs text-silver">{s.number}</span>
        {s.complementary && <span className="chip">{complementaryLabel}</span>}
      </div>
      <h3 className="font-display text-xl font-semibold tracking-[-0.025em]">{s.title}</h3>
      <p className="mt-2 text-[0.9375rem] leading-relaxed text-fg-2">{s.description[lang]}</p>
      <ul className="mt-5 flex flex-wrap gap-x-3 gap-y-1.5 border-t border-line pt-4 font-mono text-[0.6875rem] leading-relaxed text-fg-2">
        {s.items[lang].map((item, i) => (
          <li key={item} className="flex items-center gap-3">
            {i > 0 && <span aria-hidden="true" className="h-[3px] w-[3px] rounded-full bg-line-strong" />}
            {item}
          </li>
        ))}
      </ul>
    </article>
  );
}

/** Concentric hairline rings around the "AI" core mark. Static SVG, no runtime cost. */
function CoreMark() {
  return (
    <svg viewBox="0 0 240 240" className="h-auto w-full max-w-[240px]" aria-hidden="true">
      <g fill="none" stroke="currentColor">
        <circle cx="120" cy="120" r="118" className="text-line" strokeWidth="1" />
        <circle cx="120" cy="120" r="92" className="text-line-strong" strokeWidth="1" strokeDasharray="2 6" />
        <circle cx="120" cy="120" r="64" className="text-silver" strokeWidth="1" />
        {Array.from({ length: 24 }).map((_, i) => {
          const a = (i / 24) * Math.PI * 2;
          const r1 = 112;
          const r2 = i % 6 === 0 ? 100 : 106;
          return (
            <line
              key={i}
              x1={120 + Math.cos(a) * r1}
              y1={120 + Math.sin(a) * r1}
              x2={120 + Math.cos(a) * r2}
              y2={120 + Math.sin(a) * r2}
              className={i % 6 === 0 ? "text-silver" : "text-line-strong"}
              strokeWidth="1"
            />
          );
        })}
      </g>
      <text x="120" y="134" textAnchor="middle" className="fill-fg font-display" fontSize="44" fontWeight="600" letterSpacing="-2">
        AI
      </text>
    </svg>
  );
}

export default function AIFirstSection({ lang, dict, specialties }: Props) {
  const left = specialties.slice(0, 3);
  const right = specialties.slice(3);

  return (
    <section id="expertise" aria-labelledby="expertise-title" className="section">
      <div className="container-x">
        <SectionHeading id="expertise-title" index="03" label={dict.label} title={dict.title} intro={dict.intro} className="mb-14 lg:mb-20" />

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-[minmax(0,1fr)_minmax(260px,0.82fr)_minmax(0,1fr)] lg:gap-8">
          {/* Core — first on mobile, centered on desktop */}
          <div className="order-first md:col-span-2 lg:order-none lg:col-span-1 lg:col-start-2 lg:row-span-3 lg:row-start-1">
            <div
              data-reveal
              className="card relative flex h-full flex-col items-center justify-center gap-8 overflow-hidden px-6 py-12 text-center lg:sticky lg:top-28 lg:min-h-[520px]"
            >
              <div className="hero-grid pointer-events-none absolute inset-0 opacity-70" aria-hidden="true" />
              <p className="mono-meta relative">AI-FIRST DEVELOPMENT</p>
              <div className="relative w-[200px] text-fg sm:w-[240px]">
                <CoreMark />
              </div>
              <p className="relative max-w-[26ch] font-display text-lg font-medium leading-snug tracking-[-0.02em]">{dict.core}</p>
              <p className="relative font-mono text-[0.625rem] uppercase tracking-[0.14em] text-silver">
                plan · prompt · build · validate · ship
              </p>
            </div>
          </div>

          <div className="grid content-start gap-4 lg:col-start-1 lg:row-start-1 lg:row-span-3 lg:content-start" data-side="left">
            {left.map((s) => (
              <Module key={s.number} s={s} lang={lang} side="left" complementaryLabel={dict.complementary} />
            ))}
          </div>
          <div className="grid content-start gap-4 lg:col-start-3 lg:row-start-1 lg:row-span-3 lg:content-start" data-side="right">
            {right.map((s) => (
              <Module key={s.number} s={s} lang={lang} side="right" complementaryLabel={dict.complementary} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
