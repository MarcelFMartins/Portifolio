import { BrandMark, Icon } from "@/components/ui/Icon";
import CurrentYear from "./CurrentYear";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import type { Locale } from "@/lib/i18n/config";
import { profile } from "@/lib/content/profile";

type Props = { lang: Locale; dict: Dictionary["footer"]; external: string };

export default function Footer({ lang, dict, external }: Props) {
  const link = "inline-flex min-h-10 items-center gap-2 text-sm text-fg-2 transition-colors hover:text-fg";
  return (
    <footer className="border-t border-line">
      <div className="container-x grid gap-8 py-10 md:grid-cols-[1fr_auto_auto] md:items-center md:gap-12">
        <div>
          <p className="font-display font-semibold tracking-[-0.02em]">{profile.name}</p>
          <p className="mono-meta mt-1">{dict.tagline}</p>
        </div>

        <ul className="flex flex-wrap gap-x-6 gap-y-1">
          <li>
            <a href={profile.github.url} target="_blank" rel="noopener noreferrer" className={link}>
              <BrandMark name="github" size={14} />
              GitHub
              <span className="sr-only">({external})</span>
            </a>
          </li>
          <li>
            <a href={profile.linkedin.url} target="_blank" rel="noopener noreferrer" className={link}>
              LinkedIn
              <span className="sr-only">({external})</span>
            </a>
          </li>
          <li>
            <a href={`mailto:${profile.email}`} className={link}>
              E-mail
            </a>
          </li>
        </ul>

        <div className="flex items-center justify-between gap-6 md:justify-end">
          <div className="text-xs leading-relaxed text-fg-2">
            <p>{profile.location[lang]}</p>
            <p>
              © <CurrentYear /> {profile.shortName}. {dict.rights}
            </p>
          </div>
          <a
            href="#top"
            className="flex h-11 w-11 flex-none items-center justify-center rounded-full border border-line-strong text-fg-2 transition-colors hover:border-[#4a4a4a] hover:text-fg"
          >
            <Icon name="arrow-up" size={16} />
            <span className="sr-only">{dict.top}</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
