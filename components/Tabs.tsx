"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Icon, { type IconName } from "./Icon";
import { RESUME_HREF } from "./LinkBar";

const tabs: { label: string; href: string; icon: IconName }[] = [
  { label: "~", href: "/", icon: "home" },
  { label: "about", href: "/aboutme", icon: "user" },
  { label: "projects", href: "/projects", icon: "folder" },
  { label: "blog", href: "/blog", icon: "file" },
];

export function TitlePath() {
  const pathname = usePathname();
  return <>bob@pham: ~{pathname === "/" ? "" : pathname}</>;
}

const tabClass =
  "flex min-h-11 flex-1 items-center justify-center gap-2 whitespace-nowrap border-b-2 px-3 text-xs transition-colors sm:text-sm";
const idleClass = "border-transparent text-dim hover:text-ink";

export default function Tabs() {
  const pathname = usePathname();

  return (
    <nav aria-label="Main" className="flex overflow-x-auto">
      {tabs.map(({ label, href, icon }) => {
        const active =
          href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
        return (
          <Link
            key={href}
            href={href}
            aria-label={href === "/" ? "Home" : undefined}
            aria-current={active ? "page" : undefined}
            className={`${tabClass} ${active ? "border-accent text-ink" : idleClass}`}
          >
            <Icon name={icon} className="hidden sm:inline" />
            {label}
          </Link>
        );
      })}
      <a
        href={RESUME_HREF}
        target="_blank"
        rel="noopener"
        className={`${tabClass} ${idleClass}`}
      >
        <Icon name="download" className="hidden sm:inline" />
        resume
      </a>
    </nav>
  );
}
