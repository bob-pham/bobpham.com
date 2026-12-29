import Projects from "@/components/Projects";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Projects" };

export default function Page() {
  return <Projects as="h1" />;
}
