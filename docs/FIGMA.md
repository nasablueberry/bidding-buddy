# Bidding Buddy — Figma design spec

Working spec for the Round 1 Figma file. Every value here is lifted from the live mockup
([`index.html`](../index.html), [`assets/styles.css`](../assets/styles.css)), so the Figma file and the
deployed page stay the same product. If you change a value in Figma, change it in the CSS too —
judges will open both.

- **Deployed mockup:** https://bidding-buddy-rouge.vercel.app
- **Repo:** https://github.com/nasablueberry/bidding-buddy
- **Figma file link:** _(paste here once created)_

> Note for Round 1: the Figma file is a design artifact, not product code. Keep it out of the repo as
> a file — link to it instead. Only this markdown spec lives here.

---

## 0. Why the file looks like this

The aesthetic is a **government ledger**, not a SaaS dashboard. A Class C contractor trusts a
document, not a gradient. Concretely that means:

- Flat paper backgrounds, no shadows anywhere. Depth comes from 1px rules.
- Corner radius **0** on every container; **2px** only on chips, buttons and count badges.
- No brand colour fills on large areas. Green appears only as a seal, a tally, a bid band.
- Serif for anything a human reads as a statement; sans for anything they scan.
- Numbers are tabular. A column of money must align on the digit.

Do not add icons beyond the brand mark. Do not add illustration. Restraint is the design.

---

## 1. File and page structure

One Figma Design file, named **Bidding Buddy — Aethermind 2026**.

| Page | Holds |
|---|---|
| `01 Cover` | Title board: product name, tagline, Team Byzantines, track, SDG 9.3 |
| `02 Foundations` | Colour variables, type scale, spacing, the component set |
| `03 Desktop` | The four desktop screens, left to right in user order |
| `04 Mobile` | Tenders list + tender sheet at 390px (only these two) |
| `05 Flow` | Prototype overview: the three-step journey, arrows labelled |
| `99 Scratch` | Anything unfinished. Nothing on other pages may be half-built. |

Frame order on `03 Desktop` matters — judges read left to right:
`Tenders for you` → `Tender sheet` → `My papers` → `Award history`.

---

## 2. Frames

| Frame | Size | Notes |
|---|---|---|
| Desktop screen | **1440 × auto** | Content column 1120 wide, centred, 24px side padding |
| Mobile screen | **390 × auto** | Single column, 20px side padding |
| Cover board | 1920 × 1080 | For the deck and the Figma thumbnail |

Set the content column as a 1120 fixed-width auto-layout frame inside each 1440 frame. Everything
else nests in it. Nothing is absolutely positioned except the bid-ruler marks.

**Layout grid** on desktop frames: 12 columns, 1120 wide, 24px gutter, stretch. The two-column
block on the tender sheet is 7 cols / 5 cols.

---

## 3. Variables — build these first

Create a collection called **Tokens** with these four groups. Name them exactly as below so the CSS
variable and the Figma variable match one-to-one.

### 3.1 Colour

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

### 3.2 Type

Two families, both already loaded from Google Fonts in the mockup:

- **Newsreader** — serif. Weights 400, 500, 600. Used at 500 for headings.
- **Hind Siliguri** — sans. Weights 400, 500, 600, 700. Carries Bangla, which matters: this product
  is bilingual and the type must not fall back on Bangla strings.

### 3.3 Spacing

`4, 8, 12, 16, 20, 24, 32, 40, 56, 72`. Use only these. Vertical rhythm between major blocks is 32
or 40; inside a list row it is 12.

### 3.4 Radius

`r-none: 0`, `r-chip: 2`. That is the whole set.

---

## 4. Text styles

Create every one of these as a named style. Line heights are given in px for predictability.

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

Every money figure uses a tabular-numbers style. In Figma: enable `tnum` in the text panel's font
features. Judges will not notice it; a misaligned column they will.

---

## 5. Components to build

Nine components. Build each as a component with variants, with auto-layout, then only use
instances on the screen pages.

### `Masthead` — 1 variant
Fill `sheet`, 1px bottom border `rule`, 18px vertical padding. Left: brand mark (28×28 line icon,
1.5px stroke, `ink`) + name + tagline. Right: firm name + BIN · city · class, right-aligned.

### `TabBar` — variants: `active = tenders | detail | papers | awards`
Fill `sheet`, 1px bottom border `rule`. Each tab 13px vertical / 16px horizontal padding, 3px bottom
border — `seal` when active, transparent otherwise. Count badge: `rule-soft` fill, 2px radius, 1px
× 7px padding, `Meta / Badge`. The warning badge on *My papers* uses `due` text.

