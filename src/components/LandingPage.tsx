import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Code2,
  Cpu,
  Layers3,
  Mail,
  MapPin,
  Play,
  ShieldCheck,
  Terminal,
} from "lucide-react";

const features = [
  {
    icon: Code2,
    number: "01",
    title: "Web-first by design",
    text: "Build interfaces with the tools you already know: HTML, CSS, JavaScript, React, TypeScript, and Vite.",
  },
  {
    icon: Cpu,
    number: "02",
    title: "Native when you need it",
    text: "Use an explicit, permissioned bridge for windows, files, clipboard, notifications, and other desktop capabilities.",
  },
  {
    icon: Layers3,
    number: "03",
    title: "A workflow that scales",
    text: "Create projects, manage packages, run builds, and produce portable desktop assemblies from one focused CLI.",
  },
];

function LogoMark({ size = "h-10 w-10" }: { size?: string }) {
  return (
    <div className={`${size} overflow-hidden rounded-xl bg-black/40 ring-1 ring-white/10`}>
      <img src="/logo.png" alt="Anyx logo" className="h-full w-full object-contain" />
    </div>
  );
}

function ProductPreview() {
  return (
    <div className="relative mx-auto w-full max-w-[590px] lg:ml-auto">
      <div className="absolute -left-12 top-20 h-48 w-48 rounded-full bg-cyan-500/10 blur-3xl" />
      <div className="absolute -right-10 bottom-4 h-56 w-56 rounded-full bg-blue-600/10 blur-3xl" />
      <div className="relative rounded-[22px] border border-white/10 bg-[#0e1729] p-2 shadow-[0_32px_100px_rgba(0,0,0,0.45)]">
        <div className="overflow-hidden rounded-2xl border border-white/[0.08] bg-[#07101f]">
          <div className="flex h-10 items-center justify-between border-b border-white/[0.08] bg-[#101c31] px-4">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-red-400/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber-300/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
            </div>
            <span className="font-mono text-[10px] text-slate-500">anyx · developer preview</span>
            <span className="h-4 w-4 rounded border border-slate-700" />
          </div>
          <div className="grid min-h-[350px] grid-cols-[148px_1fr]">
            <div className="border-r border-white/[0.07] bg-[#0b1528] px-3 py-4">
              <div className="mb-6 flex items-center gap-2 px-2">
                <LogoMark size="h-6 w-6" />
                <span className="text-[11px] font-semibold text-white">Anyx</span>
              </div>
              <div className="space-y-1 font-mono text-[10px]">
                <div className="rounded-md bg-cyan-400/10 px-2.5 py-2 text-cyan-300">src /</div>
                <div className="px-2.5 py-1.5 text-slate-500">main.tsx</div>
                <div className="px-2.5 py-1.5 text-slate-500">window.ts</div>
                <div className="px-2.5 py-1.5 text-slate-500">style.css</div>
                <div className="mt-4 px-2.5 py-1.5 text-slate-500">athenyx.toml</div>
                <div className="px-2.5 py-1.5 text-slate-500">package.json</div>
              </div>
            </div>
            <div className="flex flex-col">
              <div className="flex items-center gap-4 border-b border-white/[0.07] px-5 py-3 font-mono text-[10px] text-slate-500">
                <span className="border-b border-cyan-400 pb-3 text-slate-300">main.tsx</span>
                <span>window.ts</span>
              </div>
              <div className="flex-1 px-5 py-6 font-mono text-[11px] leading-6">
                <div><span className="text-slate-600">01</span> <span className="text-sky-300">import</span> <span className="text-slate-300">&#123; app &#125;</span> <span className="text-sky-300">from</span> <span className="text-emerald-300">&quot;@athenyx/core&quot;</span></div>
                <div><span className="text-slate-600">02</span></div>
                <div><span className="text-slate-600">03</span> <span className="text-sky-300">await</span> <span className="text-slate-300">app.ready();</span></div>
                <div><span className="text-slate-600">04</span> <span className="text-sky-300">const</span> <span className="text-slate-300">info = </span><span className="text-sky-300">await</span> <span className="text-slate-300">app.getInfo();</span></div>
                <div><span className="text-slate-600">05</span> <span className="text-slate-500">// Your web app, now desktop.</span></div>
                <div className="mt-5 rounded-lg border border-cyan-400/20 bg-cyan-400/[0.06] p-3 text-slate-400">
                  <div className="mb-2 flex items-center gap-2 text-[10px] text-cyan-300"><Check className="h-3 w-3" /> bridge connected</div>
                  <div className="text-[10px] text-slate-500">runtime <span className="text-slate-300">0.1.0</span></div>
                  <div className="text-[10px] text-slate-500">platform <span className="text-slate-300">system webview</span></div>
                </div>
              </div>
              <div className="border-t border-white/[0.07] bg-[#0a1426] px-5 py-3 font-mono text-[10px]">
                <span className="text-emerald-400">ready</span><span className="text-slate-600"> $ </span><span className="text-slate-300">anyx run dev</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute -bottom-5 -left-5 hidden items-center gap-3 rounded-xl border border-white/10 bg-[#111d31]/95 px-4 py-3 shadow-xl backdrop-blur md:flex">
        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-400/10 text-emerald-300"><Check className="h-4 w-4" /></span>
        <div><div className="text-xs font-medium text-slate-200">Frontend ready</div><div className="text-[10px] text-slate-500">native bridge connected</div></div>
      </div>
    </div>
  );
}

export default function LandingPage() {
  return (
    <div className="landing-page min-h-screen overflow-hidden bg-[#07101f] text-slate-200">
      <header className="relative z-10 border-b border-white/[0.06]">
        <nav className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">
          <a href="#/home" className="flex items-center gap-3">
            <LogoMark />
            <div><div className="text-base font-bold tracking-tight text-white">Anyx</div><div className="text-[10px] uppercase tracking-[0.22em] text-cyan-300/70">developer tools</div></div>
          </a>
          <div className="hidden items-center gap-8 text-sm text-slate-400 md:flex">
            <a href="#preview" className="transition-colors hover:text-white">Preview</a>
            <a href="#features" className="transition-colors hover:text-white">Why Anyx</a>
            <a href="#creator" className="transition-colors hover:text-white">Creator</a>
            <a href="#/doc/index" className="transition-colors hover:text-white">Docs</a>
          </div>
          <a href="#/doc/getting-started" className="group flex items-center gap-2 rounded-full border border-cyan-300/30 bg-cyan-300/10 px-4 py-2 text-xs font-semibold text-cyan-200 transition-all hover:border-cyan-200/60 hover:bg-cyan-300/20">
            Start building <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </nav>
      </header>

      <main>
        <section className="hero-grid relative mx-auto max-w-7xl px-5 pb-24 pt-20 sm:px-8 sm:pt-28 lg:px-10 lg:pb-32 lg:pt-32">
          <div className="absolute left-1/2 top-0 -z-0 h-[500px] w-[700px] -translate-x-1/2 rounded-full bg-blue-600/[0.09] blur-[120px]" />
          <div className="relative z-10 grid items-center gap-16 lg:grid-cols-[0.9fr_1.1fr] lg:gap-10">
            <div>
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-300/20 bg-cyan-300/[0.07] px-3 py-1.5 text-[11px] font-medium uppercase tracking-[0.14em] text-cyan-200">
                <span className="h-1.5 w-1.5 rounded-full bg-cyan-300 shadow-[0_0_10px_#67e8f9]" />
                Built in Rwanda · pre-release 0.1.0
              </div>
              <h1 className="max-w-2xl text-5xl font-semibold leading-[1.04] tracking-[-0.045em] text-white sm:text-6xl lg:text-[70px]">
                Build the web.<br /><span className="hero-accent">Ship the desktop.</span>
              </h1>
              <p className="mt-7 max-w-xl text-base leading-7 text-slate-400 sm:text-lg sm:leading-8">
                Anyx is a Rust-powered desktop runtime for developers who want the freedom of the web and the focus of a native application.
              </p>
              <div className="mt-9 flex flex-wrap items-center gap-3">
                <a href="#/doc/getting-started" className="group flex items-center gap-2 rounded-lg bg-cyan-300 px-5 py-3 text-sm font-bold text-[#06111f] shadow-lg shadow-cyan-500/10 transition-all hover:-translate-y-0.5 hover:bg-cyan-200">
                  Explore the docs <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
                <a href="#preview" className="flex items-center gap-2 rounded-lg border border-white/10 px-5 py-3 text-sm font-semibold text-slate-300 transition-colors hover:border-white/25 hover:bg-white/[0.05] hover:text-white">
                  <Play className="h-3.5 w-3.5 fill-current" /> See the preview
                </a>
              </div>
              <div className="mt-10 flex flex-wrap gap-x-6 gap-y-2 text-[11px] uppercase tracking-[0.14em] text-slate-600">
                <span>Rust runtime</span><span>System WebView</span><span>Explicit IPC</span>
              </div>
            </div>
            <div id="preview" className="relative z-10 scroll-mt-24 pt-2 lg:pt-0"><ProductPreview /></div>
          </div>
        </section>

        <section className="border-y border-white/[0.06] bg-[#0a1527]/70">
          <div className="mx-auto grid max-w-7xl grid-cols-2 px-5 sm:px-8 md:grid-cols-4 lg:px-10">
            {[['0.1.0', 'development release'], ['Rust', 'native foundation'], ['5', 'official templates'], ['3', 'target platforms']].map(([value, label]) => (
              <div key={label} className="border-r border-white/[0.06] px-4 py-7 first:pl-0 last:border-0 sm:px-8 lg:py-9">
                <div className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">{value}</div><div className="mt-1 text-[11px] uppercase tracking-[0.12em] text-slate-500">{label}</div>
              </div>
            ))}
          </div>
        </section>

        <section id="features" className="mx-auto max-w-7xl scroll-mt-20 px-5 py-24 sm:px-8 lg:px-10 lg:py-32">
          <div className="max-w-2xl"><p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-cyan-300">One focused toolchain</p><h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">Everything you need to make a serious desktop app.</h2><p className="mt-5 text-base leading-7 text-slate-400">Keep your frontend familiar, your native surface intentional, and your release workflow clear.</p></div>
          <div className="mt-14 grid gap-5 md:grid-cols-3">
            {features.map(({ icon: Icon, number, title, text }) => (
              <article key={number} className="feature-card group rounded-2xl border border-white/[0.08] bg-white/[0.025] p-6 transition-all hover:-translate-y-1 hover:border-cyan-300/30 hover:bg-cyan-300/[0.04] sm:p-7">
                <div className="flex items-center justify-between"><div className="flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-300/20 bg-cyan-300/10 text-cyan-300"><Icon className="h-5 w-5" /></div><span className="font-mono text-xs text-slate-600">{number}</span></div>
                <h3 className="mt-8 text-lg font-semibold text-white">{title}</h3><p className="mt-3 text-sm leading-6 text-slate-400">{text}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="creator" className="relative scroll-mt-20 border-t border-white/[0.06] bg-[#0a1527]">
          <div className="mx-auto grid max-w-7xl gap-10 px-5 py-20 sm:px-8 lg:grid-cols-[1fr_1.15fr] lg:items-center lg:px-10 lg:py-28">
            <div><p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-cyan-300">Made with purpose</p><h2 className="max-w-md text-3xl font-semibold tracking-tight text-white sm:text-4xl">A developer tool from Rwanda, for builders everywhere.</h2><p className="mt-5 max-w-lg text-base leading-7 text-slate-400">Anyx is being developed by Psoft Company to help YouTube developers and software builders turn web skills into focused desktop experiences.</p></div>
            <div className="rounded-2xl border border-white/10 bg-[#07101f] p-6 sm:p-8"><div className="flex items-start gap-4"><div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-cyan-300/10 text-cyan-300"><Terminal className="h-6 w-6" /></div><div><div className="text-xs uppercase tracking-[0.15em] text-slate-500">Founder & software engineer</div><h3 className="mt-1 text-xl font-semibold text-white">Ngirimana Maurice</h3><p className="mt-1 text-sm text-slate-400">Student · Rwanda</p></div></div><div className="mt-7 grid gap-3 sm:grid-cols-2"><a href="tel:0795611343" className="flex items-center gap-3 rounded-xl border border-white/[0.08] px-4 py-3 text-sm text-slate-300 transition-colors hover:border-cyan-300/30 hover:text-white"><MapPin className="h-4 w-4 text-cyan-300" /><span>0795 611 343</span></a><a href="mailto:ngirimanamaurice8@gmail.com" className="flex items-center gap-3 rounded-xl border border-white/[0.08] px-4 py-3 text-sm text-slate-300 transition-colors hover:border-cyan-300/30 hover:text-white"><Mail className="h-4 w-4 text-cyan-300" /><span className="truncate">Email Maurice</span></a></div><div className="mt-5 flex items-center gap-2 text-xs text-slate-600"><ShieldCheck className="h-3.5 w-3.5 text-emerald-400" /> Open developer documentation and build with the project.</div></div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-5 py-20 text-center sm:px-8 lg:px-10 lg:py-28"><LogoMark size="h-16 w-16" /><h2 className="mx-auto mt-6 max-w-2xl text-3xl font-semibold tracking-tight text-white sm:text-4xl">Your next desktop project can start with the web.</h2><p className="mx-auto mt-4 max-w-xl text-slate-400">Read the guide, choose a template, and make something worth shipping.</p><a href="#/doc/getting-started" className="mt-8 inline-flex items-center gap-2 rounded-lg bg-cyan-300 px-5 py-3 text-sm font-bold text-[#06111f] transition-all hover:bg-cyan-200">Get started with Anyx <ArrowRight className="h-4 w-4" /></a></section>
      </main>

      <footer className="border-t border-white/[0.06] px-5 py-8 sm:px-8 lg:px-10"><div className="mx-auto flex max-w-7xl flex-col gap-4 text-xs text-slate-600 sm:flex-row sm:items-center sm:justify-between"><div>© {new Date().getFullYear()} Psoft Company · Anyx Developer</div><div className="flex items-center gap-5"><a href="#/doc/index" className="transition-colors hover:text-slate-300">Documentation</a><a href="mailto:ngirimanamaurice8@gmail.com" className="transition-colors hover:text-slate-300">Contact</a></div></div></footer>
    </div>
  );
}
