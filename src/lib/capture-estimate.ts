// The Otto Capture pricing calculator's arithmetic, shared by the server render
// and the live calculator in `@components/capture/PricingCalculator.astro`, so
// the page the script takes over is already the page it would draw.
//
// Pure functions over the tier data, with only a type import: `pnpm test:site`
// runs this file directly under Node, which can't resolve `@lib` at runtime.

import type { PricingTier } from "@lib/capture";

// The rows a visitor sets. Small has no control: it is everyone else.
export type ControlledRow = "none" | "medium" | "large";
export type Row = ControlledRow | "small";
export type Rows = Record<ControlledRow, number>;

// Row order on the page and in the grid.
export const rowOrder: Row[] = ["none", "small", "medium", "large"];
export const controlledRows: ControlledRow[] = ["none", "medium", "large"];

export const MAX_CLIENTS = 99_999;

// The most squares the grid draws. The phone grid is three rows of 15 and is
// padded to that size, so the pinned summary never changes height.
export const PHONE_SQUARES = 45;
export const DESKTOP_SQUARES = 100;

export const startingMix: { clients: number; rows: Rows } = {
  clients: 20,
  rows: { none: 4, medium: 2, large: 0 },
};

// Built once, as in `@lib/capture`: the calculator formats on every step.
const wholeNumber = new Intl.NumberFormat("en-GB", {
  maximumFractionDigits: 0,
});

// 1200 -> "1,200", as the calculator's fields and labels show counts.
export function formatCount(count: number): string {
  return wholeNumber.format(count);
}

export function clientsLabel(count: number): string {
  return `${formatCount(count)} ${count === 1 ? "client" : "clients"}`;
}

// How far along its track a row's slider sits, for the filled part.
export function sliderFill(value: number, clients: number): string {
  if (clients <= 0) return "0%";
  return `${(value / clients) * 100}%`;
}

// The line under the saving: in full, and the shorter form for a phone.
export function savingDetail(none: number): { full: string; short: string } {
  return {
    full: `${clientsLabel(none)} with nothing published ${none === 1 ? "costs" : "cost"} £0`,
    short: `${clientsLabel(none)} at £0`,
  };
}

// "1,200" and "1 200" -> 1200. Anything but digits (after dropping spaces and
// commas) is null, so "1e3", "-5" and "2.5" are rejected rather than coerced.
export function parseWholeNumber(raw: string): number | null {
  const digits = raw.replace(/[\s,]/g, "");
  return /^\d+$/.test(digits) ? Number(digits) : null;
}

// A client count: at least 1, and anything above the maximum is the maximum.
export function parseCount(raw: string): number | null {
  const value = parseWholeNumber(raw);
  if (value === null || value < 1) return null;
  return Math.min(value, MAX_CLIENTS);
}

// Shares `total` out in proportion to `values`, rounding so the shares add up
// to exactly `total`: each takes its whole part, then the largest remainders
// take what is left (earlier entries first on a tie).
function largestRemainder(values: number[], total: number): number[] {
  const sum = values.reduce((acc, value) => acc + value, 0);
  if (sum === 0) return values.map(() => 0);
  const quotas = values.map((value) => (value * total) / sum);
  const shares = quotas.map(Math.floor);
  let left = total - shares.reduce((acc, share) => acc + share, 0);
  const byRemainder = quotas
    .map((quota, index) => ({ index, remainder: quota - shares[index] }))
    .sort((a, b) => b.remainder - a.remainder);
  for (const { index } of byRemainder) {
    if (left === 0) break;
    shares[index] += 1;
    left -= 1;
  }
  return shares;
}

// The rows to show for a client count, from the rows the visitor last set (the
// anchor). While they fit they show as set; when the count drops below them
// they scale down to fill it exactly, so Small shows 0. The anchor itself never
// changes here, so raising the count again gives the visitor's mix back.
export function displayRows(anchor: Rows, clients: number): Rows {
  const values = controlledRows.map((row) => anchor[row]);
  const sum = values.reduce((acc, value) => acc + value, 0);
  if (sum <= clients) return { ...anchor };
  const [none, medium, large] = largestRemainder(values, clients);
  return { none, medium, large };
}

