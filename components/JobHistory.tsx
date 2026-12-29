import Image from "next/image";
import Link from "next/link";
import Prompt from "./Prompt";

type Entry = { place: string; role: string; dates: string; summary: string; logo: string; href?: string };

const experience: Entry[] = [
  {
    place: "Apple",
    logo: "/logos/Apple_logo_grey.svg.webp",
    role: "CoreOS",
    dates: "Jul 2025 - Present",
    summary: "Writing firmware, drivers and frameworks in the CoreOS org.",
  },
  {
    place: "UBC Orbit",
    logo: "/logos/ubc_orbit.png",
    role: "Firmware Developer",
    dates: "Sep 2023 - May 2025",
    summary:
      "Firmware developer on the Command and Data Handling (CDH) subteam, writing build systems, internal tools, and device drivers",
    href: "/experience/ubc-orbit",
  },
  {
    place: "Invinity Energy Systems",
    logo: "/logos/invinity_energy_systems_logo.svg",
    role: "Software Engineer Intern",
    dates: "May 2024 - Aug 2024",
    summary:
      "Software engineer intern, developing scalable high-performance web application for controlling and monitoring distributed battery grids",
    href: "/experience/invinity-energy-systems",
  },
  {
    place: "Intel",
    logo: "/logos/intel_logo.png",
    role: "Firmware Engineer Intern",
    dates: "Sep 2022 - Sep 2023",
    summary:
      "Firmware engineer intern, developing firmware, microcode, and software for a next generation hardware security module for IPU and FNIC SoC's",
    href: "/experience/intel",
  },
];

const education: Entry[] = [
  {
    place: "University of British Columbia",
    logo: "/logos/ubc logo.png",
    role: "BSc. of Science - Computer Science",
    dates: "Sep 2020 - Present",
    summary:
      "Introduction to Software Engineering (CPSC 310) Teaching Assistant. x4 Deans Honour List",
  },
];

function Entries({ entries }: { entries: Entry[] }) {
  return (
    <ul className="divide-y divide-line border-y border-line">
      {entries.map(({ place, role, dates, summary, logo, href }) => {
        const body = (
          <div className="flex items-start gap-4">
            <span className="relative size-12 shrink-0 overflow-hidden rounded-lg border border-line bg-white sm:size-14">
              <Image src={logo} alt="" fill sizes="56px" className="object-contain p-1" />
            </span>
            <div className="min-w-0 flex-1">
              <div className="flex flex-col gap-x-4 sm:flex-row sm:items-baseline sm:justify-between">
                <h3 className="font-bold group-hover:text-accent">{place}</h3>
                <p className="shrink-0 text-xs text-dim">{dates}</p>
              </div>
              <p className="text-sm">{role}</p>
              <p className="mt-1 text-sm leading-relaxed text-dim">{summary}</p>
            </div>
          </div>
        );
        return (
          <li key={place}>
            {href ? (
              <Link href={href} className="group block py-4">
                {body}
              </Link>
            ) : (
              <div className="py-4">{body}</div>
            )}
          </li>
        );
      })}
    </ul>
  );
}

export default function JobHistory() {
  return (
    <div className="not-prose space-y-10">
      <section>
        <Prompt command="ls experience/" label="Experience" />
        <Entries entries={experience} />
      </section>
      <section>
        <Prompt command="ls education/" label="Education" />
        <Entries entries={education} />
      </section>
    </div>
  );
}
