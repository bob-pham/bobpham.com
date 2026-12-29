"use client";

import GitHubCalendar from "react-github-calendar";

// Follows the system color scheme, which is the library's default.
const theme = {
  light: ["#ebedf0", "#187a3a"],
  dark: ["#2c2c2e", "#4ad66d"],
};

export default function ContributionGraph() {
  return (
    <div
      role="region"
      aria-label="GitHub contributions"
      tabIndex={0}
      className="flex flex-row-reverse overflow-x-auto pb-2 text-dim"
    >
      {/* The SVG scales with the window (this relies on the library rendering an <article> and <svg>). Below the minimum it scrolls, and row-reverse opens on the newest weeks. */}
      <div className="w-full min-w-[40rem] shrink-0 [&_article]:!w-full [&_svg]:h-auto [&_svg]:w-full">
        <GitHubCalendar username="bob-pham" theme={theme} blockSize={10} blockMargin={3} fontSize={12} />
      </div>
    </div>
  );
}
