Afordal · Product vision for the dev team · Updated November 15, 2026

# Afordal AI Home Search Vision

Zillow and Realtor.com already show a monthly payment on every listing. Afordal has to go further and answer the buyer's real question: *how do I actually afford this house?* MortgageTrader, MortgagePlanner and Rent vs Own are how we answer it. This page shows how they plug into search and the AI.

01 · The shift

## From four separate apps to one search that does the math

Today a buyer would have to find each tool, re-enter their income, rent and down payment, and connect the results to a house on their own. In the target state they tell Afordal once, and the AI brings the right tool to them while they're looking at real homes.

All four are already built. Afordal search is working and being refined, and Rent vs Own, MortgagePlanner and MortgageTrader were just moved to new UIs. The apps don't go away. Their calculation engines become services that Afordal and the AI call, and their screens become cards inside the search.

02 · Architecture

## How the pieces connect

Three ways in (voice, chat, the search screen), one AI layer that decides what to do, and a set of tools it can call. Every tool reads from and writes to the same buyer profile. Every interaction is logged so we can learn from it.

Green borders mark the three engines, in build order. Special finance is called out as its own tool, separate from rates and pricing. The guardrail layer sits between the AI and the buyer so compliance doesn't depend on the prompt alone.

### The AI never does the math

Engines calculate and the AI explains. A payment, a break-even year or a rate always comes from a tool, so voice, chat and the screen always show the same number. Mismatched numbers are the most common problem our testing has found so far.

### Build each tool once, use it everywhere

Each engine gets one API. The ElevenLabs voice agent calls it as a server tool, the text chat calls the same endpoint, and the UI renders the same response as a card. No separate voice version.

### Tools return data, not sentences

An engine returns structured numbers plus the assumptions it used. The AI turns that into a sentence, and the UI turns it into a card. Disclosures attach to the data, so they show up in every channel.

03 · Shared buyer profile

## Tell it once, and every tool knows

Most of this already exists. The search URL carries `rp_downpayment`, `rp_veteran`, `rp_rate` and the payment band. The change is to move those into one profile object that the engines and the AI all read and update during a session.

```
// Illustrative shape. Field names are up to the dev team.
buyer_profile {
  target_payment:   { min: 4000, max: 5000 }
  down_payment:     105000
  veteran:          true      // VA eligible
  current_rent:     null      // set when mentioned
  income_range:     null
  credit_band:      null      // self-reported only
  timeline:         null
  buyer_type:       "va_first_time"
  quoted_rate:      { rate: 6.375, apr: 6.565, lo_id }
  verification:     "self_reported"  // → soft · verified · pre_approved
  max_qualified_piti: null      // set by pre-approval
  saved_homes:      [ ... ]
  source:           { field: "voice" | "chat" | "form" }
}
```

**Voice:** "We pay $2,100 a month in rent." The AI writes `current_rent`.

**Rent vs Own** picks it up right away. No form to fill out.

**MortgagePlanner** uses the same rent figure to estimate how fast they can save.

**LO handoff** sends the whole profile, so the loan officer doesn't start from zero.

Rule for the AI: it can ask buyers about their finances, but never about protected characteristics, and it never stores a credit score it guessed.

04 · One conversation, step by step

## What happens when a buyer asks "should I buy this one?"

The number the buyer hears, the number on the card, and the number the LO receives are all the same tool output. The last step is always a route to a licensed person, never an approval.

### Ask about rent early

The AI should ask what the buyer pays in rent near the start. It's already part of the Mutual of Omaha onboarding. Everything Rent vs Own does depends on that one number.

### One home: a card

On a listing, Rent vs Own shows a card comparing the buyer's rent to owning that specific home.

### Whole search: a result set

"I pay $2,100, I like Wicker Park, I have $50,000 down. What can I buy close to that payment?" The engine works back to a total monthly housing cost, factoring in the mortgage interest write-off and principal paydown, and returns the homes that match.

05 · In the workflow

## What the buyer sees

Each engine shows up as a card where the buyer already is, instead of a link out to another app. These are rough sketches to show placement. Anthony and the design team own the real thing: cards that appear based on how the buyer asks, probably several versions of each. The goal is a reusable set of cards, not a six-month UI project. All numbers are illustrative

