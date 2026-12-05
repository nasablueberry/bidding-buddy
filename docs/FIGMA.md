# Bidding Buddy — Figma design spec

Build spec for the Round 1 Figma file. Every value is lifted from the live mockup
([`index.html`](../index.html), [`assets/styles.css`](../assets/styles.css)), so the Figma file and the
deployed page stay the same product. Change a value here, change it in the CSS too — judges will
open both links side by side.

- **Deployed mockup:** https://bidding-buddy-rouge.vercel.app
- **Repo:** https://github.com/nasablueberry/bidding-buddy
- **Figma file:** https://www.figma.com/design/Vp14zgVOijjJ2B0Kczl4RD  — built 5 Dec 2026

> The Figma file is a design artifact, not product code. It stays out of the repo as a file — link to
> it. Only this spec lives here.

---

## 0. How to read this file

| | |
|---|---|
| **§1 – §9** | **Phase 1 — ships today.** Everything needed for the Round 1 submission. |
| **§10** | Manual fallback if the Figma MCP is not authorized. |
| **§11** | **Phase 2 — after submission.** The enhancement backlog, in priority order. |

Desktop only in Phase 1. No mobile frames, no motion, no dark mode — those are §11.

---

## 1. Why the file looks like this

The aesthetic is a **government ledger**, not a SaaS dashboard. A Class C contractor trusts a
document, not a gradient. Concretely:

- Flat paper backgrounds, no shadows anywhere. Depth comes from 1px rules.
- Corner radius **0** on every container; **2px** only on chips, buttons and count badges.
- No brand colour fills on large areas. Green appears only as a seal, a tally, a bid band.
- Serif for anything a human reads as a statement; sans for anything they scan.
- Numbers are tabular. A column of money must align on the digit.

No icons beyond the brand mark. No illustration. Restraint is the design.

---

## 2. Building it through the Figma MCP — read this before the first call

The file is built by script, not by hand. One fact governs every decision below:

> **Token cost scales with the length of the script, not the number of elements it creates.**

A 40-line loop over a data array produces 31 ruler marks, 8 checklist rows and 12 table rows for the
same cost as writing three of them longhand. So: **put the content in arrays at the top of each
script and loop over it.** Never hand-write repeated node creation.

### 2.1 Call plan — eight calls, that's the whole file

| # | Call | Creates | Returns |
|---|---|---|---|
| 1 | `create_new_file` | The file | `fileKey` |
| 2 | `create_session` | — | `sessionId` — pass it to every later call, unchanged |
| 3 | `use_figma` | 3 pages, cover + 4 desktop frames with layout grids, placeholders on | page + frame IDs |
| 4 | `use_figma` | Token collection (11 colours, 10 spacing, 2 radius) + 19 text styles, loop-generated | collection ID, counts |
| 5 | `use_figma` | All 9 components with variants | component IDs, variant counts |
| 6 | `use_figma` | `01 Tenders for you` + `04 Award history` (both list-shaped, same loop pattern) | frame IDs, row counts |
| 7 | `use_figma` | `02 Tender sheet` + `03 My papers` | frame IDs, mark count = 31 |
| 8 | `use_figma` | Foundations boards (§7), cover board, prototype reactions, placeholders off | IDs, reaction count |

Then **one** `node.screenshot({scale: 0.5})` per desktop frame to verify. Four images, that's it.

### 2.2 Token discipline — the rules that keep this inside budget

- **Return IDs and counts only.** `return { createdNodeIds, rowCount, markCount }`. Never return node
  trees, never return `componentPropertyDefinitions` or `valuesByMode` across a collection.
- **No broad reads.** No full-file `get_metadata`, no `get_design_context`. The file is new and empty —
  there is nothing to discover, so skip the inspection step entirely.
- **One page switch per call.** Page context resets to the first page every call, so each script does
  `await figma.setCurrentPageAsync(page)` exactly once. Calls 6 and 7 both target `03 Desktop`.
