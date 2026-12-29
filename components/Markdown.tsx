import type { MDXComponents } from "mdx/types";
import { MDXRemote } from "next-mdx-remote/rsc";
import Image, { type ImageProps } from "next/image";
import rehypeStarryNight from "rehype-starry-night";
import remarkGfm from "remark-gfm";
import JobHistory from "./JobHistory";
import LinkBar from "./LinkBar";

const components: MDXComponents = {
  a: ({ href = "", children, ...props }) => {
    const external = /^https?:\/\//.test(href) || href.endsWith(".pdf");
    return (
      <a
        {...props}
        href={href}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener" : undefined}
      >
        {children}
      </a>
    );
  },
  img: (props) => (
    <Image
      width={800}
      height={800}
      sizes="320px"
      {...(props as ImageProps)}
      alt={props.alt ?? ""}
      className="h-auto max-h-40 w-auto max-w-full rounded-lg"
    />
  ),
  table: (props) => (
    <div className="overflow-x-auto">
      <table {...props} />
    </div>
  ),
  JobHistory,
  LinkBar,
};

export default function Markdown({ source, className = "" }: { source: string; className?: string }) {
  return (
    <div className={`markdown ${className}`}>
      <MDXRemote
        source={source}
        components={components}
        options={{
          mdxOptions: { remarkPlugins: [remarkGfm], rehypePlugins: [rehypeStarryNight] },
        }}
      />
    </div>
  );
}
