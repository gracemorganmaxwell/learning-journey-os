export type ResumeSection = {
  heading: string;
  items: { title: string; detail: string; period?: string }[];
};

export const RESUME_SECTIONS: ResumeSection[] = [
  {
    heading: "Experience",
    items: [
      {
        title: "Independent Developer",
        period: "2024 — Present",
        detail:
          "Building portfolio sites, Cloudflare Workers apps, and creative web experiences.",
      },
      {
        title: "Learning in Public",
        period: "Ongoing",
        detail:
          "Documenting progress through blog posts, open source, and retro UI experiments.",
      },
    ],
  },
  {
    heading: "Education",
    items: [
      {
        title: "Self-directed + community learning",
        detail:
          "Focused curriculum in TypeScript, React, Cloudflare platform, and modern web architecture.",
      },
    ],
  },
  {
    heading: "Skills",
    items: [
      {
        title: "Frontend",
        detail: "React, TypeScript, Tailwind CSS, accessible UI, RSC patterns",
      },
      {
        title: "Platform",
        detail: "Cloudflare Workers, Wrangler, D1, edge deployment",
      },
      {
        title: "Workflow",
        detail: "Git, GitHub issues, incremental commits, CI/CD basics",
      },
    ],
  },
];
