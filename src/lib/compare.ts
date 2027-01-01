// The shared comparison model for the Otto Capture comparison pages
// (`/capture/vs-<competitor>/`): the rows every comparison table shows, with
// Capture's side of each, the pricing scenarios both tools are priced at, and
// the helpers that join a competitor's data file to them.
//
// A competitor's facts live in `src/content/competitors/<slug>.yaml`, checked
// by `competitorSchema` below (loaded by `src/content.config.ts`), which
// accepts only the row, scenario and price keys defined here. Capture's
// scenario totals come from `clientCost()` in `@lib/capture-estimate`, passed
// in by the scenarios component, never computed from figures here.
//
// Its only runtime import is `astro/zod`, a package Node resolves: `pnpm
// test:site` runs this file directly under Node, which can't resolve `@lib`.

import { z } from "astro/zod";

export interface ComparisonRow {
  // Stable key, used as the claim's key in a competitor's data file.
  key: string;
  label: string;
  // Capture's side, written from the shared Capture product rule. Limits are
  // stated here as well as strengths.
  capture: string;
}

// A starting set for the first brief to confirm. Every competitor's table
// shows every row; a row its data file has no claim for reads "Not stated".
export const comparisonRows = [
  {
    key: "platforms",
    label: "Accounting platforms",
    capture: "Xero, FreeAgent, and QuickBooks Online",
  },
  {
    key: "published-documents",
    label: "Documents it publishes",
    capture:
      "Bills, purchase credit notes, sales invoices, and sales credit notes, on all three platforms. The original file is attached wherever the platform allows it.",
  },
  {
    key: "pricing",
    label: "How pricing works",
    capture:
      "Per client, per month. Each client is charged at whichever of three tiers is cheapest for what it published that month.",
  },
  {
    key: "inactive-clients",
    label: "A client with nothing published in a month",
    capture: "No charge",
  },
  {
    key: "line-items",
    label: "Line item extraction",
    capture:
      "Otto extracts line items from every document, at no extra cost. On long receipts and wholesale invoices, he groups items that share a nominal code and tax rate.",
  },
  {
    key: "duplicates",
    label: "Duplicate documents",
    capture:
      "Otto flags a file that's been sent twice, and any document with the same contact, type, and number as another. Before you publish a bill or purchase credit note, he checks the accounting platform for a copy. You aren't charged for duplicates you discard.",
  },
  {
    key: "coding",
    label: "Nominal code suggestions",
    capture:
      "Suggested from how you've coded the client's documents from the same supplier. You review each one before it is published, unless auto-publish is on for the supplier.",
  },
  {
    key: "auto-publish",
    label: "Publishing without a review",
    capture:
      "An admin chooses the suppliers for each client. A supplier is eligible once you've published three of its bills in a row yourself, without changes and with the same nominal codes and currency. That shows Otto what's normal for the supplier, so he can hold anything unusual for you to review. It also covers purchase credit notes, which need three in a row of their own.",
  },
  {
    key: "client-submission",
    label: "How clients send documents",
    capture:
      "By email, through a web submission page, by WhatsApp, or from an iPhone app. Clients need no account.",
  },
  {
    key: "missing-receipts",
    label: "Missing receipts",
    capture:
      "Included for every client. Clients answer from a link, with no app or account.",
  },
  {
    key: "free-trial",
    label: "Free trial",
    capture:
      "30 days. You add a card when you register, and nothing is charged during the trial.",
  },
] as const satisfies readonly ComparisonRow[];

export type RowKey = (typeof comparisonRows)[number]["key"];
export const rowKeys = comparisonRows.map((row) => row.key) as [
  RowKey,
  ...RowKey[],
];

// A group of clients that each publish the same number of documents a month.
export interface ClientGroup {
  clients: number;
  documents: number;
}

export interface PricingScenario {
  // Stable key, used as the scenario's key in a competitor's data file.
  key: string;
  label: string;
  groups: readonly ClientGroup[];
}

