/**
 * A shell-prompt line. With a `label` it is a heading whose accessible name is the
 * label; without one it is purely decorative.
 */
export default function Prompt({
  command,
  label,
  as: Heading = "h2",
}: {
  command: string;
  label?: string;
  as?: "h1" | "h2";
}) {
  const Tag = label ? Heading : "p";

  return (
    <Tag className="mb-4 break-words text-sm text-dim">
      <span aria-hidden="true">
        <span className="select-none text-accent">$ </span>
        {command}
      </span>
      {label && <span className="sr-only">{label}</span>}
    </Tag>
  );
}
