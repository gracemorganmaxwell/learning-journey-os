import { DesktopExperience } from "@/app/components/desktop/DesktopExperience";
import { getAllPosts } from "@/app/lib/blog";
import { PageMeta } from "@/app/components/PageMeta";
import type { DesktopWindowId } from "@/app/lib/icons";

type BlogPostPageProps = {
  params: { slug: string };
};

export function BlogPostPage({ params }: BlogPostPageProps) {
  const posts = getAllPosts();
  const post = posts.find((p) => p.slug === params.slug);

  return (
    <>
      <PageMeta
        title={post ? `${post.title} — Learning Journey OS` : "Blog — Learning Journey OS"}
        description={post?.excerpt ?? "Blog post"}
        path={`/blog/${params.slug}`}
      />
      <DesktopExperience
        posts={posts}
        initialWindow={"blog" as DesktopWindowId}
        initialBlogSlug={params.slug}
      />
    </>
  );
}
