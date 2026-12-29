import Markdown from "@/components/Markdown";
import ProjectHeader from "@/components/ProjectHeader";
import Prompt from "@/components/Prompt";
import Screenshots from "@/components/Screenshots";
import { getProjects, loadProject } from "@/lib/projects";

type Props = { params: Promise<{ slug: string }> };

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const { data, content } = await loadProject(slug);

  return (
    <article className="column">
      <Prompt command={`cat projects/${slug}.md`} />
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
      {data.demoImages && <Screenshots images={data.demoImages} name={data.title} />}
    </article>
  );
}

export async function generateStaticParams() {
  const projects = await getProjects();
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const { data } = await loadProject(slug);

  return { title: data.title, description: data.description ?? "A project on my site" };
}

export const dynamicParams = false;
