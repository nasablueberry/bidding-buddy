# Bidding Buddy — full project context

**Read this first.** It is written to bring a person *or an AI assistant* from zero to
working-knowledge on this project in one pass. It states what is true, what is planned, what is
only asserted, and what is still unknown. Keep it current — if you change a decision, change it
here too.

Last updated: 6 December 2026.

---

## 0. One-sentence version

Bidding Buddy is a web product that takes Bangladesh's already-public tender and contract-award
data and makes it usable by a small supplier: find the tenders you can actually win, see whether
you qualify, see what comparable contracts actually sold for, and keep your certificates from
expiring.

---

## 1. The competition

| | |
|---|---|
| Event | Aethermind 2026 — National Innovation Challenge |
| Host | BRAC University Computer Club |
| Team | **Byzantines** |
| Members | Md. Hemel Uddin Chowdhury (lead, `nasablueberry`), Naved Abrar Nibir (`nibear01`), Md. Rafi Uddin Auntik (`MDrafiuddinauntik`), Ahnaf Tahmid Tausif (`TahmidAhnaf2002`) |
| Track | Industry and Enterprise Automation |
| UN SDG | Target **9.3** — access for small-scale enterprises to markets and value chains |

### Round 1 submission (closed 6 December 2026)

The portal takes exactly **four links**, nothing else:

1. **Proposal / Pitch deck** — PDF, max 7 slides, Drive share set to *Anyone with the link → can view*
2. **YouTube video pitch** — 3 minutes max → `https://youtu.be/Ma3L_DwJOiw`
3. **Public GitHub repository** → `https://github.com/nasablueberry/bidding-buddy`
4. **Deployed frontend prototype** → `https://bidding-buddy-rouge.vercel.app/`

There is **no slot for Figma**, so the Figma prototype is linked from the README instead
(`https://www.figma.com/design/Vp14zgVOijjJ2B0Kczl4RD`).

The portal says *"Once submitted, links will be locked."* The **URLs** lock; the **content behind
them does not**. We can keep committing to the repo and Vercel keeps redeploying from `main`.

### Judging weights

**Round 1:** Problem/Solution Fit 30% · Market Research 25% · Business Model 20% ·
Technical Feasibility & Mockup 15% · SDG Alignment 10%.

So ~85% of Round 1 rides on the deck, not on the code.

**Demo Day (21 December):** Working Product 35% · Business Model 30% · AI Integration 15% ·
Problem/SDG 10% · Presentation 10%.

The weights invert. From 11 December, the product is the submission.

### Dates

| Date | What |
|---|---|
| 6 Dec 2026 | Round 1 links submitted |
| **11 Dec 2026, 12:00 PM** | Build phase opens. **Before this moment the repo may contain only static frontend and documentation.** |
| 11–20 Dec 2026 | Build phase |
| 21 Dec 2026 | Demo Day |
| Q1 2027 | Pilot, twenty contractors in Dhaka (planned) |

---

## 2. Hard rules — do not break these

- **Rulebook §5.3 — no backend, database, API integration or AI/ML code in this repository before
  11 December 2026, 12:00 PM.** This is the rule with teeth. Static HTML/CSS/JS and markdown only.
  Styling, copy, more mockup screens: all fine. A `package.json` that pulls a server framework,
  a database migration, a model file, an API key: not fine.
- **§3.2** — pitch deck max 7 slides. The deck is exactly 7 and has been verified by rendering it,
  not by counting page breaks (see §9).
- **§3.3** — video max 3:00.
- **§7.2** — the README must disclose AI tools and third-party APIs used. It does; keep it current
  as dependencies are added.
- Licence must be MIT or Apache 2.0. We use **MIT**.
- Judges must be able to open every submitted link **without requesting access**.
- `main` must stay deployable at all times. Judges may click the live link at any point.
  Risky work goes on a branch.

---

## 3. The problem, with sourced numbers

Bangladesh runs most public procurement through e-GP. The data a small contractor needs is already
public. It is simply unusable at the scale a small firm can handle.

Four failure modes:

1. **Cannot find the tenders.** Notices sit across 1,499 procuring agencies and 14,175 procuring
   entities.
2. **Cannot tell if they qualify.** Turnover floors, similar-work thresholds, equipment schedules,
   bank solvency, tax and VAT clearance are buried inside the tender document.
3. **Cannot price the bid.** Award history is public but scattered across thousands of pages.
4. **Paperwork lapses.** An expired VAT clearance silently disqualifies a firm, and nobody tells
   them until a bid is rejected.

### Figures we use, and where each comes from