Listing detailRent vs Own

Example listing

$429,000

4 bd · 3 ba · 2,380 sq ft

Est. monthly payment**$3,180**

#### Renting vs. owning this home

At your $2,900 rent, owning comes out ahead around **year 4**.

Change yearsSee assumptions

Map viewMortgagePlanner + Trader

#### Most homes here run about $310/mo above your target

Ways to close the gap:

2-1 buydown · about −$420/mo in year 1 Down payment assistance · 2 programs Assumable loans · 3 listings 23 homes in range 4 mi west

#### Not ready yet? Your plan

Save $9,000 more, or wait for rates near 6.0%, and 41 more homes in this area fit your payment.

Chat / voiceSame tools

I'm a veteran. What would my payment be on the Elm St house with nothing down?

→ MortgageTrader.compare_products(listing, va = true)

With a VA loan and 0% down, the estimate is about $3,420/mo, which includes the VA funding fee financed into the loan. With 5% down it drops to about $3,190. These are estimates, not a rate lock.

How does that compare to renting?

→ RentVsOwn.compare(listing, rent = profile.current_rent)

I put the comparison on the listing. Owning pulls ahead around year 4. Want me to send this to Cheryl to check your actual numbers?

06 · Different buyers, same toolset

## Which tool leads for which buyer

We don't need a separate bot for each buyer type. The AI works out the type from the profile and the first few turns, then leads with the tool that matters most to that person. The buyer type is about financing situation only. It never touches protected characteristics.

| Buyer type | What they're really asking | Rent vs Own | Planner | Trader |
| --- | --- | --- | --- | --- |
| **First-time renter** | "Is buying even worth it for me?" |  |  |  |
| **Not ready yet** | Not buying for a year or two. "What do I need to change, and how long will it take?" |  |  |  |
| **VA buyer** | "What does 0% down actually cost me?" |  |  |  |
| **FHA condo buyer** | "Which condos can I actually buy with 3.5% down?" Most condos don't qualify for FHA, and buyers find out late. We have some of the best data in the country on FHA eligibility, for approved projects and for individual units, so search shows only the ones that work and MortgageTrader prices them. |  |  |  |
| **Move-up buyer** | "Can I carry this payment with what I'll net from my sale?" |  |  |  |
| **Payment-stretched** | "I love this house but it's $300 over." |  |  |  |
| **Homeowner** | "What could my payment drop to if I refinance? Should I refinance, take cash out, or buy?" |  |  |  |
| **Investment property** | "Will the rent cover the payment, and what does an investor loan cost me?" Higher down payment and rates than a primary home, and some loans qualify on the property's rent instead of income. |  |  |  |
| **Second home** | "Can I carry this on top of the payment I already have?" Both payments count against them, and pricing differs from a primary home. |  |  |  |
| **Dream home** | "This is the house I really want. What would it take to get there?" They may be far from it today. The system shows the path: how much to save, what income or rate gets them there, and which programs could help, so they have a real shot. |  |  |  |
| **Daydreamer** | "I wonder if I could afford a place on the ocean, near a great town, by a harbor or a golf course?" Half playing, but still valuable traffic. Lifestyle search finds the places (Google Places, Reddit, Yelp), the AI gives a quick honest answer on what it would take, and they go into nurture. |  |  |  |

leads the conversation supports it

### Homeowners: refinance and cash-out

Afordal stays a home search, but refinances and cash-out refinances belong in it as a subsection. Refinance volume is a big market of its own, and it grows fast when rates drop. A homeowner who isn't ready to buy should always be watching whether a refinance makes sense.

**Start anywhere:** buyers arrive from ads or social, and the AI opens with "ask me anything." Nobody has to start with a home search.

**"If I refinance, what could my payment drop to?"** MortgageTrader prices it, and MortgagePlanner shows where they are now versus where they could be.

**Refinance or move?** The same tools compare refinancing against buying a new home at a similar payment, and can run the search from there.