// Practices priced at stated, exact volumes, the same on every comparison
// page and chosen without reference to anyone's prices. One client in ten
// publishes nothing, a deliberately cautious share so the scenarios never
// overstate what "no documents, no charge" saves. Provisional while more
// practices are asked how their clients' volumes vary.
export const pricingScenarios = [
  {
    key: "clients-10",
    label: "10 clients",
    groups: [
      { clients: 1, documents: 0 },
      { clients: 5, documents: 10 },
      { clients: 3, documents: 30 },
      { clients: 1, documents: 70 },
    ],
  },
  {
    key: "clients-25",
    label: "25 clients",
    groups: [
      { clients: 2, documents: 0 },
      { clients: 13, documents: 10 },
      { clients: 7, documents: 30 },
      { clients: 3, documents: 70 },
    ],
  },
  {
    key: "clients-50",
    label: "50 clients",
    groups: [
      { clients: 5, documents: 0 },
      { clients: 24, documents: 10 },
      { clients: 14, documents: 30 },
      { clients: 5, documents: 70 },
      { clients: 2, documents: 150 },
    ],
  },
] as const satisfies readonly PricingScenario[];

export type ScenarioKey = (typeof pricingScenarios)[number]["key"];
export const scenarioKeys = pricingScenarios.map(
  (scenario) => scenario.key,
) as [ScenarioKey, ...ScenarioKey[]];

// "2 with nothing published, 4 publishing 10 documents a month, …".
export function mixLabel(groups: readonly ClientGroup[]): string {
  return groups
    .map((group) =>
      group.documents === 0
        ? `${group.clients} with nothing published`
        : `${group.clients} publishing ${group.documents} documents a month`,
    )
    .join(", ");
}

// "1x0, 5x10, 3x30, 1x70": the volumes a competitor price was read for, as
// its data file records them, so a change to a scenario can't leave a price
// read for the old volumes on the page.
export function volumesLabel(groups: readonly ClientGroup[]): string {
  return groups
    .map((group) => `${group.clients}x${group.documents}`)
    .join(", ");
}

// Capture's monthly total for a scenario, in pounds, from a client's cost at
// each volume (`clientCost()`), summed in whole pence.
export function captureTotal(
  scenario: { groups: readonly ClientGroup[] },
  costOf: (documents: number) => number,
): number {
  const pence = scenario.groups.reduce(
    (sum, group) =>
      sum + group.clients * Math.round(costOf(group.documents) * 100),
    0,
  );
  return pence / 100;
}

// The prices a competitor's data file can give for one scenario: the cheapest
// with no commitment, and the cheapest that needs one (an annual plan, or
// credits bought in advance), each without and with line items. A competitor
// with a time-limited offer on the committed price also gives the offer's
// price, as `introductory`.
export const priceOptionKeys = [
  "monthly",
  "monthly-with-line-items",
  "introductory",
  "introductory-with-line-items",
  "committed",
  "committed-with-line-items",
] as const;

export type PriceOptionKey = (typeof priceOptionKeys)[number];

// A competitor's add-on that pays for line item extraction in credits, from a
// date it has published: each client's licence covers a number of credits a
// month, and each document uses some.
export interface LineItemAddOn {
  creditsPerDocument: number;
  // Licence sizes, smallest first, in credits and pounds a month.
  licences: readonly { credits: number; price: number }[];
  // What each further block of credits costs above the largest licence.
  extra: { credits: number; price: number };
  // Documents the plan includes for each client seat, shared by every client,
  // that need no licence.
  includedPerSeat: number;
}

// The cheapest licence for one client's documents, in pounds a month.
export function licenceCost(documents: number, addOn: LineItemAddOn): number {
  const credits = documents * addOn.creditsPerDocument;
  if (credits === 0) return 0;
  const licence = addOn.licences.find((size) => size.credits >= credits);
  if (licence) return licence.price;
  const largest = addOn.licences[addOn.licences.length - 1];
  const blocks = Math.ceil((credits - largest.credits) / addOn.extra.credits);
  return largest.price + blocks * addOn.extra.price;
}

// The least a scenario's clients cost with the add-on, in pounds a month: a
// licence for each client with documents, except those whose documents the
// shared allowance covers in full. `saved[n]` is the most that n included
// documents can save, built up a client at a time.
export function lineItemAddOnTotal(
  scenario: { groups: readonly ClientGroup[] },
  addOn: LineItemAddOn,
): number {
  const clients = scenario.groups.flatMap((group) =>
    Array.from({ length: group.clients }, () => group.documents),
  );
  const allowance = clients.length * addOn.includedPerSeat;
  const saved = new Array<number>(allowance + 1).fill(0);
  let total = 0;
  for (const documents of clients) {
    const cost = licenceCost(documents, addOn);
    total += cost;
    for (let left = allowance; left >= documents; left--) {
      saved[left] = Math.max(saved[left], saved[left - documents] + cost);
    }
  }
  return total - saved[allowance];
}

