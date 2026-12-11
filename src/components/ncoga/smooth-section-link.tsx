"use client";

import type { ComponentProps } from "react";

export function SmoothSectionLink({
  href,
  onClick,
  children,
  ...props
}: ComponentProps<"a"> & { href: string }) {
  return (
    <a
      {...props}
      href={href}
      onClick={(event) => {
        onClick?.(event);
        if (event.defaultPrevented) return;
        const id = href.startsWith("#") ? href.slice(1) : "";
        const target = id ? document.getElementById(id) : null;
        if (!target) return;
        event.preventDefault();
        const reduce = window.matchMedia(
          "(prefers-reduced-motion: reduce)",
        ).matches;
        target.scrollIntoView({
          behavior: reduce ? "auto" : "smooth",
          block: "start",
        });
        target.focus({ preventScroll: true });
        window.history.pushState(null, "", href);
      }}
    >
      {children}
    </a>
  );
}
