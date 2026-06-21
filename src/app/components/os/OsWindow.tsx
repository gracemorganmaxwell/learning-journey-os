"use client";

import type { CSSProperties, ReactNode } from "react";

type OsWindowProps = {
  title: string;
  iconSrc: string;
  active: boolean;
  zIndex: number;
  maximized: boolean;
  frameStyle: CSSProperties;
  onActivate: () => void;
  onTitlePointerDown: (event: React.PointerEvent) => void;
  onMinimize: () => void;
  onMaximize: () => void;
  onClose: () => void;
  children: ReactNode;
};

export function OsWindow({
  title,
  iconSrc,
  active,
  zIndex,
  maximized,
  frameStyle,
  onActivate,
  onTitlePointerDown,
  onMinimize,
  onMaximize,
  onClose,
  children,
}: OsWindowProps) {
  return (
    <div
      className="absolute flex flex-col overflow-hidden rounded-lg border border-white/25 bg-zinc-900/95 shadow-[0_16px_48px_rgba(0,0,0,0.55)] backdrop-blur-sm"
      style={{ ...frameStyle, zIndex }}
      onPointerDown={onActivate}
    >
      <div
        className={`flex shrink-0 cursor-default select-none items-center gap-2 border-b border-white/15 bg-gradient-to-r from-blue-950/95 to-sky-950/90 px-2 py-1.5 ${
          active ? "" : "opacity-[0.92]"
        }`}
        onPointerDown={(event) => {
          if (maximized) {
            onActivate();
            return;
          }
          event.stopPropagation();
          onActivate();
          onTitlePointerDown(event);
        }}
      >
        <img src={iconSrc} alt="" width={20} height={20} className="shrink-0 object-contain" />
        <span className="font-heading min-w-0 flex-1 truncate text-sm tracking-wide text-white">
          {title}
        </span>
        <div className="flex shrink-0 items-center gap-0.5">
          <button
            type="button"
            aria-label="Minimize"
            className="flex h-7 w-8 items-center justify-center rounded text-zinc-300 hover:bg-white/10 hover:text-white"
            onPointerDown={(e) => e.stopPropagation()}
            onClick={onMinimize}
          >
            <span className="pb-0.5 text-lg leading-none">&#8211;</span>
          </button>
          <button
            type="button"
            aria-label={maximized ? "Restore" : "Maximize"}
            className="flex h-7 w-8 items-center justify-center rounded text-zinc-300 hover:bg-white/10 hover:text-white"
            onPointerDown={(e) => e.stopPropagation()}
            onClick={onMaximize}
          >
            <span className="text-xs leading-none">{maximized ? "\u29C9" : "\u25A1"}</span>
          </button>
          <button
            type="button"
            aria-label="Close"
            className="flex h-7 w-8 items-center justify-center rounded text-zinc-300 hover:bg-red-600/90 hover:text-white"
            onPointerDown={(e) => e.stopPropagation()}
            onClick={onClose}
          >
            <span className="text-lg leading-none">&#215;</span>
          </button>
        </div>
      </div>
      <div className="min-h-0 flex-1 overflow-auto">{children}</div>
    </div>
  );
}
