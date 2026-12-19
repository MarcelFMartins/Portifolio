import type { Dictionary } from "@/lib/i18n/dictionaries";

type Group = { title: string; items: string[] };
type Props = { dict: Dictionary["infra"]; groups: Group[] };

/** Infrastructure as its own block, apart from the programming stack and the AI tools. */
export default function InfraBlock({ dict, groups }: Props) {
  return (
    <div aria-labelledby="infra-title" role="region" className="mt-[clamp(72px,9vw,120px)] grid gap-10 border-t border-line pt-14 lg:grid-cols-12">
      <div className="lg:col-span-4">
        <p className="eyebrow section-label mb-6" data-reveal>
          {dict.label}
        </p>
        <h2 id="infra-title" className="title-md" data-reveal>
          {dict.title}
        </h2>
        <p className="mt-4 max-w-[40ch] text-[0.9375rem] leading-relaxed text-fg-2" data-reveal>
          {dict.intro}
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:col-span-8" data-stagger>
        {groups.map((group) => (
          <div key={group.title} className="rounded-[16px] border border-line bg-surface p-6">
            <h3 className="mono-meta mb-4 text-fg">{group.title}</h3>
            <ul className="flex flex-wrap gap-1.5">
              {group.items.map((item) => (
                <li key={item} className="chip">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
