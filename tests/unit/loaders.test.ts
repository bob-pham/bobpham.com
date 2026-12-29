// Loader behaviour against controlled fixtures, independent of the real content.
import { getBlog, loadAllPosts, loadBlog } from "@/lib/blog";
import { getExperience, loadExperience } from "@/lib/experience";
import { getProjects, loadMetadata, loadProject } from "@/lib/projects";
import { loadTopLevel } from "@/lib/top-level";
import path from "node:path";
import { beforeEach, describe, expect, it, vi } from "vitest";

const files = vi.hoisted(() => new Map<string, string>());

vi.mock("fs/promises", () => {
  const readdir = async (dir: string) =>
    [...files.keys()]
      .filter((file) => file.startsWith(`${dir}/`) && !file.slice(dir.length + 1).includes("/"))
      .map((file) => file.slice(dir.length + 1));
  const readFile = async (file: string, encoding?: string) => {
    const text = files.get(String(file));
    if (text === undefined) throw new Error(`ENOENT: ${file}`);
    return encoding ? text : Buffer.from(text);
  };
  return { readdir, readFile, default: { readdir, readFile } };
});

function add(file: string, data: Record<string, string>, body = "Body text") {
  const frontmatter = Object.entries(data)
    .map(([key, value]) => `${key}: ${value}`)
    .join("\n");
  files.set(path.join(process.cwd(), "content", file), `---\n${frontmatter}\n---\n${body}\n`);
}

beforeEach(() => files.clear());

describe("lib/projects", () => {
  beforeEach(() => {
    add("projects/old.md", { title: "Old", startDate: "10-01-2021" });
    add("projects/new.md", { title: "New", startDate: "10-01-2024" });
    add("projects/mid.md", { title: "Mid", startDate: "9-01-2023" });
    add("projects/notes.txt", { title: "Ignored" });
  });

  it("lists only markdown files as slugs", async () => {
    const found = (await getProjects()).map((p) => p.slug).sort();
    expect(found).toEqual(["mid", "new", "old"]);
  });

  it("parses frontmatter and body", async () => {
    const { data, content } = await loadProject("new");
    expect(data.title).toBe("New");
    expect(content.trim()).toBe("Body text");
  });

  it("sorts metadata newest start date first", async () => {
    expect((await loadMetadata()).map((p) => p.title)).toEqual(["New", "Mid", "Old"]);
  });

  it("rejects an unknown slug", async () => {
    await expect(loadProject("nope")).rejects.toThrow();
  });
});

describe("lib/blog", () => {
  it("returns nothing when there are no posts", async () => {
    expect(await getBlog()).toEqual([]);
    expect(await loadAllPosts()).toEqual([]);
  });

  it("parses posts and sorts them newest date first", async () => {
    add("blog/first.md", { title: "First", date: "01-01-2023" });
    add("blog/second.md", { title: "Second", date: "01-01-2024" });

    expect((await getBlog()).map((p) => p.slug).sort()).toEqual(["first", "second"]);
    expect((await loadAllPosts()).map((p) => p.title)).toEqual(["Second", "First"]);
    expect((await loadBlog("first")).data.title).toBe("First");
  });
});

describe("lib/experience", () => {
  it("lists slugs and parses a file", async () => {
    add("experience/acme.md", { title: "Acme" }, "Did things");

    expect(await getExperience()).toEqual([{ slug: "acme" }]);
    const { data, content } = await loadExperience("acme");
    expect(data.title).toBe("Acme");
    expect(content.trim()).toBe("Did things");
  });
});

describe("lib/top-level", () => {
  it("loads a page from the content root", async () => {
    add("aboutme.md", { title: "About" }, "Hello");

    const { data, content } = await loadTopLevel("aboutme");
    expect(data.title).toBe("About");
    expect(content.trim()).toBe("Hello");
  });
});
