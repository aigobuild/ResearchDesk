# RESEARCH DESK — Sources & Notes, in Glass

A full-stack research workspace: collect sources, connect notes, compare data, and ask questions with citations — now wrapped in a whole-app glass interface with instant color themes. Built by Arthur Best.

**Live app:** https://arthur-product-workspaces.icyash1.chatgpt.site/research

![Research Desk — whole-app glass with instant color themes](screenshot.png)

## What this is

Research Desk is one workspace in the AIGOBUILD product-workspaces app (React + vinext, API routes, Cloudflare D1). The interface is frosted glass over a soft mesh: sidebar collections, a sources-and-reader board, linked notes, data charts, and an AI assistant panel — same app underneath, completely reskinned.

| Part | What it does |
|---|---|
| **Collections** | Save named research collections with their sources, notes, and versions. |
| **Sources board** | Search and filter sources by type and tag, sort newest/oldest/title, read excerpts in place. |
| **Linked notes** | Quote any passage into a note, copy full source text, and cite with APA or MLA — one click, copyable. |
| **Data view** | CSV-backed charts that recolor with the theme. |
| **Assistant** | Ask questions over the collection context with source citations (connect a provider in Connections). |
| **Themes** | Teal, Violet, Amber, and Rose — instant recolors of accents, buttons, charts, and glows, remembered across reloads. |

The author signature sits bottom-right as a frosted **ARTHUR BEST** chip, and the board logo is a bright glass tile in the sidebar.

## Try it

- Switch themes from the dots beside History (top right) — the whole app recolors instantly
- Press `/` to jump to search; `⌘S` saves; sort sources from the Sources header
- Open a source, select text to quote it into a linked note, then copy its citation
- Tap the account control under the Research Desk name to open the Account sheet

## What is real and what is not

**Real:** collections, sources, notes, versions, tags, filters, sorting, citations, Markdown export, and themes — persisted through the workspace API (Cloudflare D1 on the hosted deployment).

**Simulated:** the seed collection (“Client portal research”) is demonstration data. The assistant needs a connected provider; without one it stays in its honest “Not connected” state. No real web articles are fetched unless you import a URL yourself.

**Not connected:** this GitHub repository is the source code. The live app runs on its hosted workspace (link above) — it needs its API routes and database, so it is not served from GitHub Pages.

## Run locally

```bash
npm install
npm run dev
```

Then visit `http://localhost:5174/research` (local mock sign-in).

## Built with

TypeScript + React on vinext (Vite/Next-compatible), Tailwind CSS, Drizzle ORM over Cloudflare D1, and a hand-built glass design layer — translucent panels, backdrop blur, specular highlights, and press-depth controls scoped to the research workspace.

---

Built by **AIGOBUILD**, with you.
