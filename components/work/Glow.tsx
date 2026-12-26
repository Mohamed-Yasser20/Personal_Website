"use client";

import type { CSSProperties } from "react";
import { useEffect } from "react";
import { setTint } from "@/lib/tint";
import s from "./Glow.module.css";

/** Lends a project's colour to the ground while its page is open, and lays a soft glow behind the header card. */
export function Glow({ color }: { color: string }) {
  useEffect(() => {
    setTint(color);
    return () => setTint(null);
  }, [color]);
  return <div className={s.glow} style={{ "--glow": color } as CSSProperties} aria-hidden="true" />;
}