// Whether an offer can still be taken up on a day: through its last day, both
// as YYYY-MM-DD. A page built after that leaves the offer out.
export function offerIsOpen(offer: { ends: string }, today: string): boolean {
  return today <= offer.ends;
}

// What a scenario costs over a first year that starts on an offer: the
// offer's price for its months, then the standard committed price for the
// rest. In pounds, summed in whole pence.
export function firstYearTotal(
  introductory: number,
  committed: number,
  months: number,
): number {
  const pence =
    Math.round(introductory * 100) * months +
    Math.round(committed * 100) * (12 - months);
  return pence / 100;
}

// How often a document's lines need different nominal codes or tax rates,
// measured across documents published through Capture. Shown beside the
// line-items toggle, with `measured` going through CheckedOn so the claim-age
// rule asks for it to be measured again on the same cycle as competitor claims.
export const mixedLinesUsage = {
  share: "About 1 in 12",
  period: "between June and December 2026",
  measured: "2026-12-14",
};

// How often a client of our own practice had nothing to publish in a calendar
// month, counted from each client's first published month, leaving out clients
// that stopped using Capture. Query 5 in content/queries/capture-usage.sql
// measures it. Shown on
// /capture/quiet-clients/, with `measured` going through CheckedOn like the
// figures above.
export const quietMonthsUsage = {
  share: "about one month in seven",
  period: "between June and November 2026",
  measured: "2026-12-14",
};

// How many documents Otto Capture receives for every 100 it publishes,
// measured across documents it received, leaving out any still in review.
// For a competitor that charges per document received, its scenario prices
// are for this many documents per 100 published, on the basis its data file's
// `receivedBasis` names: everything that arrives, everything but identical
// copies, or everything but copies of documents already sent. `measured` goes
// through CheckedOn, so the claim-age rule asks for it to be measured again.
export const receivedUsage = {
  period: "from June to November 2026",
  measured: "2026-12-14",
  perHundredPublished: {
    all: 123,
    "without-copies": 117,
    "without-near-duplicates": 112,
  },
} as const;

export type ReceivedBasis = keyof typeof receivedUsage.perHundredPublished;
export const receivedBases = Object.keys(receivedUsage.perHundredPublished) as [
  ReceivedBasis,
  ...ReceivedBasis[],
];

// The note under the scenarios for a competitor that charges per document
// received: everything but the measured date, which the component renders.
export function receivedNote(name: string, basis: ReceivedBasis): string {
  const count = receivedUsage.perHundredPublished[basis];
  const arrived = {
    all: `about ${count} arrived for every 100 published. The extra documents were mostly copies of ones already sent, including the same file twice, or files with nothing to publish.`,
    "without-copies": `about ${count} arrived for every 100 published, once identical copies were set aside. The extra documents were mostly copies of ones already sent, or files with nothing to publish.`,
    "without-near-duplicates": `about ${count} arrived for every 100 published, once copies of documents already sent were set aside. The extra documents were mostly files with nothing to publish.`,
  }[basis];
  return `${name} charges for every document it receives, Otto Capture only for those it publishes. Across documents Otto Capture received ${receivedUsage.period}, ${arrived} So ${name}'s prices here are for ${count} documents for every 100 Otto Capture publishes.`;
}

// The value a competitor's data file gives a claim or a scenario price that
// the competitor doesn't publish. Its source is the page that says so.
export const NOT_PUBLISHED = "not published";

// The day a source was read, as quoted YYYY-MM-DD text. YAML reads a bare
// 2026-11-14 as a date, and turns an impossible one such as 2026-11-31 into
// the next month's before the schema sees it, so a bare date is refused.
const checkedDate = z.iso.date({
  error: (issue) =>
    issue.input instanceof Date
      ? 'write the date in quotes, as in "2026-11-14": unquoted, YAML turns an impossible date such as 2026-11-31 into the next month\'s'
      : undefined,
});

// What every competitor fact carries, so a reader can check it and the drift
// run can find it again: where it was read (an https page, since the URL
// becomes a link on the page), what the link says, when, and the words on
// that page that back it. See src/content/competitors/README.md.
const sourced = {
  sourceUrl: z.url({ protocol: /^https$/ }),
  sourceName: z.string().trim().min(1),
  checked: checkedDate,
  quote: z.string().trim().min(1),
};

const claimSchema = z.strictObject({
  value: z.string().trim().min(1),
  ...sourced,
});

