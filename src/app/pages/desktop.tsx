import { DesktopExperience } from "@/app/components/desktop/DesktopExperience";
import { getAllPosts } from "@/app/lib/blog";
import { PageMeta } from "@/app/components/PageMeta";
import { PAGE_META } from "@/app/lib/site";

export function DesktopPage() {
  const posts = getAllPosts();

  return (
    <>
      <PageMeta {...PAGE_META.desktop} />
      <DesktopExperience posts={posts} />
    </>
  );
}
