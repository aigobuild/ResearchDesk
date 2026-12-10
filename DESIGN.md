---
name: Operate Workspaces
description: Five practical workspaces with distinct code, document, research, canvas, and visual design worlds.
colors:
  code-accent: "#f77922"
  document-accent: "#3c55fd"
  research-accent: "#36b9d9"
  canvas-accent: "#f5f5f5"
  canvas-selection: "#a78af8"
  canvas-ground: "#08090a"
  canvas-panel: "#151619"
  canvas-line: "#303136"
  canvas-muted: "#acadb7"
  canvas-text: "#f2f2f5"
  code-ground: "#101214"
  code-panel: "#15181a"
  code-line: "#282c30"
  code-muted: "#9ba1aa"
  code-text: "#e5e8ed"
  document-ground: "#f0f3fa"
  document-paper: "#fefefe"
  document-text: "#17213b"
  document-line: "#e4e7ee"
  document-muted: "#68738b"
  research-ground: "#141718"
  research-panel: "#111516"
  research-text: "#e0e6e8"
  research-line: "#303638"
  research-muted: "#9aa6ab"
typography:
  interface:
    fontFamily: "Inter, sans-serif"
    fontSize: "12px"
  document-title:
    fontFamily: "Inter, sans-serif"
    fontSize: "38px"
    fontWeight: 650
    lineHeight: 1.2
    letterSpacing: "-0.035em"
  document-body:
    fontFamily: "Inter, sans-serif"
    fontSize: "15px"
    lineHeight: 1.75
  research-title:
    fontFamily: "Georgia, serif"
    fontSize: "39px"
    lineHeight: 1.25
    letterSpacing: "-0.025em"
  editor:
    fontFamily: "StudioMono, monospace"
    fontSize: "13px"
    lineHeight: 1.85
  canvas-title:
    fontFamily: "Inter, sans-serif"
    fontSize: "19px"
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: "-0.025em"
  canvas-body:
    fontFamily: "Inter, sans-serif"
    fontSize: "17px"
    lineHeight: 1.55
  terminal:
    fontFamily: "StudioMono, monospace"
    fontSize: "11px"
    lineHeight: 1.8
rounded:
  control: "5px"
  note: "4px"
  composer: "7px"
  menu: "8px"
  dialog: "10px"
  canvas-block: "12px"
  canvas-tool: "31px"
  canvas-chat: "16px"
  canvas-chat-field: "12px"
spacing:
  control-gap: "7px"
  field-padding: "10px"
  dialog-padding: "24px"
components:
  button-code:
    backgroundColor: "{colors.code-accent}"
    textColor: "#141414"
    rounded: "{rounded.control}"
    padding: "8px 11px"
  button-document:
    backgroundColor: "{colors.document-accent}"
    textColor: "white"
    rounded: "{rounded.control}"
    padding: "8px 11px"
  button-research:
    backgroundColor: "{colors.research-accent}"
    textColor: "#071a20"
    rounded: "{rounded.control}"
    padding: "8px 11px"
  button-canvas:
    backgroundColor: "{colors.canvas-accent}"
    textColor: "#101113"
    rounded: "{rounded.menu}"
    padding: "10px 17px"
  fieldwork-chat:
    backgroundColor: "#17181c"
    textColor: "{colors.canvas-text}"
    rounded: "{rounded.canvas-chat}"
    width: "min(620px, calc(100% - 210px))"
  button-quiet:
    backgroundColor: "transparent"
    rounded: "{rounded.control}"
    padding: "8px 11px"
---

# Design System: Operate Workspaces

## Overview

**Creative North Star: "Focused workrooms, distinct visual worlds"**

The implemented family has five distinct Operate worlds: DevSpace is a dark orange code tool; Workroom is a white paper editor with navy text and blue actions; Research Desk is a charcoal source console with cyan actions and serif headings; Fieldwork is a near-black dotted planning canvas with white actions and lavender selection; System Studio is an indigo-tinted visual design explorer with an editorial prompt area and a live system preview. Shared compact controls, thin seams, line icons and explicit states connect the family without flattening these identities.

