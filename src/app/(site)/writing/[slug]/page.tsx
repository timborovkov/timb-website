import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SITE } from "@/lib/constants";
import { PERSON_ID, SITE_URL } from "@/lib/site";
import { NO_POSTS_SLUG, formatDate, getPost, getPosts } from "@/lib/writing";

export const dynamicParams = false;

export function generateStaticParams() {
  const posts = getPosts();
  // A static export needs at least one route here; the stand-in renders the 404 page.
  if (posts.length === 0) return [{ slug: NO_POSTS_SLUG }];
  return posts.map((post) => ({ slug: post.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return { title: "Page not found", robots: { index: false, follow: true } };

  const url = `${SITE_URL}/writing/${post.slug}`;
  return {
    title: post.title,
    description: post.summary,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      url,
      title: post.title,
      description: post.summary,
      publishedTime: post.date,
      authors: [SITE.name],
    },
  };
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.summary,
    datePublished: post.date,
    url: `${SITE_URL}/writing/${post.slug}`,
    inLanguage: "en-GB",
    author: { "@id": PERSON_ID },
    publisher: { "@id": PERSON_ID },
  };

  return (
    <article>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <h1 className="page-title">{post.title}</h1>
      <p className="mt-3 text-muted">
        <time dateTime={post.date}>{formatDate(post.date)}</time>
      </p>
      {/* The HTML comes from Markdown files in this repository, not from visitors. */}
      <div className="prose mt-10" dangerouslySetInnerHTML={{ __html: post.html }} />
      <p className="mt-14 border-t border-rule pt-6">
        <Link href="/writing">All articles</Link>
      </p>
    </article>
  );
}
