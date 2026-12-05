# Bidding Buddy — Round 1 pitch deck

7 pages maximum (Rulebook §3.2). Export to PDF, upload to Google Drive, set to
**"Anyone with the link can view"**.

Numbers marked **[VERIFY]** are placeholders. Find the real figure before you export —
judges score market research at 25%, and a wrong number is worse than a smaller true one.
Good sources: the BPPA annual report, the e-GP portal's own statistics page, and the
published contract award lists.

---

## Page 1 — Title

> # Bidding Buddy
> ### Win public tenders, keep your papers in order
>
> Team Byzantines · BRAC University
> Industry and Enterprise Automation · UN SDG target 9.3

**One line under the title, large:**

> Bangladesh publishes thousands of public tenders a year. The small firms they were meant for
> never see them.

Footer: the four names, and your deployed mockup link.

---

## Page 2 — The problem

**Headline:** A small contractor cannot find, qualify for, or price a public tender.

Four problems, in the order a supplier hits them:

1. **Cannot find them.** Notices are scattered across hundreds of procuring agencies with no
   filter for what a firm actually does. **[VERIFY: tenders published per year on e-GP]**
2. **Cannot tell if they qualify.** Turnover thresholds, similar-work experience, bank solvency,
   equipment schedules and tax clearance sit buried inside the tender document. A firm spends days
   reading before discovering it was never eligible.
3. **Cannot price the bid.** Award history is public but spread across thousands of pages, so firms
   guess — or pay a broker to guess for them.
4. **Paperwork lapses silently.** An expired VAT clearance disqualifies a firm from every tender
   that asks for it, and nobody tells them until a bid is rejected.

**The root cause, in one line:** the information exists and is public. It is simply unusable at the
scale a small firm can handle.

**The consequence:** public contracts concentrate among firms that can afford brokers.

---

## Page 3 — Who it is for

**Headline:** Small suppliers and Class C contractors who already bid, or gave up trying.

| | |
|---|---|
| Primary customer | Firms turning over ৳50 lakh – ৳5 crore bidding on packages under ৳5 crore |
| How many | **[VERIFY: registered suppliers/tenderers on e-GP]** |
| What they do today | Check portals by hand, ask a broker, or rely on word of mouth |
| What they pay today | Broker and agent fees per tender **[VERIFY: typical fee — ask two contractors]** |
| Also pay for | VAT and tax filing help, monthly |

**Evidence to put on this page — do this today:**
Call or message **three** small contractors or suppliers. Ask: how do you find tenders, how do you
decide your price, and have you ever lost a bid over a missing document? Quote them, with the firm
name and date. Three real quotes from Bangladeshi suppliers will outscore any statistic you cite.

**Existing alternatives, and why they fall short:**

- The e-GP portal itself — a search box, not a matching engine; no eligibility check, no pricing help.
- Brokers and tender agents — effective, but priced per tender and out of reach for small firms.
- Newspaper tender notices — partial coverage, no history, no alerts.

---

## Page 4 — The product

**Headline:** One dashboard, four things a supplier needs.

Put **three screenshots** from the mockup here, each with one line:

1. **Tenders for you** — "We read every notice overnight and keep the ones you can bid for."
2. **Tender sheet** — "Every requirement, checked against the papers you have on file."
3. **My papers** — "We tell you before a certificate expires, not after a bid is rejected."

Then the hero screenshot: **the bid-range ruler**, with the caption:

> What comparable packages actually awarded for. 31 past contracts, one mark each, and the range
> your bid should sit in.

**Deployed mockup:** *(your Vercel link)*

---

## Page 5 — How it works, and why we can build it

**Headline:** The data is already public. Nobody has made it usable.

**System architecture** — one simple diagram, left to right:

```
e-GP tender notices ─┐
                     ├─> Scraper ─> Parser ─> PostgreSQL ─> Matching + scoring ─> Web app
BPPA award records ──┘               (Bangla/English)        (fit, eligibility, bid range)
```

**Where the AI sits — three places, none of them a prompt wrapper:**

| | What it does | Why it is real AI |
|---|---|---|
| Requirement extraction | Pulls eligibility criteria out of Bangla and English tender documents into structured fields | Document understanding over inconsistent, unstructured government formats |
| Bid-range prediction | Predicts the winning range as a gap from the official estimate | Regression trained on published award outcomes, segmented by agency, category and value band |
| Fit scoring | Ranks open tenders against a firm's capability and document state | Multi-signal ranking, not a keyword filter |

**The line that wins this page:**

> Because BPPA publishes who won and at what price, our predictions can be backtested against real
> outcomes. On Demo Day we will show the model's predicted range against contracts it never saw.

**Why 10 days is enough:** the scrapers and the dashboard are ordinary web engineering; the data
needs no partnership, no API key and no permission; and the four of us are CSE students who have
shipped web products before.

---

## Page 6 — Business model

**Headline:** Our customers already pay for a worse version of this.

| Plan | Price | For |
|---|---|---|
| Free | ৳0 | Browse tenders and award history |
| Supplier | **৳1,500/month [VERIFY against broker fees]** | Matched alerts, eligibility sheets, bid ranges, paper vault |
| Firm | **৳4,000/month** | Multiple users, multiple company profiles, priority support |

**Unit economics, honestly:**
- Cost to serve is a scraper, a database and a small model — it does not rise much per customer.
- One won tender pays for years of subscription, so the value is obvious to the buyer.
- Customers are already paying brokers per tender; we are cheaper and always on.

**Why it scales:** every new procuring agency we add serves every existing customer, and award
history compounds — the model gets better as more contracts are published.

**Path to first revenue:** sell directly to contractors' associations and supplier groups, who
gather exactly our customers in one room.

---

## Page 7 — SDG, roadmap, team

**UN SDG target 9.3** — increase the access of small-scale enterprises to financial services and
markets, and their integration into value chains.

**How we measure it:**
- Number of small suppliers winning their **first** public contract through the platform.
- Share of matched tenders where the firm was eligible but had never previously bid.
- Documents renewed before expiry because of an alert.

**Roadmap**

| | |
|---|---|
| 11–20 Dec | Scrapers, eligibility extraction, bid-range model, full dashboard |
| 21 Dec | Demo Day: live product, backtested predictions |
| Q1 2027 | Pilot with 20 contractors in Dhaka |
| Later | VAT return preparation, bid document assembly, bank partnerships for bid security |

**Team Byzantines** — four CSE undergraduates, BRAC University.
Md. Hemel Uddin Chowdhury · Naved Abrar Nibir · Md. Rafi Uddin Auntik · Ahnaf Tahmid Tausif

**Links:** GitHub · Deployed mockup · Video pitch

**Closing line:**

> Public money should be winnable by small firms. The information already exists. We are making it
> usable.
