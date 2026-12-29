// @vitest-environment jsdom
import Blog from "@/app/blog/page";
import { loadAllPosts } from "@/lib/blog";
import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("@/lib/blog", () => ({ loadAllPosts: vi.fn() }));

describe("blog page", () => {
  it("shows an empty state", async () => {
    vi.mocked(loadAllPosts).mockResolvedValue([]);
    render(await Blog());

    expect(screen.getByRole("heading", { level: 1, name: "Blog" })).toBeInTheDocument();
    expect(screen.getByText("No posts yet.")).toBeInTheDocument();
    expect(screen.queryByRole("list")).not.toBeInTheDocument();
  });

  it("lists posts, linking those that have a link", async () => {
    vi.mocked(loadAllPosts).mockResolvedValue([
      { title: "Linked", link: "https://example.com/post", date: "01-01-2024", description: "One" },
      { title: "Unlinked", date: "01-01-2023", description: "Two" },
    ]);
    render(await Blog());

    expect(screen.queryByText("No posts yet.")).not.toBeInTheDocument();
    expect(screen.getAllByRole("listitem")).toHaveLength(2);
    expect(screen.getByRole("link", { name: "Linked" })).toHaveAttribute(
      "href",
      "https://example.com/post"
    );
    expect(screen.queryByRole("link", { name: "Unlinked" })).not.toBeInTheDocument();
  });
});
