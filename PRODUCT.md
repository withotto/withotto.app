# Product

<!-- impeccable:product-schema 1 -->

This repo is public, and so is this file. It holds facts that rarely change. Prices, product status, supported platforms and approved claims live in `.claude/rules/`: read them there and don't copy them here. Rules under `.claude/rules/shared/` are private and not committed, so a fresh clone may not have them.

| For                                              | Read                                                                              |
| ------------------------------------------------ | --------------------------------------------------------------------------------- |
| Product names, status, scope and approved claims | `shared/products.md`, `shared/capture-products.md`, `shared/bank-rec-products.md` |
| Otto Capture prices, calls to action             | `withotto-app-voice-marketing.md`                                                 |
| Otto Bank Rec prices                             | `src/components/pricing.astro`                                                    |
| Voice and Otto's character                       | `shared/voice-common.md`, then `withotto-app-voice-marketing.md` or `-blog.md`    |
| Terminology for each accounting platform         | `shared/brand-audience.md`                                                        |
| Headings, links, alt text, titles, descriptions  | `shared/accessible-copy.md`, `shared/search-pages.md`                             |
| Comparisons with competitors                     | `shared/comparisons.md`, and "Comparison Pages" in `withotto-app-conventions.md`  |
| Code conventions and site checks                 | `withotto-app-conventions.md`, `withotto-app-project.md`                          |

## Platform

web

## Users

**Primary:** UK accountants and bookkeepers who run or work in a practice. They are deciding whether a tool will cut manual work without causing new problems. They know accounting well, are short of time, and are sceptical of software marketing. Practices can be any size.

**Secondary:** business owners who do their own bookkeeping. `/capture/for-businesses/` is written for them. Other pages mention them only in passing.

A visitor may use Xero, FreeAgent, QuickBooks Online, or a platform With Otto doesn't support, so shared pages can't assume any one of them.

## Product Purpose

With Otto makes focused automation tools for accountants and bookkeepers. This site explains them and lets a practice start a trial.

- **Otto Capture** reads receipts, bills and other documents, extracts their details and line items, and suggests coding. The practice reviews each document, then publishes it to its accounting platform.
- **Otto Bank Rec** matches bank transactions in Xero, learning from each client's own reconciliation history.

**Success** is the right practices starting an Otto Capture trial, already knowing what it does and doesn't do. Otto Bank Rec's page informs, and its trials come second.

## Positioning

- Otto learns from each client's own history, one client at a time. He doesn't pool what he learns across clients.
- Otto suggests and the person decides. The name is With Otto, not instead of you.
- Each tool does one job, and is shaped by the team's own experience of running an accountancy practice.
- The site states limits as plainly as features.

## Operating Context

- Visitors compare With Otto with other capture tools, and Otto Bank Rec with Xero's built-in reconciliation.
- Otto Capture trials start by self-serve signup at `capture.withotto.app/register/`. Otto Bank Rec trials start from the booking form on `/bank-reconciliation/`.
- Live chat is on every page.
- Clients of a practice are not this site's audience. They send documents through pages and apps that belong to Otto Capture.

## Capabilities and Constraints

- Existing Astro site, statically built and hosted on Netlify. Interactive parts enhance HTML that already works without JavaScript.
- `pnpm check` must pass. Never grow `checks-baseline.json` to make it pass.
- Links to pages end in `/`. Removed pages get a redirect in `public/_redirects`, except comparison pages.
- Say "practice" for the customer and "client" for the practice's customer. On shared pages, say "nominal code".
- Never state an accuracy figure for Otto Capture, imply that work happens without review, or claim that it checks VAT or compliance.

## Brand Commitments

**Fixed, including in a redesign:**

- The names With Otto, Otto Capture and Otto Bank Rec
- The With Otto logo (`public/brand-kit/`, `src/assets/logo-dark.svg`, `src/assets/logo-white.svg`)
- Otto's illustration (`src/assets/avatar.svg`). Otto is a friendly, veteran bookkeeper, not a robot, and is always "he"

**Open to change in a redesign:** colours, type, and everything else visual. Refinements keep what is there now. A change to the colours also means updating `/brand-kit/`, which publishes them.

**Voice:** plain, warm and measured, in UK English. No hype, pressure or false urgency.

## Evidence on Hand

- **Testimonials:** three from named practices, with headshots, in `src/components/Testimonials.astro`. All three are about Otto Bank Rec.
- **Product screenshots:** `src/assets/capture/`, including sets for Xero, FreeAgent and QuickBooks Online.
- **Live statistics:** Otto Bank Rec's figures, shown on `/bank-reconciliation/` only. Don't repeat them elsewhere.
- **Calculators:** Otto Capture pricing and quiet clients, both using `src/lib/capture-estimate.ts`.

There are no Otto Capture testimonials, case studies, press quotes or customer counts in this repo. Don't invent them, and don't present the Otto Bank Rec testimonials as being about Otto Capture.

## Product Principles

1. **Help the reader decide, even if the answer is no.** Say who a product doesn't suit.
2. **Show the person in control.** Review comes before publishing, in copy and in images.
3. **Use facts instead of adjectives.** Show the price, the screen or the limit.
4. **Put Otto Capture first.** Otto Bank Rec still stands on its own page as a supported product.
5. **Keep decisions plain.** Otto's character has room in illustrations and headings, but not in pricing, security or comparisons.

## Accessibility & Inclusion

WCAG 2.2 AA. `pnpm check:a11y` tests for it, and serious and critical failures block a merge.
