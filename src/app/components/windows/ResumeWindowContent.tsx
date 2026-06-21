import { RESUME_SECTIONS } from "@/app/lib/resume";

export function ResumeWindowContent() {
  return (
    <div className="h-full overflow-auto bg-white p-6 text-zinc-900 print-only:block">
      <header className="mb-6 border-b border-zinc-200 pb-4">
        <h1 className="font-heading text-3xl text-blue-950">Grace Morgan Maxwell</h1>
        <p className="mt-1 text-zinc-600">Developer · Learning in public</p>
      </header>
      {RESUME_SECTIONS.map((section) => (
        <section key={section.heading} className="mb-6">
          <h2 className="font-heading mb-3 border-b border-blue-200 text-xl text-blue-900">
            {section.heading}
          </h2>
          <ul className="space-y-3">
            {section.items.map((item) => (
              <li key={item.title}>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-semibold">{item.title}</h3>
                  {item.period && (
                    <span className="font-mono text-xs text-zinc-500">{item.period}</span>
                  )}
                </div>
                <p className="mt-1 text-sm text-zinc-700">{item.detail}</p>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
