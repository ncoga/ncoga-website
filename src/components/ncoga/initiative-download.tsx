"use client";

import { useEffect, useRef, useState } from "react";

import { Button } from "@/components/ui/button";

type Phase = "idle" | "downloading" | "downloaded";

const phaseLabel: Record<Exclude<Phase, "idle">, string> = {
  downloading: "Downloading\u2026",
  downloaded: "Downloaded",
};

export function InitiativeDownload({
  href,
  fileName,
  label,
}: {
  href: string;
  fileName: string;
  label: string;
}) {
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
    <div className="ncoga-download-wrap">
      <Button asChild className="ncoga-download">
        <a href={href} download={fileName} onClick={begin}>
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
        </a>
      </Button>
      <span className="sr-only" aria-live="polite">
        {announcement}
      </span>
    </div>
  );
}
