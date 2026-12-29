import Image from "next/image";
import Prompt from "./Prompt";

export default function Screenshots({ images, name }: { images: string[]; name: string }) {
  return (
    <section className="mt-10">
      <Prompt command="ls screenshots/" label="Screenshots" />
      <ul className="grid gap-3 sm:grid-cols-2">
        {images.map((src, index) => (
          <li key={src}>
            <a
              href={src}
              target="_blank"
              rel="noopener"
              className="relative block aspect-[4/3] rounded-lg border border-line bg-bar"
            >
              <Image
                src={src}
                alt={`${name} screenshot ${index + 1}`}
                fill
                sizes="(min-width: 1100px) 430px, (min-width: 640px) 40vw, 100vw"
                className="object-contain p-2"
              />
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
