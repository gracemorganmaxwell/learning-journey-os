export type ProjectEntry = {
  id: string;
  title: string;
  blurb: string;
  href?: string;
  tags: string[];
};

export type ProjectFolder = {
  id: string;
  name: string;
  projects: ProjectEntry[];
};

export const PROJECT_FOLDERS: ProjectFolder[] = [
  {
    id: "web",
    name: "Web Apps",
    projects: [
      {
        id: "folder-game",
        title: "Folder Game Challenge",
        blurb: "90s desktop UI game teaching file navigation — T3 Stack prototype.",
        href: "https://github.com/gracemorganmaxwell/FolderGameChallenge",
        tags: ["Next.js", "Game", "Education"],
      },
      {
        id: "learning-journey-os",
        title: "Learning Journey OS",
        blurb: "This portfolio — RedwoodSDK on Cloudflare with retro desktop chrome.",
        href: "https://github.com/gracemorganmaxwell/learning-journey-os",
        tags: ["RedwoodSDK", "Cloudflare", "Portfolio"],
      },
    ],
  },
  {
    id: "cloudflare",
    name: "Cloudflare",
    projects: [
      {
        id: "bluerose-migration",
        title: "Blue Rose Migration",
        blurb: "RedwoodJS → RedwoodSDK migration for a beauty business site on Workers + D1.",
        tags: ["Workers", "D1", "Migration"],
      },
    ],
  },
  {
    id: "design",
    name: "Design & Experiments",
    projects: [
      {
        id: "retro-desktop",
        title: "Retro Desktop UI",
        blurb: "Window chrome, taskbar, and icon sets inspired by 90s operating systems.",
        tags: ["UI", "Nostalgia", "Tailwind"],
      },
    ],
  },
];