The content is the visual material: editable code and isolated preview, semantic document paper, source excerpts and linked notes, quantitative SVG charts, spatial planning blocks, and System Studio's editable palette and live sample preview. Agent Studio belongs inside DevSpace and writes actual project files. Fieldwork adds spatial editable notes, checklists, labeled relationships and two warm generated sample reference photographs. The photographs are illustrative board content with prompt provenance; tools, dots, blocks, connectors and overview remain semantic HTML/CSS/SVG. System Studio is visual-only and saves systems through the shared records API.

**Key Characteristics:**

- Five distinct product worlds with shared interaction discipline.
- Dense panes organized around a substantial central work surface.
- Semantic content and data carry the composition.
- Visible, honest save, execution and connection states.

This is a scan of the built application, replacing the provisional reference-led identity. Selected compositions live in `.impeccable/mocks/`; final evidence and the ship disposition live in `.impeccable/review/`. The screenshot matrix covers desktop (1536×1024), mobile (390px wide), and user viewport (1280×720), including mobile preview and research assistant states. `review/checkpoint.md` explicitly records that no original FORM seed, concept-roll, separate QUALITY BAR board, or earlier hero-only milestone was preserved. This document makes no such historical claim for those three products. Fieldwork has its own approved focused-canvas contract (surface seed829c880e), `.impeccable/mocks/canvas/focused.png`, `.impeccable/review/hero-repro.png`, and desktop/mobile/mobile-edit/user-viewport evidence under `.impeccable/review/canvas/`. Its canvas finish review found only stale documentation requiring correction. The later authorized board-chat expansion has desktop (1680×1033) and mobile (390×844) captures in `.impeccable/review/chat/`; `finish-review.md` records a ship disposition for the interface, with live provider success unverified without credentials.

## Colors

Each world has its own accent and neutral field; frontmatter records the implemented CSS colors.

### Primary

- **Studio Orange:** DevSpace run actions, active editor/file accents, focus and Studio emphasis.
- **Workroom Blue:** Document export, selected formatting and document interactions.
- **Research Cyan:** Collection actions, chart bars, source controls and research focus.
- **Canvas White / Lavender:** White marks primary canvas actions; lavender marks selection, connection handles and checklist state. Warmth comes from reference photographs rather than recoloring the ground.

### Neutral

- **Code Ground / Panel / Line:** Near-black editor, slightly lifted application panes and structural seams. Code muted text supports the light foreground.
- **Document Ground / Paper / Text:** Cool canvas around white paper; navy establishes readable text hierarchy. Pale lines and slate metadata keep the chrome quiet.
- **Research Ground / Panel / Line:** Charcoal content against deeper navigation; cool light text and muted labels support cyan.

- **Canvas Ground / Panel / Line:** A continuous near-black dotted field, charcoal blocks and fine gray seams; light text and muted labels retain legibility.

**The World Boundary Rule.** Carry each product's accent, neutrals and type character together; do not use a shared accent to erase the four worlds.

## Typography

**Interface Font:** Bundled Inter with sans-serif fallback. Inter is pinned by the selected direction despite the detector's advisory.

**Code Font:** Bundled StudioMono with monospace fallback for editor and terminal.

**Research Heading Font:** Georgia with serif fallback, paired with Inter controls.

The interface is compact rather than promotional. Most controls are 10–12px; the family does not use a marketing display scale. At widths above 1250px, Workroom uses a 38px title (650 weight), 15px body at 1.75 line height, and 19px subheadings; ordinary prose is limited to 70ch on desktop. At 1250px and below its title/body become 30px/14px; mobile subheadings are 18px. Research Desk uses a 39px collection title, 24px reader heading and 22px chart heading; its mobile title becomes 26px. Preserve these responsive roles instead of applying the desktop scale everywhere.

Fieldwork uses Inter block headings (19px, 600, 1.25 line-height), note text (17px, 1.55), checklist text (15px), and compact controls and edge labels (11–13px). Spatial zoom scales the board; the focused edit dialog keeps text readable independently of overview scale.

