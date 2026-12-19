"use client";

import Image from "next/image";
import { useState } from "react";
import Dialog from "@/components/ui/Dialog";
import { Icon } from "@/components/ui/Icon";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import type { Locale } from "@/lib/i18n/config";
import { profile } from "@/lib/content/profile";

type Props = { lang: Locale; dict: Dictionary["resume"]; closeLabel: string; onClosed: () => void };

/** Embedded PDF viewers are unreliable on phones (iOS shows only the first page), so small screens get a preview + open/download. */
const canEmbed = () => typeof window !== "undefined" && matchMedia("(min-width: 900px) and (pointer: fine)").matches;

export default function ResumeModal({ lang, dict, closeLabel, onClosed }: Props) {
  const [embed] = useState(canEmbed);
  const { file, downloadName, preview } = profile.resume;

  return (
    <Dialog
      onClosed={onClosed}
      labelledBy="resume-title"
      describedBy={lang === "en" ? "resume-lang" : undefined}
      wrapperClassName="items-stretch justify-center sm:items-center sm:p-6 lg:p-10"
      panelClassName="flex h-full w-full max-w-[1000px] flex-col overflow-hidden border-line bg-surface sm:h-[min(94svh,1040px)] sm:rounded-[20px] sm:border"
    >
      {(close) => (
        <>
          <header className="flex flex-wrap items-center gap-x-4 gap-y-3 border-b border-line px-5 py-4 sm:px-7">
            <div className="mr-auto min-w-0">
              <h2 id="resume-title" className="truncate font-display text-lg font-semibold tracking-[-0.02em] sm:text-xl">
                {dict.title}
              </h2>
              {lang === "en" && (
                <p id="resume-lang" className="mono-meta mt-1">
                  {dict.language}
                </p>
              )}
            </div>
            <div className="flex items-center gap-2">
              <a href={file} download={downloadName} className="btn btn-primary h-10 min-h-10 px-3.5 text-sm">
                <Icon name="download" size={16} />
                <span className="hidden xs:inline">{dict.download}</span>
                <span className="sr-only xs:hidden">{dict.download}</span>
              </a>
              <a href={file} target="_blank" rel="noopener noreferrer" className="btn btn-secondary h-10 min-h-10 px-3.5 text-sm">
                <Icon name="external" size={16} />
                <span className="hidden md:inline">{dict.newTab}</span>
                <span className="sr-only md:hidden">{dict.newTab}</span>
              </a>
              <button
                type="button"
                data-autofocus
                onClick={close}
                className="inline-flex h-10 w-10 items-center justify-center rounded-[10px] border border-line-strong text-fg-2 transition-colors hover:border-[#4a4a4a] hover:text-fg"
              >
                <Icon name="close" size={16} />
                <span className="sr-only">{closeLabel}</span>
              </button>
            </div>
          </header>

          {embed ? (
            <iframe src={`${file}#view=FitH&toolbar=1`} title={dict.frameTitle} className="h-full w-full flex-1 bg-[#2a2a2a]" />
          ) : (
            <div data-lenis-prevent className="modal-scroll flex-1 overflow-y-auto px-5 py-6 sm:px-7">
              <p className="mb-5 text-sm leading-relaxed text-fg-2">{dict.mobileHint}</p>
              <a
                href={file}
                target="_blank"
                rel="noopener noreferrer"
                className="block overflow-hidden rounded-[10px] border border-line bg-white"
              >
                <Image src={preview} alt={dict.previewAlt} width={900} height={1272} sizes="(max-width: 900px) 92vw, 600px" className="h-auto w-full" />
              </a>
              <div className="mt-5 grid gap-2 sm:grid-cols-2">
                <a href={file} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
                  <Icon name="external" size={16} />
                  {dict.newTab}
                </a>
                <a href={file} download={downloadName} className="btn btn-primary">
                  <Icon name="download" size={16} />
                  {dict.download}
                </a>
              </div>
            </div>
          )}
        </>
      )}
    </Dialog>
  );
}
