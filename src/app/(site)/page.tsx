import Link from "next/link";
import { ContactLinks } from "@/components/contact-links";
import { PostList } from "@/components/post-list";
import { ProjectList } from "@/components/project-list";
import { CURRENT_PROJECTS, INTRO } from "@/lib/constants";
import { profileJsonLd } from "@/lib/structured-data";
import { getPosts } from "@/lib/writing";

export default function Home() {
  const posts = getPosts().slice(0, 3);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(profileJsonLd).replace(/</g, "\\u003c") }}
      />

      <h1 className="page-title">{INTRO.heading}</h1>
      <ContactLinks className="mt-6 text-[0.9375rem]" />
      <div className="mt-8 space-y-5">
        {INTRO.paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
        <p>
          The <Link href="/projects">projects</Link> page has what I’ve built, and{" "}
          <Link href="/background">background</Link> has where I’ve worked.
        </p>
      </div>

      {posts.length > 0 && (
        <section className="mt-16" aria-labelledby="home-writing">
          <h2 id="home-writing" className="section-title mb-4">
            Latest writing
          </h2>
          <PostList posts={posts} />
          <p className="mt-4">
            <Link href="/writing">All articles</Link>
          </p>
        </section>
      )}

      <section className="mt-16" aria-labelledby="home-projects">
        <h2 id="home-projects" className="section-title mb-4">
          What I’m building
        </h2>
        <ProjectList projects={CURRENT_PROJECTS.filter((project) => project.featured)} />
        <p className="mt-4">
          <Link href="/projects">All projects</Link>
        </p>
      </section>
    </>
  );
}