// A price the competitor's own pricing gives for one of the scenarios above,
// in pounds a month excluding VAT, in whole pence so the page shows exactly
// the amount in the file. A price needs its plan, its billing basis
// (with any commitment), the inputs entered, and the scenario volumes it was
// read for (`volumesLabel`), so the page can state its basis, the evidence
// tool can enter them again, and a change to the scenario fails the build.
// For a competitor with a receivedBasis it also records the received ratio it
// was read for.
const scenarioPriceSchema = z
  .strictObject({
    value: z.union([
      z
        .number()
        .nonnegative()
        .multipleOf(0.01, { error: "a price is in whole pence" }),
      z.literal(NOT_PUBLISHED),
    ]),
    plan: z.string().trim().min(1).optional(),
    billing: z.string().trim().min(1).optional(),
    inputs: z.record(z.string(), z.union([z.string(), z.number()])).optional(),
    volumes: z.string().trim().min(1).optional(),
    receivedPerHundred: z.number().int().positive().optional(),
    // Only for an introductory price: how many months it lasts, and the last
    // day a new customer can sign up for it.
    offer: z
      .strictObject({
        months: z.number().int().min(1).max(11),
        ends: checkedDate,
      })
      .optional(),
    ...sourced,
  })
  .superRefine((price, ctx) => {
    if (price.value === NOT_PUBLISHED) return;
    for (const field of ["plan", "billing", "inputs", "volumes"] as const) {
      const value = price[field];
      const empty =
        value === undefined ||
        (typeof value === "object" && Object.keys(value).length === 0);
      if (empty) {
        ctx.addIssue({
          code: "custom",
          path: [field],
          message: `${field} is required when value is a price`,
        });
      }
    }
  });

