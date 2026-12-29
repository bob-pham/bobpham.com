import JobHistory from "@/components/JobHistory";
import LinkBar from "@/components/LinkBar";
import Projects from "@/components/Projects";
import Prompt from "@/components/Prompt";

export default function Home() {
  return (
    <div className="space-y-12">
      <section>
        <Prompt command="whoami" />
        <h1 className="text-[clamp(2rem,10vw,3.5rem)] font-bold leading-none tracking-tight">
          Bob Pham
          <span aria-hidden="true" className="ml-2 inline-block h-[0.8em] w-[0.45em] bg-accent align-baseline" />
        </h1>
        <p className="mt-4 text-dim">Computer Science @ UBC</p>
        <p className="mt-4 max-w-[60ch] leading-relaxed">
          Hi, my name is Bob and I write software. Beep boop.
        </p>
        <div className="mt-4">
          <LinkBar />
        </div>
      </section>
      <JobHistory />
      <Projects />
    </div>
  );
}
