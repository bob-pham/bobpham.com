import Markdown from "@/components/Markdown";
import Prompt from "@/components/Prompt";
import { loadTopLevel } from "@/lib/top-level";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "About Me" };

export default async function Page() {
  const about = await loadTopLevel("aboutme");

  return (
    <div className="column">
      <Prompt command="cat about.md" />
      <Markdown source={about.content} />
    </div>
  );
}