### `Chip` — variants: `state = default | on`, `type = plain | counted | select`
`sheet` fill, 1px `rule` border, 6×13 padding, 2px radius. `on` inverts to `ink` fill with `on-ink`
text at weight 500.

### `Button` — variants: `style = solid | quiet`
Solid: `ink` fill, `on-ink` text, 8×15 padding, 2px radius. Quiet: transparent, 1px `rule` border,
`ink` text.

### `NoticeRow` — variants: `papers = ready | missing`, `urgency = normal | soon`
The list row on the tenders screen. Three-column auto-layout, 26px vertical padding, 1px bottom
border `rule-soft`:
1. **Score block**, 72 wide — fit number in `Serif / Fit score`, the word "fit" in `Meta / Label`,
   then a 4px-tall bar: track `rule-soft`, fill `ink` at the score percentage.
2. **Body**, fills — title, agency line, a three-item fact row (`Official estimate` / `Bid security` /
   `Method`, each label over value), then the "why it fits" sentence capped at ~58 characters wide.
3. **Side**, 180 wide, right-aligned — days left (big, `due` when `urgency = soon`), closing date,
   paper status (`seal` when ready, `due` when missing), then a Button.

### `BidRuler` — 1 variant · **this is the hero, build it carefully**
Container: `sheet` fill, 1px `rule` border, 30/32/26 padding. Inside:
- Head: `Serif / Block head` + one explanatory line in `Body / Note`.
- The ruler itself, 1120-ish wide × 150 tall:
  - **Axis**: a 1px `ink` horizontal line, 34px up from the bottom. Five ticks at 0 / 25 / 50 / 75 /
    100%, labelled `−18%`, `−12%`, `−6%`, `est.`, `+6%` in `Meta / Label`.
  - **Band**: starts at 21%, 19% wide. Left and right edges are 2px `seal` verticals, no fill (or
    `seal` at 6% opacity). Label "Likely winning range" above it, `seal`, 12.5px, weight 600.
  - **Marks**: 31 vertical strokes, 1px wide, ~22px tall, `ink-soft`, sitting on the axis. Positions
    in percent: 8, 14, 19, 22, 24, 26, 27, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 41, 43, 45,
    48, 52, 55, 58, 61, 66, 70, 74, 79, 86. **Place all 31 — the density is the argument.**
    Make one mark a component instance so the count is obviously real.
- Read-out: `৳1.65 cr – ৳1.70 cr` in `Display / Big number`, then the two-sentence interpretation in
  `Body / Default`, then the source line in `Meta / Caption`.

### `CheckRow` — variants: `state = ok | missing`
12px gap, 11px vertical padding, 1px bottom `rule-soft`. `ok`: a `seal` ✓. `missing`: a `due` ✗.
Requirement in `UI / Value`, the evidence line under it in `Meta / Caption`.

### `PaperRow` — variants: `state = on-file | due-soon | expired`
Title in `Serif / Notice title` (smaller, 19px is fine), validity line, optional impact sentence in
`Body / Note`. Right side: a **stamp** — rectangular, 1px border, 2px radius, 4×10 padding,
uppercase `Meta / Badge`. `on-file` uses `rule`/`ink-soft`; `due-soon` uses `pending`; `expired`
uses `due` on a 6%-opacity `due` fill. Optional Button next to the stamp.

### `LedgerTable` — 1 variant
Six columns: Package, Agency, Winner, Estimate, Awarded, Gap. Header row has a 1px `ink` bottom
border; body rows 1px `rule-soft`. The three numeric columns are right-aligned and tabular. The Gap
column is `due` — these are all negative percentages, and that is the point. A caption above in
`Meta / Caption`: "31 comparable awards. Sample rows shown."

---

## 6. Screens — what goes on each

Copy the real strings out of `index.html`. Do not retype them from memory; the numbers are
internally consistent (the ৳1.84 crore estimate, the ৳3,68,000 security at 2%, the 8-of-8 checklist)
and a judge who spots an inconsistency stops trusting the whole sheet.

**A banner sits at the very top of every frame**, matching the live page:
`Static mockup for Aethermind 2026 Round 1. Figures below are illustrative sample data, not live results.`
13px, `sheet` text on `ink` fill, 7px vertical padding, full bleed. Keep it. Honesty is rubric points,
not a weakness.

### `01 Tenders for you`
Title "24 open tenders match what your firm does" + lede. Filter chip row (`All 24` on, then
`Closing this week 3`, `Papers ready 18`, `Needs documents 6`, agency select). Then three
`NoticeRow` instances — scores 92, 78, 71 — with a top 1px `rule`. Footer line: "21 more tenders ·
Yesterday we read 1,347 notices and set aside 24 for you."

