import { PageMeta } from "@/app/components/PageMeta";
import { PAGE_META } from "@/app/lib/site";

export function SplashPage() {
  return (
    <>
      <PageMeta {...PAGE_META.home} />
      <main className="flex min-h-[100dvh] flex-col items-center justify-center px-6 py-16 text-center">
        <img
          src="/logo.png"
          alt=""
          width={180}
          height={200}
          className="mb-8 h-auto max-h-44 w-auto drop-shadow-lg"
        />
        <h1 className="font-heading mb-4 text-5xl tracking-tight text-white sm:text-6xl">
          Learning Journey OS
        </h1>
        <p className="mb-10 max-w-lg text-lg leading-relaxed text-blue-100/90">
          A retro desktop portfolio documenting my path as a developer — projects,
          blog, resume, and milestones in familiar window chrome.
        </p>
        <a
          href="/desktop"
          className="font-heading rounded-xl bg-blue-600 px-10 py-3 text-xl text-white shadow-lg shadow-blue-900/40 transition hover:bg-blue-500"
        >
          Enter desktop
        </a>
      </main>
    </>
  );
}
