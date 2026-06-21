export const icon = {
  thisPc: "/icons/this_computer.png",
  folderClosed: "/icons/folder_closed.png",
  folderOpen: "/icons/folder_open.png",
  folderDark: "/icons/folder_dark.png",
  drive: "/icons/drive.png",
  chrome: "/icons/chrome.png",
  notepad: "/icons/notepad.png",
  briefcase: "/icons/briefcase.png",
  mail: "/icons/mail.png",
  calendar: "/icons/calendar.png",
  recycleBin: "/icons/recycle_bin.png",
  textFile: "/icons/text_file.png",
  world: "/icons/world.png",
  search: "/icons/search.png",
} as const;

export type DesktopWindowId =
  | "projects"
  | "about"
  | "blog"
  | "resume"
  | "contact"
  | "learning-log";

export type DesktopShortcut = {
  id: string;
  label: string;
  iconSrc: string;
  opens: DesktopWindowId;
};

export const DESKTOP_SHORTCUTS: DesktopShortcut[] = [
  {
    id: "projects",
    label: "Projects",
    iconSrc: icon.thisPc,
    opens: "projects",
  },
  {
    id: "about",
    label: "About Me",
    iconSrc: icon.notepad,
    opens: "about",
  },
  {
    id: "blog",
    label: "Blog",
    iconSrc: icon.chrome,
    opens: "blog",
  },
  {
    id: "resume",
    label: "Resume",
    iconSrc: icon.briefcase,
    opens: "resume",
  },
  {
    id: "contact",
    label: "Contact",
    iconSrc: icon.mail,
    opens: "contact",
  },
  {
    id: "learning-log",
    label: "Learning Log",
    iconSrc: icon.calendar,
    opens: "learning-log",
  },
];

export const WINDOW_META: Record<
  DesktopWindowId,
  { title: string; iconSrc: string }
> = {
  projects: { title: "Projects — File Explorer", iconSrc: icon.thisPc },
  about: { title: "About Me — Notepad", iconSrc: icon.notepad },
  blog: { title: "Blog — Browser", iconSrc: icon.chrome },
  resume: { title: "Resume", iconSrc: icon.briefcase },
  contact: { title: "Mail — Contact", iconSrc: icon.mail },
  "learning-log": {
    title: "Learning Log",
    iconSrc: icon.calendar,
  },
};
