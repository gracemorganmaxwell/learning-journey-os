import matter from "gray-matter";
import { marked } from "marked";

export type BlogPost = {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  html: string;
};

const rawPosts = import.meta.glob("../../../content/blog/*.md", {
  query: "?raw",
  import: "default",
  eager: true,
}) as Record<string, string>;

function parsePost(slug: string, raw: string): BlogPost {
  const { data, content } = matter(raw);
  const title = typeof data.title === "string" ? data.title : slug;
  const date = typeof data.date === "string" ? data.date : "";
  const excerpt = typeof data.excerpt === "string" ? data.excerpt : "";
  return {
    slug,
    title,
    date,
    excerpt,
    html: marked.parse(content) as string,
  };
}

export function getAllPosts(): BlogPost[] {
  return Object.entries(rawPosts)
    .map(([path, raw]) => {
      const slug = path.replace(/.*\/(.+)\.md$/, "$1");
      return parsePost(slug, raw);
    })
    .sort((a, b) => b.date.localeCompare(a.date));
}

export function getPostBySlug(slug: string): BlogPost | undefined {
  return getAllPosts().find((p) => p.slug === slug);
}
