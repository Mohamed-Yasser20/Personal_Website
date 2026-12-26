export const site = {
  name: "Mohamed Yasser",
  fullName: "Mohamed Yasser",
  role: "Technical Project Manager",
  city: "Cairo, Egypt",
  email: "my5444786@gmail.com",
  cv: "/MY-CV.pdf", // drop his CV PDF into public/ under this exact name
  whatsapp: "", // TODO decide whether to publish a number at all; if yes use the full https://wa.me/<country code><number> URL, which StartProject appends ?text= to
  linkedin: "https://www.linkedin.com/in/moyasser111",
  github: "", // no public repos to show; the row hides when empty
  behance: "", // not used
} as const;

export const nav = [
  { id: "about", label: "About" },
  { id: "capabilities", label: "What I do" },
  { id: "work", label: "Work" },
  { id: "experience", label: "Experience" },
] as const;

export const facts = [
  { label: "Role", value: "Technical project manager at Tqnia Company in Cairo, running 20+ client products end to end" },
  { label: "Team", value: "Leads a 10+ cross-functional team across full-stack, mobile, QA, DevOps and design" },
  { label: "Languages", value: "Arabic (native), English (professional)" },
] as const;

/**
 * Roles and degrees get a large sheet each. `parts` draws the time they took, one block per year or month.
 * The capabilities list lives in lib/capabilities.ts.
 */
export const experience = [
  {
    kind: "Role",
    title: "Technical Project Manager",
    from: "Tqnia Company, Cairo",
    when: "Jun 2023 to now",
    parts: [{ label: "2023", count: 1 }, { label: "2024", count: 1 }, { label: "2025", count: 1 }, { label: "2026", count: 1 }],
    points: [
      "Owns end-to-end delivery of 20+ client products: admin dashboards, mobile apps, landing pages and internal SaaS, from intake to production release.",
      "Leads a 10+ cross-functional team across full-stack, mobile, QA, DevOps and design, running the full Scrum cadence in Jira and Trello.",
    ],
  },
  {
    kind: "Role",
    title: "Web Developer (PHP & WordPress)",
    from: "PioneersNow, Cairo",
    when: "Feb 2023 to Jul 2023",
    parts: [{ label: "2023", count: 1 }],
    points: [
      "Built and shipped 10+ custom WordPress plugins and full-stack client features in PHP, JavaScript and MySQL.",
    ],
  },
  {
    kind: "Role",
    title: "Software Intern, Project Coordination",
    from: "Tqnia Company, Cairo",
    when: "Jun 2022 to Dec 2023",
    parts: [{ label: "2022", count: 1 }, { label: "2023", count: 1 }],
    points: [
      "Coordinated 15+ web and mobile projects and ran pre-release validation before client delivery, then promoted to Project Manager.",
    ],
  },
] as const;

export const education = [
  {
    kind: "Degree",
    title: "B.Sc. Computer & Information Sciences",
    from: "Faculty of Computer and Information, Academy Al Shorouk",
    when: "Aug 2018 to Aug 2022",
    parts: [{ label: "2018", count: 1 }, { label: "2019", count: 1 }, { label: "2020", count: 1 }, { label: "2021", count: 1 }, { label: "2022", count: 1 }],
    points: ["Very Good with Honors."],
  },
] as const;

export type Certificate = {
  title: string;
  from: string;
  when: string; // "March 2026"
  image?: { src: string; width: number; height: number };
  link?: string; // where it can be verified
};

export const certificates: Certificate[] = [];
// In progress as of Dec 2026, so the array stays empty until one is actually earned
// (the block appears when the first entry exists): PMP, CSM, PSPO, Google Project Management Certificate.

export type SmallBuild = {
  title: string;
  text: string;
  image?: string;
  width?: number;
  height?: number;
  href: string;
};

/** Listed under "More work", after any project in lib/projects.ts that is not `featured`. */
export const smallBuilds: SmallBuild[] = [
  // TODO optional: side projects or small client sites, e.g.
  // { title: "TODO", text: "TODO", image: "/work/<file>.jpg", width: 1440, height: 900, href: "TODO" }
];

/** Set NEXT_PUBLIC_SITE_URL once the site has its own domain. */
export const siteUrl = new URL(
  process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000"),
);
