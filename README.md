# From Environmental Evidence to Traceable Agentic Co-Design

An interactive research presentation by Roman Jahandideh for a 20-minute PhD interview in
Design, Technology and Society (Fall 2027 admission). The talk runs about 18 minutes, leaving
time for conversation.

## The argument

Roman began by designing spatial form, learned to read environments as systems, learned to
measure how people perceive and respond to digital environments, and then learned to build
computational systems himself. The proposed next step is to study how computational and AI
design tools can work with how designers see and decide, while every consequential rule,
calculation, assumption, AI action and human decision stays inspectable and editable.

The talk ends with **three possible PhD directions** for discussion: an AI Design Red-Team,
a Neighbourhood Externality Co-Designer and a Living Environment Co-Designer.

## Sections

| Section | What it covers |
|---|---|
| Opening | Hello; the question and the route from making to computational design |
| Background | Making; Tabriz; Zangar Museum; competitions; Istanbul; Büyükada; generative images |
| Previous research | eCAADe; building and evaluating interactive systems at SFU; HCI; methods |
| Research projects | Four projects, each followed by its system diagram |
| PhD directions | Overview and three possible directions, with system diagrams |
| Research fit | Where the research path converges |
| Conversation | Thank you |
| References | APA 7th edition reference list and a closing page |

Word counts and timing: `docs/TIMING_AUDIT.md`. Script: `docs/PRESENTATION_SCRIPT.md`. Both are
generated from `src/data/steps.ts`, so they always match the deck.

## Install, run, build

```bash
npm install
npm run dev         # development server
npm run build       # typecheck, regenerate the script and timing docs, build, inline for file://
npm run preview     # serve dist/ (the build used for presenting)
npm run typecheck   # TypeScript only
npm run docs        # regenerate docs/PRESENTATION_SCRIPT.md and docs/TIMING_AUDIT.md
npm run docs:check  # fail if those docs are out of date
```

`dist/index.html` also opens straight from disk (`Open Presentation.html` in the repo root), with
no server and no network.

## Presenting

1. `npm run build && npm run preview`, or open `Open Presentation.html`.
2. Press `P` to open the presenter window on your own screen: notes, next step, and where the talk
   should be by now. Share only the deck window. The deck itself shows no timer and no notes.
3. Press `F` for full screen. One scroll, swipe or arrow key is one step. The arrow keys in the
   presenter window drive the deck too.
4. Rehearse once offline.

| Key | Action |
|---|---|
| scroll, swipe, ↓ → Space PgDn | next step |
| ↑ ← Shift+Space PgUp | previous step |
| Home / End | first / last step |
| `#step-N` in the URL | open at step N |
| bottom bar | jump to a section |
| F | full screen |
| P | presenter window |
| N | speaker notes on this screen (avoid while sharing) |
| S or C | sources and evidence for this step |
| L | legend: colours and line styles |
| M | list of all steps |
| R | restart |
| X | reduced motion (also follows the OS setting) |
| Esc | close any panel |

## Visual roles

Each role has a colour and a geometry, so they stay distinct over screen sharing:
yellow, flagged square = source or provenance · cyan, solid square = verified computation ·
white = editable parametric operation · orange hatch = assumption or uncertainty · lilac,
rounded and dashed = AI interpretation · coral diamond = human judgment · proposal blue, dotted =
provisional doctoral framework · red = failed check or falsified expectation. Defined once in
`src/data/provenance.ts` (`ROLE_STYLE`).

## Where things live

```
src/data/steps.ts        the steps: slide text, speaker notes, sections, pace
src/data/provenance.ts   the proposed direction: definition, roles, framework, scenario, RQs
src/data/atlas.ts        research-map data
src/data/evidence.ts     every research claim, its status, source and limitation
src/data/citations.ts    sources shown in the drawer (S)
src/data/scenes.ts       which claims and sources each step's drawer shows
src/slides/Deck.tsx      layouts, transitions, chapter bar
src/sheets/framework.tsx diagrams for the argument (map, roles, gap, framework, scenario, RQs)
src/sheets/diagrams.tsx  project diagrams (zoning, envelope, corridor, agents, eCAADe)
src/ui/presenter.tsx     presenter window
src/ui/overlays.tsx      notes, sources, legend, step list, help
scripts/docs.mjs         generates the script and timing docs
scripts/standalone.mjs   inlines JS and CSS so dist/index.html runs from disk
```

## Documentation

| File | What it holds |
|---|---|
| `docs/PRESENTATION_SCRIPT.md` | Generated spoken script per step |
| `docs/TIMING_AUDIT.md` | Generated word counts and timing by section |
| `docs/ASSET_MANIFEST.md` | Image origins and credits |
| `docs/PRESENTATION_CONTROLS.md` | Controls |

## Honesty rules

eCAADe 2023 is published. The ISS 2026 paper is accepted, and its DOI activates with the
proceedings. BioTerrarium is under revision. The Zoning Literacy Assistant uses ten clauses of
R1-1 and is not planning advice. The Parametric Massing Generator is a research prototype, not
compliance software. View-corridor base elevation and slope are placeholders, and the Grasshopper
step is written but not executed. Environmental Massing Agents uses simplified solar, benchmark
carbon and a wind proxy, its live LLM loop has not run, and guided search was not faster, only
more reliable. The PhD directions are proposals for discussion. Other researchers' work is
cited and kept separate from Roman's own projects.
