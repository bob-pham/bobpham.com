// Integrity of the real files in content/, public/ and the links between them.
import { loadMetadata } from "@/lib/projects";
import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { readContent, root, routes, slugs, walk } from "../content-files";

// Compared against directory listings so that case and spaces must match exactly,
// which the default macOS filesystem would otherwise forgive.
const publicFiles = new Set(walk("public", /./).map((file) => file.slice("public".length)));
const pages = new Set(routes());

const contentFiles = walk("content", /\.md$/);
const sourceFiles = ["app", "components", "lib"]
  .flatMap((dir) => walk(dir, /\.tsx?$/))

const assetExtension = /\.(png|jpe?g|gif|webp|avif|svg|ico|pdf|mp4|webm|woff2?)$/i;
const isLocal = (target: string) => !/^([a-z][a-z0-9+.-]*:|\/\/|#)/i.test(target);

type Reference = { file: string; target: string };

function contentReferences(file: string): Reference[] {
  const { data, content } = readContent(file);
  const frontmatter = [data.logo, ...(data.demoImages ?? []), ...(data.tech ?? [])].filter(
    (value): value is string => typeof value === "string" && value.includes("/")
  );
  const body = [
    // [text](target) and ![alt](target); targets may contain spaces.
    ...content.matchAll(/\]\(\s*<?([^)>"]+?)>?(?:\s+"[^"]*")?\s*\)/g),
    // Raw HTML / JSX attributes.
    ...content.matchAll(/\b(?:src|href|data|poster)=["']([^"']+)["']/g),
  ].map((match) => match[1]);
  return [...frontmatter, ...body].map((target) => ({ file, target }));
}

/** Absolute paths written as string literals in the source. */
function sourceReferences(file: string): Reference[] {
  const source = readFileSync(path.join(root, file), "utf8");
  return [...source.matchAll(/(["'`])(\/(?!\/)[^"'`\n]*)\1/g)]
    .map((match) => ({ file, target: match[2] }))
    .filter(({ target }) => !target.includes("${"));
}

const references = [
  ...contentFiles.flatMap(contentReferences),
  ...sourceFiles.flatMap(sourceReferences),
].filter(({ target }) => isLocal(target));

const assets = references.filter(({ target }) => assetExtension.test(target));
const links = references.filter(({ target }) => !assetExtension.test(target));

describe("project frontmatter", () => {
  describe.each(slugs("projects"))("%s", (slug) => {
    const { data } = readContent(`content/projects/${slug}.md`);

    // startDate is optional: undated projects sort last.
    it.each(["title", "description", "link"])("has %s", (key) => {
      expect(data[key], `content/projects/${slug}.md is missing "${key}"`).toBeTruthy();
    });

    it("has a link equal to its filename", () => {
      expect(String(data.link).trim()).toBe(slug);
    });

    it("has parseable dates", () => {
      for (const key of ["startDate", "endDate"]) {
        if (data[key]) expect(Number.isNaN(Date.parse(data[key])), `${key}: ${data[key]}`).toBe(false);
      }
    });
  });
});

describe("real project metadata", () => {
  it("is loaded newest start date first", async () => {
    const metadata = await loadMetadata();
    expect(metadata).toHaveLength(slugs("projects").length);

    const times = metadata.map((p) => Date.parse(p.startDate ?? ""));
    const dated = times.filter((time) => !Number.isNaN(time));
    expect(dated).toEqual([...dated].sort((a, b) => b - a));
  });
});

describe("experience frontmatter", () => {
  it.each(slugs("experience"))("%s has a title", (slug) => {
    expect(readContent(`content/experience/${slug}.md`).data.title).toBeTruthy();
  });
});

describe("referenced assets", () => {
  it("finds references to check", () => {
    expect(assets.length).toBeGreaterThan(0);
    expect(readdirSync(path.join(root, "public")).length).toBeGreaterThan(0);
  });

  it.each(assets)("$file -> $target exists under public/", ({ target }) => {
    const file = decodeURI(target.split(/[?#]/)[0]);
    expect([...publicFiles]).toContain(file);
  });
});

describe("internal links", () => {
  it.each(links)("$file -> $target resolves to a route", ({ target }) => {
    const route = target.split(/[?#]/)[0].replace(/(.)\/$/, "$1");
    expect([...pages]).toContain(route);
  });

  it("builds every project list link from a real slug", async () => {
    const targets = (await loadMetadata()).map((p) => `/projects/${String(p.link).trim()}`);
    expect(targets.sort()).toEqual(slugs("projects").map((slug) => `/projects/${slug}`));
  });
});
