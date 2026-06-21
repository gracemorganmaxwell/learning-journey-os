export const SITE = {
  name: "Learning Journey OS",
  title: "Learning Journey OS — Grace Morgan Maxwell",
  description:
    "A retro desktop portfolio and blog documenting my learning journey in web development, Cloudflare, and creative tech.",
  url: "https://learning-journey-os.gracemorganmaxwell.workers.dev",
  author: "Grace Morgan Maxwell",
  email: "hello@gracemorganmaxwell.com",
} as const;

export type PageMetaProps = {
  title: string;
  description: string;
  path: string;
};

export const PAGE_META = {
  home: {
    title: SITE.title,
    description: SITE.description,
    path: "/",
  },
  desktop: {
    title: `Desktop — ${SITE.name}`,
    description: SITE.description,
    path: "/desktop",
  },
} as const satisfies Record<string, PageMetaProps>;