The 1,347 → 24 line is the clearest statement of the product's value on any screen. Give it room.

### `02 Tender sheet`
Breadcrumb, then the long title and lede. Then `BidRuler` at full width. Then the two-column block:
left is "Can you bid?" with the `8 of 8 met` tally in `seal` and eight `CheckRow` instances; right
is "Dates to keep" (five rows, the 7 Dec pre-bid row marked current) and "What this bid costs you"
(four rows, the ৳7,600 total above a 1px `ink` top border).

### `03 My papers`
Title "Two papers need attention". Six `PaperRow` instances in this order: VAT clearance
(`expired`), Mushak-6.3 return (`due-soon`), then four `on-file`. Problems first — the screen must
read as a warning, not an archive.

### `04 Award history`
Title, lede, four filter chips, then `LedgerTable` with the six sample rows. Keep the row where
*Meghna Traders & Suppliers* — the demo firm — is the winner. It shows the table includes you.

### Mobile (`04 Mobile` page)
Only `Tenders for you` and `Tender sheet` at 390 wide. `NoticeRow` stacks: score and days-left on
one line, title, then the facts as two rows of two. On the ruler, drop the axis labels to three
(`−18%`, `est.`, `+6%`) and keep all 31 marks.

---

## 7. Prototype wiring

Four flows, nothing clever. Smart Animate off, instant transitions — this is a document, not an app
demo reel.

1. Any tab → its screen (wire all four tabs on all four frames).
2. First notice title **and** its "Open tender sheet" button → `02 Tender sheet`.
3. Second notice's "Fix my papers" → `03 My papers`.
4. "See all 31 contracts" on the ruler → `04 Award history`.
5. Breadcrumb "Tenders for you" → `01 Tenders for you`.

Set the prototype's starting frame to `01 Tenders for you`. Share the link with **Anyone with the
link → can view**, and open it once in a private window to check.

---

## 8. Cover board

Centred, `paper` background:

> **Bidding Buddy**
> Win public tenders, keep your papers in order
>
> Team Byzantines · BRAC University
> Industry and Enterprise Automation · UN SDG target 9.3

Set this frame as the file thumbnail (right-click → *Set as thumbnail*) so the Figma link previews
as the product, not as a random screen.

---

## 9. Build order — fastest path to a submittable file

Do it in this order. After step 4 the file is already worth submitting; everything after is upside.

| # | Step | Rough time |
|---|---|---|
| 1 | Pages, frames, layout grid | 10 min |
| 2 | Colour + type variables, text styles (§3, §4) | 25 min |
| 3 | `Masthead`, `TabBar`, `Chip`, `Button` | 25 min |
| 4 | `01 Tenders for you` complete, incl. `NoticeRow` | 45 min |
| 5 | `BidRuler` + `02 Tender sheet` | 60 min |
| 6 | `03 My papers`, `04 Award history` | 40 min |
| 7 | Prototype wiring + cover board + thumbnail | 25 min |
| 8 | Mobile frames | 40 min |

If time runs short, cut **step 8**, then the mobile mention in the deck. Never cut the bid ruler —
it is the only screen that shows the AI doing something a human cannot do by hand.

---

## 10. Who builds what

Four people in one Figma file works if you own different frames. Nobody edits a component another
person is building.

| Member | Owns |
|---|---|
| Hemel | Variables, text styles, `BidRuler`, `02 Tender sheet` |
| Naved | `Masthead`, `TabBar`, `Chip`, `Button`, cover board |
| Rafi | `NoticeRow` + `01 Tenders for you` |
| Tausif | `PaperRow`, `LedgerTable`, `03 My papers`, `04 Award history` |

Prototype wiring last, by one person, once all four frames exist.

---

## 11. Before you submit

- [ ] All four desktop frames complete, in user order, on `03 Desktop`
- [ ] The honesty banner is on every frame
- [ ] Every money figure uses tabular numbers and matches `index.html` exactly
- [ ] All 31 ruler marks present and inside the frame
- [ ] No drop shadows; no radius above 2px; no colour outside the eleven tokens
- [ ] Bangla-capable font applied to every text layer (Hind Siliguri, not a fallback)
- [ ] Cover board set as the file thumbnail
- [ ] Prototype starts on `01 Tenders for you` and all five links work
- [ ] Share set to **Anyone with the link → can view**, verified in a private window
- [ ] Figma link pasted at the top of this file, into the deck's links page, and into the submission form
