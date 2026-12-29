import Icon, { type IconName } from "./Icon";

export const RESUME_HREF = "/Bob_Pham_Resume.pdf";

const links: { label: string; href: string; icon: IconName }[] = [
  { label: "email", href: "mailto:bobbaopham@gmail.com", icon: "mail" },
  { label: "linkedin", href: "https://www.linkedin.com/in/bobpham/", icon: "linkedin" },
  { label: "github", href: "https://github.com/bob-pham", icon: "github" },
  { label: "resume", href: RESUME_HREF, icon: "download" },
];

export default function LinkBar() {
  return (
    <ul className="not-prose flex flex-wrap gap-x-6 text-sm">
      {links.map(({ label, href, icon }) => (
        <li key={label}>
          <a
            href={href}
            target={href.startsWith("mailto:") ? undefined : "_blank"}
            rel="noopener"
            className="link inline-flex min-h-11 items-center gap-2"
          >
            <Icon name={icon} className="text-lg" />
            {label}
          </a>
        </li>
      ))}
    </ul>
  );
}
