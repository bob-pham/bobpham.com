import Markdown from "@/components/Markdown";
import Prompt from "@/components/Prompt";
import { getExperience, loadExperience } from "@/lib/experience";

type Props = { params: Promise<{ slug: string }> };

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const experience = await loadExperience(slug);

  return (
    <article className="column">
      <Prompt command={`cat experience/${slug}.md`} />
      <Markdown source={experience.content} className="markdown-job" />
    </article>
  );
}

export async function generateStaticParams() {
  const jobs = await getExperience();
  return jobs.map((job) => ({ slug: job.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const experience = await loadExperience(slug);

  return { title: experience.data.title };
}

export const dynamicParams = false;
