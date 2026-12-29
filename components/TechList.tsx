import Image from "next/image";

export default function TechList({ tech }: { tech: string[] }) {
  return (
    <ul aria-label="Technologies" className="flex flex-wrap gap-x-4 gap-y-2 text-xs text-dim">
      {tech.map((name) => (
        <li key={name} className="flex items-center gap-1.5">
          {/* The logos are drawn for light backgrounds, so they sit on a white tile. */}
          <span className="relative size-6 shrink-0 overflow-hidden rounded-md border border-line bg-white">
            <Image
              src={`/logos/${name.toLowerCase()}.png`}
              alt=""
              fill
              sizes="24px"
              className="object-contain p-0.5"
            />
          </span>
          {name}
        </li>
      ))}
    </ul>
  );
}
