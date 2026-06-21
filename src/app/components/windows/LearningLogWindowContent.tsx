import { LEARNING_LOG } from "@/app/lib/learning-log";

export function LearningLogWindowContent() {
  const sorted = [...LEARNING_LOG].sort((a, b) => b.date.localeCompare(a.date));

  return (
    <div className="h-full overflow-auto bg-white p-4 text-zinc-900">
      <h2 className="font-heading mb-4 text-xl text-blue-950">Learning timeline</h2>
      <ol className="relative border-l border-blue-200 pl-6">
        {sorted.map((entry) => (
          <li key={entry.id} className="mb-6 ml-2">
            <span className="absolute -left-1.5 mt-1.5 h-3 w-3 rounded-full border-2 border-white bg-blue-500" />
            <time className="font-mono text-xs text-zinc-500">{entry.date}</time>
            <h3 className="font-heading text-lg text-blue-900">{entry.title}</h3>
            <p className="mt-1 text-sm text-zinc-700">{entry.summary}</p>
            <div className="mt-2 flex flex-wrap gap-1">
              {entry.tags.map((t) => (
                <span
                  key={t}
                  className="rounded bg-sky-100 px-2 py-0.5 text-xs text-sky-800"
                >
                  {t}
                </span>
              ))}
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
