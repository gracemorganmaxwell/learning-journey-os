"use client";

import { useState } from "react";

import { icon } from "@/app/lib/icons";
import { PROJECT_FOLDERS } from "@/app/lib/projects";

export function ProjectsWindowContent() {
  const [selectedFolderId, setSelectedFolderId] = useState(PROJECT_FOLDERS[0]?.id ?? "");
  const folder = PROJECT_FOLDERS.find((f) => f.id === selectedFolderId) ?? PROJECT_FOLDERS[0];

  return (
    <div className="flex h-full min-h-[280px] bg-white text-zinc-900">
      <aside className="w-44 shrink-0 border-r border-zinc-200 bg-zinc-50 p-2">
        <p className="font-heading mb-2 px-1 text-xs uppercase tracking-wide text-zinc-500">
          Folders
        </p>
        <ul className="space-y-1">
          {PROJECT_FOLDERS.map((f) => (
            <li key={f.id}>
              <button
                type="button"
                onClick={() => setSelectedFolderId(f.id)}
                className={`flex w-full items-center gap-2 rounded px-2 py-1.5 text-left text-sm ${
                  f.id === selectedFolderId
                    ? "bg-blue-500/15 text-blue-900"
                    : "hover:bg-zinc-100"
                }`}
              >
                <img
                  src={icon.folderClosed}
                  alt=""
                  width={18}
                  height={18}
                  className="object-contain"
                />
                {f.name}
              </button>
            </li>
          ))}
        </ul>
      </aside>
      <div className="min-w-0 flex-1 p-4">
        <p className="font-heading mb-3 text-lg text-blue-900">{folder?.name}</p>
        <div className="grid gap-3 sm:grid-cols-2">
          {folder?.projects.map((p) => (
            <article
              key={p.id}
              className="rounded border border-zinc-200 bg-zinc-50/80 p-3 shadow-sm"
            >
              <div className="mb-2 flex items-start gap-2">
                <img src={icon.textFile} alt="" width={24} height={24} />
                <div>
                  <h3 className="font-heading text-base text-zinc-900">{p.title}</h3>
                  <p className="mt-1 text-sm text-zinc-600">{p.blurb}</p>
                </div>
              </div>
              <div className="flex flex-wrap gap-1">
                {p.tags.map((t) => (
                  <span
                    key={t}
                    className="rounded bg-blue-100 px-2 py-0.5 text-xs text-blue-800"
                  >
                    {t}
                  </span>
                ))}
              </div>
              {p.href && (
                <a
                  href={p.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-block text-sm text-blue-700 underline"
                >
                  Open project
                </a>
              )}
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
