/**
 * Joins class names, skipping falsy values, so conditional styling reads
 * clearly: cn('base', isActive && 'bg-ink', className).
 *
 * A tiny helper instead of a dependency (clsx): we only need this one behaviour,
 * and our variants use separate classes so we don't need conflict resolution.
 */
export function cn(...classes: Array<string | false | null | undefined>): string {
    return classes.filter(Boolean).join(' ');
}