**The Content Voice Rule.** Use monospace for executable material, sans-serif for document paper and interface chrome, and serif for research headings.

## Layout

All workspaces occupy the viewport with independently scrolling work panes. The desktop code grid uses an activity rail (52px), files (205px), flexible center and assistant (310px); its header is 60px, status row 27px and terminal 205px. Editor and preview split the center in a 1.05:1 ratio.

Above 1250px, Workroom uses a 280px library/assistant column, flexible paper area and 244px inspector. Header and toolbar are 66px and 56px. Paper is at most 940px wide, with final normal desktop padding of 36px 46px 32px, inside a light blue-gray scrolling canvas. The optional architecture cover floats right at 39% width and 175px high above 700px; headings clear it so later sections use the full paper width. From 701–1250px the side columns become 238px/204px and paper has 36px top, 30px side and 32px bottom padding. At 700px and below paper uses 24px 22px padding and the cover stacks above content at full width and 145px high. Narrow/wide margins and A4/Letter remain document settings. Print removes app chrome and paper shadow, uses 20mm padding, and sizes the cover to 40% by 45mm.

At the same desktop range Research Desk uses navigation (245px), flexible source/content area and assistant (360px). Sources and reader divide the central region 44%/remaining width; the final reader region is 470px high and scrolls. The chart sits below. At 1280×720 shorter panes require scrolling; retain action visibility and readable work-surface width.

At 1250px the side columns contract. At **1000px and below**, a pane selector replaces the simultaneous desktop arrangement: Code/Preview/Assistant/Studio; Document/Library & AI/Insert & data; Sources/Collections/Assistant. Research sources and reader stack; type and tag filters retain a separate readable row below search. Headers compress labels to icons where implemented, retaining accessible names. Use selected `aria-pressed` state for pane controls. At 1750px an additional wide-screen rule expands code panes; later desktop document/research rules remain authoritative.

Fieldwork uses a continuous spatial stage below a compact project header (64px; 58px at 700px and below). A floating left tool capsule, bottom-centered zoom and lower-right minimap surround six sample blocks: Brief, Audience, portrait architecture, Visual direction, landscape desk and Checklist. Curved labeled edges connect actual blocks. At 700px and below the tools become a horizontal row, the initial board is an overview, and List blocks opens searchable navigation into a readable focused editing dialog. Help exposes saved versions, export, undo and redo where compact chrome hides their desktop controls.

The Fieldwork board assistant floats bottom-center above zoom: 78px from the stage bottom, at most 620px wide with 210px reserved across the sides. Its collapsed launch row expands into a heading, scrollable conversation, multiline prompt and compact control row. At 700px and below it uses 12px side margins and a 69px bottom offset; conversation height contracts from 230px to 170px and the prompt minimum from 95px to 75px. The model label truncates to 112px in compact controls. Opening chat hides the mobile hint and minimap while keeping header, tools and bottom navigation visible.

## Elevation & Depth

Depth is primarily tonal and structural: thin borders, distinct pane grounds, selected rows and white paper. The document paper uses a quiet shadow (`0 10px 28px #24345a08`); menus use `0 14px 30px #0004`; dialogs use `0 18px 70px #0006`. These establish overlays and paper boundaries, not floating cards throughout the workspace.

Loading uses a small pulsing accent dot (1s alternate animation). Reduced-motion preference disables animation and smooth scrolling. Primary button hover brightens the existing fill; other controls use their world's subtle hover surface.

Fieldwork relies on dark tonal layers and fine borders; lavender outlines and handles elevate the selected block by state. The searchable block list uses a restrained overlay shadow (`0 15px 35px #0005`). The dot grid remains background geometry, never a raster screenshot. Board chat uses a charcoal surface (`#17181c`), a fine `#45464f` seam and `0 12px 35px #0006` shadow; its inset prompt uses `#1c1d23` with a `#51525e` border. Lavender identifies the active mode and circular send action.

## Shapes