// The new anchor after a visitor sets one row: the rows on show, with that row
// held between 0 and the clients the other two leave.
export function setRow(
  shown: Rows,
  clients: number,
  row: ControlledRow,
  value: number,
): Rows {
  const others = controlledRows
    .filter((other) => other !== row)
    .reduce((acc, other) => acc + shown[other], 0);
  return {
    ...shown,
    [row]: Math.min(Math.max(0, value), Math.max(0, clients - others)),
  };
}

export interface Estimate {
  counts: Record<Row, number>;
  costs: Record<Row, number>;
  total: number;
  // What the clients with nothing published would cost on Small.
  saving: number;
}

// Small, Medium and Large, in that order, are the rows this calculator draws.
function paidTiers(tiers: PricingTier[]): Record<Exclude<Row, "none">, number> {
  if (tiers.length !== 3) {
    throw new Error(
      `The pricing calculator expects three tiers (Small, Medium, Large), not ${tiers.length}.`,
    );
  }
  const [small, medium, large] = tiers;
  return { small: small.price, medium: medium.price, large: large.price };
}

export function estimate(
  tiers: PricingTier[],
  clients: number,
  rows: Rows,
): Estimate {
  const price = paidTiers(tiers);
  const counts: Record<Row, number> = {
    none: rows.none,
    small: Math.max(0, clients - rows.none - rows.medium - rows.large),
    medium: rows.medium,
    large: rows.large,
  };
  const costs: Record<Row, number> = {
    none: 0,
    small: counts.small * price.small,
    medium: counts.medium * price.medium,
    large: counts.large * price.large,
  };
  return {
    counts,
    costs,
    total: costs.small + costs.medium + costs.large,
    saving: counts.none * price.small,
  };
}

// What one client costs in a month in which it published `documents`, in
// pounds: the cheapest of the tiers, each at its price plus its per-document
// rate for every document over its allowance, and nothing for a client that
// published nothing. Worked in pence, so the result has no float error. Unlike
// `estimate()`, which charges each client a whole tier, this is exact for any
// volume, so the comparison pages can price clients at a stated volume.
export function clientCost(tiers: PricingTier[], documents: number): number {
  if (documents <= 0) return 0;
  const pence = Math.min(
    ...tiers.map(
      (tier) =>
        Math.round(tier.price * 100) +
        Math.max(0, documents - tier.allowance) * tier.extraDocumentPence,
    ),
  );
  return pence / 100;
}

// One square per client up to `cap` squares; above it, each square stands for
// the fewest whole clients that keep the grid within the cap.
export function gridLayout(
  clients: number,
  cap: number,
): { perSquare: number; squares: number } {
  const perSquare = clients > cap ? Math.ceil(clients / cap) : 1;
  return { perSquare, squares: Math.ceil(clients / perSquare) };
}

// Squares per row, in `rowOrder`, totalling `squares`. A row with any clients
// always gets at least one square, taken from the row with the most.
export function allocateSquares(counts: number[], squares: number): number[] {
  const shares = largestRemainder(counts, squares);
  counts.forEach((count, index) => {
    if (count > 0 && shares[index] === 0) {
      const largest = shares.indexOf(Math.max(...shares));
      if (shares[largest] > 1) {
        shares[largest] -= 1;
        shares[index] = 1;
      }
    }
  });
  return shares;
}

// The grid for a mix: the row each square shows, in order, how many clients a
// square stands for, and how many invisible squares pad a phone grid to size.
export function gridSquares(
  counts: Record<Row, number>,
  clients: number,
  cap: number,
): { perSquare: number; rows: Row[]; placeholders: number } {
  const { perSquare, squares } = gridLayout(clients, cap);
  const shares = allocateSquares(
    rowOrder.map((row) => counts[row]),
    squares,
  );
  return {
    perSquare,
    rows: rowOrder.flatMap((row, index) =>
      Array.from({ length: shares[index] }, () => row),
    ),
    placeholders: Math.max(0, PHONE_SQUARES - squares),
  };
}

// The quiet-clients calculator on /capture/quiet-clients/: a year's cost of a
// group of quiet clients on the visitor's current tool, against Otto Capture,
// which charges for a client only in the months it publishes for them.

export type QuietPatternKey = "most-months" | "quarterly" | "now-and-then";

