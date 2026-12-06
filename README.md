# Bidding Buddy

**Win public tenders, keep your papers in order.**

Aethermind 2026 — National Innovation Challenge, BRAC University Computer Club
Team **Byzantines** · Track: Industry and Enterprise Automation · UN SDG target **9.3**

---

## Round 1 submission links

| | |
|---|---|
| Live prototype | https://bidding-buddy-rouge.vercel.app/ |
| Figma prototype | https://www.figma.com/design/Vp14zgVOijjJ2B0Kczl4RD |
| Video pitch | https://youtu.be/Ma3L_DwJOiw |
| This repository | https://github.com/nasablueberry/bidding-buddy |

---

## Round 1 status

This repository currently holds **only a static frontend mockup and documentation**, as required by
Rulebook §3.2 and §5.3. There is no backend, no database, no API integration and no AI/ML code in
this repository, and none will be committed before **11 December 2026, 12:00 PM**.

| Item | Where |
|---|---|
| Static mockup, five screens | [`index.html`](index.html) |
| Styles and screen switching | [`assets/`](assets/) |
| Pitch deck content | [`docs/pitch-deck.md`](docs/pitch-deck.md) |
| Video pitch script | [`docs/video-script.md`](docs/video-script.md) |
| Figma design spec | [`docs/FIGMA.md`](docs/FIGMA.md) |
| Full project context | [`docs/CONTEXT.md`](docs/CONTEXT.md) |

Every number shown in the mockup is illustrative sample data, written directly into the HTML.
Nothing on the page is computed, fetched or predicted.

---

## The problem

Bangladesh runs most public procurement through e-GP, and thousands of tender notices are published
across hundreds of procuring agencies. For a small supplier or Class C contractor this is close to
unusable:

1. **They cannot find the tenders meant for them.** Notices are spread across agency portals with no
   way to filter by what a firm actually does or qualifies for.
2. **They cannot tell whether they are eligible.** Requirements — turnover thresholds, similar-work
   experience, bank solvency, equipment schedules, tax and VAT clearance — are buried inside tender
   documents, and are discovered only after days of work.
3. **They cannot price a bid.** Award history is public but scattered across thousands of pages, so
   firms guess, or pay a broker to guess for them.
4. **Their paperwork lapses.** An expired VAT clearance or a missed Mushak return silently
   disqualifies a firm from every tender that asks for it.

The result is that public contracts concentrate among the firms that can afford brokers.

## What we are building

One dashboard for a small supplier:

- **Daily matched tenders.** Describe your firm once; matching notices arrive each morning.
- **Eligibility sheet.** Requirements read out of the tender document and checked against the
  documents and experience you have on file, so you know in seconds whether you can bid.
- **Bid-range intelligence.** What comparable packages actually awarded for, from published award
  records, shown as a likely winning range rather than a single guess.
- **Paper vault with expiry alerts.** Trade licence, BIN/VAT, tax clearance, bank solvency,
  completion certificates — stored once, with warnings before they expire.
- **Searchable award history.** Who won what, from which agency, at what price.

## Where the AI sits

Three places, none of them a prompt wrapper:

1. **Requirement extraction** — parsing eligibility criteria out of Bangla and English tender
   documents into structured, checkable fields.
2. **Bid-range prediction** — a regression over published award records, segmented by procuring
   agency, work category and value band, predicting the winning range as a percentage gap from the
   official estimate.
3. **Fit scoring** — ranking open tenders against a firm's capability profile and document state.

The bid-range model is backtestable against real published outcomes, so accuracy can be measured
rather than asserted.

## Data sources

All public, no partnership required:

- Tender notices published through the national e-GP system.
- Contract award and notification-of-award records published by the Bangladesh Public Procurement
  Authority (BPPA), which include procuring agency, package reference, winning bidder and contract
  value.

## Business model

Subscription for small suppliers and contractors, who today pay brokers and agents to find and price
tenders. The same firms already pay for VAT and compliance help, so the paper vault extends the
subscription rather than adding a separate product.

## SDG alignment

**Target 9.3** — increase the access of small-scale industrial and other enterprises to financial
services and markets, and their integration into value chains.

Indicator we track: the number of small suppliers winning their first public contract, and the share
of matched tenders where a firm was eligible but had previously never bid.

## Planned stack (Round 3, from 11 December)

Nothing here is implemented yet.

- Frontend: React with Vite, deployed on Vercel
- Backend: Node with Express
- Database: PostgreSQL
- Document parsing and model serving: Python
- Model: gradient-boosted regression for bid ranges, trained on published award history

## AI and third-party tool disclosure (Rulebook §7.2)

- **Claude (Anthropic)** was used as a coding and writing assistant for this Round 1 mockup, this
  README, the pitch deck content and the video script.
- No AI-generated images or video are used in this repository.
- Fonts: Newsreader and Hind Siliguri, served from Google Fonts under the SIL Open Font License.
- No other third-party APIs, datasets or libraries are used in the Round 1 mockup. This section will
  be kept current as dependencies are added during the build phase.

## Team

| Member | Role | University |
|---|---|---|
| Md. Hemel Uddin Chowdhury | Team leader | BRAC University |
| Naved Abrar Nibir | CSE | BRAC University |
| Md. Rafi Uddin Auntik | CSE | BRAC University |
| Ahnaf Tahmid Tausif | CSE | BRAC University |

## Licence

MIT — see [`LICENSE`](LICENSE).
