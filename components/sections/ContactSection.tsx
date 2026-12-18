import SplitWords from "@/components/ui/SplitWords";
import { BrandMark, Icon } from "@/components/ui/Icon";
import { OpenContactButton, OpenResumeButton } from "@/components/modals/ModalProvider";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import type { Locale } from "@/lib/i18n/config";
import { profile } from "@/lib/content/profile";

type Props = { lang: Locale; dict: Dictionary["contact"]; external: string };

export default function ContactSection({ lang, dict, external }: Props) {
  const linkClass =
    "group inline-flex min-h-11 items-center gap-2.5 rounded-[10px] px-1 text-[0.9375rem] text-fg-2 transition-colors hover:text-fg";

  return (
    <section id="contact" aria-labelledby="contact-title" className="relative overflow-hidden border-t border-line">
      <div className="hero-grid pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
      <div className="container-x relative py-[clamp(104px,14vw,200px)]">
        <p className="eyebrow section-label mb-8" data-reveal>
          <span className="text-muted">05</span>
          {dict.label}
        </p>
        <h2
          id="contact-title"
          data-split
          className="max-w-[14ch] font-display text-[clamp(2.75rem,8.4vw,7.5rem)] font-semibold leading-[0.92] tracking-[-0.05em]"
        >
          <SplitWords text={dict.title} />
        </h2>

        <div className="mt-12 grid gap-10 lg:mt-16 lg:grid-cols-12 lg:items-end">
          <p data-reveal className="max-w-[44ch] text-[1.0625rem] leading-relaxed text-fg-2 lg:col-span-5">
            {dict.text}
          </p>
          <div data-reveal className="flex flex-col gap-3 xs:flex-row lg:col-span-7 lg:justify-end">
            <OpenContactButton className="btn btn-primary h-14 min-h-14 justify-between px-6 text-base xs:min-w-[220px]">
              {dict.cta}
              <Icon name="arrow-right" size={18} className="btn-icon" />
            </OpenContactButton>
            <OpenResumeButton className="btn btn-secondary h-14 min-h-14 justify-between px-6 text-base">
              {dict.resume}
              <Icon name="file" size={18} />
            </OpenResumeButton>
          </div>
        </div>

        <div data-reveal className="mt-16 flex flex-col gap-6 border-t border-line pt-8 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <span className="mono-meta mr-2">{dict.elsewhere}</span>
            <a href={profile.github.url} target="_blank" rel="noopener noreferrer me" className={linkClass}>
              <BrandMark name="github" size={16} />
              GitHub
              <Icon name="arrow-up-right" size={14} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              <span className="sr-only">({external})</span>
            </a>
            <a href={profile.linkedin.url} target="_blank" rel="noopener noreferrer me" className={linkClass}>
              <span aria-hidden="true" className="flex h-4 w-4 items-center justify-center rounded-[3px] border border-current font-mono text-[0.5625rem] font-bold">
                in
              </span>
              LinkedIn
              <Icon name="arrow-up-right" size={14} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              <span className="sr-only">({external})</span>
            </a>
            <a href={`mailto:${profile.email}`} className={linkClass}>
              <Icon name="mail" size={16} />
              {profile.email}
            </a>
          </div>
          <p className="mono-meta flex items-center gap-2">
            <Icon name="pin" size={13} />
            {profile.location[lang]}
          </p>
        </div>
      </div>
    </section>
  );
}
