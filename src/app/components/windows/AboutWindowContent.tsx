import { ABOUT_TEXT } from "@/app/lib/about";

export function AboutWindowContent() {
  return (
    <div className="h-full bg-[#ffffe8] p-3 font-mono text-sm leading-relaxed text-zinc-900">
      <pre className="whitespace-pre-wrap">{ABOUT_TEXT}</pre>
    </div>
  );
}