| Figure | Source | Status |
|---|---|---|
| 1,43,374 registered tenderers; ~23,000 joined in one year, largest rise since 2011 | BPPA, November 2025 | Published |
| Top 5% of contractors won **61.31%** of all e-GP contract value 2012–2025; bottom 10% won <1% | Transparency International Bangladesh, 2025 | Published |
| **41.8%** of firms expected to give gifts to win a government contract, worth about **2%** of contract value | World Bank Enterprise Survey 2022, cited by TIB | Published |
| e-GP handled 80% of procurement expenditure by FY21 (2% in 2017); ~7% cost savings vs paper | World Bank | Published |
| Our Tk 1,500/month ≈ Tk 18,000/year vs Tk 1 lakh informal cost on a Tk 50 lakh package | our arithmetic from the 2% figure | **Derived by us** |
| "Over ten lakh tenders published" | round-number framing | **Our framing, not a cited statistic** |

**Be careful with the 2% figure.** It is the Enterprise Survey's *gift* figure. It is **not** a
broker's commission. They are adjacent costs, not the same cost. We looked for a published
per-tender broker fee for Bangladesh and could not find one; do not invent a number for it.

Anything in the deck that is argument rather than data — "These firms can do the work, what they
cannot do is find the tender" — is positioning, and should never be presented as a finding.

---

## 4. The product

Four screens, all visible in the live mockup:

1. **Tenders for you** — every notice read overnight, filtered to the ones this firm can bid for,
   ranked by fit score, with days-left and a papers-ready/papers-missing flag.
2. **Tender sheet** — one tender in full: the predicted winning bid range drawn as a ruler over
   31 comparable published awards, an 8-point eligibility checklist resolved against the firm's
   documents, the date ladder, and the out-of-pocket cost of bidding.
3. **My papers** — the certificate vault with expiry warnings, and what each lapse costs in
   tenders blocked.
4. **Award history** — who won what, from which agency, at what price, searchable.
5. **How it works** — an honest page: the pipeline, where the AI sits, what is true today versus
   the build phase, and why the predictions are falsifiable.

**Onboarding is by document, not by form.** The user uploads trade licence, VAT certificate, TIN
certificate and bank solvency letter; the same parser that reads tender documents fills in the firm
profile that every eligibility check runs on. Extracted fields stay editable and cite the line they
came from.

**On NID:** we do **not** claim NID-verified signup. Access to the national NID database runs
through a data-sharing agreement we do not hold — the Election Commission cancelled the Bangladesh
Computer Council's access that fed the Porichoy service, and reporting suggests it is restricted to
Bangladesh Bank-regulated entities. It is a roadmap item conditional on an agreement, nothing more.
Holding NID numbers would also be a real data-protection liability for a team with no legal entity.

---

## 5. Architecture (planned — none of it is built yet)

```
e-GP notices  +  BPPA award records
      ↓ scraper
Bangla / English tender-document parser
      ↓
PostgreSQL  (one row per tender, per requirement, per award, joined to the firm profile)
      ↓
fit scoring  +  bid-range model
      ↓
web app
```

Planned stack: React + Vite on Vercel · Node/Express · PostgreSQL · Python for document parsing and
model serving · gradient-boosted regression for bid ranges.

### Where the AI sits — four places, none a prompt wrapper

| | What it does | How we verify it |
|---|---|---|
| Requirement extraction | Reads eligibility clauses out of inconsistent Bangla/English PDFs into structured fields | Hand-label 100 tender documents, measure field-level accuracy |
| Bid-range prediction | Regression over published award outcomes by agency, category and value band | Train to a cut-off date, predict later contracts, compare to the real winning price |
| Fit scoring | Ranks open tenders against firm capability and document state | Every score decomposes into requirements passed/failed |
| Onboarding extraction | Reads the firm's own certificates to fill the profile | Fields stay editable and cite their source line |

**The strongest technical argument we have:** BPPA publishes who won and at what price, so every
prediction has a right answer in the public record. We can hold out contracts, predict them, and
show the error. That is what Demo Day should show.

### Data sources

Both public, no partnership needed: tender notices on the national e-GP system, and contract-award
and notification-of-award records published by BPPA.

---

## 6. Business model

| Tier | Price | What |
|---|---|---|
| Free | Tk 0 | Browse tenders and award history |
| Supplier | Tk 1,500 / month | Matched alerts, eligibility sheets, bid ranges, paper vault |
| Firm | Tk 4,000 / month | Multiple users, multiple company profiles, priority support |

One won tender pays for years of subscription. Cost to serve is a scraper, a database and a small
model, so it barely rises per customer. Distribution through contractors' associations and supplier
groups, where the customers already gather.

Target customer: Tk 50 lakh – Tk 5 crore turnover, bidding on packages under Tk 5 crore. Class C
contractors and small supply firms.

