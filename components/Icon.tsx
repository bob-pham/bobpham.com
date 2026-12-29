// Nerd Font glyphs. After adding one, rerun scripts/subset-font.sh, which reads the codepoints from here.
const glyphs = {
  home: "\uf015",
  user: "\uf007",
  folder: "\uf07b",
  file: "\uf15c",
  download: "\uf019",
  github: "\uf09b",
  mail: "\uf0e0",
  linkedin: "\uf0e1",
};

export type IconName = keyof typeof glyphs;

export default function Icon({ name, className = "" }: { name: IconName; className?: string }) {
  return (
    <span aria-hidden="true" className={className}>
      {glyphs[name]}
    </span>
  );
}
