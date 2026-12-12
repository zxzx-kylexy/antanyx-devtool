import { CodeBlock } from "./CodeBlock";
import type { Block, Inline } from "../lib/markdown";

function InlineText({ nodes }: { nodes: Inline[] }) {
  return (
    <>
      {nodes.map((node, i) => {
        switch (node.type) {
          case "text":
            return <span key={i}>{node.value}</span>;
          case "code":
            return (
              <code
                key={i}
                className="rounded-md border border-slate-700/70 bg-slate-800/80 px-1.5 py-0.5 font-mono text-[0.85em] text-sky-200"
              >
                {node.value}
              </code>
            );
          case "strong":
            return (
              <strong key={i} className="font-semibold text-slate-100">
                <InlineText nodes={node.children} />
              </strong>
            );
          case "em":
            return (
              <em key={i}>
                <InlineText nodes={node.children} />
              </em>
            );
          case "link":
            return <DocLink key={i} href={node.href} nodes={node.children} />;
        }
      })}
    </>
  );
}

function DocLink({ href, nodes }: { href: string; nodes: Inline[] }) {
  const isExternal = /^(https?:|#|mailto:)/.test(href);
  const classes =
    "font-medium text-sky-400 underline decoration-sky-400/40 underline-offset-2 transition-colors hover:text-sky-300 hover:decoration-sky-300";

  if (isExternal) {
    return (
      <a href={href} target={href.startsWith("#") ? undefined : "_blank"} rel="noreferrer" className={classes}>
        <InlineText nodes={nodes} />
      </a>
    );
  }

  const slug = href
    .replace(/^\.\//, "")
    .replace(/^docs\//, "")
    .replace(/\.(md|html)$/, "")
    .replace(/^api\/javascript$/, "api/javascript")
    .replace(/^architecture\/overview$/, "architecture/overview");

  return (
    <a href={`#/doc/${slug}`} className={classes}>
      <InlineText nodes={nodes} />
    </a>
  );
}

export function MarkdownView({ blocks }: { blocks: Block[] }) {
  return (
    <div className="text-[15px] leading-[1.7] text-slate-300">
      {blocks.map((block, i) => {
        switch (block.type) {
          case "heading":
            if (block.level === 1)
              return (
                <h1
                  key={i}
                  id={block.id}
                  className="mt-2 mb-6 scroll-mt-24 text-3xl font-bold tracking-tight text-white"
                >
                  <InlineText nodes={block.children} />
                </h1>
              );
            if (block.level === 2)
              return (
                <h2
                  key={i}
                  id={block.id}
                  className="mt-10 mb-4 scroll-mt-24 border-t border-slate-800/70 pt-6 text-xl font-semibold tracking-tight text-slate-100 first:border-0 first:mt-0"
                >
                  <InlineText nodes={block.children} />
                </h2>
              );
            return (
              <h3
                key={i}
                id={block.id}
                className="mt-8 mb-3 scroll-mt-24 text-[17px] font-semibold text-slate-100"
              >
                <InlineText nodes={block.children} />
              </h3>
            );
          case "paragraph":
            return (
              <p key={i} className="my-4">
                <InlineText nodes={block.children} />
              </p>
            );
          case "code":
            return <CodeBlock key={i} code={block.value} lang={block.lang} />;
          case "list":
            return block.ordered ? (
              <ol key={i} className="my-4 list-decimal space-y-1.5 pl-6 marker:text-sky-400">
                {block.items.map((item, j) => (
                  <li key={j}>
                    <InlineText nodes={item} />
                  </li>
                ))}
              </ol>
            ) : (
              <ul key={i} className="my-4 list-disc space-y-1.5 pl-6 marker:text-sky-400">
                {block.items.map((item, j) => (
                  <li key={j}>
                    <InlineText nodes={item} />
                  </li>
                ))}
              </ul>
            );
          case "table":
            return (
              <div key={i} className="my-6 overflow-x-auto rounded-xl border border-slate-800">
                <table className="w-full border-collapse text-sm">
                  <thead>
                    <tr className="border-b border-slate-800 bg-slate-900/70">
                      {block.headers.map((h, j) => (
                        <th key={j} className="px-4 py-2.5 text-left font-semibold text-slate-200">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {block.rows.map((row, j) => (
                      <tr key={j} className="border-b border-slate-800/60 last:border-0 hover:bg-slate-800/30">
                        {row.map((cell, k) => (
                          <td key={k} className="px-4 py-2.5 align-top text-slate-300">
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );
          case "hr":
            return <hr key={i} className="my-8 border-slate-800" />;
        }
      })}
    </div>
  );
}
