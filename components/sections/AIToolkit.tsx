import { BrandMark, Icon } from "@/components/ui/Icon";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import type { ToolGroup } from "@/lib/content/expertise";

type Props = { dict: Dictionary["toolkit"]; groups: ToolGroup[] };

export default function AIToolkit({ dict, groups }: Props) {
  return (
    <section id="toolkit" aria-labelledby="toolkit-title" className="pb-[clamp(88px,12vw,168px)]">
      <div className="container-x">
        <div className="grid gap-10 border-t border-line pt-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="eyebrow section-label mb-6" data-reveal>
              {dict.label}
            </p>
            <h2 id="toolkit-title" className="title-md" data-reveal>
              {dict.title}
            </h2>
            <p className="mt-4 max-w-[40ch] text-[0.9375rem] leading-relaxed text-fg-2" data-reveal>
              {dict.intro}
            </p>
          </div>

          <div className="grid gap-8 sm:grid-cols-3 lg:col-span-8" data-stagger>
            {groups.map((group) => (
              <div key={group.title}>
                <h3 className="mono-meta mb-4 border-b border-line pb-3 text-fg">{group.title}</h3>
                <ul className="space-y-2">
                  {group.tools.map((tool) => (
                    <li
                      key={tool.name}
                      className="flex min-h-12 items-center gap-3 rounded-[10px] border border-line bg-surface px-3.5 text-[0.9375rem] text-fg transition-colors hover:border-[#454545]"
                    >
                      <span className="flex h-7 w-7 flex-none items-center justify-center rounded-[7px] bg-elevated text-fg-2">
                        {tool.brand ? <BrandMark name={tool.brand} size={15} /> : <Icon name={tool.glyph ?? "spark"} size={15} />}
                      </span>
                      {tool.name}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