// One competitor's data file, rendered by /capture/vs-<file name>/.
export const competitorSchema = z
  .strictObject({
    name: z.string().trim().min(1),
    // Listed by the links to comparisons once true.
    published: z.boolean(),
    // Set only for a competitor that charges per document received: which
    // duplicates its published terms say it doesn't charge for. Its prices
    // are then for the documents receivedUsage gives on that basis.
    receivedBasis: z.enum(receivedBases).optional(),
    // One claim per comparison row, keyed by the row.
    claims: z.partialRecord(z.enum(rowKeys), claimSchema),
    // Facts a page states in prose that are not table rows, under keys of the
    // data file's own choosing.
    facts: z
      .record(z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/), claimSchema)
      .default({}),
    // An add-on that pays for line item extraction in credits (LineItemAddOn),
    // the day its prices start, and the facts above that its figures rest on.
    lineItemAddOn: z
      .strictObject({
        name: z.string().trim().min(1),
        starts: checkedDate,
        creditsPerDocument: z.number().int().positive(),
        licences: z
          .array(
            z.strictObject({
              credits: z.number().int().positive(),
              price: z.number().positive().multipleOf(0.01),
            }),
          )
          .min(1),
        extra: z.strictObject({
          credits: z.number().int().positive(),
          price: z.number().positive().multipleOf(0.01),
        }),
        includedPerSeat: z.number().int().nonnegative(),
        facts: z.array(z.string()).min(1),
      })
      .optional(),
    // Up to six prices per scenario: with no commitment, with one, and on a
    // time-limited offer, each without and with line items.
    scenarios: z.partialRecord(
      z.enum(scenarioKeys),
      z.partialRecord(z.enum(priceOptionKeys), scenarioPriceSchema),
    ),
  })
  .superRefine((competitor, ctx) => {
    // A page's Claim finds a key in either map, so it may be in only one.
    for (const key of Object.keys(competitor.facts)) {
      if (key in competitor.claims) {
        ctx.addIssue({
          code: "custom",
          path: ["facts", key],
          message: `"${key}" is already a claim; give the fact another key`,
        });
      }
    }

    // The add-on's figures carry no source of their own, so the facts they
    // rest on must be in the file, and the sizes must run smallest first.
    const addOn = competitor.lineItemAddOn;
    if (addOn) {
      for (const key of addOn.facts) {
        if (!(key in competitor.facts)) {
          ctx.addIssue({
            code: "custom",
            path: ["lineItemAddOn", "facts"],
            message: `"${key}" is not one of this file's facts`,
          });
        }
      }
      const sizes = addOn.licences.map((licence) => licence.credits);
      if (sizes.some((size, index) => index > 0 && size <= sizes[index - 1])) {
        ctx.addIssue({
          code: "custom",
          path: ["lineItemAddOn", "licences"],
          message: "list the licence sizes smallest first",
        });
      }
    }

    // The received note says the competitor charges per document received
    // and how it treats duplicates: both must rest on its own published terms,
    // so a claim the competitor doesn't publish can't support it.
    if (competitor.receivedBasis) {
      for (const key of ["pricing", "duplicates"] as const) {
        if (claimStatus(competitor.claims[key]) !== "stated") {
          ctx.addIssue({
            code: "custom",
            path: ["receivedBasis"],
            message: `receivedBasis needs a stated ${key} claim, since the page's note about documents received rests on it`,
          });
        }
      }
    }

    // A price must have been read for the scenario as it stands now.
    const expectedReceived = competitor.receivedBasis
      ? receivedUsage.perHundredPublished[competitor.receivedBasis]
      : undefined;
    for (const scenario of pricingScenarios) {
      const prices = competitor.scenarios[scenario.key] ?? {};
      const volumes = volumesLabel(scenario.groups);
      for (const [option, price] of Object.entries(prices)) {
        if (!price) continue;
        const path = ["scenarios", scenario.key, option];
        // An offer's months and end date are what the page needs to state it
        // fairly, and its first-year cost needs the price that follows it.
        const isOffer =
          option === "introductory" ||
          option === "introductory-with-line-items";
        if (!isOffer && price.offer !== undefined) {
          ctx.addIssue({
            code: "custom",
            path: [...path, "offer"],
            message: "offer is only for an introductory price",
          });
        }
        // The page works out totals from any price that has an offer.
        if (
          isOffer &&
          price.value === NOT_PUBLISHED &&
          price.offer !== undefined
        ) {
          ctx.addIssue({
            code: "custom",
            path: [...path, "offer"],
            message: "offer needs a published introductory price",
          });
        }
        if (isOffer && price.value !== NOT_PUBLISHED) {
          if (price.offer === undefined) {
            ctx.addIssue({
              code: "custom",
              path: [...path, "offer"],
              message: "offer is required when value is an introductory price",
            });
          }
          const after =
            option === "introductory"
              ? prices.committed
              : prices["committed-with-line-items"];
          if (claimStatus(after) !== "stated") {
            ctx.addIssue({
              code: "custom",
              path,
              message:
                "an introductory price needs the committed price that follows it",
            });
          }
        }
        if (
          expectedReceived === undefined &&
          price.receivedPerHundred !== undefined
        ) {
          ctx.addIssue({
            code: "custom",
            path: [...path, "receivedPerHundred"],
            message:
              "receivedPerHundred is only for a competitor with a receivedBasis",
          });
        }
        if (price.value === NOT_PUBLISHED) continue;
        if (price.volumes !== undefined && price.volumes !== volumes) {
          ctx.addIssue({
            code: "custom",
            path: [...path, "volumes"],
            message: `this price was read for ${price.volumes}, but ${scenario.key} is now ${volumes}; read it again for the current volumes`,
          });
        }
        if (
          expectedReceived !== undefined &&
          price.receivedPerHundred !== expectedReceived
        ) {
          ctx.addIssue({
            code: "custom",
            path: [...path, "receivedPerHundred"],
            message: `this price was read for ${price.receivedPerHundred ?? "no"} documents received per 100 published, but the ${competitor.receivedBasis} basis is now ${expectedReceived}; read it again`,
          });
        }
      }
    }

    // Links to one source must say the same thing wherever they appear.
    const { conflicts } = collectSources(competitorFacts(competitor));
    for (const url of conflicts) {
      ctx.addIssue({
        code: "custom",
        message: `${url} is cited under more than one sourceName; give it the same one everywhere`,
      });
    }
  });

export type CompetitorData = z.output<typeof competitorSchema>;
export type CompetitorClaim = z.output<typeof claimSchema>;
export type CompetitorScenarioPrice = z.output<typeof scenarioPriceSchema>;
export type Sourced = Pick<
  CompetitorClaim,
  "sourceUrl" | "sourceName" | "checked" | "quote"
>;

// Whether a claim or price is stated, published as unavailable, or missing.
export function claimStatus(
  claim: { value: string | number } | null | undefined,
): ClaimStatus {
  if (claim === null || claim === undefined) return "not-stated";
  return claim.value === NOT_PUBLISHED ? "not-published" : "stated";
}

export type ClaimStatus = "stated" | "not-published" | "not-stated";