Controls and fields have restrained corners (5px), linked notes 4px, AI composers 7px, menus 8px and dialogs 10px. Pane boundaries, editor tabs and file rows remain square. Icons are consistent small line SVGs. Chart bars use tiny SVG corners (1px horizontal, 2px vertical). Avoid oversized pill controls or decorative illustration containers.

Fieldwork adds rounded blocks and minimap (12px), a tall tool capsule (31px), a compact contextual toolbar (9px), rounded zoom controls and small circular connection handles. These shapes belong to its spatial-tool world. Board chat has a 16px outer radius, 12px prompt radius and circular send control; preserve its spacious multiline field within the compact application chrome.

## Components

### Buttons and fields

Primary actions use the local accent and contrasting local foreground, 600 weight, and compact padding (8px 11px). Quiet buttons remain transparent until hover. Disabled controls use 0.45 opacity and a non-interactive cursor. Buttons, links and summaries have a 2px accent focus outline offset by 3px; inputs, textareas and selects shift their border to the local accent on focus. Fields use local input ground, a thin seam, 5px corners and 10px padding. Error banners use alert semantics; loading, unsaved, saving and saved states are explicit.

### Navigation and selection

The shared product switcher is a native disclosure menu linking the four products and opening Manage saved work. DevSpace has a rail, selected file rows and file tabs. Workroom has a saved document library and Document/Data inspector destinations. Research has real Sources/Notes/Data views plus independent type/tag filtering and search. Selected states use accent, muted tint and/or thin edge treatment rather than a new decorative card.

### Content surfaces and charts

Workroom paper contains editable title, paragraphs, checklist and table, plus a CSV-backed chart. Its compact inspector uses two columns for insertion controls. At 700px and below the header Import CSV action is hidden; CSV import remains available in Insert & data. The left assistant has three working prompt starters (Improve this draft, Summarize the key points, Create a project checklist) and a visible composer even when disconnected; requests remain provider-gated. Keep demonstration disclosure in ordinary metadata and the footnote; the removed SAMPLE DOCUMENT eyebrow must not return. Research keeps source title/type/date/URL, excerpt, linked quotes and notes visible as connected evidence. View source returns from the dataset chart to its source.

Charts are SVG with numeric ticks, labels, values and accessible title/label. They read labels from column one and finite numeric values from column two, up to twelve data rows, with a zero-inclusive range supporting negative values. Empty/invalid datasets receive explanatory copy. The document chart is vertical, research and inspector charts horizontal. Decorative bar shapes cannot substitute for quantitative evidence.

### Assistant and context

The assistant shows Not connected until a model and provider key configuration exist; Key configured describes configuration, not verified success. Research includes a functional collection-context checkbox and three suggested prompts: Compare recurring themes, Find unanswered questions, Draft a research summary. Context can be excluded from the request. Disconnected suggestions open settings, waiting uses real provider state, errors remain visible, and only actual responses appear as Provider response. Code changes require review/apply; document insertion requests review and save. Research citation buttons resolve to matching source titles. Provider success remains unverified without credentials; never imply an AI response was successfully tested.

### Save, history, archive and source import

Save is explicit; status distinguishes unsaved changes, saving and saved version. Restoring history loads a draft that must be saved to create a new version. Manage saved work offers Active/Archived views and recoverable archive/restore while preserving history. Switching records with unsaved edits is blocked with actionable copy.

Source import accepts text, CSV and web links with excerpts. Fetch excerpt requests bounded public HTTPS retrieval with validation, redirect checks, byte/type limits and timeouts, then exposes the text for review before adding. Manual excerpts remain available. The manual link form accepts HTTP/HTTPS links; that does not broaden the HTTPS-only fetch capability. Show fetching/error states and never label a pasted or demonstration source as live-verified material.

### Fieldwork canvas and private assets

Notes, images and checklists are movable, resizable blocks with real editable curved connections. Selection reveals edit/connect/duplicate/delete controls, four connection handles and a resize handle. Keyboard movement, deletion and undo complement pointer editing; searchable List blocks opens focused editing on mobile. White Save board creates an explicit durable version; saved/dirty/loading/uploading/error states remain honest, and restored versions require a new save. Board management supports create/open/rename and shared recoverable archive/restore. Unsaved changes block board switching.

