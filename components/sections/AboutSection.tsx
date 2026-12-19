import SplitWords from "@/components/ui/SplitWords";
import type { Dictionary } from "@/lib/i18n/dictionaries";

export default function AboutSection({ dict }: { dict: Dictionary["about"] }) {
  return (
    <section id="about" aria-labelledby="about-title" className="section">
      <div className="container-x grid gap-10 lg:grid-cols-12">
        <p className="eyebrow section-label lg:col-span-3 lg:pt-4" data-reveal>
          <span className="text-muted">01</span>
          {dict.label}
        </p>
        <div className="lg:col-span-9">
          <h2
            id="about-title"
            data-split
            className="max-w-[20ch] font-display text-[clamp(2rem,4.6vw,4rem)] font-medium leading-[1.06] tracking-[-0.035em]"
          >
            <SplitWords text={dict.statement} />
          </h2>
          <div className="mt-12 grid gap-8 border-t border-line pt-10 md:grid-cols-2 md:gap-12 lg:mt-16">
            {dict.paragraphs.map((p) => (
              <p key={p} data-reveal className="max-w-[46ch] text-[1.0625rem] leading-relaxed text-fg-2">
                {p}
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
