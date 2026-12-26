import type { CSSProperties } from "react";

export type Shot = { src: string; width: number; height: number; alt: string; caption?: string };

export type Project = {
  slug: string; // url segment, lowercase, no spaces
  title: string; // client or product name, e.g. "G Logistics"
  kind: string; // one line, e.g. "Quality system for pharma warehouses"
  summary: string; // 1-2 sentences for the home card
  intro: string; // first paragraph of the case study: the problem, in plain words
  role: string; // his role on this one, e.g. "Project manager, scoping to launch"
  client: string; // TODO client name, or "Confidential, a logistics group" if under NDA
  team: string; // e.g. "1 backend developer, 1 mobile developer, design with AI"
  duration: string; // e.g. "5 months"  TODO
  scope: string[]; // 3-6 bullets: what was in the build
  stack: string[]; // technologies the team used, not his own
  did: string[]; // 4-6 bullets of what HE did, PM verbs
  outcome: { label: string; value: string }[]; // 2-4 results  TODO every number
  live?: string; // public URL, only if the client allows it
  deck?: string; // optional link to a public case-study PDF
  featured?: boolean; // true = full sticky card on the home page
  confidential?: boolean; // true = hide the live link, show the permission note
  look: { bg: string; fg: string; glow: string; dark: boolean };
  clip?: { src: string; poster: string; alt: string };
  shots: Shot[];
};

/**
 * TODO (spec §15, items 13–20): every project below is a visible placeholder, not a real case study.
 *
 * Replace them with two to four confirmed projects. Candidates named in the brief (§16) still need
 * Yasser to confirm which ones, what may be named publicly, and every fact and figure:
 *   - the e-commerce store build (client RFQ, "Mawgood")
 *   - the quality-management system for pharmaceutical warehouses (G Logistics)
 *   - the short-drama channel he is building himself (Qessty Bites)
 *   - any client project that was a rescue or a re-plan
 *
 * For each real project fill: client (or "Confidential, …"), role, team, duration, 3–6 scope bullets,
 * 4–6 did bullets (PM verbs), 2–4 outcome figures (real numbers only; leave [] to hide the block),
 * optional live/deck links, the client's own brand colours in `look`, and screenshots or a clip.
 * Optional deep dive (spec §9.4, §15 item 25): not built; add lib/details.ts and a block in app/work/[slug] if wanted.
 */
const TODO_LOOK = { bg: "#1c1730", fg: "#f3f1fa", glow: "#b3adc6", dark: true }; // TODO: client brand colours (spec §7.3)

const todoProject = (n: number, featured: boolean): Project => ({
  slug: `todo-project-${n}`,
  title: `TODO: ${featured ? "featured project" : "project"} ${n}`,
  kind: "TODO: one-line project description",
  summary: "TODO: one or two sentences for the home card.",
  intro: "TODO: the problem this project solved, in plain words.",
  role: "TODO: his role on this project",
  client: "TODO: client name, or the agreed confidential wording",
  team: "TODO: who worked on it (for example, 1 backend developer, 1 mobile developer)",
  duration: "TODO: duration",
  scope: ["TODO: what was in the build"],
  stack: ["TODO: technologies the team used"],
  did: ["TODO: what he did, using delivery verbs"],
  outcome: [], // TODO: 2–4 real figures; while empty the Outcome block does not render
  featured,
  look: { ...TODO_LOOK }, // TODO: colours from the client's own brand or screenshots
  shots: [], // TODO: screenshots at 2304x1440 or 1440x900, with no client data visible
  // clip: { src: "/work/<slug>-loop.mp4", poster: "/work/<slug>-loop.jpg", alt: "TODO" }, // TODO optional 8s silent loop
  // live: "TODO", deck: "TODO", confidential: false, // TODO only if the client allows it
});

export const projects: Project[] = [todoProject(1, true), todoProject(2, true), todoProject(3, false)];

/** The project's colours as CSS variables, for an element with the class `look` (globals.css). */
export const lookOf = ({ look }: Project) => ({ "--bg": look.bg, "--fg": look.fg, "--accent": look.glow }) as CSSProperties;

export const projectBySlug = (slug: string) => projects.find((p) => p.slug === slug);
