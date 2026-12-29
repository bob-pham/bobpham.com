import Markdown from "@/components/Markdown";
import ProjectHeader from "@/components/ProjectHeader";
import { getBlog, loadBlog } from "@/lib/blog";

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const { data, content } = await loadBlog(slug);

  return (
    <article className="column">
      <ProjectHeader
        name={data.title}
        logo={data.logo}
        tech={data.tech}
        gitLink={data.gitLink}
        demo={data.demoVideo}
        startDate={data.startDate}
        endDate={data.endDate}
      />
      <Markdown source={content} />
    </article>
  );
}

export async function generateStaticParams() {
  const posts = await getBlog();
  return posts.map((post) => ({ slug: post.slug }));
}

export const dynamicParams = false;
