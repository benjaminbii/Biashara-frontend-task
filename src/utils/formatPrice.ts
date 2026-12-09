/**
 * Created once at module level: building an Intl.NumberFormat is relatively
 * expensive, so we reuse the same instance for every price instead of making a
 * new one on each render.
 *
 * `currencyDisplay: 'code'` makes the output "KES 25,000" like the design.
 * The default for the en-KE locale would be "Ksh 25,000". The space it
 * inserts is a non-breaking space, so "KES" and the number never wrap apart.
 */
const kesFormatter = new Intl.NumberFormat('en-KE', {
    style: 'currency',
    currency: 'KES',
    currencyDisplay: 'code',
    maximumFractionDigits: 0, // whole shillings only; the prices have no cents
});

/** Formats a whole-shilling amount, e.g. 25000 -> "KES 25,000". */
export function formatPrice(amount: number): string {
    return kesFormatter.format(amount);
}