// The words a page shows for a claim: its value, or "Not published" for one
// the competitor doesn't publish, never the data file's lower-case marker.
export function claimText(claim: { value: string }): string {
  return claim.value === NOT_PUBLISHED ? "Not published" : claim.value;
}

export interface JoinedRow<R, C> {
  row: R;
  claim: C | null;
  status: ClaimStatus;
}

// Pairs each row with the competitor's claim for it. A row with no claim is
// "not stated", never guessed. A claim whose key matches no row is returned in
// `unknown`, so a caller can fail rather than lose it.
export function joinClaims<
  R extends { key: string },
  C extends { value: string | number },
>(
  rows: readonly R[],
  claims: Partial<Record<string, C>>,
): { joined: JoinedRow<R, C>[]; unknown: string[] } {
  const joined = rows.map((row) => {
    const claim = claims[row.key] ?? null;
    return { row, claim, status: claimStatus(claim) };
  });
  const known = new Set(rows.map((row) => row.key));
  const unknown = Object.keys(claims).filter((key) => !known.has(key));
  return { joined, unknown };
}

export interface Source {
  url: string;
  name: string;
  // The oldest checked date of the claims that cite it.
  checked: string;
}

// Every source a set of claims cites, once each, in the order first cited. A
// URL cited under two names is returned in `conflicts`, since links to one
// place must say the same thing.
export function collectSources(items: readonly Sourced[]): {
  sources: Source[];
  conflicts: string[];
} {
  const byUrl = new Map<string, Source>();
  const conflicts = new Set<string>();
  for (const item of items) {
    const source = byUrl.get(item.sourceUrl);
    if (source === undefined) {
      byUrl.set(item.sourceUrl, {
        url: item.sourceUrl,
        name: item.sourceName,
        checked: item.checked,
      });
      continue;
    }
    if (source.name !== item.sourceName) conflicts.add(item.sourceUrl);
    if (item.checked < source.checked) source.checked = item.checked;
  }
  return { sources: [...byUrl.values()], conflicts: [...conflicts] };
}

// Every claim, prose fact and scenario price in a competitor's data file, for
// `collectSources`.
export function competitorFacts(data: {
  claims: Partial<Record<string, Sourced>>;
  facts: Partial<Record<string, Sourced>>;
  scenarios: Partial<Record<string, Partial<Record<string, Sourced>>>>;
}): Sourced[] {
  return [
    ...Object.values(data.claims),
    ...Object.values(data.facts),
    ...Object.values(data.scenarios).flatMap((prices) =>
      Object.values(prices ?? {}),
    ),
  ].filter((fact): fact is Sourced => fact !== undefined);
}

// The number each source carries in a page's references, by URL: its place
// among the sources `collectSources` finds in the data file, counting from 1.
// The claims come first in the file, in the table's row order, so the table's
// references read in order; the sources list numbers its entries the same way.
export function sourceNumbers(data: {
  claims: Partial<Record<string, Sourced>>;
  facts: Partial<Record<string, Sourced>>;
  scenarios: Partial<Record<string, Partial<Record<string, Sourced>>>>;
}): Map<string, number> {
  const { sources } = collectSources(competitorFacts(data));
  return new Map(sources.map((source, index) => [source.url, index + 1]));
}

// The page a competitor's data file feeds, from the file's name.
export function comparisonRoute(id: string): string {
  return `/capture/vs-${id}/`;
}

// The competitor's data file, from the repo's root: the path the collection
// read it from, so an error or a link names the file as it is.
export function dataFilePath(entry: { id: string; filePath?: string }): string {
  return entry.filePath ?? `src/content/competitors/${entry.id}.yaml`;
}

// The competitor's data file on GitHub, where a correction can be proposed.
const repoBlob = "https://github.com/withotto/withotto.app/blob/main";
export function dataFileUrl(entry: { id: string; filePath?: string }): string {
  return `${repoBlob}/${dataFilePath(entry)}`;
}

// The earliest of a set of YYYY-MM-DD dates, which sort as text.
export function oldestChecked(dates: readonly string[]): string | null {
  if (dates.length === 0) return null;
  return dates.reduce((oldest, date) => (date < oldest ? date : oldest));
}

const months = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

// "2026-11-14" -> "14 November 2026". Read from the text, so the result
// never depends on the time zone of the machine building the site.
export function formatCheckedDate(date: string): string {
  const [year, month, day] = date.split("-").map(Number);
  return `${day} ${months[month - 1]} ${year}`;
}
