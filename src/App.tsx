import { useEffect, useMemo, useState } from "react";
import {
  BookOpen,
  ChevronRight,
  FileText,
  Menu,
  Search,
  Terminal,
  X,
} from "lucide-react";
import { DOCS, SECTIONS, findDoc } from "./content/docs";
import { extractToc, parseMarkdown, type TocEntry } from "./lib/markdown";
import { MarkdownView } from "./components/MarkdownView";
import LandingPage from "./components/LandingPage";

const stripFirstHeading = (source: string): string =>
  source.replace(/^#\s.+\n/, "");

function isLandingHash(hash: string): boolean {
  return hash === "" || hash === "#/" || hash === "#/home";
}

function getSlugFromHash(hash: string): string {
  if (hash.startsWith("#/doc/")) return hash.slice("#/doc/".length);
  return "index";
}

function Sidebar({
  current,
  onNavigate,
  open,
  onClose,
}: {
  current: string;
  onNavigate: () => void;
  open: boolean;
  onClose: () => void;
}) {
  return (
    <>
      {open && (
        <div
          className="fixed inset-0 z-30 bg-black/60 backdrop-blur-sm lg:hidden"
          onClick={onClose}
        />
      )}
      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-72 flex-col border-r border-slate-800 bg-slate-950 transition-transform duration-200 lg:translate-x-0 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex items-center gap-2.5 border-b border-slate-800 px-5 py-4">
          <a href="#/home" onClick={onNavigate} className="flex items-center gap-2.5">
            <div className="h-9 w-9 overflow-hidden rounded-lg bg-black/40 ring-1 ring-white/10">
              <img src="/logo.png" alt="Anyx logo" className="h-full w-full object-contain" />
            </div>
            <div>
              <div className="text-sm font-bold tracking-tight text-white">Anyx</div>
              <div className="text-[11px] text-slate-500">v0.1.0 documentation</div>
            </div>
          </a>
          <button
            onClick={onClose}
            className="ml-auto rounded-md p-1.5 text-slate-400 hover:bg-slate-800 hover:text-slate-200 lg:hidden"
            aria-label="Close menu"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 py-4">
          {SECTIONS.map((section) => (
            <div key={section} className="mb-5">
              <div className="mb-1.5 px-3 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                {section}
              </div>
              {DOCS.filter((d) => d.section === section).map((doc) => {
                const active = doc.slug === current;
                return (
                  <a
                    key={doc.slug}
                    href={`#/doc/${doc.slug}`}
                    onClick={onNavigate}
                    className={`flex items-center gap-2 rounded-lg px-3 py-1.5 text-[13.5px] transition-colors ${
                      active
                        ? "bg-sky-500/10 font-medium text-sky-300"
                        : "text-slate-400 hover:bg-slate-800/60 hover:text-slate-200"
                    }`}
                  >
                    <FileText
                      className={`h-3.5 w-3.5 shrink-0 ${active ? "text-sky-400" : "text-slate-600"}`}
                    />
                    {doc.title}
                  </a>
                );
              })}
            </div>
          ))}
        </nav>

        <div className="border-t border-slate-800 px-5 py-3 text-[11px] text-slate-600">
          Pre-release build · Windows-validated
        </div>
      </aside>
    </>
  );
}

function SearchPalette({ onClose }: { onClose: () => void }) {
  const [query, setQuery] = useState("");

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return DOCS.slice(0, 6);
    return DOCS.filter(
      (d) =>
        d.title.toLowerCase().includes(q) ||
        d.description.toLowerCase().includes(q) ||
        d.content.toLowerCase().includes(q),
    ).slice(0, 8);
  }, [query]);

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center bg-black/70 px-4 pt-24 backdrop-blur-sm" onClick={onClose}>
      <div
        className="w-full max-w-xl overflow-hidden rounded-2xl border border-slate-700 bg-slate-900 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-slate-800 px-4">
          <Search className="h-4 w-4 text-slate-500" />
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search documentation..."
            className="w-full bg-transparent py-3.5 text-sm text-slate-100 placeholder-slate-500 outline-none"
          />
          <kbd className="rounded border border-slate-700 px-1.5 py-0.5 text-[10px] text-slate-500">ESC</kbd>
        </div>
        <div className="max-h-80 overflow-y-auto p-2">
          {results.length === 0 && (
            <div className="px-3 py-8 text-center text-sm text-slate-500">No results for "{query}"</div>
          )}
          {results.map((doc) => (
            <a
              key={doc.slug}
              href={`#/doc/${doc.slug}`}
              onClick={onClose}
              className="flex items-center gap-3 rounded-lg px-3 py-2.5 transition-colors hover:bg-slate-800"
            >
              <FileText className="h-4 w-4 shrink-0 text-slate-500" />
              <div className="min-w-0">
                <div className="text-sm font-medium text-slate-200">{doc.title}</div>
                <div className="truncate text-xs text-slate-500">{doc.description}</div>
              </div>
              <ChevronRight className="ml-auto h-4 w-4 shrink-0 text-slate-600" />
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}

function Toc({ entries }: { entries: TocEntry[] }) {
  if (entries.length === 0) return null;
  return (
    <div className="hidden w-56 shrink-0 xl:block">
      <div className="sticky top-24 max-h-[calc(100vh-8rem)] overflow-y-auto py-8 pr-2">
        <div className="mb-3 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
          On this page
        </div>
        <nav className="space-y-1 border-l border-slate-800">
          {entries
            .filter((e) => e.level <= 3)
            .map((entry) => (
              <a
                key={entry.id}
                href={`#${entry.id}`}
                className={`block truncate border-l py-1 text-[12.5px] transition-colors hover:border-sky-400 hover:text-sky-300 ${
                  entry.level === 1
                    ? "border-transparent pl-3 font-medium text-slate-300"
                    : entry.level === 2
                      ? "border-transparent pl-5 text-slate-400"
                      : "border-transparent pl-8 text-slate-500"
                }`}
              >
                {entry.title}
              </a>
            ))}
        </nav>
      </div>
    </div>
  );
}

export default function App() {
  const [currentHash, setCurrentHash] = useState(() => window.location.hash);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    const onHash = () => {
      setCurrentHash(window.location.hash);
      window.scrollTo({ top: 0 });
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((v) => !v);
      }
      if (e.key === "Escape") setSearchOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const slug = getSlugFromHash(currentHash);
  const doc = findDoc(slug) ?? DOCS[0];
  const blocks = useMemo(() => parseMarkdown(stripFirstHeading(doc.content)), [doc.content]);
  const toc = useMemo(() => extractToc(blocks).filter((e) => e.level >= 2), [blocks]);

  if (isLandingHash(currentHash)) return <LandingPage />;

  return (
    <div className="min-h-screen bg-slate-950">
      <Sidebar
        current={doc.slug}
        onNavigate={() => setMenuOpen(false)}
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
      />

      <header className="sticky top-0 z-20 border-b border-slate-800 bg-slate-950/85 backdrop-blur-md lg:pl-72">
        <div className="mx-auto flex h-14 max-w-6xl items-center gap-3 px-4 sm:px-6">
          <button
            onClick={() => setMenuOpen(true)}
            className="rounded-md p-2 text-slate-400 hover:bg-slate-800 hover:text-slate-200 lg:hidden"
            aria-label="Open menu"
          >
            <Menu className="h-5 w-5" />
          </button>
          <div className="hidden items-center gap-4 sm:flex">
            <a href="#/home" className="flex items-center gap-1.5 text-sm text-slate-400 transition-colors hover:text-slate-200">
              <Terminal className="h-4 w-4" />
              Anyx
            </a>
            <a href="#/doc/index" className="flex items-center gap-1.5 text-sm text-slate-400 transition-colors hover:text-slate-200">
              <BookOpen className="h-4 w-4" />
              Docs
            </a>
          </div>
          <button
            onClick={() => setSearchOpen(true)}
            className="ml-auto flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-sm text-slate-500 transition-colors hover:border-slate-600 hover:text-slate-300"
          >
            <Search className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Search docs</span>
            <kbd className="hidden rounded border border-slate-700 px-1.5 py-0.5 text-[10px] sm:inline">
              Ctrl K
            </kbd>
          </button>
        </div>
      </header>

      <main className="lg:pl-72">
        <div className="mx-auto flex max-w-6xl gap-8 px-4 sm:px-6">
          <article className="min-w-0 flex-1 py-10">
            <div className="mb-2 flex items-center gap-2 text-[11px] font-medium uppercase tracking-wider text-sky-400/80">
              {doc.section}
            </div>
            <div className="mb-10 border-b border-slate-800 pb-8">
              <h1 className="text-3xl font-bold tracking-tight text-white">{doc.title}</h1>
              <p className="mt-2 text-[15px] text-slate-400">{doc.description}</p>
            </div>
            <MarkdownView blocks={blocks} />
            <nav className="mt-16 flex items-center justify-between border-t border-slate-800 pt-6">
              {(() => {
                const idx = DOCS.findIndex((d) => d.slug === doc.slug);
                const prev = DOCS[idx - 1];
                const next = DOCS[idx + 1];
                return (
                  <>
                    {prev ? (
                      <a href={`#/doc/${prev.slug}`} className="group max-w-[45%]">
                        <div className="text-[11px] text-slate-500">Previous</div>
                        <div className="text-sm font-medium text-sky-400 group-hover:text-sky-300">{prev.title}</div>
                      </a>
                    ) : <span />}
                    {next ? (
                      <a href={`#/doc/${next.slug}`} className="group max-w-[45%] text-right">
                        <div className="text-[11px] text-slate-500">Next</div>
                        <div className="text-sm font-medium text-sky-400 group-hover:text-sky-300">{next.title}</div>
                      </a>
                    ) : <span />}
                  </>
                );
              })()}
            </nav>
          </article>
          <Toc entries={toc} />
        </div>
      </main>

      {searchOpen && <SearchPalette onClose={() => setSearchOpen(false)} />}
    </div>
  );
}