- **Screenshot once per frame, at scale 0.5.** Four screenshots total. No "final check" screenshot
  when nothing changed since the last passing one.
- **Load fonts once per script**, before any text: `Newsreader` 400/500/600 and `Hind Siliguri`
  400/500/600/700. Verify the style strings with `listAvailableFontsAsync()` in call 3 and reuse them —
  a wrong style name throws on every text node after it.
- **Pass IDs between calls as string literals.** No state survives between calls.
- **Set `placeholder = true`** on each frame in call 3 and `false` in call 8, so the file visibly
  fills in rather than sitting empty if a call fails.

If a call fails: `safeToRetryWithoutCanvasRead: true` means fix and retry. `false` means read that
one frame before touching it again.

### 2.3 Density targets — what "most elements" means here

Aim for these counts. All of them come out of loops, so they cost almost nothing extra.

| Frame | Elements | From |
|---|---|---|
| `01 Tenders for you` | **6** notice rows (not 3) | `notices[]` array |
| `02 Tender sheet` | **31** ruler marks, **8** check rows, **5** date rows, **4** cost rows | four arrays |
| `03 My papers` | **6** paper rows | `papers[]` array |
| `04 Award history` | **12** table rows (not 6), 6 columns | `awards[]` array |
| `02 Foundations` | 11 swatches, 19 type specimens, 9 component boards | loops over the token data |

The file as built came to **652 nodes on the Screens page, 322 of them editable text**, with no rasterised images. That density is itself a presentation asset — a judge
scrolling the Foundations page sees a design system, not four screens.

---

## 3. File and page structure

One Figma Design file, named **Bidding Buddy — Aethermind 2026**.

**The Figma Starter plan caps a file at three pages**, so the structure is:

| Page | Holds |
|---|---|
| `01 Screens` | Cover board, then the four screens left to right in user order |
| `02 Foundations` | Colour swatch board and the 20-style type specimen |
| `03 Components` | The nine components with every variant |

Frame order on `01 Screens` matters — judges read left to right:
`Tenders for you` → `Tender sheet` → `My papers` → `Award history`.

**Frames:** desktop screens are **1440 × auto**, with a 1120-wide fixed auto-layout content column
centred inside, 24px side padding. Everything nests in that column; nothing is absolutely positioned
except the bid-ruler marks. Layout grid: 12 columns, 1120 wide, 24px gutter, stretch. The tender
sheet's two-column block is 7 / 5.

Cover board is 1920 × 1080.

---

## 4. Tokens — build these first (call 4)

Collection named **Tokens**. Names match the CSS variables one-to-one. Generate all three groups by
looping over a data array; set `scopes` explicitly on every variable (the default `ALL_SCOPES`
pollutes every picker).

### 4.1 Colour · scopes `["FRAME_FILL","SHAPE_FILL"]` or `["TEXT_FILL"]`

| Variable | Hex | Used for |
|---|---|---|
| `ink` | `#121C18` | Body text, headings, active chip fill, hard rules |
| `ink-soft` | `#44524C` | Secondary text, lede, descriptions |
| `ink-faint` | `#6E7B74` | Labels, metadata, captions, axis ticks |
| `paper` | `#E9EDE6` | Page background |
| `sheet` | `#F9FAF7` | Masthead, tab bar, chips, the ruler block |
| `rule` | `#C7CFC4` | Structural 1px borders |
| `rule-soft` | `#DDE3D9` | Row dividers inside lists and tables |
| `seal` | `#0D5438` | Active tab underline, ticks, tally, bid band |
| `due` | `#A32A16` | Expired paper, deadline inside 7 days |
| `pending` | `#8A6209` | Due-soon stamp |
| `on-ink` | `#EDF1EB` | Text on an `ink` fill |

Eleven colours, no more. If you need a twelfth, you are solving the wrong problem.

Remember colours are **0–1 range** in the Plugin API: divide each channel by 255.

### 4.2 Type