**MortgagePlanner lives in nurture.** It already has the homeowner's mortgage data, so it can keep comparing rates and products from one lender or many without asking them to re-enter anything.

**Best program for me:** Planner can also compare the buyer's situation against special finance options like seller-assisted financing.

07 · Special finance

## Every program that closes the gap, onboarded and searchable

Special finance is the heart of "how do I afford this house." A buyer who is $300 a month short may not be short at all once an assumable loan, down payment assistance or a seller buydown is in play. The list of programs has to keep growing, and that includes programs individual lenders create themselves. So the goal is a system where adding a program is a data task, not a dev project.

Live today

**Assumables**Property: existing loan can be assumed

**FHA eligible**Property: price within the county FHA limit

**FHA condo eligible**Property: FHA-approved condo project, plus individual units approved through single-unit approval, via our FHA Pros partnership

**VA**Buyer: veteran · Property: within limits

**USDA zero down**Property: eligible area, from public records and FFIEC data · Buyer: income limits

**CRA**Property: qualifying census tract · Buyer: income

Expanding

**Down payment assistance**Live in a couple of states. Goal: national coverage across state, county and city programs.

Next

**Seller concessions**Seller pays part of closing costs. Pulled from listing data and remarks, or modeled as "what if the seller offered 3%"

**Seller buydowns**Seller pays to lower the rate (2-1, 1-0, permanent). Shown as a lower payment, with the real math

Ongoing

**Lender-specific programs**Programs a lender builds itself, such as Wells Fargo's Dream. Plan. Home. Each lender's programs show on that lender's white-label site.

Adding a program means adding a record, not writing code. The AI does the first draft from the program's guideline document, and a person confirms it before it goes live. Every record has a re-check date, because DPA funds run out and lender programs change.

```
// One program record. Illustrative only.
program {
  name:           "Example County DPA"
  category:       "down_payment_assistance"
  sponsor:        "State housing finance agency"
  geography:      { state: "XX", counties: [...] }
  property_rules: { max_price, property_types }
  buyer_rules:    { first_time, max_income, min_credit }
  benefit:        { up_to: "5% of price",
                    form: "forgivable 2nd lien" }
  stacks_with:    ["FHA", "VA", "USDA"]
  lenders:        "all" | [lender_ids]
  source_doc:     "guideline.pdf"
  verified:       { by, on, recheck_by }
  disclosure:     "Subject to program approval..."
}
```

**"This home can qualify":** property rules only, so the badge shows for every buyer with no information needed.

**"You may qualify":** once the profile has enough (veteran, first-time, income range), the AI narrows to the programs that fit this buyer.

**Stacking:** programs combine. FHA plus state DPA plus a seller buydown is the kind of answer only we can give, and the engine works out the combined payment.

**Lender scoping:** each white-label site shows national and public programs plus that lender's own. One lender's programs never appear on another lender's site.

Wording rule: always "may qualify," never "qualifies." The LO confirms. Programs tied to a census tract (like CRA) are shown based on the program's published eligibility, and the AI never describes who lives in an area.

### Candidates to keep the list growing

Fannie Mae HomeReadyFreddie Mac Home PossibleState HFA first mortgagesMortgage Credit CertificatesFHA 203(k) / renovation loansHUD Good Neighbor Next DoorBuilder incentives on new constructionEmployer-assisted housingTeacher / first responder programsFirst-generation buyer programsPhysician / professional loans

For national DPA and the long tail (teacher, first responder and employer-assisted programs), the lead option is a data license with Rob Crane, who already maintains this information. That beats gathering it source by source.

### Loan-level pricing in MortgageTrader

MortgageTrader gets much stronger with exact loan-level pricing from lenders that opt in. Pricing engines like Polly, LenderPrice and Optimal Blue already hold that data for thousands of lenders. A partnership there is harder to put together, but it would put every participating lender's products inside the search.

08 · Pre-approval

## From search by payment to search by approval

Today the buyer tells us a payment range and we trust it. Pre-approval replaces that guess with a verified number: the maximum PITI a lender would actually approve. Search then filters on that number, and every lead we send is verified. A standardized, verified pre-approval is worth much more to a lender than a self-reported lead.

