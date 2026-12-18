"use client";

import { useState } from "react";
import Dialog from "@/components/ui/Dialog";
import { BrandMark, Icon } from "@/components/ui/Icon";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import { profile } from "@/lib/content/profile";

type Props = { dict: Dictionary["contactModal"]; closeLabel: string; onClosed: () => void };

export default function ContactModal({ dict, closeLabel, onClosed }: Props) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      /* clipboard unavailable: the mailto option still works */
    }
  };

  const option =
    "group flex items-center gap-4 rounded-[14px] border border-line bg-bg/40 p-4 transition-colors hover:border-[#4a4a4a] hover:bg-elevated sm:p-5";

  return (
    <Dialog
      onClosed={onClosed}
      labelledBy="contact-title"
      describedBy="contact-desc"
      wrapperClassName="items-end justify-center p-3 sm:items-center sm:p-6"
      panelClassName="w-full max-w-[520px] rounded-[20px] border border-line bg-surface p-6 sm:p-8"
    >
      {(close) => (
        <>
          <div className="flex items-start justify-between gap-6">
            <div>
              <p className="eyebrow mb-3">{profile.shortName}</p>
              <h2 id="contact-title" className="text-2xl font-semibold tracking-[-0.03em] sm:text-[1.75rem]">
                {dict.title}
              </h2>
              <p id="contact-desc" className="mt-2 text-[0.9375rem] text-fg-2">
                {dict.text}
              </p>
            </div>
            <button
              type="button"
              data-autofocus
              onClick={close}
              className="inline-flex h-10 w-10 flex-none items-center justify-center rounded-[10px] border border-line-strong text-fg-2 transition-colors hover:border-[#4a4a4a] hover:text-fg"
            >
              <Icon name="close" size={16} />
              <span className="sr-only">{closeLabel}</span>
            </button>
          </div>

          <ul className="mt-7 space-y-3">
            <li>
              <a href={profile.whatsapp.url} target="_blank" rel="noopener noreferrer" className={option}>
                <span className="flex h-11 w-11 flex-none items-center justify-center rounded-[10px] border border-line-strong bg-elevated text-fg">
                  <BrandMark name="whatsapp" size={19} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-medium">{dict.whatsapp}</span>
                  <span className="block truncate font-mono text-xs text-fg-2">{profile.whatsapp.display}</span>
                </span>
                <span className="hidden text-sm text-fg-2 sm:block">{dict.whatsappHint}</span>
                <Icon name="arrow-up-right" size={16} className="text-fg-2 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </li>
            <li>
              <a href={`mailto:${profile.email}`} className={option}>
                <span className="flex h-11 w-11 flex-none items-center justify-center rounded-[10px] border border-line-strong bg-elevated text-fg">
                  <Icon name="mail" size={19} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-medium">{dict.email}</span>
                  <span className="block truncate font-mono text-xs text-fg-2">{profile.email}</span>
                </span>
                <span className="hidden text-sm text-fg-2 sm:block">{dict.emailHint}</span>
                <Icon name="arrow-up-right" size={16} className="text-fg-2 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </li>
          </ul>

          <button
            type="button"
            onClick={copy}
            className="mt-4 inline-flex items-center gap-2 rounded-[8px] px-1 py-1 font-mono text-xs text-fg-2 transition-colors hover:text-fg"
          >
            <Icon name={copied ? "check" : "copy"} size={14} />
            <span aria-live="polite">{copied ? dict.copied : dict.copy}</span>
          </button>
        </>
      )}
    </Dialog>
  );
}
