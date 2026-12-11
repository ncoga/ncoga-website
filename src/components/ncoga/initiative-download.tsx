"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

import type { InitiativeDownload as InitiativeDownloadContent } from "@/content/yay-initiatives";

type Phase = "idle" | "downloading" | "downloaded";

const phaseLabel: Record<Exclude<Phase, "idle">, string> = {
  downloading: "Downloading\u2026",
  downloaded: "Downloaded",
};

type InitiativeDownloadProps = InitiativeDownloadContent & {
  variant?: "card" | "button";
};

export function InitiativeDownload({
  href,
  fileName,
  pillar,
  document,
  label,
  preview,
  variant = "card",
}: InitiativeDownloadProps) {
  const [phase, setPhase] = useState<Phase>("idle");
  const [announcement, setAnnouncement] = useState("");
  const timers = useRef<number[]>([]);

  useEffect(() => {
    return () => {
      for (const timer of timers.current) window.clearTimeout(timer);
    };
  }, []);

  function begin() {
    for (const timer of timers.current) window.clearTimeout(timer);
    setPhase("downloading");
    setAnnouncement(phaseLabel.downloading);
    timers.current = [
      window.setTimeout(() => {
        setPhase("downloaded");
        setAnnouncement(phaseLabel.downloaded);
      }, 700),
      window.setTimeout(() => {
        setPhase("idle");
        setAnnouncement("");
      }, 1700),
    ];
  }

  return (
    <div
      className={
        variant === "card" ? "ncoga-guide-wrap" : "ncoga-guide-wrap is-button"
      }
    >
      <a
        className={variant === "card" ? "ncoga-guide" : "ncoga-guide-button"}
        href={href}
        download={fileName}
        onClick={begin}
      >
        {variant === "card" ? (
          <span className="ncoga-guide-sheet">
            <Image
              src={preview.src}
              alt=""
              width={preview.width}
              height={preview.height}
              sizes="(max-width: 700px) 100vw, 340px"
            />
          </span>
        ) : null}
        <span className="ncoga-guide-copy">
          <span className="ncoga-guide-pillar">{pillar}</span>
          <span className="ncoga-guide-document">{document}</span>
        </span>
        <span className="ncoga-guide-action">
          <span className="ncoga-download-labels">
            <span
              className={phase === "idle" ? "is-current" : undefined}
              aria-hidden={phase === "idle" ? undefined : true}
            >
              {label}
            </span>
            <span
              className={phase === "downloading" ? "is-current" : undefined}
              aria-hidden={phase === "downloading" ? undefined : true}
            >
              {phaseLabel.downloading}
            </span>
            <span
              className={phase === "downloaded" ? "is-current" : undefined}
              aria-hidden={phase === "downloaded" ? undefined : true}
            >
              {phaseLabel.downloaded}
            </span>
          </span>
          <span className="ncoga-guide-chevron" aria-hidden="true" />
        </span>
      </a>
      <span className="sr-only" aria-live="polite">
        {announcement}
      </span>
    </div>
  );
}