- **Newsreader** — serif, weights 400/500/600. Headings use 500.
- **Hind Siliguri** — sans, weights 400/500/600/700. It carries Bangla, which matters: this product
  is bilingual and the type must not fall back on Bangla strings.

### 4.3 Spacing · scopes `["GAP","WIDTH_HEIGHT"]`

`4, 8, 12, 16, 20, 24, 32, 40, 56, 72`. Only these. Between major blocks: 32 or 40. Inside a list
row: 12.

### 4.4 Radius · scopes `["CORNER_RADIUS"]`

`r-none: 0`, `r-chip: 2`. That is the whole set.

---

## 5. Text styles (call 4, same script)

Nineteen named styles, generated from one array. Line heights in px, as `{unit:'PIXELS', value:N}`.
Letter spacing as `{unit:'PERCENT', value:N}`.

| Style name | Font | Size / line | Weight | Tracking | Colour |
|---|---|---|---|---|---|
| `Display / Screen title` | Newsreader | 40 / 46 | 500 | −2% | ink |
| `Display / Big number` | Newsreader | 44 / 44 | 500 | −2% | ink |
| `Serif / Block head` | Newsreader | 23 / 28 | 500 | −1% | ink |
| `Serif / Notice title` | Newsreader | 21 / 26 | 500 | −1% | ink |
| `Serif / Column head` | Newsreader | 20 / 24 | 500 | 0 | ink |
| `Serif / Fit score` | Newsreader | 36 / 36 | 500 | −1% | ink |
| `Serif / Brand` | Newsreader | 25 / 28 | 600 | −1.5% | ink |
| `Body / Lede` | Hind Siliguri | 17 / 25 | 400 | 0 | ink-soft |
| `Body / Default` | Hind Siliguri | 16 / 24 | 400 | 0 | ink |
| `Body / Note` | Hind Siliguri | 14.5 / 21 | 400 | 0 | ink-soft |
| `UI / Tab` | Hind Siliguri | 15 / 20 | 400 | 0 | ink-soft |
| `UI / Tab active` | Hind Siliguri | 15 / 20 | 600 | 0 | ink |
| `UI / Value` | Hind Siliguri | 15 / 20 | 600 | 0 | ink · **tabular** |
| `UI / Button` | Hind Siliguri | 14 / 18 | 600 | 0 | on-ink |
| `UI / Chip` | Hind Siliguri | 14 / 18 | 400 | 0 | ink-soft |
| `Meta / Label` | Hind Siliguri | 12 / 16 | 400 | 0 | ink-faint |
| `Meta / Agency` | Hind Siliguri | 13.5 / 19 | 400 | 0 | ink-faint |
| `Meta / Caption` | Hind Siliguri | 13 / 18 | 400 | 0 | ink-faint |
| `Meta / Badge` | Hind Siliguri | 12 / 16 | 600 | 1% | ink-soft |

Every money figure gets tabular numbers — enable the `tnum` font feature. Judges will not notice it;
a misaligned column they will.

---

## 6. Components (call 5)

Nine components. Variants where listed. Only instances go on the screen pages.

Wrap every container that holds related children in `figma.createAutoLayout()` — never absolute
`x`/`y` inside a frame. Append children **before** setting `HUG`/`FILL`.

### `Masthead` — 1 variant
Fill `sheet`, 1px bottom border `rule`, 18px vertical padding. Left: brand mark (28×28 line icon,
1.5px stroke, `ink`) + name + tagline. Right: firm name + BIN · city · class, right-aligned.

### `TabBar` — `active = tenders | detail | papers | awards`
Fill `sheet`, 1px bottom border `rule`. Each tab 13px vertical / 16px horizontal padding, 3px bottom
border — `seal` when active, transparent otherwise. Count badge: `rule-soft` fill, 2px radius, 1×7
padding, `Meta / Badge`. The badge on *My papers* uses `due` text.

### `Chip` — `state = default | on`, `type = plain | counted | select`
`sheet` fill, 1px `rule` border, 6×13 padding, 2px radius. `on` inverts to `ink` fill with `on-ink`
text at weight 500.