export interface QuietPattern {
  key: QuietPatternKey;
  label: string;
  detail: string;
  // Months a year with something published.
  months: number;
}

export const quietPatterns: QuietPattern[] = [
  {
    key: "most-months",
    label: "Most months",
    detail: "Monthly bookkeeping, with a few empty months",
    months: 9,
  },
  {
    key: "quarterly",
    label: "Once a quarter",
    detail: "Usually for the VAT return",
    months: 4,
  },
  {
    key: "now-and-then",
    label: "Now and then",
    detail: "A couple of times a year",
    months: 2,
  },
];

export type QuietCostEntry = "per-client" | "total";

export interface QuietInputs {
  quietClients: number;
  pattern: QuietPatternKey;
  entry: QuietCostEntry;
  // Pounds per client per month, excluding VAT.
  perClient: number;
  // The whole monthly bill, in pounds, and the clients it covers.
  totalBill: number;
  billClients: number;
}

// "Most months" starts selected because it shows the smallest difference.
// Both ways of entering the cost start at £10 per client, so switching
// between them doesn't change the result.
export const quietStart: QuietInputs = {
  quietClients: 10,
  pattern: "most-months",
  entry: "per-client",
  perClient: 10,
  totalBill: 250,
  billClients: 25,
};

export interface QuietResult {
  // The current tool's cost per client per month, in pounds and pence.
  perClient: number;
  // A year's cost of the quiet clients, in whole pounds.
  current: number;
  capture: number;
  // Positive when Otto Capture costs less.
  difference: number;
  outcome: "less" | "more" | "same";
  // What one client costs on Otto Capture in a month it publishes for them.
  captureMonth: number;
  // The documents that month's price covers.
  captureAllowance: number;
}

// The cheapest tier is the price of a month with up to its allowance
// published, which is what the page assumes a quiet client publishes.
export function quietEstimate(
  tiers: PricingTier[],
  inputs: QuietInputs,
): QuietResult {
  const allowance = tiers[0].allowance;
  const captureMonth = clientCost(tiers, allowance);
  const pattern = quietPatterns.find((p) => p.key === inputs.pattern);
  if (!pattern) throw new Error(`Unknown pattern ${inputs.pattern}`);
  // A total bill is shared out before any rounding, so the year's cost of
  // the quiet clients is the exact share of the bill. Only the average shown
  // beside it is rounded to the penny.
  const billPence =
    inputs.entry === "total"
      ? Math.round(inputs.totalBill * 100)
      : Math.round(inputs.perClient * 100);
  const billClients =
    inputs.entry === "total" ? Math.max(1, inputs.billClients) : 1;
  const perClientPence = Math.round(billPence / billClients);
  const current = Math.round(
    (billPence * inputs.quietClients * 12) / (billClients * 100),
  );
  const capture = Math.round(
    captureMonth * pattern.months * inputs.quietClients,
  );
  const difference = current - capture;
  return {
    perClient: perClientPence / 100,
    current,
    capture,
    difference,
    outcome: difference > 0 ? "less" : difference < 0 ? "more" : "same",
    captureMonth,
    captureAllowance: allowance,
  };
}

// The sentence under the result. `pounds` formats an amount, as
// `formatPounds` in `@lib/capture` does; it is passed in so this module keeps
// no runtime imports.
export function quietOutcome(
  result: QuietResult,
  pounds: (amount: number) => string,
): string {
  const amount = pounds(Math.abs(result.difference));
  if (result.outcome === "less") {
    return `Otto Capture would cost ${amount} less a year.`;
  }
  if (result.outcome === "more") {
    return `Otto Capture would cost ${amount} more a year. On price alone, these clients are better off where they are.`;
  }
  return "Both would cost the same.";
}

// "10", "£9.50", "1,200" and "9.5" -> pounds. Anything else, including more
// than two decimal places or a negative, is null.
export function parsePounds(raw: string): number | null {
  const value = raw.replace(/[\s,£]/g, "");
  return /^\d+(\.\d{1,2})?$/.test(value) ? Number(value) : null;
}

// 10 -> "10", 9.5 -> "9.50": a pounds field's value, without the £ sign.
export function formatPoundsField(amount: number): string {
  return Number.isInteger(amount)
    ? formatCount(amount)
    : amount.toLocaleString("en-GB", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      });
}
