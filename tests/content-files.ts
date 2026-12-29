// Filesystem helpers shared by the content tests and the Playwright specs.
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import matter from "gray-matter";

export const root = process.cwd();

export function slugs(section: "projects" | "experience" | "blog") {
  return readdirSync(path.join(root, "content", section))
    .filter((file) => file.endsWith(".md"))
    .map((file) => path.basename(file, ".md"))
    .sort();
}

export function readContent(file: string) {
  return matter(readFileSync(path.join(root, file), "utf8"));
}

export function walk(dir: string, extensions: RegExp): string[] {
  const absolute = path.join(root, dir);
  if (!existsSync(absolute)) return [];
  return readdirSync(absolute).flatMap((name) => {
    const relative = path.posix.join(dir, name);
    if (statSync(path.join(root, relative)).isDirectory()) return walk(relative, extensions);
    return extensions.test(name) ? [relative] : [];
  });
}

/** Every page the site should serve, derived from content/. */
export function routes() {
  return [
    "/",
    "/aboutme",
    "/projects",
    "/blog",
    ...(["projects", "experience", "blog"] as const).flatMap((section) =>
      slugs(section).map((slug) => `/${section}/${slug}`)
    ),
  ];
}