---

## 7. What exists today

| Artifact | Where |
|---|---|
| Static mockup, 5 screens | `index.html`, `assets/styles.css`, `assets/app.js` |
| Live deployment | https://bidding-buddy-rouge.vercel.app/ |
| Figma prototype | file key `Vp14zgVOijjJ2B0Kczl4RD` — 3 pages: `01 Screens`, `02 Foundations`, `03 Components`; 652 nodes, 322 editable text layers, 0 rasterised images, 27 wired prototype interactions |
| Figma build spec | `docs/FIGMA.md` |
| Pitch deck source | `docs/pitch-deck.md` (content), built to .docx/.pdf by a generator script kept outside the repo |
| Video script | `docs/video-script.md` |
| This file | `docs/CONTEXT.md` |

The mockup's filters genuinely filter (chips + agency dropdown, live result count). Everything else
is sample data written into the HTML. Nothing is computed, fetched or predicted.

**Figma sharing must be set to "Anyone with the link → can view" in the Figma UI.** This cannot be
done through the API.

---

## 8. Design system

Shared by the mockup, the Figma file and the deck.

| Token | Value | Use |
|---|---|---|
| ink | `#121A16` | Headings, primary text |
| ink-soft | `#1E2721` | Body text |
| ink-faint | `#3B4540` | Secondary text |
| paper | `#E9EDE6` | Page background (web) |
| sheet | `#F9FAF7` | Masthead, chips, panels |
| tint | `#E7E8DE` / `#DFE4DA` | Deck panels |
| seal | `#0B4D33` | Links, positive state, accents |
| ochre | `#8A5712` | Small-caps labels, step numbers |
| due | `#A32A16` | Expiry, deadlines |

Web fonts: **Newsreader** (serif headings) + **Hind Siliguri** (data; carries Bangla and Latin at
the same weight). Deck font: **Arial** — the deck must render identically in Word, Google Docs and
any previewer, and Inter silently substituted to a serif on an unpatched machine.

Deck layout: 16:9 landscape, large bold slide title, a lighter statement beneath it, then tinted
panels in a row. Text near-black; grey belongs to the panels, not the type.

Voice: plain, specific, no hype. Name the source of a number in the same sentence. Never claim
something is built when it is a plan.

---

## 9. Conventions for working in this repo

- **Before 11 Dec 12:00 PM: static frontend and documentation only.** See §2.
- `main` is the deployed branch. Keep it working.
- Commits are authored by the individual who made them. **No AI co-author trailers and no
  "generated with" lines in commit messages.**
- `.env*` is gitignored and must stay untracked — `.env.local` holds a Vercel OIDC token. Never
  force-add it.
- `docs/*.pdf`, `docs/*.docx`, `docs/*.pptx` and `docs/screenshots/` are gitignored. Built
  deliverables are not committed; their sources (`.md`) are.
- Keep `README.md`'s AI/third-party disclosure current as dependencies are added (§7.2).

### If you are an AI assistant working on this

- **Never verify a page-limited document by counting page breaks.** It cannot detect overflow. The
  deck once measured "7 pages" structurally while actually rendering as 13. Render it
  (LibreOffice → PDF → raster) and count real pages.
- Do not invent statistics. Every number in the deck traces to §3 of this file. If a figure is
  missing, say so or cut the claim — do not estimate one and present it as sourced.
- Do not add backend, database or model code before the date in §2, whatever the task sounds like.
- Prefer cutting words to shrinking type when something does not fit.

---

## 10. Build phase plan, 11–20 December

In rough dependency order:

1. e-GP notice scraper → raw notices in PostgreSQL.
2. BPPA award-record scraper → the training and comparison set.
3. Tender-document parser → structured eligibility requirements.
4. Firm profile + document vault, populated by the onboarding extractor.
5. Fit scoring against the profile.
6. Bid-range regression, with the backtest harness built *at the same time* — the backtest is the
   demo, not an afterthought.
7. Wire the existing dashboard to real data.

Demo Day needs one thing above all: the model predicting contracts it has never seen, next to what
those contracts actually sold for.

---

## 11. Open questions — please answer these

1. **Who owns which piece** of the build phase list in §10?
2. When are Round 1 results announced, and what exactly does Round 2 require?
3. Does anyone have a real contact at a contracting firm who could sanity-check the pricing and
   tell us what they currently pay an agent? We could not find a published figure (§3).
4. Is there a rulebook clause we have missed about editing the repo after Round 1 submission? We
   are going on §5.3 and the portal's "links will be locked" wording.

(GitHub usernames are now in §1 and all three members have collaborator invites on the repo.)
