# Project memory

## Product intent & audience

- Athenyx Academy: developer docs platform for Athenyx / Anyx CLI, built by Psoft Company (Rwanda-based, youth developer focus).
- Owner/creator: Ngirimana Maurice, software engineering student in Rwanda. Contact displayed on landing page: phone 0795611343, email ngirimanamaurice8@gmail.com.
- Two experiences: marketing landing page for Anyx (editor, files, bridge status, terminal) plus the documentation site, linked both ways.
- Audience: beginner developers learning/integrating Athenyx/Anyx; docs deliberately follow a "zero to hero" progression — simple steps first, no complex explanations early.

## Brand personality & voice

- Developer-focused, technical, modern; confident product-marketing voice on the landing page (hero: "Build the web. Ship the desktop.").
- Docs voice: beginner-friendly, clear, professional; commands shown plainly without shell-specific prefixes.

## Visual design & UX direction

- Dark, developer-style docs aesthetic carried into the landing page.
- Landing page: hero, product preview mockup (editor, file tree, bridge status, terminal), feature cards, Rwanda/Psoft creator section, Maurice profile, clickable phone/email contact buttons.
- Docs layout: left sidebar (Learn / Reference / Operations / Project) with Anyx logo; right "On this page" TOC on wide screens; top bar with search; bottom Prev/Next nav.
- Search: modal via button or Ctrl+K, full-text over all docs.
- Content: custom markdown renderer — code blocks with copy button + syntax highlighting, styled tables, working cross-page links. Command examples use plain syntax like `anyx run dev`, `anyx build`, `anyx package` (no PowerShell `$`/`&` prefixes), with per-OS guidance (Linux/macOS/Windows) and platform prerequisites.
- Beginner guides organized zero-to-hero: shared workflow first, then platform prerequisites, templates, permissions, troubleshooting, backend setup, packaging. Interactivity in docs encouraged where feasible.
- Responsive: slide-out sidebar on mobile; responsive landing layout.
- Branding: Anyx logo as favicon, top bar, docs sidebar; page title/description updated.

## Decisions, constraints & rationale

- Stack: Vite + React, Tailwind, lucide-react icons, `@/` path alias (per `.bolt/prompt`; no new UI/icon packages).
- 19 Athenyx docs imported as raw text via a docs registry — on-disk files are the single source of truth.
- Hash-based routing; hooks consistency enforced between home and docs routes.
- Custom-built search, markdown rendering, and highlighting to respect the no-extra-dependencies constraint.
- Main guides rewritten to use cross-platform `anyx` commands (no shell-specific prefixes) and a zero-to-hero structure; "tested on all devices/OSes" claims avoided — validation wording kept accurate.
- Build and typecheck pass.

## Open questions & assumptions

- Remaining work: native testing on each OS, signed installers, automatic updates, final release packaging.
- Learning features (lessons, architecture explorers, progress tracking) remain aspirational; approach undecided.
- Possible next steps: database-backed docs with admin editing; more interactive docs elements; landing-page polish or product screenshots.
- No auth requirements surfaced yet; never store secrets, tokens, or credentials in memory or code.