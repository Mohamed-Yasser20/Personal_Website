import type { IconName } from "./icons";

/**
 * What Mohamed does, in place of the reference's developer skills list.
 * `tools` are keys of lib/icons.ts; tools without a clean logo belong in `also` as plain text.
 * `sheet` is the artefact in the drawing beside the list that belongs to the group.
 * `seen` holds project slugs that show this work (TODO until the real case studies are chosen).
 */
export type Capability = {
  title: string;
  line: string;
  sheet: "brief" | "plan" | "build" | "all";
  tools: readonly IconName[];
  also: string;
  seen: readonly string[];
};

export const capabilities: readonly Capability[] = [
  {
    title: "Delivery",
    line: "How a project gets from a client's idea to something shipped.", // TODO confirm wording
    sheet: "plan",
    tools: ["jira", "notion", "trello", "miro"], // TODO his real tools; icon keys from lib/icons.ts
    also: "scope and estimates, sprint and milestone plans, risk logs, change requests, launch checklists",
    seen: ["TODO-slug"], // project slugs that show this work
  },
  {
    title: "Technical",
    line: "Enough of the build to argue with the estimate and read the code review.",
    sheet: "build",
    tools: ["github", "figma"], // icon keys from lib/icons.ts
    also: "Laravel and PHP backends, Flutter mobile builds, REST APIs, UI/UX handoff, QA and pre-release validation",
    seen: ["TODO-slug"],
  },
  {
    title: "Clients and team",
    line: "The part of the job that is people, not tickets.",
    sheet: "brief",
    tools: ["slack", "figma"], // icon keys from lib/icons.ts
    also: "requirements workshops, stakeholder updates, freelance developer management, documentation, client handover",
    seen: ["TODO-slug"],
  },
  {
    title: "Tools",
    line: "Where the work is written down and tracked.",
    sheet: "all",
    tools: ["jira", "notion", "clickup", "confluence", "miro"], // icon keys from lib/icons.ts
    also: "Trello, Microsoft Teams, OneDrive, Figma, custom CRM",
    seen: [],
  },
];
