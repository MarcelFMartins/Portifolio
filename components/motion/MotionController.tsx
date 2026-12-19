"use client";

import { useEffect } from "react";

type Tier = "full" | "lite" | "off";

/**
 * Progressive motion layer. Everything is readable without it:
 *  - content is never hidden by CSS waiting for JS (only GSAP hides what it is about to reveal,
 *    and only below the fold);
 *  - GSAP + ScrollTrigger are imported on idle; Lenis only on desktop pointers with full motion;
 *  - "lite" (save-data, slow network, low-memory phones) keeps fades but drops movement/parallax;
 *  - touch / narrow screens get a short, opacity-only fade that starts as a block enters the
 *    screen, with no word-by-word headings, so fast flicks never show empty gaps or cascades;
 *  - "off" (prefers-reduced-motion) loads nothing.
 */
export default function MotionController() {
  useEffect(() => {
    const root = document.documentElement;
    const tier = (root.dataset.motion as Tier) || "full";
    if (tier === "off") return;

    let cancelled = false;
    let cleanup: (() => void) | undefined;

    const start = async () => {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([import("gsap"), import("gsap/ScrollTrigger")]);
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);

      const full = tier === "full";
      // Phones and tablets: small viewport, momentum scrolling. Reveal earlier, faster, without movement.
      const compact = matchMedia("(max-width: 767px), (pointer: coarse)").matches;
      const move = full && !compact;
      const ctx = gsap.context(() => {
        const vh = window.innerHeight;
        const belowFold = (el: Element) => el.getBoundingClientRect().top > vh * 0.92;
        const reveal = (items: HTMLElement[], y: number, duration: number, stagger: number, start = "top 88%") => {
          if (!items.length) return;
          gsap.set(items, { opacity: 0, y: move ? y : 0 });
          ScrollTrigger.batch(items, {
            start: compact ? "top 115%" : start,
            once: true,
            onEnter: (batch) =>
              gsap.to(batch, {
                opacity: 1,
                y: 0,
                duration: compact ? 0.35 : duration,
                ease: compact ? "power2.out" : "expo.out",
                stagger: compact ? 0.04 : stagger,
                overwrite: true,
                ...(compact && { clearProps: "opacity,transform" }),
              }),
          });
        };

        // Section blocks; on compact screens split headings fade as one block.
        const blocks = gsap.utils.toArray<HTMLElement>(compact ? "[data-reveal], [data-split]" : "[data-reveal]");
        reveal(blocks.filter(belowFold), 28, full ? 0.9 : 0.5, 0.08);

        // Word-by-word headings (larger screens only)
        if (!compact) {
          gsap.utils.toArray<HTMLElement>("[data-split]").forEach((heading) => {
            if (!belowFold(heading)) return;
            const words = heading.querySelectorAll(".split-word");
            gsap.set(words, { opacity: 0, y: full ? "0.45em" : 0 });
            ScrollTrigger.create({
              trigger: heading,
              start: "top 88%",
              once: true,
              onEnter: () =>
                gsap.to(words, { opacity: 1, y: 0, duration: full ? 0.8 : 0.45, ease: "expo.out", stagger: full ? 0.035 : 0.015 }),
            });
          });
        }

        // Children in sequence (cards, list rows)
        gsap.utils.toArray<HTMLElement>("[data-stagger]").forEach((group) => {
          reveal(Array.from(group.children).filter(belowFold) as HTMLElement[], 32, full ? 0.85 : 0.45, 0.07, "top 90%");
        });

        // Lines that draw in (timeline rail)
        gsap.utils.toArray<HTMLElement>("[data-draw]").forEach((line) => {
          gsap.fromTo(
            line,
            { scaleY: 0, transformOrigin: "top" },
            { scaleY: 1, ease: "none", scrollTrigger: { trigger: line, start: "top 80%", end: "bottom 60%", scrub: full ? 0.6 : true } },
          );
        });

        // Very light parallax, desktop + full motion only
        if (full && matchMedia("(min-width: 1024px)").matches) {
          gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
            const amount = Number(el.dataset.parallax) || 6;
            gsap.fromTo(
              el,
              { yPercent: -amount / 2 },
              { yPercent: amount / 2, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } },
            );
          });
        }
      });

      // Smooth wheel scrolling only where it helps: precise pointer, full motion, no touch.
      let destroyLenis: (() => void) | undefined;
      if (full && matchMedia("(pointer: fine) and (hover: hover)").matches && !("ontouchstart" in window)) {
        const { default: Lenis } = await import("lenis");
        if (cancelled) {
          ctx.revert();
          return;
        }
        const lenis = new Lenis({
          duration: 1.05,
          easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
          // Lenis honours each target's CSS scroll-margin-top (set globally), so no extra offset.
          anchors: true,
          prevent: (node: HTMLElement) => node.closest("dialog") !== null,
        });
        window.__lenis = lenis;
        lenis.on("scroll", ScrollTrigger.update);
        const tick = (time: number) => lenis.raf(time * 1000);
        gsap.ticker.add(tick);
        gsap.ticker.lagSmoothing(0);
        destroyLenis = () => {
          gsap.ticker.remove(tick);
          lenis.destroy();
          if (window.__lenis === lenis) delete window.__lenis;
        };
      }

      // Keyboard users can Tab into content that has not been scrolled to yet: reveal it at once.
      const onFocusIn = (e: FocusEvent) => {
        const hidden: Element[] = [];
        for (let el = e.target as HTMLElement | null; el && el !== document.body; el = el.parentElement) {
          if (el.matches("[data-reveal], [data-split], [data-stagger] > *") && getComputedStyle(el).opacity !== "1") hidden.push(el);
        }
        if (hidden.length) gsap.to(hidden, { opacity: 1, y: 0, duration: 0.2, overwrite: true });
      };
      document.addEventListener("focusin", onFocusIn);

      // Images and fonts change layout after first paint.
      const refresh = () => ScrollTrigger.refresh();
      window.addEventListener("load", refresh, { once: true });
      document.fonts?.ready.then(refresh).catch(() => {});

      cleanup = () => {
        document.removeEventListener("focusin", onFocusIn);
        window.removeEventListener("load", refresh);
        destroyLenis?.();
        ctx.revert();
      };
    };

    const hasIdle = typeof window.requestIdleCallback === "function";
    const handle = hasIdle ? window.requestIdleCallback(() => void start(), { timeout: 1200 }) : window.setTimeout(() => void start(), 200);

    return () => {
      cancelled = true;
      if (hasIdle) window.cancelIdleCallback(handle);
      else window.clearTimeout(handle);
      cleanup?.();
    };
  }, []);

  return null;
}