Buyers can stop at any step and still use search. Each step they take makes the results more accurate and the lead more valuable. The AI explains what each step unlocks so it feels worth doing.

The pre-approval decision itself belongs to a licensed lender. Afordal runs the buyer experience, collects and verifies the data, does the PITI math, and delivers one standard package. That standard package is what lets us price leads higher.

### Why "max qualified PITI" beats a max price

Two homes at the same price can have very different monthly costs once taxes, insurance and HOA are added. An approval stated as a price gets this wrong. An approval stated as PITI lets every listing be checked against the buyer's real limit.

| Example listing | Price | Taxes / mo | HOA / mo | Est. PITI | Fits $3,100 approval? |
| --- | --- | --- | --- | --- | --- |
| **Home A** | $400,000 | $450 | $0 | **$2,971** | Fits |
| **Home B** | $400,000 | $620 | $250 | **$3,391** | Over by $291 |
| **Home C** | $430,000 | $380 | $0 | **$3,079** | Fits |

Illustrative. 5% down, 6.375% 30-year fixed, $150/mo insurance, mortgage insurance left out for simplicity. Home C costs more than Home B but fits the approval. Home B doesn't.

### Build or buy, piece by piece

| Piece | Options | Lean |
| --- | --- | --- |
| **Bank & asset data** | Plaid and similar account-connection providers | Buy |
| **Income & employment** | Payroll-connection and employment-verification providers (e.g., Truv, Argyle, The Work Number) | Buy |
| **Credit** | Soft pull through a credit bureau reseller. A hard pull only happens with the lender, later. | Buy |
| **Qualifying calc & max PITI** | Our own engine using program guidelines, plus the partner lender's automated underwriting (Fannie Mae DU / Freddie Mac LPA) for the official decision | Build + lender |
| **Buyer flow, AI guidance, standard package** | This is our product. The package should follow the industry MISMO data standard so any lender's system can take it in. | Build |

### The AI's role

Explains what each step unlocks, answers "why do you need this," and walks the buyer through. It never collects SSNs or account details by voice or chat, always hands off to the secure form, and never says "approved" unless a lender has issued the decision.

### Settle with counsel before building

Charging lenders more for leads needs a RESPA review so fees are structured as payment for services, not referrals. Also: the TRID "application" trigger, FCRA consent for credit pulls, ECOA adverse-action notices, data security for bank data, and whether any state licensing applies.

### Start with one lender

Pilot with a single partner lender, such as the Mutual of Omaha white label. Their underwriting rules issue the decision while we prove the flow and the standard package. Then open it to every lender.

### Where we stand

