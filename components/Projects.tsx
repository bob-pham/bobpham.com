import { loadMetadata } from "@/lib/projects";
import Image from "next/image";
import Link from "next/link";
import ContributionGraph from "./ContributionGraph";
import Prompt from "./Prompt";
import TechList from "./TechList";

export default async function Projects({ as = "h2" }: { as?: "h1" | "h2" }) {
  const projects = await loadMetadata();

  return (
    <section>
      <Prompt command="ls projects/" label="Projects" as={as} />
      <ContributionGraph />
      <ul className="mt-6 divide-y divide-line border-y border-line">
        {projects.map((project) => (
          <li key={project.link}>
            <Link href={`/projects/${project.link}`} className="group flex items-start gap-4 py-4">
              <span className="relative aspect-video w-[24%] shrink-0 overflow-hidden rounded-md border border-line bg-bar sm:w-[20%]">
                <Image
                  src={project.logo ?? "/projects/projects.png"}
                  alt=""
                  fill
                  sizes="(min-width: 1536px) 230px, (min-width: 640px) 16vw, 24vw"
                  className="object-contain p-1"
                />
              </span>
              <div className="min-w-0 flex-1">
                <h3 className="font-bold group-hover:text-accent">{project.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-dim">{project.description}</p>
                {project.tech && (
                  <div className="mt-2">
                    <TechList tech={project.tech} />
                  </div>
                )}
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
