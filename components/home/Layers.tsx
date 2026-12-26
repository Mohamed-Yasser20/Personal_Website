"use client";

import { useEffect, useRef } from "react";

/**
 * Tells the drawing which group of the list is being read. The drawing itself moves with CSS transitions:
 * `closed` before the list, then `plan`, `build`, `brief` (the sheet each group belongs to), and `all`
 * when it goes back together. On phones the drawing sits above the list and always shows the open
 * `brief` state, so it never tries to follow the list.
 */
export function Layers({ className, stage, children }: { className?: string; stage: React.ReactNode; children: React.ReactNode }) {
  const list = useRef<HTMLDivElement>(null);
  const view = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const groups = [...list.current!.children] as HTMLElement[];
    const el = view.current!;
    const small = matchMedia("(max-width: 900px)");
    let frame = 0;
    const read = () => {
      frame = 0;
      let at = "closed";
      if (small.matches) at = "brief"; // the drawing is above the list, so it only shows its open state
      else {
        const line = innerHeight * 0.62; // the reader's line
        for (const g of groups) {
          if (g.getBoundingClientRect().top < line) at = g.dataset.layer!;
        }
      }
      if (el.dataset.at === at) return;
      el.dataset.at = at;
      groups.forEach((g) => (g.dataset.on = String(g.dataset.layer === at)));
    };
    const ask = () => {
      frame ||= requestAnimationFrame(read);
    };
    read();
    addEventListener("scroll", ask, { passive: true });
    addEventListener("resize", ask);
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener("scroll", ask);
      removeEventListener("resize", ask);
    };
  }, []);

  return (
    <div className={className}>
      <div ref={list}>{children}</div>
      <div ref={view} data-at="closed" data-stage aria-hidden="true">
        {stage}
      </div>
    </div>
  );
}
