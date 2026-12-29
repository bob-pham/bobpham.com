// @vitest-environment jsdom
import Tabs, { TitlePath } from "@/components/Tabs";
import { render, screen } from "@testing-library/react";
import { usePathname } from "next/navigation";
import { describe, expect, it, vi } from "vitest";

vi.mock("next/navigation", () => ({ usePathname: vi.fn() }));

const tabs = [
  { name: "Home", href: "/" },
  { name: "about", href: "/aboutme" },
  { name: "projects", href: "/projects" },
  { name: "blog", href: "/blog" },
];

function at(pathname: string) {
  vi.mocked(usePathname).mockReturnValue(pathname);
}

const current = () =>
  screen
    .getAllByRole("link")
    .filter((link) => link.getAttribute("aria-current") === "page")
    .map((link) => link.getAttribute("href"));

describe("Tabs", () => {
  it("links to every section and the resume", () => {
    at("/");
    render(<Tabs />);

    for (const { name, href } of tabs) {
      expect(screen.getByRole("link", { name })).toHaveAttribute("href", href);
    }
    expect(screen.getByRole("link", { name: "resume" })).toHaveAttribute(
      "href",
      "/Bob_Pham_Resume.pdf"
    );
  });

  it.each(tabs)("marks only $href as current when on it", ({ href }) => {
    at(href);
    render(<Tabs />);
    expect(current()).toEqual([href]);
  });

  it("keeps the section tab current on a child page", () => {
    at("/projects/bermuda");
    render(<Tabs />);
    expect(current()).toEqual(["/projects"]);
  });

  it("does not match on a mere path prefix", () => {
    at("/blogroll");
    render(<Tabs />);
    expect(current()).toEqual([]);
  });
});

describe("TitlePath", () => {
  it.each([
    ["/", "bob@pham: ~"],
    ["/projects/bermuda", "bob@pham: ~/projects/bermuda"],
  ])("shows %s as %s", (pathname, title) => {
    at(pathname);
    const { container } = render(<TitlePath />);
    expect(container).toHaveTextContent(title, { normalizeWhitespace: true });
    expect(container.textContent).toBe(title);
  });
});
