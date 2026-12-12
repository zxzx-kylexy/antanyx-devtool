import { useMemo, useState } from "react";
import { Check, Copy } from "lucide-react";

type Keyword = { pattern: RegExp; className: string };

const JS_KEYWORDS =
  /\b(await|async|const|let|var|function|return|if|else|for|while|import|from|export|default|class|extends|new|typeof|instanceof|try|catch|finally|throw|switch|case|break|continue|of|in|this|null|undefined|true|false|interface|type|enum|implements|public|private|readonly|static|as|void|never|unknown|any)\b/;

const KEYWORDS: Keyword[] = [
  { pattern: JS_KEYWORDS, className: "text-sky-300" },
  { pattern: /\b(\d+(?:\.\d+)?)\b/, className: "text-amber-200" },
  { pattern: /("[^"]*"|'[^']*'|`[^`]*`)/, className: "text-emerald-300" },
  { pattern: /(\/\/[^\n]*)/, className: "text-slate-500 italic" },
];

function tokenizeLine(line: string, key: number) {
  if (line.trim() === "") return <span key={key}>{line || " "}</span>;

  const pieces: React.ReactNode[] = [];
  let rest = line;
  let pieceKey = 0;

  while (rest.length > 0) {
    let earliest: { index: number; length: number; className: string } | null = null;

    for (const { pattern, className } of KEYWORDS) {
      const match = rest.match(pattern);
      if (match && match.index !== undefined) {
        if (!earliest || match.index < earliest.index) {
          earliest = { index: match.index, length: match[0].length, className };
        }
      }
    }

    if (!earliest) {
      pieces.push(<span key={pieceKey++}>{rest}</span>);
      break;
    }
    if (earliest.index > 0) {
      pieces.push(<span key={pieceKey++}>{rest.slice(0, earliest.index)}</span>);
    }
    pieces.push(
      <span key={pieceKey++} className={earliest.className}>
        {rest.slice(earliest.index, earliest.index + earliest.length)}
      </span>,
    );
    rest = rest.slice(earliest.index + earliest.length);
  }

  return <div key={key}>{pieces}</div>;
}

type Props = { code: string; lang: string };

export function CodeBlock({ code, lang }: Props) {
  const [copied, setCopied] = useState(false);
  const lines = useMemo(() => code.split("\n"), [code]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="group relative my-5 overflow-hidden rounded-xl border border-slate-800 bg-[#0b1120] shadow-lg shadow-black/20">
      <div className="flex items-center justify-between border-b border-slate-800/80 bg-slate-900/60 px-4 py-2">
        <span className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
          {lang || "code"}
        </span>
        <button
          onClick={copy}
          className="flex items-center gap-1.5 rounded-md px-2 py-1 text-[11px] text-slate-400 transition-colors hover:bg-slate-800 hover:text-slate-200"
          aria-label="Copy code"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-emerald-400" />
              <span className="text-emerald-400">Copied</span>
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" />
              Copy
            </>
          )}
        </button>
      </div>
      <pre className="overflow-x-auto p-4 text-[13px] leading-relaxed">
        <code className="font-mono text-slate-200">
          {lines.map((line, i) => tokenizeLine(line, i))}
        </code>
      </pre>
    </div>
  );
}
