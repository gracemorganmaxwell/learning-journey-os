"use client";

import { useEffect, useRef, useState } from "react";

import { DESKTOP_SHORTCUTS } from "@/app/lib/icons";
import type { DesktopWindowId } from "@/app/lib/icons";

const TASKBAR_H = 44;

type TaskbarProps = {
  onStartOpen: (opens: DesktopWindowId) => void;
  onTaskClick: (id: DesktopWindowId) => void;
  openStates: Record<DesktopWindowId, { open: boolean; minimized: boolean }>;
  activeId: DesktopWindowId | null;
};

export function DesktopTaskbar({
  onStartOpen,
  onTaskClick,
  openStates,
  activeId,
}: TaskbarProps) {
  const [now, setNow] = useState<Date | null>(null);
  const [startOpen, setStartOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setNow(new Date());
    const t = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(t);
  }, []);

  useEffect(() => {
    if (!startOpen) return;
    const close = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setStartOpen(false);
      }
    };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, [startOpen]);

  const timeLabel =
    now === null
      ? "––:––"
      : now.toLocaleTimeString("en-US", {
          hour: "numeric",
          minute: "2-digit",
          hour12: true,
        });

  return (
    <div
      className="no-print flex shrink-0 items-center gap-1 border-t border-white/15 bg-gradient-to-r from-zinc-950/95 via-blue-950/90 to-zinc-950/95 px-2 py-1 backdrop-blur-md"
      style={{ height: TASKBAR_H }}
    >
      <div className="relative" ref={menuRef}>
        <button
          type="button"
          className="font-heading flex h-9 items-center gap-2 rounded border border-white/10 bg-blue-600/40 px-3 text-sm tracking-wide text-white shadow-sm hover:bg-blue-500/50"
          onClick={() => setStartOpen((v) => !v)}
        >
          <span className="text-base leading-none">&#x229E;</span>
          Start
        </button>
        {startOpen && (
          <div className="absolute bottom-full left-0 z-[9999] mb-1 min-w-[200px] rounded border border-white/15 bg-zinc-900/98 py-1 shadow-xl">
            {DESKTOP_SHORTCUTS.map((s) => (
              <button
                key={s.id}
                type="button"
                className="flex w-full items-center gap-3 px-3 py-2 text-left text-sm text-zinc-100 hover:bg-blue-500/20"
                onClick={() => {
                  setStartOpen(false);
                  onStartOpen(s.opens);
                }}
              >
                <img src={s.iconSrc} alt="" width={22} height={22} className="object-contain" />
                {s.label}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="mx-1 h-6 w-px bg-white/15" aria-hidden />

      <div className="flex min-w-0 flex-1 items-center gap-1 overflow-x-auto">
        {DESKTOP_SHORTCUTS.map((s) => {
          const st = openStates[s.opens];
          const isLit = st.open && !st.minimized;
          const isActive = activeId === s.opens;
          return (
            <button
              key={s.id}
              type="button"
              title={s.label}
              onClick={() => onTaskClick(s.opens)}
              className={`flex h-9 min-w-[40px] shrink-0 items-center justify-center rounded border px-2 transition-colors ${
                isLit && isActive
                  ? "border-blue-400/60 bg-blue-500/25"
                  : isLit
                    ? "border-white/20 bg-white/10"
                    : "border-transparent bg-white/5 hover:bg-white/10"
              }`}
            >
              <img src={s.iconSrc} alt="" width={26} height={26} className="object-contain" />
            </button>
          );
        })}
      </div>

      <div className="font-mono hidden items-center gap-2 rounded border border-white/10 bg-black/20 px-4 py-1 text-xs text-zinc-200 sm:flex">
        <span className="text-zinc-400">Learning Journey OS</span>
        <span aria-hidden className="text-zinc-600">
          |
        </span>
        {now === null ? (
          <span className="tabular-nums">{timeLabel}</span>
        ) : (
          <time dateTime={now.toISOString()}>{timeLabel}</time>
        )}
      </div>
    </div>
  );
}

export { TASKBAR_H };