### `Button` — `style = solid | quiet`
Solid: `ink` fill, `on-ink` text, 8×15 padding, 2px radius. Quiet: transparent, 1px `rule` border,
`ink` text.

### `NoticeRow` — `papers = ready | missing`, `urgency = normal | soon`
Three-column auto-layout, 26px vertical padding, 1px bottom border `rule-soft`:
1. **Score block**, 72 wide — fit number in `Serif / Fit score`, the word "fit" in `Meta / Label`,
   then a 4px-tall bar: track `rule-soft`, fill `ink` at the score percentage.
2. **Body**, fills — title, agency line, a three-item fact row (`Official estimate` / `Bid security` /
   `Method`, label over value), then the "why it fits" sentence, ~58 characters wide.
3. **Side**, 180 wide, right-aligned — days left (big, `due` when `urgency = soon`), closing date,
   paper status (`seal` when ready, `due` when missing), then a Button.

### `BidRuler` — 1 variant · **this is the hero, build it carefully**
Container: `sheet` fill, 1px `rule` border, 30/32/26 padding.
- Head: `Serif / Block head` + one explanatory line in `Body / Note`.
- Ruler, ~1056 × 150:
  - **Axis** — 1px `ink` horizontal line, 34px up from the bottom. Five ticks at 0 / 25 / 50 / 75 /
    100%, labelled `−18%`, `−12%`, `−6%`, `est.`, `+6%` in `Meta / Label`.
  - **Band** — starts at 21%, 19% wide. Left and right edges are 2px `seal` verticals, no fill (or
    `seal` at 6% opacity). Label "Likely winning range" above, `seal`, 12.5px, weight 600.
  - **Marks** — 31 verticals, 1px wide, ~22px tall, `ink-soft`, sitting on the axis. Percentages:
    `8, 14, 19, 22, 24, 26, 27, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 41, 43, 45, 48, 52, 55,
    58, 61, 66, 70, 74, 79, 86`. **Place all 31** — the density is the argument. Loop the array and
    return `markCount` so the count is verified, not assumed.
- Read-out: `৳1.65 cr – ৳1.70 cr` in `Display / Big number`, the two-sentence interpretation in
  `Body / Default`, the source line in `Meta / Caption`.

### `CheckRow` — `state = ok | missing`
12px gap, 11px vertical padding, 1px bottom `rule-soft`. `ok`: a `seal` ✓. `missing`: a `due` ✗.
Requirement in `UI / Value`, evidence line under it in `Meta / Caption`.

### `PaperRow` — `state = on-file | due-soon | expired`
Title at 19px serif, validity line, optional impact sentence in `Body / Note`. Right side: a
**stamp** — rectangular, 1px border, 2px radius, 4×10 padding, uppercase `Meta / Badge`. `on-file`
uses `rule`/`ink-soft`; `due-soon` uses `pending`; `expired` uses `due` on a 6%-opacity `due` fill.
Optional Button beside the stamp.

### `LedgerTable` — 1 variant
Six columns: Package, Agency, Winner, Estimate, Awarded, Gap. Header row 1px `ink` bottom border;
body rows 1px `rule-soft`. The three numeric columns right-aligned and tabular. The Gap column is
`due` — every value is negative, and that is the point. Caption above in `Meta / Caption`.

---

## 7. Foundations boards (call 8) — cheap, and they sell the file

Three boards on `02 Foundations`, all loop-generated from the data already in the script:

1. **Token swatches** — 11 cards, each a 120×80 fill with the variable name, hex and usage note.
2. **Type specimen** — 19 rows, each rendering its own style name in that style, with size/weight
   in `Meta / Caption` beside it.
3. **Component boards** — each of the 9 components with every variant laid out in a labelled grid.

This is the cheapest credibility in the whole file. It costs maybe 60 lines of script and makes the
difference between "four screens" and "a design system".

---

