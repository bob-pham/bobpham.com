// @vitest-environment jsdom
import ProjectHeader from "@/components/ProjectHeader";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

describe("ProjectHeader", () => {
  it("renders just the name when nothing else is given", () => {
    const { container } = render(<ProjectHeader name="Benten" />);

    expect(screen.getByRole("heading", { level: 1, name: "Benten" })).toBeInTheDocument();
    expect(screen.queryByRole("link")).not.toBeInTheDocument();
    expect(screen.queryByRole("list")).not.toBeInTheDocument();
    expect(container.querySelector("iframe")).toBeNull();
    expect(container.querySelector("img")).toBeNull();
  });

  it("renders dates, technologies and the GitHub link", () => {
    render(
      <ProjectHeader
        name="Benten"
        tech={["Rust", "C++"]}
        gitLink="https://github.com/bob-pham/benten"
        startDate="01-01-2024"
      />
    );

    expect(screen.getByText("Jan 2024 - Present")).toBeInTheDocument();
    expect(screen.getAllByRole("listitem").map((li) => li.textContent)).toEqual(["Rust", "C++"]);
    expect(screen.getByRole("link", { name: "GitHub" })).toHaveAttribute(
      "href",
      "https://github.com/bob-pham/benten"
    );
  });

  it("embeds the demo from the privacy-friendly YouTube host", () => {
    render(<ProjectHeader name="Maya" demo="4K0aI33Ept8" />);

    expect(screen.getByTitle("Maya demo video")).toHaveAttribute(
      "src",
      "https://www.youtube-nocookie.com/embed/4K0aI33Ept8"
    );
  });

  // Empty frontmatter values such as `demoVideo:` arrive as null.
  it("treats null frontmatter values as absent", () => {
    const { container } = render(
      <ProjectHeader name="Bermuda" demo={null as unknown as string} />
    );
    expect(container.querySelector("iframe")).toBeNull();
  });
});
