import { readFile } from "fs/promises";
import { loadFiles } from "@/lib/server-util"
import matter from "gray-matter";
import path from "path";
import { ProjectMetadata } from "@/types/Project";

const dir = path.join(process.cwd(), "content/projects");

export async function getProjects() {
  const names = await loadFiles(dir);
  return names.map((name) => {
    return { slug: path.basename(name, ".md") };
  });
}

export async function loadMetadata(): Promise<ProjectMetadata[]> {
  const names = await loadFiles(dir);
  const files = await Promise.all(
    names.map((name) => readFile(path.join(dir, name)))
  );
  return files
    .map((file) => matter(file).data)
    .sort((f1, f2) => {
      // Undated projects go last.
      const d1 = f1.startDate ? Number(new Date(f1.startDate)) : 0;
      const d2 = f2.startDate ? Number(new Date(f2.startDate)) : 0;
      return d2 - d1;
    });
}

export async function loadProject(slug: string) {
  const file = await readFile(path.join(dir, slug + ".md"), "utf8");
  return matter(file);
}
