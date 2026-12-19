import type { Metadata } from "next";
import { PostList } from "@/components/post-list";
import { SITE_URL } from "@/lib/site";
import { getPosts } from "@/lib/writing";

const description = "Articles by Tim Borovkov on software, AI, startups, and Europe.";

export function generateMetadata(): Metadata {
  return {
    title: "Writing",
    description,
    alternates: {
      canonical: `${SITE_URL}/writing`,
      types: { "application/rss+xml": `${SITE_URL}/writing/feed.xml` },
    },
    openGraph: { title: "Writing | Tim Borovkov", description, url: `${SITE_URL}/writing` },
    // Keep the empty page out of search results until the first article is published.
    ...(getPosts().length === 0 ? { robots: { index: false, follow: true } } : {}),
  };
}

export default function WritingPage() {
  const posts = getPosts();

  return (
    <>
      <h1 className="page-title">Writing</h1>
      {posts.length > 0 ? (
        <>
          <p className="lede mb-10 mt-4">
            Notes on software, AI, startups, and Europe. Also available as an{" "}
            <a href="/writing/feed.xml">RSS feed</a>.
          </p>
          <PostList posts={posts} />
        </>
      ) : (
        <p className="lede mt-4">
          No articles yet. The first one will appear here and in the{" "}
          <a href="/writing/feed.xml">RSS feed</a>.
        </p>
      )}
    </>
  );
}
