import Link from "next/link";
import { formatDate, type Post } from "@/lib/writing";

export function PostList({ posts }: { posts: Post[] }) {
  return (
    <ul className="divide-y divide-rule border-y border-rule">
      {posts.map((post) => (
        <li key={post.slug} className="py-5">
          <div className="flex flex-wrap items-baseline justify-between gap-x-6">
            <h3 className="text-[1.0625rem]">
              <Link href={`/writing/${post.slug}`}>{post.title}</Link>
            </h3>
            <time dateTime={post.date} className="text-sm text-muted">
              {formatDate(post.date)}
            </time>
          </div>
          <p className="mt-1.5">{post.summary}</p>
        </li>
      ))}
    </ul>
  );
}
