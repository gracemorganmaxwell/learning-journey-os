"use client";

import { useEffect, useState } from "react";

import type { BlogPost } from "@/app/lib/blog";

type BlogWindowContentProps = {
  posts: BlogPost[];
  initialSlug?: string;
};

export function BlogWindowContent({ posts, initialSlug }: BlogWindowContentProps) {
  const [selectedSlug, setSelectedSlug] = useState(
    initialSlug ?? posts[0]?.slug ?? "",
  );
  const [addressBar, setAddressBar] = useState(selectedSlug);

  useEffect(() => {
    if (initialSlug) {
      setSelectedSlug(initialSlug);
      setAddressBar(initialSlug);
    }
  }, [initialSlug]);

  const selected = posts.find((p) => p.slug === selectedSlug) ?? posts[0];

  const navigate = () => {
    const slug = addressBar.trim().replace(/^\/blog\/?/, "");
    if (posts.some((p) => p.slug === slug)) {
      setSelectedSlug(slug);
    }
  };

  return (
    <div className="flex h-full min-h-[300px] flex-col bg-zinc-100 text-zinc-900">
      <div className="flex items-center gap-2 border-b border-zinc-300 bg-white px-3 py-2">
        <span className="font-mono text-xs text-zinc-500">https://journey.os/blog/</span>
        <input
          type="text"
          value={addressBar}
          onChange={(e) => setAddressBar(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && navigate()}
          className="font-mono min-w-0 flex-1 rounded border border-zinc-300 px-2 py-1 text-sm"
          aria-label="Address bar"
        />
        <button
          type="button"
          onClick={navigate}
          className="rounded bg-blue-600 px-3 py-1 text-sm text-white hover:bg-blue-500"
        >
          Go
        </button>
      </div>
      <div className="flex min-h-0 flex-1">
        <aside className="w-52 shrink-0 overflow-auto border-r border-zinc-300 bg-white p-2">
          <p className="font-heading mb-2 px-1 text-xs uppercase text-zinc-500">Posts</p>
          <ul className="space-y-1">
            {posts.map((p) => (
              <li key={p.slug}>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedSlug(p.slug);
                    setAddressBar(p.slug);
                  }}
                  className={`w-full rounded px-2 py-1.5 text-left text-sm ${
                    p.slug === selectedSlug
                      ? "bg-blue-500/15 text-blue-900"
                      : "hover:bg-zinc-100"
                  }`}
                >
                  <span className="block font-medium">{p.title}</span>
                  <span className="text-xs text-zinc-500">{p.date}</span>
                </button>
              </li>
            ))}
          </ul>
        </aside>
        <article className="min-w-0 flex-1 overflow-auto bg-white p-4">
          {selected ? (
            <>
              <h1 className="font-heading mb-1 text-2xl text-blue-950">{selected.title}</h1>
              <time className="font-mono mb-4 block text-xs text-zinc-500">{selected.date}</time>
              <div
                className="prose prose-sm max-w-none prose-headings:font-heading prose-a:text-blue-700"
                dangerouslySetInnerHTML={{ __html: selected.html }}
              />
            </>
          ) : (
            <p className="text-zinc-500">No posts yet.</p>
          )}
        </article>
      </div>
    </div>
  );
}
