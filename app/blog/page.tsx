import Prompt from "@/components/Prompt";
import { loadAllPosts } from "@/lib/blog";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Blog" };

export default async function Blog() {
  const posts = await loadAllPosts();

  return (
    <section className="column">
      <Prompt command="ls blog/" label="Blog" as="h1" />
      {posts.length === 0 ? (
        <p className="text-sm text-dim">No posts yet.</p>
      ) : (
        <ul className="divide-y divide-line border-y border-line">
          {posts.map((post) => (
            <li key={post.title} className="py-4">
              <h2 className="font-bold">
                {post.link ? (
                  <a href={post.link} target="_blank" rel="noopener" className="link">
                    {post.title}
                  </a>
                ) : (
                  post.title
                )}
              </h2>
              <p className="text-xs text-dim">{post.date}</p>
              <p className="mt-1 text-sm leading-relaxed text-dim">{post.description}</p>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
