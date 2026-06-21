export type LearningLogEntry = {
  id: string;
  date: string;
  title: string;
  summary: string;
  tags: string[];
};

export const LEARNING_LOG: LearningLogEntry[] = [
  {
    id: "rwsdk-start",
    date: "2026-03-01",
    title: "Started RedwoodSDK on Cloudflare",
    summary:
      "Scaffolded Learning Journey OS — exploring RSC on Workers as a portfolio platform.",
    tags: ["RedwoodSDK", "Cloudflare"],
  },
  {
    id: "folder-game",
    date: "2025-11-15",
    title: "Folder Game Challenge",
    summary:
      "Built an interactive 90s desktop for teaching file navigation fundamentals.",
    tags: ["Next.js", "UI"],
  },
  {
    id: "bluerose",
    date: "2025-06-01",
    title: "Blue Rose Cloudflare migration",
    summary:
      "Planned incremental migration from RedwoodJS/Vercel to RedwoodSDK/Workers.",
    tags: ["Migration", "D1"],
  },
  {
    id: "first-ship",
    date: "2024-09-10",
    title: "First production deploy",
    summary: "Shipped a client-facing site end-to-end — design through deploy.",
    tags: ["Milestone"],
  },
];
