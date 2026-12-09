/**
 * The two ways a package can be paid for. A string union (rather than a
 * boolean like `isMonthly`) gives each state a name, and TypeScript will flag
 * any code that forgets to handle one of them.
 */
export type BillingMode = 'one-off' | 'monthly';

/** Fields every pricing card needs, whatever kind of package it is. */
interface BasePlan {
    /** Stable identifier used as the React `key` (never use the array index). */
    id: string;
    name: string;
    description: string;
    features: string[];
    /** Label of the call-to-action button. */
    ctaLabel: string;
    /** Orange pill shown on top of the card, e.g. "Most popular". */
    badge?: string;
    /** Gives the card the purple border/shadow and a filled CTA button. */
    highlighted?: boolean;
}

/** A package with a fixed price, shown in whichever mode the toggle selects. */
interface FixedPlan extends BasePlan {
    kind: 'fixed';
    /**
     * Both prices live together so the toggle only has to pick a key.
     * `Record<BillingMode, number>` also makes it a compile error to add a new
     * billing mode and forget to price it.
     */
    prices: Record<BillingMode, number>;
}

/** A quoted package (no price): the card shows a headline instead. */
interface CustomPlan extends BasePlan {
    kind: 'custom';
    headline: string;
    note: string;
}

/**
 * Discriminated union: checking `plan.kind` narrows the type, so the card can
 * only read `plan.prices` for fixed plans. That prevents "price of undefined"
 * bugs without any `?.` or non-null assertions.
 */
export type Plan = FixedPlan | CustomPlan;