## 8. Screens (calls 6 and 7)

Copy the real strings out of `index.html`. Do not retype from memory — the numbers are internally
consistent (the ৳1.84 crore estimate, the ৳3,68,000 security at 2%, the 8-of-8 checklist) and a judge
who spots an inconsistency stops trusting the whole sheet.

**A banner sits at the top of every frame**, matching the live page:
`Static mockup for Aethermind 2026 Round 1. Figures below are illustrative sample data, not live results.`
13px, `sheet` text on `ink` fill, 7px vertical padding, full bleed. Keep it. Honesty is rubric points,
not a weakness.

### `01 Tenders for you`
Title "24 open tenders match what your firm does" + lede. Filter chips (`All 24` on, then
`Closing this week 3`, `Papers ready 18`, `Needs documents 6`, agency select). Then **6**
`NoticeRow` instances from a `notices[]` array — the three in `index.html` at fit scores 92 / 78 / 71,
plus three more you write (keep them plausible: an LGED culvert package, a BWDB embankment repair, a
DPHE supply order, scores in the 50–70 band so the ranking visibly means something). Footer: "21 more
tenders · Yesterday we read 1,347 notices and set aside 24 for you."

That 1,347 → 24 line is the clearest statement of the product's value anywhere in the file. Give it
room.

### `02 Tender sheet`
Breadcrumb, long title, lede. Then `BidRuler` full width. Then the two-column block: left is
"Can you bid?" with the `8 of 8 met` tally in `seal` and 8 `CheckRow` instances; right is "Dates to
keep" (5 rows, the 7 Dec pre-bid row marked current) and "What this bid costs you" (4 rows, the
৳7,600 total above a 1px `ink` top border).

### `03 My papers`
Title "Two papers need attention". Six `PaperRow` instances in order: VAT clearance (`expired`),
Mushak-6.3 return (`due-soon`), then four `on-file`. Problems first — the screen must read as a
warning, not an archive.

### `04 Award history`
Title, lede, four filter chips, then `LedgerTable` with **12** rows from an `awards[]` array — the 6
in `index.html` plus 6 more in the same −6% to −11% gap band. Keep the row where *Meghna Traders &
Suppliers*, the demo firm, is the winner: it shows the table includes you.

---

## 9. Prototype, cover, and the finish (call 8)

### Reactions — five, nothing clever
Instant transitions, Smart Animate off. This is a document, not a demo reel.

1. Each tab → its screen (wire all four tabs on all four frames).
2. First notice title **and** its "Open tender sheet" button → `02 Tender sheet`.
3. Second notice's "Fix my papers" → `03 My papers`.
4. "See all 31 contracts" on the ruler → `04 Award history`.
5. Breadcrumb "Tenders for you" → `01 Tenders for you`.

Starting frame: `01 Tenders for you`.

### Cover board
Centred on `paper`:

> **Bidding Buddy**
> Win public tenders, keep your papers in order
>
> Team Byzantines · BRAC University
> Industry and Enterprise Automation · UN SDG target 9.3

Set it as the file thumbnail so the Figma link previews as the product, not a random screen.

### Timing

| Path | Time |
|---|---|
| **MCP build** (§2 call plan, 8 calls + 4 screenshots) | **~35 min**, mostly script-writing |
| Manual build (§10) | ~3h30 |

---

## 10. Manual fallback — if the Figma MCP is not authorized

Four people in one file works if you own different frames. Nobody edits a component someone else is
building. Prototype wiring last, by one person, once all four frames exist.

| Member | Owns | Time |
|---|---|---|
| Hemel | Tokens, text styles, `BidRuler`, `02 Tender sheet` | 85 min |
| Naved | `Masthead`, `TabBar`, `Chip`, `Button`, cover board | 45 min |
| Rafi | `NoticeRow` + `01 Tenders for you` | 55 min |
| Tausif | `PaperRow`, `LedgerTable`, `03 My papers`, `04 Award history` | 40 min |

