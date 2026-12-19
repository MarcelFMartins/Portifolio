"use client";

import { useRef, useState } from "react";
import type { Dictionary } from "@/lib/i18n/dictionaries";

type Category = { id: string; title: string; items: string[] };
type Props = { dict: Dictionary["stack"]; categories: Category[]; children?: React.ReactNode };

/**
 * Stack by area as accessible tabs (roving tabindex, arrow keys, Home/End), so only one
 * category is on screen at a time. All panels stay in the DOM for crawlers and no-JS.
 */
export default function TechStack({ dict, categories, children }: Props) {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  const focusTab = (i: number) => {
    const next = (i + categories.length) % categories.length;
    setActive(next);
    tabs.current[next]?.focus();
  };

  const onKeyDown = (e: React.KeyboardEvent, i: number) => {
    const keys: Record<string, () => void> = {
      ArrowDown: () => focusTab(i + 1),
      ArrowRight: () => focusTab(i + 1),
      ArrowUp: () => focusTab(i - 1),
      ArrowLeft: () => focusTab(i - 1),
      Home: () => focusTab(0),
      End: () => focusTab(categories.length - 1),
    };
    if (keys[e.key]) {
      e.preventDefault();
      keys[e.key]();
    }
  };

  return (
    <section id="stack" aria-labelledby="stack-title" className="section pt-0">
      <div className="container-x">
        <div className="grid gap-10 border-t border-line pt-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="eyebrow section-label mb-6" data-reveal>
              {dict.label}
            </p>
            <h2 id="stack-title" className="title-md" data-reveal>
              {dict.title}
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-[240px_minmax(0,1fr)] lg:col-span-8 lg:gap-10" data-reveal>
            <div
              role="tablist"
              aria-label={dict.categories}
              aria-orientation="vertical"
              className="-mx-1 flex gap-1 overflow-x-auto px-1 pb-1 md:mx-0 md:flex-col md:overflow-visible md:px-0"
            >
              {categories.map((c, i) => (
                <button
                  key={c.id}
                  ref={(el) => {
                    tabs.current[i] = el;
                  }}
                  role="tab"
                  id={`stack-tab-${c.id}`}
                  aria-selected={i === active}
                  aria-controls={`stack-panel-${c.id}`}
                  tabIndex={i === active ? 0 : -1}
                  onClick={() => setActive(i)}
                  onKeyDown={(e) => onKeyDown(e, i)}
                  className={`flex min-h-11 flex-none items-center justify-between gap-4 whitespace-nowrap rounded-[10px] border px-4 text-left text-sm transition-colors ${
                    i === active ? "border-line-strong bg-elevated text-fg" : "border-transparent text-fg-2 hover:text-fg"
                  }`}
                >
                  {c.title}
                  <span className="hidden font-mono text-[0.625rem] text-silver md:inline">{String(c.items.length).padStart(2, "0")}</span>
                </button>
              ))}
            </div>

            {categories.map((c, i) => (
              <div
                key={c.id}
                role="tabpanel"
                id={`stack-panel-${c.id}`}
                aria-labelledby={`stack-tab-${c.id}`}
                hidden={i !== active}
                tabIndex={0}
                className="rounded-[16px] border border-line bg-surface p-6 sm:p-8"
              >
                <p className="mono-meta mb-6">
                  {String(i + 1).padStart(2, "0")} / {String(categories.length).padStart(2, "0")} — {c.title}
                </p>
                <ul className="grid grid-cols-2 gap-x-6 sm:grid-cols-3">
                  {c.items.map((item) => (
                    <li key={item} className="border-t border-line py-3 font-display text-[1.0625rem] font-medium tracking-[-0.015em] text-fg sm:text-lg">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        {children}
      </div>
    </section>
  );
}
