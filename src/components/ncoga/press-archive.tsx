"use client";

import { useState, type ReactNode } from "react";

import { Button } from "@/components/ui/button";

export function PressArchive({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      {open ? null : (
        <div className="ncoga-container ncoga-editorial ncoga-press-more-action">
          <Button
            type="button"
            variant="outline"
            aria-expanded={false}
            aria-controls="press-archive"
            onClick={() => setOpen(true)}
          >
            Load more news
          </Button>
        </div>
      )}
      <div id="press-archive" hidden={!open}>
        {children}
      </div>
    </>
  );
}
