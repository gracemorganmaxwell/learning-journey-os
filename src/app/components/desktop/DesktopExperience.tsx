"use client";

import { useCallback, useEffect, useRef } from "react";

import { DesktopTaskbar, TASKBAR_H } from "@/app/components/os/DesktopTaskbar";
import { OsWindow } from "@/app/components/os/OsWindow";
import { AboutWindowContent } from "@/app/components/windows/AboutWindowContent";
import { BlogWindowContent } from "@/app/components/windows/BlogWindowContent";
import { ContactWindowContent } from "@/app/components/windows/ContactWindowContent";
import { LearningLogWindowContent } from "@/app/components/windows/LearningLogWindowContent";
import { ProjectsWindowContent } from "@/app/components/windows/ProjectsWindowContent";
import { ResumeWindowContent } from "@/app/components/windows/ResumeWindowContent";
import { useWindowManager } from "@/app/hooks/useWindowManager";
import type { BlogPost } from "@/app/lib/blog";
import {
  DESKTOP_SHORTCUTS,
  WINDOW_META,
  type DesktopWindowId,
} from "@/app/lib/icons";

type DesktopExperienceProps = {
  posts: BlogPost[];
  initialWindow?: DesktopWindowId;
  initialBlogSlug?: string;
};

function renderWindowContent(
  id: DesktopWindowId,
  posts: BlogPost[],
  initialBlogSlug?: string,
) {
  switch (id) {
    case "about":
      return <AboutWindowContent />;
    case "projects":
      return <ProjectsWindowContent />;
    case "blog":
      return <BlogWindowContent posts={posts} initialSlug={initialBlogSlug} />;
    case "resume":
      return <ResumeWindowContent />;
    case "contact":
      return <ContactWindowContent />;
    case "learning-log":
      return <LearningLogWindowContent />;
  }
}

export function DesktopExperience({
  posts,
  initialWindow,
  initialBlogSlug,
}: DesktopExperienceProps) {
  const wm = useWindowManager();
  const desktopRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (initialWindow) {
      wm.openWindow(initialWindow);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps -- run once on mount
  }, []);

  const frameStyleFor = useCallback(
    (id: DesktopWindowId, rect: DOMRect | null) => {
      const f = wm.frames[id];
      if (f.maximized && rect) {
        return {
          left: 0,
          top: 0,
          width: rect.width,
          height: rect.height - TASKBAR_H,
        };
      }
      return {
        left: f.x,
        top: f.y,
        width: f.w,
        height: f.h,
      };
    },
    [wm.frames],
  );

  return (
    <div className="flex h-[100dvh] flex-col overflow-hidden">
      <div
        ref={desktopRef}
        className="relative m-3 flex min-h-0 flex-1 flex-col overflow-hidden rounded-xl border border-zinc-200/90 bg-white shadow-[inset_0_1px_0_rgba(255,255,255,0.8)]"
        onPointerMove={(e) => {
          const rect = desktopRef.current?.getBoundingClientRect();
          if (rect) wm.onPointerMove(e, rect, TASKBAR_H);
        }}
        onPointerUp={wm.onPointerUp}
        onPointerCancel={wm.onPointerUp}
      >
        <div
          className="relative min-h-0 flex-1 bg-gradient-to-br from-sky-100 via-blue-50 to-indigo-100 p-4"
          style={{
            backgroundImage:
              "linear-gradient(135deg, #dbeafe 0%, #eff6ff 40%, #e0e7ff 100%)",
          }}
        >
          <div className="grid grid-cols-3 gap-4 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8">
            {DESKTOP_SHORTCUTS.map((s) => (
              <button
                key={s.id}
                type="button"
                onDoubleClick={() => wm.openWindow(s.opens)}
                className="group flex flex-col items-center gap-2 rounded-lg p-2 text-center transition-colors hover:bg-blue-500/20"
              >
                <img
                  src={s.iconSrc}
                  alt=""
                  width={48}
                  height={48}
                  className="object-contain drop-shadow-sm"
                />
                <span className="font-heading max-w-[100px] text-sm leading-tight text-zinc-800 group-hover:text-blue-800">
                  {s.label}
                </span>
              </button>
            ))}
          </div>

          {(Object.keys(WINDOW_META) as DesktopWindowId[]).map((id) => {
            const f = wm.frames[id];
            if (!f.open || f.minimized) return null;
            const rect = desktopRef.current?.getBoundingClientRect() ?? null;
            const meta = WINDOW_META[id];
            return (
              <OsWindow
                key={id}
                title={meta.title}
                iconSrc={meta.iconSrc}
                active={wm.activeId === id}
                zIndex={wm.zIndexFor(id)}
                maximized={f.maximized}
                frameStyle={frameStyleFor(id, rect)}
                onActivate={() => wm.focus(id)}
                onTitlePointerDown={(e) => wm.onTitlePointerDown(id, e)}
                onMinimize={() => wm.minimizeWindow(id)}
                onMaximize={() => wm.toggleMaximize(id)}
                onClose={() => wm.closeWindow(id)}
              >
                {renderWindowContent(id, posts, id === "blog" ? initialBlogSlug : undefined)}
              </OsWindow>
            );
          })}
        </div>
      </div>

      <DesktopTaskbar
        onStartOpen={wm.openWindow}
        onTaskClick={wm.taskClick}
        openStates={wm.openStates}
        activeId={wm.activeId}
      />
    </div>
  );
}