- This is the piece we haven't built yet. The plan is to start building it ourselves to learn the pieces, then decide whether to keep building, license or partner.
- Goal: a strong pre-qualification or pre-approval in about 60 seconds that any lender selling loans to the secondary market or keeping them in portfolio would accept.
- Bank data alone does a lot: deposits coming in show income, and car payments, cards and other debts going out show obligations. Payroll data and IRS data (with the buyer's permission) fill in the rest.
- Conversations to set up: Plaid, Encompass, and Kirk Donaldson from Halogen, for their view on the fastest path.
- Market signal: Rocket now offers a roughly five-minute pre-approval on refinances. Pre-approval is heading toward minutes, and a pre-approved max PITI inside search would put us ahead.

09 · Getting smarter over time

## "Training the model" means building a feedback loop

We don't need to train our own large model, and fine-tuning is the last step, not the first. What improves Afordal is a loop: real conversations get logged, every conversation is scored automatically, the misses become test cases, and no change ships unless it passes the full test set.

The weekly AI test run and the test battery already in place are the start of this loop. Adding ElevenLabs transcript exports and outcome logging closes it.

### Where the labels come from, at full volume

Asking loan officers to review transcripts won't scale. Instead, every conversation gets scored automatically, and only a small, flagged slice ever reaches a person. That person is one internal reviewer, not the LO network.

Most conversations pass and need nothing. People only spend time where the automated layer is unsure or something looks wrong.

### Automatic checks

Every number the AI says gets recomputed by the engine and compared. A compliance classifier scans every reply for fair-housing and approval language. No person involved.

### AI judge

A second model grades each conversation against the same rubric as the test battery: accurate, compliant, answered the question, handed off at the right moment. We spot-check its grades against a human's every month so we know it can be trusted.

### Buyer signals

What buyers do says more than any reviewer: thumbs up or down, asking the same thing twice, leaving mid-conversation, saving a home, asking for the LO. It's free and covers every session.

### Simulated buyers

An AI plays hundreds of buyer types (VA, first-time renter, payment-stretched, someone trying to get it to steer) against each release before it ships. The test set grows without waiting on real traffic.

### Synthetic question bank

About 600 home buyer questions have already been written with Claude. They seed the simulated buyers and the test set, and keep growing as new question types show up.

### Make existing traffic count

HomeASAP's IDX search gets a couple hundred thousand users a month, but most are quick click-throughs from listings posted on Facebook. Wei is working out how to turn more of those visits into conversations we can learn from.

LOs still contribute, with no extra work. The one signal we want from them is something they already record: whether the lead became an application. That comes from the CRM or loan system, not from reading transcripts.

### Which model for which job

Our platform works with any model, so we don't have to pick one for everything. Each job has different needs, and the test battery tells us which model does each one best. Candidates today include OpenAI's GPT-6 Astra, Claude and Gemini.

| Job | What matters most | Lean |
| --- | --- | --- |
| **Live voice and chat** | Speed, low cost per conversation, reliable tool calls. This runs for every buyer. | A fast, lower-cost model that scores well on the battery |
| **AI judge** | Accuracy and agreement with human grades. Runs offline, so cost per call matters less. | Strongest available model, from a different vendor than the live model |
| **Simulated buyers** | Variety and realism across buyer types, built from the 600-question bank | Mix vendors so we aren't testing a model against itself |
| **Dev work** | Writing the engine APIs, cards and tests | Top coding models (Astra in Codex, Claude Code). The team's choice. |
| **Browser testing of the live site** | Operating the site like a real buyer to run the test battery | Models strong at computer use (Astra, Claude) |
| **Special finance onboarding** | Reading long guideline documents accurately | Strong model, always followed by staff review |

### Pick by score, not by brand

Run each candidate against the test battery. When a new model wins a job, switch that job. Re-test when new models ship.

### Don't let a model grade itself

The AI judge should come from a different vendor than the live model, so it doesn't share the same blind spots.

### Keep top-tier models offline

Frontier models like Astra ($10 / $50 per million input / output tokens) suit development, testing and grading. Running one on every buyer conversation gets expensive fast.

1

### Instructions + knowledge base

Loan program rules, down payment assistance programs by market, approved compliance wording. The AI looks these up instead of guessing. Quick to update.

Now

2

### Test set as the release gate

Every prompt, tool or model change runs against the full battery. A fair-housing or approval-language failure blocks the release.

Now

3

### Outcome logging + auto-scoring

Record what happened after each conversation (saved search, gap closed, LO handoff, application) and score every conversation automatically. Over time this shows which answers actually move buyers forward.

Phase 2

4

### Fine-tune small models for narrow jobs

Turning spoken requests into search filters, detecting buyer type, flagging compliance risk. Small models trained on our own labeled data are fast and cheap for these.

Phase 2

10 · Sequencing

## Proposed phases

All three engines come in during Phase 1, on shared plumbing (profile, tool API, voice + chat wiring, cards). Phase 2 builds the gap-closing layer on top of them.

### Phase 1 · Foundation

- Afordal search: done, being refined
- Lifestyle search: Google Places, Reddit and Yelp data for searches like "near a harbor," "surf town" or "on a golf course"
- Shared buyer profile object
- Engines as API tools, in build order: MortgageTrader, Rent vs Own, MortgagePlanner
- Reusable UI cards for each tool (Anthony)
- Wired to ElevenLabs and text chat
- Rent vs Own card on listing detail
- Guardrail check on every AI reply
- LO handoff with profile summary
- National DPA coverage (a licensed DPA data feed is the fastest route)
- Test battery cases for each tool

Done when all three engines answer in voice, chat and UI with matching numbers.

### Phase 2 · Closing the gap

- Affordability-gap card on the map
- Special finance catalog + onboarding workflow
- Seller concessions and seller buydowns
- Lender-specific programs per white-label site
- Pre-approval pilot with one lender: verified data, max qualified PITI, search by approval
- Proactive rate-move alerts
- Good-deal finder: background AVM vs. list price job, shown as a search filter and alerts, never as a value on the listing
- Refinance and cash-out flows, with MortgagePlanner in nurture
- Loan-level pricing in MortgageTrader from opt-in lenders
- Outcome logging and auto-scoring (checks, AI judge, buyer signals)
- Simulated-buyer testing before every release
- Fine-tuned small models for narrow tasks, once the scored data is coming in

Done when a buyer who is over budget sees the programs and options that close the gap.

### Phase 3 · Compounding

- Afordal search and payment tools usable inside ChatGPT, Claude and other AI assistants, with buyers sent back to Afordal and the LO

Done when a buyer can search Afordal from inside ChatGPT or Claude and land on the right listing and LO.

11 · Staying ahead

## Bets the big portals can't easily copy

Each of these depends on live mortgage product data and LO relationships, which is where we're stronger than Zillow or Realtor.com.

### Good-deal finder

A background job runs our AVM against every active listing and flags homes priced well below estimated value. The buyer sees "homes that may be priced well" in search or an alert. The AVM value itself never shows on a listing, because AVMs aren't always accurate. It's a signal for finding homes worth a look, not a number to put in front of a buyer.

### Rate-move alerts

"Rates moved. Six more homes in your area now fit your payment." Built on live rate data, tied to the buyer's saved search.

### The deepest special finance catalog

Every program that changes the math, from assumables to national DPA to lender-specific programs, matched to each listing and buyer (section 07). The portals don't have the mortgage data to do this.

### Context-rich LO handoff

The LO gets the profile, the homes viewed and the programs discussed. This is what white-label partners like Mutual of Omaha are paying for.

### Search by approval

A verified max PITI checked against every listing's own taxes, insurance and HOA (section 08). It produces the most accurate search for the buyer and a standardized, verified lead for the lender.

### Afordal inside AI assistants

Buyers are starting home searches in ChatGPT and Claude. Exposing our search and engines through an MCP server puts Afordal there. Loom gives us a head start.

### Lenders compete for qualified buyers

With the buyer's consent, a lender that sees a verified profile and the homes being considered can sharpen its pricing or suggest an option the buyer hadn't thought of.

### Compliance as code

A separate check on every reply for fair-housing language and approval implications, so we don't depend on the prompt to catch it. Gets tested every week.

12 · For the dev team

## Questions to answer before we scope

1. For each of Rent vs Own, MortgagePlanner and MortgageTrader: is the calculation logic separate from the UI today, or would it need to be pulled out?
2. Do any of the three already have an API? What inputs does each one need, and which of those can come from the profile we already have?
3. How fast does each engine respond? Voice needs a tool result in well under a second or two to feel natural.
4. Where should the buyer profile live, and how do we tie an anonymous session to a buyer once they identify themselves?
5. What's the cleanest way to add server tools to the current ElevenLabs agent, and can the text chat share the same tool definitions?
6. What do we log today from AI sessions, and what would it take to add outcome events (saved search, handoff, application)?
7. Where do the current special finance programs (Assumables, FHA, FHA condo, VA, USDA, CRA) live today, and can they move into one catalog with a shared record format?
8. How do we detect seller concessions and buydowns: an MLS field, AI reading the listing remarks, or agent input?
9. For pre-approval: which verification vendors do we evaluate first, which lender pilots it, and what does their system need to accept our package?
10. For Anthony: what's the smallest set of reusable cards that covers all three engines across voice, chat and search?
11. For Wei: how do we get more of HomeASAP's existing IDX traffic to stay and talk to the AI?
12. Which disclosures does each engine's output need, and who signs off on the wording?

Tool names, function signatures and all numbers on this page are illustrative. They show the idea, not a spec. · Afordal / RatePlug · November 2026