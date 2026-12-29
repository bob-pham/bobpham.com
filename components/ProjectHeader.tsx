import { formatDate } from "@/lib/format-date";
import Image from "next/image";
import Icon from "./Icon";
import TechList from "./TechList";

export default function ProjectHeader({
  name,
  logo,
  tech,
  gitLink,
  demo,
  startDate,
  endDate,
}: {
  name: string;
  logo?: string;
  tech?: string[];
  gitLink?: string;
  demo?: string;
  startDate?: string;
  endDate?: string;
}) {
  const dates = formatDate(startDate, endDate);

  return (
    <header className="mb-8 space-y-4 border-b border-line pb-8">
      {logo && (
        <Image
          src={logo}
          alt=""
          width={320}
          height={320}
          className="h-auto max-h-40 w-auto max-w-full rounded-lg"
        />
      )}
      <h1 className="text-[clamp(1.5rem,6vw,2rem)] font-bold leading-tight">{name}</h1>
      {dates && <p className="text-sm text-dim">{dates}</p>}
      {tech && tech.length > 0 && <TechList tech={tech} />}
      {gitLink && (
        <a
          href={gitLink}
          target="_blank"
          rel="noopener"
          className="link inline-flex min-h-11 items-center gap-2 text-sm"
        >
          <Icon name="github" />
          GitHub
        </a>
      )}
      {demo && (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${demo}`}
          title={`${name} demo video`}
          loading="lazy"
          allow="accelerometer; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="aspect-video w-full rounded-lg border border-line"
        />
      )}
    </header>
  );
}