Cut in this order if time runs short: Foundations boards (§7), then the extra notice rows back to 3,
then the award table back to 6 rows. **Never cut the bid ruler** — it is the only screen that shows
the AI doing something a human cannot do by hand.

---

## 11. Phase 2 — after today's submission

Round 1 is judged on the mockup at 15%. Demo Day is judged on a **working product at 35%**. So Phase
2 work only matters where it feeds the build. Priority order, highest leverage first:

1. **States the real app must have, and the mockup has not.** Empty state (new firm, no profile yet),
   loading, zero matches, a tender you are *not* eligible for with 2 of 8 failing. The last one is the
   most valuable screen in the file — it proves the eligibility engine can say no.
2. **The onboarding flow.** Three steps: what your firm does, what you own, what you have built.
   Everything downstream depends on this data, so designing it now de-risks the build.
3. **The `missing` path end to end.** `CheckRow state=missing` → `My papers` → renewal guidance.
   Currently the mockup only shows the happy path.
4. **Bangla.** Duplicate `01` and `02` with Bangla strings. Hind Siliguri already carries it. This is
   not decoration — it is the actual language of the actual customer, and no competitor will do it.
5. **Mobile.** `01` and `02` at 390 wide. `NoticeRow` stacks: score and days-left on one line, title,
   facts as two rows of two. On the ruler, drop to three axis labels and keep all 31 marks.
6. **Award-history depth.** A winner-concentration chart (which firms win most from one agency) — the
   argument that the market is closed, in one picture.
7. **Email and alert design.** The daily digest and the expiry warning. These are the product's real
   surface: most users will see the email more often than the dashboard.
8. **Dark mode.** Add a second mode to the Tokens collection. Cheap once variables exist, and it
   demos well. Lowest priority — nobody awards points for it.

Items 1–3 should land before 11 December, because they define screens the build phase has to
implement. Items 4–8 can run alongside the build.

---

## 11a. Build notes — things that bit, so they do not bite twice

- **Starter plan: 3 pages maximum.** `figma.createPage()` throws on the fourth, and the whole script
  rolls back — nothing persists. Plan the page structure around three.
- **Paint-level `opacity` is ignored on a variable-bound paint.** `{...boundPaint, opacity: 0.07}`
  renders fully opaque. Two things hit this: the ruler's winning band and the EXPIRED stamp. Fix is
  to put the tint on its own rectangle and set **node** opacity, or leave the fill off and let the
  stroke carry the shape.
- **`figma.createAutoLayout()` frames default to opaque white.** Left alone they paint white boxes
  over the paper background. 114 of them had to be cleared. The rule that caught every one without
  touching a deliberate fill: *any solid fill not bound to a Tokens variable is Figma's default.*
- **A tab cannot navigate to its own frame.** `setReactionsAsync` rejects the whole batch. Skip the
  self-link; 27 reactions wire, 4 are skipped.
- **`marginTop` does not exist on a frame.** Use the parent's `itemSpacing` or padding.

## 12. Before you submit

- [ ] All four desktop frames complete, in user order, on `01 Screens` (desktop only, no mobile)
- [ ] The honesty banner is on every frame
- [ ] Every money figure uses tabular numbers and matches `index.html` exactly
- [ ] All 31 ruler marks present, inside the frame, and `markCount` returned 31
- [ ] 6 notice rows, 6 paper rows, 12 award rows
- [ ] Foundations page has the swatch board and type specimen; Components page has all nine sets
- [ ] No drop shadows; no radius above 2px; no colour outside the eleven tokens
- [ ] Hind Siliguri applied to every sans text layer, not a fallback
- [ ] Every `placeholder` set back to `false` — no leftover shimmer
- [ ] Cover board set as the file thumbnail
- [ ] Prototype starts on `01 Tenders for you` and all five links work
- [ ] Share set to **Anyone with the link → can view**, verified in a private window
- [ ] Figma link pasted at the top of this file, into the deck's links page, and into the submission form
