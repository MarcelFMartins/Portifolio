import { Icon } from "@/components/ui/Icon";
import { OpenResumeButton } from "@/components/modals/ModalProvider";
import TechnicalVisual, { TechnicalStrip } from "./TechnicalVisual";
import type { Dictionary } from "@/lib/i18n/dictionaries";

type Props = { dict: Dictionary["hero"] };

const i = (n: number) => ({ "--i": n }) as React.CSSProperties;

export default function HeroSection({ dict }: Props) {
  return (
    <section id="top" aria-labelledby="hero-title" className="relative flex min-h-[88svh] flex-col overflow-hidden pb-10 pt-28 sm:pt-32 lg:min-h-[86svh]">
      <div className="hero-grid pointer-events-none absolute inset-0" aria-hidden="true" />

      <div className="container-x relative flex flex-1 flex-col">
        {/* Identification */}
        <div className="flex items-center justify-between gap-6">
          <p className="eyebrow intro flex items-center gap-3 text-fg" style={i(0)}>
            <span className="h-2 w-2 bg-fg" aria-hidden="true" />
            {dict.eyebrow}
          </p>
          <p className="mono-meta intro hidden items-center gap-2 md:flex" style={i(1)}>
            <Icon name="pin" size={13} />
            {dict.location}
          </p>
        </div>

        {/* Title + technical composition */}
        <div className="mt-auto grid items-end gap-10 pt-14 lg:grid-cols-[minmax(0,1fr)_380px] lg:gap-12 lg:pt-10">
          <h1 id="hero-title" className="hero-title font-display">
            <span className="block overflow-hidden pb-[0.04em]">
              <span className="intro block" style={i(1)}>
                MARCEL
              </span>
            </span>
            <span className="block overflow-hidden pb-[0.06em]">
              <span className="intro block" style={i(2)}>
                MARTINS<span className="text-muted">.</span>
              </span>
            </span>
          </h1>
          <div className="hidden justify-self-end pb-3 lg:block" data-parallax="8">
            <TechnicalVisual status={dict.status} />
          </div>
        </div>

        <div className="rule intro-line mt-10 lg:mt-12" style={i(3)} aria-hidden="true" />

        {/* Subtitle, statement, CTAs */}
        <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="flex flex-col justify-between gap-8 lg:col-span-4">
            <p className="intro font-display text-[1.5rem] font-medium leading-tight tracking-[-0.03em] sm:text-[1.875rem]" style={i(4)}>
              {dict.subtitle}
            </p>
            <a
              href="#about"
              className="intro-fade mono-meta hidden items-center gap-3 self-start text-silver transition-colors hover:text-fg lg:flex"
              style={i(8)}
            >
              <span className="relative flex h-8 w-5 justify-center rounded-full border border-line-strong" aria-hidden="true">
                <span className="scroll-cue-dot mt-1.5 h-1.5 w-[3px] rounded-full bg-fg" />
              </span>
              {dict.scroll}
            </a>
          </div>
          <p className="intro max-w-[52ch] text-[1.0625rem] leading-relaxed text-fg-2 lg:col-span-5" style={i(5)}>
            {dict.text}
          </p>
          <div className="intro flex flex-col gap-3 xs:flex-row lg:col-span-3 lg:flex-col lg:items-stretch" style={i(6)}>
            <a href="#projects" className="btn btn-primary justify-between">
              {dict.ctaProjects}
              <Icon name="arrow-down" size={16} className="btn-icon" />
            </a>
            <OpenResumeButton className="btn btn-secondary justify-between">
              {dict.ctaResume}
              <Icon name="file" size={16} />
            </OpenResumeButton>
          </div>
        </div>

        <div className="mt-8 lg:hidden">
          <TechnicalStrip />
        </div>

      </div>
    </section>
  );
}
