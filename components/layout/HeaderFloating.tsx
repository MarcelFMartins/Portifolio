"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { Icon } from "@/components/ui/Icon";
import LanguageSwitcher from "./LanguageSwitcher";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import type { Locale } from "@/lib/i18n/config";

export type NavItem = { id: string; label: string; sections: string[] };

type Props = { lang: Locale; dict: Pick<Dictionary, "nav" | "language">; items: NavItem[] };

const useIsoLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

export default function HeaderFloating({ lang, dict, items }: Props) {
  const [active, setActive] = useState<string>("");
  const [open, setOpen] = useState(false);
  const linksRef = useRef<HTMLUListElement>(null);
  const [indicator, setIndicator] = useState({ x: 0, w: 0, visible: false });
  const menuButton = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);

  // Active section: whichever tracked section crosses the middle band of the viewport.
  useEffect(() => {
    const toNav = new Map<string, string>();
    items.forEach((item) => item.sections.forEach((s) => toNav.set(s, item.id)));
    const targets = [...toNav.keys()].map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const hero = document.getElementById("top");
    if (hero) targets.push(hero);

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const id = entry.target.id;
          setActive(id === "top" ? "" : (toNav.get(id) ?? ""));
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    targets.forEach((t) => observer.observe(t));
    return () => observer.disconnect();
  }, [items]);

  const measure = useCallback(() => {
    const list = linksRef.current;
    if (!list) return;
    const link = list.querySelector<HTMLElement>(`[data-nav="${active}"]`);
    if (!link) {
      setIndicator((s) => ({ ...s, visible: false }));
      return;
    }
    setIndicator({ x: link.offsetLeft, w: link.offsetWidth, visible: true });
  }, [active]);

  useIsoLayoutEffect(measure, [measure]);
  useEffect(() => {
    window.addEventListener("resize", measure);
    document.fonts?.ready.then(measure).catch(() => {});
    return () => window.removeEventListener("resize", measure);
  }, [measure]);

  // Mobile menu: ESC / outside click close it and return focus to the toggle.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        menuButton.current?.focus();
      }
    };
    const onPointer = (e: PointerEvent) => {
      const t = e.target as Node;
      if (!panel.current?.contains(t) && !menuButton.current?.contains(t)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    panel.current?.querySelector<HTMLElement>("a")?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);

  useEffect(() => {
    const close = () => setOpen(false);
    window.addEventListener("resize", close);
    return () => window.removeEventListener("resize", close);
  }, []);

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 flex justify-center px-3 pt-3 sm:pt-4">
      <nav aria-label={dict.nav.label} className="pointer-events-auto relative w-full max-w-[560px] md:w-auto md:max-w-none">
        <div className="nav-capsule flex h-14 items-center gap-1 rounded-full pl-2 pr-2">
          <a
            href="#top"
            className="flex h-10 items-center gap-2.5 rounded-full pl-2 pr-3 transition-colors hover:bg-white/5"
            aria-label={`Marcel Martins — ${dict.nav.home}`}
          >
            <span
              aria-hidden="true"
              className="flex h-7 w-7 items-center justify-center rounded-[8px] border border-line-strong bg-elevated font-display text-[0.8125rem] font-bold tracking-[-0.04em]"
            >
              MM
            </span>
            <span className="font-display text-sm font-semibold tracking-[-0.02em] md:hidden lg:inline">Marcel Martins</span>
          </a>

          <span className="mx-1 hidden h-5 w-px bg-line-strong md:block" aria-hidden="true" />

          <div className="relative hidden md:block">
            <span
              aria-hidden="true"
              className="nav-indicator absolute left-0 top-1/2 h-9 -translate-y-1/2 rounded-full bg-elevated"
              style={{ transform: `translate(${indicator.x}px, -50%)`, width: indicator.w, opacity: indicator.visible ? 1 : 0 }}
            />
            <ul ref={linksRef} className="flex items-center">
            {items.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.sections[0]}`}
                  data-nav={item.id}
                  aria-current={active === item.id ? "location" : undefined}
                  className={`relative flex h-10 items-center rounded-full px-3.5 text-sm transition-colors lg:px-4 ${
                    active === item.id ? "text-fg" : "text-fg-2 hover:text-fg"
                  }`}
                >
                  {item.label}
                </a>
              </li>
            ))}
            </ul>
          </div>

          <span className="mx-1 hidden h-5 w-px bg-line-strong md:block" aria-hidden="true" />

          <div className="ml-auto flex items-center gap-1 md:ml-0">
            <LanguageSwitcher lang={lang} dict={dict.language} hash={items.find((i) => i.id === active)?.sections[0]} />
            <button
              ref={menuButton}
              type="button"
              className="flex h-10 items-center gap-2 rounded-full px-3.5 text-sm text-fg transition-colors hover:bg-white/5 md:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((o) => !o)}
            >
              <span>{dict.nav.menu}</span>
              <Icon name={open ? "close" : "menu"} size={16} />
              <span className="sr-only">{open ? dict.nav.closeMenu : dict.nav.openMenu}</span>
            </button>
          </div>
        </div>

        <div
          ref={panel}
          id="mobile-menu"
          hidden={!open}
          className="nav-capsule absolute inset-x-0 top-[calc(100%+8px)] rounded-[22px] p-2 md:hidden"
        >
          <ul>
            {items.map((item, i) => (
              <li key={item.id}>
                <a
                  href={`#${item.sections[0]}`}
                  onClick={() => setOpen(false)}
                  aria-current={active === item.id ? "location" : undefined}
                  className="flex min-h-14 items-center justify-between rounded-[14px] px-4 text-lg text-fg transition-colors hover:bg-white/5"
                >
                  <span className="font-display tracking-[-0.02em]">{item.label}</span>
                  <span className="font-mono text-xs text-muted">{String(i + 1).padStart(2, "0")}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </header>
  );
}