Board data and versions use the shared owner-scoped D1 records; uploaded images are separate private R2 assets served through authenticated access. Upload accepts PNG/JPEG/WebP and reports recoverable failures; missing images expose replacement guidance. Starter photographs are labeled sample references and disclosed in Help, with provenance in `.impeccable/canvas-assets.md`. JSON preserves editable geometry and relationships, while private image URLs remain account-bound; PNG exports an overview rather than an editable board. Do not imply public sharing or image generation. Assistant-created text blocks are a separate, provider-gated capability described below.

### Fieldwork board assistant

The collapsed bottom launch row (“What would you like to create?”) opens Board assistant; the heading control minimizes it without clearing the session conversation. Build is the default mode and adds schema-validated editable notes, checklists and connections while preserving existing board content. Successful additions enter the board’s undo history and remain unsaved until Save board. Ask discusses board text and image labels without changing the board. Conversation is session-only and resets on board switch; recent turns accompany board context.

The paperclip opens the existing private image upload workflow and adds an image to the board. It does not attach pixels for model vision. Connect model opens shared provider/model settings; sending without a configured connection opens those settings. No provider key is included. The multiline field supports Ctrl/Cmd+Enter; send is disabled for blank prompts or an unsaved board without a record ID. Modes are disabled during a request. Actual waiting shows “Creating a board plan…” or “Reading your board…” and replaces send with Stop. Cancellation and failures show an alert and restore the prompt. Invalid proposals, switched boards or edits made while awaiting a response must not mutate the board. Never imply a verified provider response without credentials and a successful live call.

Retain the disclosure beneath the composer: Build explains additions, undo and explicit save; Ask explains text/image-label context and no board changes. No image pixel analysis, voice, deep research, image generation or simulated tool activity is implemented.

## Do's and Don'ts

### Do:

- **Do** preserve all four product worlds and their distinct type/content roles.
- **Do** prioritize real editable content, quantitative charts and connected source evidence.
- **Do** retain explicit pane switching at 1000px and below, including readable research filters.
- **Do** preserve visible save/version, recoverable archive and provider-gated states.
- **Do** preserve Fieldwork’s continuous dotted ground, floating controls, lavender selection and mobile overview/list/focused-edit workflow.
- **Do** use selected comps and the final screenshot matrix as the current visual evidence.

### Don't:

- **Don't** imply provider success, live research verification or execution without real results.
- **Don't** replace quantitative SVG charts with decorative bars or raster artwork.
- **Don't** restore the SAMPLE DOCUMENT eyebrow or disguise editable demonstration content.
- **Don't** invent an earlier seed or hero-only milestone, or conflate that earlier three-product record with Fieldwork’s preserved approved comp and hero reproduction.
- **Don't** replace pinned Inter solely to satisfy a generic font detector.

## Workroom repair contract — 2026-10-17

The user rejected the overall layout and visual quality. The original Apollo Work screenshot and `.impeccable/mocks/comparison/documents-reference.png` guide the white/navy/blue editorial composition; `.impeccable/surfaces/workroom-repair.md` records the scoped repair. The final Workroom section of `app/globals.css` is authoritative over older rules. Existing user-owned document HTML stays a normal editable flow, without replacing it with reference-only columns, claims, sharing or comments.

`public/workroom/cover.png` is generated fictional architecture, visibly labeled “Illustrative cover”. `.impeccable/workroom-cover.md` records provenance and the exact prompt file; the exact prompt is also embedded in the PNG as `impeccable:prompt`. Cover visibility is a persisted optional boolean; new blank documents set `cover: false`, while older records retain compatibility through `cover !== false`. Provider success is unverified without a live credentialed request. The detector advisory for `#ddd` applies only to neutral table borders in downloaded print-oriented HTML, not the interface palette. These changes preserve DevSpace, Research Desk and Fieldwork, including board chat.
