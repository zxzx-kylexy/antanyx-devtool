import introduction from "./docs/introduction.md?raw";
import installation from "./docs/installation.md?raw";
import gettingStarted from "./docs/getting-started.md?raw";
import projectConfiguration from "./docs/project-configuration.md?raw";
import tutorials from "./docs/tutorials.md?raw";
import templates from "./docs/templates.md?raw";
import javascript from "./docs/javascript.md?raw";
import cliReference from "./docs/cli-reference.md?raw";
import productionBuilds from "./docs/production-builds.md?raw";
import backendIntegration from "./docs/backend-integration.md?raw";
import platformSupport from "./docs/platform-support.md?raw";
import troubleshooting from "./docs/troubleshooting.md?raw";
import security from "./docs/security.md?raw";
import performance from "./docs/performance.md?raw";
import overview from "./docs/overview.md?raw";
import testing from "./docs/TESTING.md?raw";
import roadmap from "./docs/ROADMAP.md?raw";
import readme from "./docs/README.md?raw";
import indexDoc from "./docs/index.md?raw";

export type DocMeta = {
  slug: string;
  title: string;
  description: string;
  section: string;
  content: string;
};

export const SECTIONS = ["Learn", "Reference", "Operations", "Project"] as const;

export const DOCS: DocMeta[] = [
  {
    slug: "index",
    title: "Documentation",
    description: "Start here — what Athenyx is and how this manual is organized.",
    section: "Learn",
    content: indexDoc,
  },
  {
    slug: "introduction",
    title: "Introduction",
    description: "What Athenyx is, how an application works, and when to choose it.",
    section: "Learn",
    content: introduction,
  },
  {
    slug: "installation",
    title: "Installation",
    description: "Build the developer tools from source and check prerequisites.",
    section: "Learn",
    content: installation,
  },
  {
    slug: "getting-started",
    title: "Getting started",
    description: "Create, run, build, and package your first project.",
    section: "Learn",
    content: gettingStarted,
  },
  {
    slug: "project-configuration",
    title: "Project configuration",
    description: "The athenyx.toml file: windows, permissions, tools, backends.",
    section: "Learn",
    content: projectConfiguration,
  },
  {
    slug: "tutorials",
    title: "Tutorials",
    description: "Plain HTML, React, Tailwind, native APIs, and backend examples.",
    section: "Learn",
    content: tutorials,
  },
  {
    slug: "templates",
    title: "Templates",
    description: "The official Vanilla and React templates and how to customize them.",
    section: "Learn",
    content: templates,
  },
  {
    slug: "api/javascript",
    title: "JavaScript API",
    description: "The @athenyx/core module and window.athenyx bridge reference.",
    section: "Reference",
    content: javascript,
  },
  {
    slug: "cli-reference",
    title: "CLI reference",
    description: "Every anyx command: create, add, run, build, package, and more.",
    section: "Reference",
    content: cliReference,
  },
  {
    slug: "production-builds",
    title: "Production builds",
    description: "Assemblies, portable ZIPs, and the developer kit.",
    section: "Reference",
    content: productionBuilds,
  },
  {
    slug: "backend-integration",
    title: "Backend integration",
    description: "Rust, Python, Node.js, and custom backend build paths.",
    section: "Reference",
    content: backendIntegration,
  },
  {
    slug: "platform-support",
    title: "Platform support",
    description: "What is implemented and validated on Windows, macOS, and Linux.",
    section: "Reference",
    content: platformSupport,
  },
  {
    slug: "troubleshooting",
    title: "Troubleshooting",
    description: "Fixes for Node discovery, WebView2, builds, packaging, and IPC.",
    section: "Operations",
    content: troubleshooting,
  },
  {
    slug: "security",
    title: "Security model",
    description: "Permissions, WebView policy, and trusted build commands.",
    section: "Operations",
    content: security,
  },
  {
    slug: "performance",
    title: "Performance",
    description: "Measurement policy, current Windows sample, and priorities.",
    section: "Operations",
    content: performance,
  },
  {
    slug: "architecture/overview",
    title: "Architecture overview",
    description: "The engineering baseline: runtime, bridge, security, workspace.",
    section: "Project",
    content: overview,
  },
  {
    slug: "roadmap",
    title: "Roadmap",
    description: "Milestone-by-milestone progress and validation status.",
    section: "Project",
    content: roadmap,
  },
  {
    slug: "testing",
    title: "Testing guide",
    description: "How every milestone was verified, with the commands used.",
    section: "Project",
    content: testing,
  },
  {
    slug: "readme",
    title: "README",
    description: "The repository readme with development status.",
    section: "Project",
    content: readme,
  },
];

export const findDoc = (slug: string): DocMeta | undefined =>
  DOCS.find((d) => d.slug === slug);
